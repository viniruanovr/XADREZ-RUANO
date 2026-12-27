// Banco de mentirinha para os testes: o mesmo Postgres, rodando dentro do Node, com o mínimo do Supabase em volta.
import { PGlite } from '@electric-sql/pglite';
import { readFileSync, readdirSync } from 'node:fs';
import { Erro } from '../supabase/functions/jogo/regras.js';

export async function abreBanco() {
  const pg = new PGlite(), pasta = new URL('../supabase/migrations/', import.meta.url);
  await pg.exec(`create role anon nologin; create role authenticated nologin; create role service_role nologin bypassrls;
    create schema auth; create table auth.users (id uuid primary key default gen_random_uuid(), email text);
    create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid $$;
    grant usage on schema auth, public to anon, authenticated, service_role;
    alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
    alter default privileges in schema public grant all on functions to anon, authenticated, service_role;
    create publication supabase_realtime;`);
  for (const f of readdirSync(pasta).sort()) await pg.exec(readFileSync(new URL(f, pasta), 'utf8'));
  // roda como o aplicativo rodaria: papel e dono da conta; uid vazio = sem conta
  const como = (papel, uid, sql, v = []) => pg.transaction(async t => {
    await t.query(`select set_config('request.jwt.claim.sub', $1, true)`, [uid || '']); await t.exec('set local role ' + papel);
    return (await t.query(sql, v)).rows;
  });
  const db = {
    async rpc(nome, valores) {
      const k = Object.keys(valores);
      try { return (await como('service_role', '', `select public.${nome}(${k.map((n, i) => `${n} => $${i + 1}`)}) as r`, Object.values(valores)))[0].r; }
      catch (e) { throw e.code === 'P0001' ? new Erro(e.message) : e; }
    },
    partida: async id => (await como('service_role', '', 'select * from public.partidas where id = $1', [id]))[0] || null
  };
  const pessoa = async (apelido, peca = 'p') => {
    const { id } = (await pg.query(`insert into auth.users (email) values ('x@x') returning id`)).rows[0];
    if (apelido) await como('authenticated', id, 'select public.salva_perfil($1, $2)', [apelido, peca]);
    return id;
  };
  return { pg, como, db, pessoa };
}
