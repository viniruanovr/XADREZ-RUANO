-- Contas, partidas valendo e ranking do Xadrezim.
-- Regra geral: o aplicativo só LÊ estas tabelas. Quem escreve em "partidas" é a função "jogo" (servidor),
-- depois de conferir o lance com o mesmo motor de regras do jogo. O aplicativo nunca diz "eu ganhei".

-- ============ perfis: o que os outros veem (nunca nome, foto ou e-mail) ============
create table public.perfis (
  id uuid primary key references auth.users (id) on delete cascade,
  apelido text not null,
  chave text not null unique,                       -- apelido sem acento e minúsculo: "João" e "joao" são o mesmo
  peca text not null default 'p' check (peca in ('p', 'n', 'b', 'r', 'q', 'k')),
  nota int not null default 1000,
  partidas int not null default 0,
  vitorias int not null default 0,
  empates int not null default 0,
  derrotas int not null default 0,
  trocou timestamptz,                               -- última troca de apelido
  criado timestamptz not null default now()
);
create index perfis_nota on public.perfis (nota desc) where partidas >= 5;

create table public.apelidos_barrados (trecho text primary key);
insert into public.apelidos_barrados values
  ('admin'), ('moderador'), ('suporte'), ('xadrezim'), ('caralh'), ('porra'), ('buceta'), ('bucet'), ('puta'), ('puto'), ('viado'), ('bicha'),
  ('foder'), ('fodase'), ('fodid'), ('arromb'), ('cuzao'), ('cuzin'), ('piroca'), ('xoxota'), ('punhet'), ('boquet'), ('estupr'), ('pedof'),
  ('nazis'), ('nazi'), ('hitler'), ('macaco'), ('retardad'), ('mongol'), ('vagabund'), ('putaria'), ('porno'), ('fuck'), ('shit'), ('nigg'), ('bitch'), ('rape');

-- ============ partidas valendo ============
create table public.partidas (
  id uuid primary key default gen_random_uuid(),
  codigo text unique,                               -- convite para um amigo; vazio quando o jogo procurou o adversário
  brancas uuid references public.perfis (id) on delete set null,   -- time Amarelo
  pretas uuid references public.perfis (id) on delete set null,    -- time Vermelho
  estado text not null default 'espera' check (estado in ('espera', 'jogando', 'fim')),
  lances text not null default '' check (length(lances) < 3600),   -- 3 letras por lance, como no histórico do aparelho
  n int not null default 0,
  tempo_w int not null default 600000,              -- milissegundos que sobram para cada um
  tempo_b int not null default 600000,
  soma int not null default 5000,                   -- ganho por lance
  desde timestamptz not null default now(),         -- quando começou a vez de agora
  empate text check (empate in ('w', 'b')),         -- quem ofereceu empate
  vencedor text check (vencedor in ('w', 'b')),
  motivo text,
  vale boolean,                                     -- mexeu no ranking?
  muda_w int, muda_b int,                           -- pontos ganhos ou perdidos
  criado timestamptz not null default now(),
  acabou timestamptz
);
create index partidas_w on public.partidas (brancas, estado);
create index partidas_b on public.partidas (pretas, estado);
create index partidas_espera on public.partidas (desde) where estado = 'espera' and codigo is null;

-- ============ cópia do histórico do aparelho, só do dono ============
create table public.guardadas (
  dono uuid not null default auth.uid() references public.perfis (id) on delete cascade,
  id text not null check (length(id) between 1 and 40),
  dados jsonb not null check (length(dados::text) < 5000),
  dt timestamptz not null default now(),
  primary key (dono, id)
);

create table public.denuncias (
  quem uuid not null references public.perfis (id) on delete cascade,
  alvo uuid not null references public.perfis (id) on delete cascade,
  apelido text not null,
  dt timestamptz not null default now(),
  primary key (quem, alvo)
);

-- ============ quem pode ler o quê ============
alter table public.perfis enable row level security;
alter table public.apelidos_barrados enable row level security;
alter table public.partidas enable row level security;
alter table public.guardadas enable row level security;
alter table public.denuncias enable row level security;
revoke all on public.perfis, public.apelidos_barrados, public.partidas, public.guardadas, public.denuncias from anon, authenticated;

grant select (id, apelido, peca, nota, partidas, vitorias, empates, derrotas) on public.perfis to anon, authenticated;
create policy "ranking é público" on public.perfis for select to anon, authenticated using (true);

grant select on public.partidas to authenticated;
create policy "só quem joga vê a partida" on public.partidas for select to authenticated
  using ((select auth.uid()) in (brancas, pretas));

grant select, insert, update, delete on public.guardadas to authenticated;
create policy "histórico é do dono" on public.guardadas for all to authenticated
  using (dono = (select auth.uid())) with check (dono = (select auth.uid()));
-- apelidos_barrados e denuncias: ninguém lê nem escreve pelo aplicativo

create function public.enxuga_guardadas() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  delete from public.guardadas g where g.dono = new.dono and g.id in
    (select x.id from public.guardadas x where x.dono = new.dono order by x.dt desc offset 300);
  return null;
end $$;
create trigger enxuga after insert on public.guardadas for each row execute function public.enxuga_guardadas();

create view public.ranking with (security_invoker = true) as
  select id, apelido, peca, nota, partidas, vitorias, empates, derrotas, rank() over (order by nota desc) as lugar
  from public.perfis where partidas >= 5;
revoke all on public.ranking from anon, authenticated;
grant select on public.ranking to anon, authenticated;

-- ============ o que a pessoa faz com a própria conta ============
create function public.chave_apelido(t text) returns text language sql immutable set search_path = '' as
$$ select translate(lower(t), 'áàâãäåéèêëíìîïóòôõöúùûüçñýÿÁÀÂÃÄÅÉÈÊËÍÌÎÏÓÒÔÕÖÚÙÛÜÇÑÝ', 'aaaaaaeeeeiiiiooooouuuucnyyaaaaaaeeeeiiiiooooouuuucny') $$;

create function public.salva_perfil(p_apelido text, p_peca text) returns void language plpgsql security definer set search_path = '' as $$
declare u uuid := auth.uid(); k text; liso text; velho public.perfis;
begin
  if u is null then raise exception 'sem_conta'; end if;
  if p_apelido is null or p_apelido !~ '^[A-Za-z0-9_áàâãäéèêëíìîïóòôõöúùûüçñÁÀÂÃÄÉÈÊËÍÌÎÏÓÒÔÕÖÚÙÛÜÇÑ]{3,16}$' then raise exception 'apelido_formato'; end if;
  if p_peca is null or p_peca not in ('p', 'n', 'b', 'r', 'q', 'k') then raise exception 'peca'; end if;
  k := public.chave_apelido(p_apelido); liso := replace(translate(k, '013457', 'oieast'), '_', '');
  select * into velho from public.perfis where id = u for update;
  if velho.id is null or velho.apelido <> p_apelido then
    if exists (select 1 from public.apelidos_barrados where position(trecho in liso) > 0) then raise exception 'apelido_barrado'; end if;
    if velho.trocou > now() - interval '7 days' then raise exception 'apelido_cedo'; end if;
  end if;
  begin
    if velho.id is null then insert into public.perfis (id, apelido, chave, peca) values (u, p_apelido, k, p_peca);
    else update public.perfis set apelido = p_apelido, chave = k, peca = p_peca,
      trocou = case when apelido <> p_apelido then now() else trocou end where id = u;
    end if;
  exception when unique_violation then raise exception 'apelido_em_uso';
  end;
end $$;

create function public.denuncia_apelido(p_alvo uuid) returns void language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null or auth.uid() = p_alvo then raise exception 'sem_conta'; end if;
  if (select count(*) from public.denuncias where quem = auth.uid() and dt > now() - interval '1 day') >= 10 then raise exception 'muitas'; end if;
  insert into public.denuncias (quem, alvo, apelido) select auth.uid(), id, apelido from public.perfis where id = p_alvo on conflict do nothing;
end $$;

-- ============ partidas: só a função do servidor chama ============
create function public.srv_fecha(p_id uuid, p_vencedor text, p_motivo text) returns void language plpgsql security definer set search_path = '' as $$
declare g public.partidas; a public.perfis; b public.perfis; r numeric; e numeric; dw int; db int; conta boolean; j int;
begin
  select * into g from public.partidas where id = p_id for update;
  if g.id is null or g.estado <> 'jogando' then return; end if;
  -- sempre na mesma ordem, para duas partidas acabando juntas não se travarem
  perform 1 from public.perfis where id in (g.brancas, g.pretas) order by id for update;
  select * into a from public.perfis where id = g.brancas; select * into b from public.perfis where id = g.pretas;
  -- menos de um lance de cada lado é partida anulada; a mesma dupla vale até 3 vezes por dia
  select count(*) into j from public.partidas x where x.vale
    and x.brancas in (g.brancas, g.pretas) and x.pretas in (g.brancas, g.pretas)
    and (x.acabou at time zone 'America/Sao_Paulo')::date = (now() at time zone 'America/Sao_Paulo')::date;
  conta := g.n >= 2 and a.id is not null and b.id is not null and j < 3;
  if g.n < 2 then p_vencedor := null; p_motivo := 'anulada'; end if;
  if conta then
    r := case p_vencedor when 'w' then 1 when 'b' then 0 else 0.5 end;
    e := 1 / (1 + power(10::numeric, (b.nota - a.nota) / 400.0));
    dw := round((case when a.partidas < 10 then 40 else 20 end) * (r - e));
    db := round((case when b.partidas < 10 then 40 else 20 end) * (e - r));
    dw := greatest(dw, 100 - a.nota); db := greatest(db, 100 - b.nota);
    update public.perfis set nota = nota + dw, partidas = partidas + 1, vitorias = vitorias + (r = 1)::int, empates = empates + (r = 0.5)::int, derrotas = derrotas + (r = 0)::int where id = a.id;
    update public.perfis set nota = nota + db, partidas = partidas + 1, vitorias = vitorias + (r = 0)::int, empates = empates + (r = 0.5)::int, derrotas = derrotas + (r = 1)::int where id = b.id;
  end if;
  update public.partidas set estado = 'fim', vencedor = p_vencedor, motivo = p_motivo, vale = conta, muda_w = dw, muda_b = db, empate = null, codigo = null, acabou = now() where id = p_id;
end $$;

-- quanto tempo sobra para quem está na vez; os dois primeiros lances têm 1 minuto cada
create function public.srv_sobra(g public.partidas) returns int language sql stable set search_path = '' as $$
  select case when g.n < 2 then 60000 when g.n % 2 = 0 then g.tempo_w else g.tempo_b end
    - greatest(0, least(extract(epoch from clock_timestamp() - g.desde) * 1000, 1e9)::int - 400) $$;   -- 0,4 s de folga para a internet

create function public.srv_atual(p_uid uuid) returns uuid language sql stable security definer set search_path = '' as $$
  select id from public.partidas where p_uid in (brancas, pretas) and estado = 'jogando' order by criado desc limit 1 $$;

-- quem procura, convida ou entra passa um de cada vez: ninguém senta em duas partidas nem trava o outro
create function public.srv_fila() returns void language sql set search_path = '' as $$ select pg_advisory_xact_lock(7301) $$;

create function public.srv_espera(p_uid uuid, p_codigo text) returns uuid language plpgsql security definer set search_path = '' as $$
declare i uuid; am boolean := random() < 0.5;
begin
  delete from public.partidas where estado = 'espera' and p_uid in (brancas, pretas);
  insert into public.partidas (codigo, brancas, pretas) values (p_codigo, case when am then p_uid end, case when not am then p_uid end) returning id into i;
  return i;
end $$;

create function public.srv_senta(p_uid uuid, p_id uuid) returns void language sql security definer set search_path = '' as $$
  update public.partidas set brancas = coalesce(brancas, p_uid), pretas = coalesce(pretas, p_uid), estado = 'jogando', desde = clock_timestamp()
    where id = p_id and estado = 'espera' $$;

-- acha alguém esperando agora; se não houver, fica esperando. O aplicativo chama de novo a cada poucos segundos
create function public.srv_procura(p_uid uuid) returns uuid language plpgsql security definer set search_path = '' as $$
declare i uuid; nota_minha int;
begin
  perform public.srv_fila();
  select nota into nota_minha from public.perfis where id = p_uid; if not found then raise exception 'sem_perfil'; end if;
  i := public.srv_atual(p_uid); if i is not null then return i; end if;
  delete from public.partidas where estado = 'espera' and (codigo is null and desde < now() - interval '2 minutes' or criado < now() - interval '1 day');
  select x.id into i from public.partidas x join public.perfis p on p.id = coalesce(x.brancas, x.pretas)
    where x.estado = 'espera' and x.codigo is null and p.id <> p_uid and x.desde > clock_timestamp() - interval '20 seconds'
    order by abs(p.nota - nota_minha), x.criado limit 1 for update of x skip locked;
  if i is not null then
    delete from public.partidas where estado = 'espera' and p_uid in (brancas, pretas);
    perform public.srv_senta(p_uid, i); return i;
  end if;
  update public.partidas set desde = clock_timestamp() where estado = 'espera' and codigo is null and p_uid in (brancas, pretas) returning id into i;
  if i is null then i := public.srv_espera(p_uid, null); end if;
  return i;
end $$;

create function public.srv_convida(p_uid uuid, p_codigo text) returns uuid language plpgsql security definer set search_path = '' as $$
begin
  perform public.srv_fila();
  if not exists (select 1 from public.perfis where id = p_uid) then raise exception 'sem_perfil'; end if;
  if public.srv_atual(p_uid) is not null then raise exception 'ja_jogando'; end if;
  return public.srv_espera(p_uid, p_codigo);
end $$;

create function public.srv_entra(p_uid uuid, p_codigo text) returns uuid language plpgsql security definer set search_path = '' as $$
declare g public.partidas; a uuid;
begin
  perform public.srv_fila();
  if not exists (select 1 from public.perfis where id = p_uid) then raise exception 'sem_perfil'; end if;
  select * into g from public.partidas where codigo = p_codigo for update;
  if g.id is null then raise exception 'convite_nao_existe'; end if;
  if p_uid in (g.brancas, g.pretas) then return g.id; end if;
  if g.estado <> 'espera' then raise exception 'convite_cheio'; end if;
  a := public.srv_atual(p_uid); if a is not null then raise exception 'ja_jogando'; end if;
  if public.srv_atual(coalesce(g.brancas, g.pretas)) is not null then raise exception 'convite_cheio'; end if;
  delete from public.partidas where estado = 'espera' and p_uid in (brancas, pretas);
  perform public.srv_senta(p_uid, g.id); return g.id;
end $$;

create function public.srv_cancela(p_uid uuid) returns void language sql security definer set search_path = '' as $$
  delete from public.partidas where estado = 'espera' and p_uid in (brancas, pretas) $$;

-- grava um lance que o servidor já conferiu; p_n protege contra lance repetido ou fora de hora
create function public.srv_lance(p_uid uuid, p_id uuid, p_n int, p_lances text, p_fim boolean, p_vencedor text, p_motivo text) returns boolean language plpgsql security definer set search_path = '' as $$
declare g public.partidas; vez text; sobra int;
begin
  select * into g from public.partidas where id = p_id for update;
  if g.id is null or g.estado <> 'jogando' or g.n <> p_n then return false; end if;
  vez := case when g.n % 2 = 0 then 'w' else 'b' end;
  if p_uid is distinct from (case vez when 'w' then g.brancas else g.pretas end) then return false; end if;
  sobra := public.srv_sobra(g); if sobra <= 0 then return false; end if;
  update public.partidas set lances = p_lances, n = n + 1, desde = clock_timestamp(),
    tempo_w = case when vez = 'w' and g.n >= 2 then sobra + soma else tempo_w end,
    tempo_b = case when vez = 'b' and g.n >= 2 then sobra + soma else tempo_b end,
    empate = case when empate = vez then empate end       -- jogar sem responder recusa a oferta do outro
    where id = p_id;
  if p_fim then perform public.srv_fecha(p_id, p_vencedor, p_motivo); end if;
  return true;
end $$;

create function public.srv_desiste(p_uid uuid, p_id uuid) returns void language plpgsql security definer set search_path = '' as $$
declare g public.partidas;
begin
  select * into g from public.partidas where id = p_id;
  if g.estado = 'jogando' and p_uid in (g.brancas, g.pretas) then perform public.srv_fecha(p_id, case when p_uid = g.brancas then 'b' else 'w' end, 'desistencia'); end if;
end $$;

create function public.srv_empate(p_uid uuid, p_id uuid) returns void language plpgsql security definer set search_path = '' as $$
declare g public.partidas; eu text;
begin
  select * into g from public.partidas where id = p_id for update;
  if g.id is null or g.estado <> 'jogando' or p_uid not in (g.brancas, g.pretas) then return; end if;
  eu := case when p_uid = g.brancas then 'w' else 'b' end;
  if g.empate is not null and g.empate <> eu then perform public.srv_fecha(p_id, null, 'acordo');
  else update public.partidas set empate = eu where id = p_id; end if;
end $$;

-- alguém avisou que o tempo acabou: quem decide é o relógio daqui. p_so = lado que só tem o rei (não vence no tempo)
create function public.srv_tempo(p_id uuid, p_so text) returns void language plpgsql security definer set search_path = '' as $$
declare g public.partidas; ganha text;
begin
  select * into g from public.partidas where id = p_id for update;
  if g.id is null or g.estado <> 'jogando' or public.srv_sobra(g) > 0 then return; end if;
  ganha := case when g.n % 2 = 0 then 'b' else 'w' end;
  if g.n % 2 = 0 then update public.partidas set tempo_w = 0 where id = p_id; else update public.partidas set tempo_b = 0 where id = p_id; end if;
  perform public.srv_fecha(p_id, case when position(ganha in coalesce(p_so, '')) > 0 then null else ganha end, 'tempo');
end $$;

-- apaga tudo da pessoa; a partida em andamento conta como desistência, e o adversário continua com as partidas dele
create function public.apaga_conta() returns void language plpgsql security definer set search_path = '' as $$
declare u uuid := auth.uid(); i uuid;
begin
  if u is null then raise exception 'sem_conta'; end if;
  for i in select id from public.partidas where u in (brancas, pretas) and estado = 'jogando' loop perform public.srv_desiste(u, i); end loop;
  delete from public.partidas where estado = 'espera' and u in (brancas, pretas);
  delete from auth.users where id = u;
end $$;

-- ninguém chama função nenhuma, a não ser as liberadas aqui
do $$ declare f record; begin
  for f in select p.oid::regprocedure as nome, p.proname from pg_proc p join pg_namespace n on n.oid = p.pronamespace
    where n.nspname = 'public' and (p.proname like 'srv\_%' or p.proname in ('chave_apelido', 'enxuga_guardadas', 'salva_perfil', 'denuncia_apelido', 'apaga_conta')) loop
    execute format('revoke all on function %s from public, anon, authenticated', f.nome);
    execute format('grant execute on function %s to %s', f.nome, case when f.proname in ('salva_perfil', 'denuncia_apelido', 'apaga_conta') then 'authenticated' else 'service_role' end);
  end loop;
end $$;
grant select on public.partidas, public.perfis to service_role;

-- o aplicativo recebe os lances na hora
do $$ begin if exists (select 1 from pg_publication where pubname = 'supabase_realtime') then alter publication supabase_realtime add table public.partidas; end if; end $$;
