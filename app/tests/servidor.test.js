import { test } from 'node:test';
import assert from 'node:assert/strict';
import { abreBanco } from './banco.js';
import { trata, refaz, acabou, soRei } from '../supabase/functions/jogo/regras.js';
import { aperta } from '../src/historico.js';

const B = await abreBanco(), { pg, como, db, pessoa } = B;
const casa = u => (8 - +u[1]) * 8 + 'abcdefgh'.indexOf(u[0]);
const L = (t, pr = '') => aperta([[casa(t.slice(0, 2)), casa(t.slice(2, 4)), pr]]);
const perfil = async id => (await pg.query('select * from public.perfis where id = $1', [id])).rows[0];
const erra = (p, e) => assert.rejects(p, x => { assert.equal(x.message, e); return true; });
const MATE = ['f2f3', 'e7e5', 'g2g4', 'd8h4'];
let cod = 0;
async function abre(a, b) {
  const codigo = 'sala' + String(++cod).padStart(4, '0');
  await trata({ acao: 'convida', codigo }, a, db); const { partida: g } = await trata({ acao: 'entra', codigo }, b, db);
  return { id: g.id, w: g.brancas, b: g.pretas };
}
async function joga(g, lances, n = 0) { let r; for (const l of lances) { r = await trata({ acao: 'lance', id: g.id, n, lance: L(l) }, n % 2 ? g.b : g.w, db); n++; } return r.partida; }
const mata = async (a, b) => joga(await abre(a, b), MATE);

test('apelido: formato, repetido, impróprio e troca só depois de 7 dias', async () => {
  const a = await pessoa('João_1'), b = await pessoa(), salva = (u, n) => como('authenticated', u, 'select public.salva_perfil($1, $2)', [n, 'q']);
  await erra(salva(b, 'JOAO_1'), 'apelido_em_uso'); await erra(salva(b, 'ab'), 'apelido_formato'); await erra(salva(b, 'a b c'), 'apelido_formato'); await erra(salva(b, '<b>oi</b>'), 'apelido_formato');
  await erra(salva(b, 'p0rr4_x'), 'apelido_barrado'); await erra(salva(b, 'Admin'), 'apelido_barrado');
  await salva(a, 'Outro'); await erra(salva(a, 'Mais_um'), 'apelido_cedo'); await salva(a, 'Outro'); assert.equal((await perfil(a)).peca, 'q');
  await assert.rejects(como('anon', '', `select public.salva_perfil('Fulano', 'p')`), /permission denied/);
});

test('o aplicativo não escreve em perfil nem em partida, e só vê o que é dele', async () => {
  const a = await pessoa('Ana'), b = await pessoa('Bia'), c = await pessoa('Caco'), g = await abre(a, b);
  for (const sql of [`update public.perfis set nota = 3000`, `insert into public.partidas (brancas) values ('${a}')`, `update public.partidas set vencedor = 'w'`, `delete from public.partidas`,
    `select * from public.apelidos_barrados`, `select * from public.denuncias`, `select trocou from public.perfis`, `select * from auth.users`,
    `select public.srv_fecha('${g.id}', 'w', 'mate')`, `select public.srv_lance('${a}', '${g.id}', 0, '', true, 'w', 'mate')`, `select public.srv_atual('${b}')`])
    for (const papel of ['authenticated', 'anon']) await assert.rejects(como(papel, a, sql), /permission denied/, papel + ': ' + sql);
  assert.equal((await como('authenticated', a, 'select * from public.partidas')).length, 1);
  assert.equal((await como('authenticated', c, 'select * from public.partidas')).length, 0);
  await assert.rejects(como('anon', '', 'select * from public.partidas'), /permission denied/);
  await erra(trata({ acao: 'le', id: g.id }, c, db), 'nao_achei'); await erra(trata({ acao: 'desiste', id: g.id }, c, db), 'nao_achei');
  await como('authenticated', a, `insert into public.guardadas (id, dados) values ('p1', '{"n":4}')`);
  assert.equal((await como('authenticated', b, 'select * from public.guardadas')).length, 0);
  await assert.rejects(como('authenticated', b, `insert into public.guardadas (dono, id, dados) values ('${a}', 'p2', '{}')`), /row-level security/);
  await assert.rejects(como('authenticated', a, `insert into public.guardadas (id, dados) values ('g', to_jsonb(repeat('x', 6000)))`), /check constraint/);
});

test('lance: só na vez, só o que vale, e repetido não atrapalha', async () => {
  const a = await pessoa('Davi'), b = await pessoa('Eva'), g = await abre(a, b), lance = (u, n, l) => trata({ acao: 'lance', id: g.id, n, lance: l }, u, db);
  await erra(lance(g.b, 0, L('e7e5')), 'nao_e_sua_vez'); await erra(lance(g.w, 0, L('e2e5')), 'lance'); await erra(lance(g.w, 0, 'zzzzzz'), 'lance'); await erra(lance(g.w, 0, L('e7e5')), 'lance');
  assert.equal((await lance(g.w, 0, L('e2e4'))).partida.n, 1);
  const r = await lance(g.w, 0, L('e2e4')); assert.equal(r.partida.n, 1); assert.equal(r.partida.lances, L('e2e4'));
  assert.equal(await db.rpc('srv_lance', { p_uid: g.b, p_id: g.id, p_n: 0, p_lances: 'x', p_fim: false, p_vencedor: null, p_motivo: null }), false);
});

test('mate fecha a partida e mexe na nota dos dois', async () => {
  const a = await pessoa('Fabi'), b = await pessoa('Gil'), g = await mata(a, b);
  assert.deepEqual([g.estado, g.vencedor, g.motivo, g.vale, g.muda_w, g.muda_b], ['fim', 'b', 'mate', true, -20, 20]);
  const w = await perfil(g.brancas), p = await perfil(g.pretas);
  assert.deepEqual([w.nota, w.partidas, w.derrotas, p.nota, p.vitorias], [980, 1, 1, 1020, 1]);
  assert.equal((await trata({ acao: 'desiste', id: g.id }, g.brancas, db)).partida.motivo, 'mate');
});

test('a mesma dupla vale três vezes por dia', async () => {
  const a = await pessoa('Hugo'), b = await pessoa('Iara'); const v = []; for (let i = 0; i < 4; i++) v.push((await mata(a, b)).vale);
  assert.deepEqual(v, [true, true, true, false]); assert.equal((await perfil(a)).partidas, 3);
});

test('desistência, empate combinado e partida anulada', async () => {
  const a = await pessoa('Joca'), b = await pessoa('Kika'); let g = await abre(a, b);
  let r = (await trata({ acao: 'desiste', id: g.id }, g.w, db)).partida; assert.deepEqual([r.motivo, r.vale, r.vencedor], ['anulada', false, null]);
  g = await abre(a, b); await joga(g, ['e2e4', 'e7e5']);
  r = (await trata({ acao: 'empate', id: g.id }, g.b, db)).partida; assert.deepEqual([r.estado, r.empate], ['jogando', 'b']);
  assert.equal((await trata({ acao: 'empate', id: g.id }, g.b, db)).partida.estado, 'jogando');
  assert.equal((await joga(g, ['g1f3'], 2)).empate, null);
  await trata({ acao: 'empate', id: g.id }, g.w, db); r = (await trata({ acao: 'empate', id: g.id }, g.b, db)).partida; assert.deepEqual([r.motivo, r.vencedor, r.vale, r.muda_w], ['acordo', null, true, 0]);
  g = await abre(a, b); await joga(g, ['e2e4', 'e7e5']); r = (await trata({ acao: 'desiste', id: g.id }, g.w, db)).partida; assert.deepEqual([r.motivo, r.vencedor], ['desistencia', 'b']);
});

test('relógio é o do servidor', async () => {
  const a = await pessoa('Lia'), b = await pessoa('Max'), g = await abre(a, b), volta = s => pg.query(`update public.partidas set desde = desde - make_interval(secs => $2) where id = $1`, [g.id, s]);
  await joga(g, ['e2e4', 'e7e5']); await volta(10); let r = await joga(g, ['g1f3'], 2);
  assert.ok(r.tempo_w > 594000 && r.tempo_w < 596000, 'gastou 10 s, ganhou 5: ' + r.tempo_w); assert.equal(r.tempo_b, 600000);
  assert.equal((await trata({ acao: 'tempo', id: g.id }, g.w, db)).partida.estado, 'jogando', 'dizer que acabou não acaba');
  await volta(700); r = (await trata({ acao: 'lance', id: g.id, n: 3, lance: L('b8c6') }, g.b, db)).partida;
  assert.deepEqual([r.estado, r.vencedor, r.motivo, r.n, r.tempo_b], ['fim', 'w', 'tempo', 3, 0]);
  const h = await abre(a, b); await joga(h, ['e2e4', 'e7e5']); await pg.query(`update public.partidas set desde = desde - interval '60 days' where id = $1`, [h.id]);
  assert.equal((await trata({ acao: 'tempo', id: h.id }, h.b, db)).partida.motivo, 'tempo', 'partida esquecida por meses também fecha');
});

test('procurar adversário junta duas pessoas, uma vez só', async () => {
  const a = await pessoa('Nina'), b = await pessoa('Otto'), c = await pessoa('Paz'), p = u => trata({ acao: 'procura' }, u, db);
  const e = (await p(a)).partida; assert.equal(e.estado, 'espera'); assert.equal((await p(a)).partida.id, e.id);
  const g = (await p(b)).partida; assert.deepEqual([g.id, g.estado], [e.id, 'jogando']); assert.deepEqual([g.brancas, g.pretas].sort(), [a, b].sort());
  assert.equal((await p(a)).partida.id, g.id); assert.equal((await trata({ acao: 'atual' }, b, db)).partida.id, g.id);
  assert.equal((await p(c)).partida.estado, 'espera'); await pg.query(`update public.partidas set desde = desde - interval '1 minute' where estado = 'espera'`);
  const d = await pessoa('Quim'); assert.equal((await p(d)).partida.estado, 'espera', 'quem parou de esperar não é chamado');
  await trata({ acao: 'cancela' }, d, db); assert.equal((await trata({ acao: 'atual' }, d, db)).partida, null);
  await erra(trata({ acao: 'convida', codigo: 'abcdef' }, a, db), 'ja_jogando'); await erra(p(await pessoa()), 'sem_perfil');
});

test('convite: terceiro não entra, código errado avisa', async () => {
  const [a, b, c] = [await pessoa('Rui'), await pessoa('Sol'), await pessoa('Teo')], codigo = 'convite1';
  await trata({ acao: 'convida', codigo }, a, db); assert.equal((await trata({ acao: 'entra', codigo }, a, db)).partida.estado, 'espera');
  await trata({ acao: 'entra', codigo }, b, db); assert.equal((await trata({ acao: 'entra', codigo }, b, db)).partida.estado, 'jogando');
  await erra(trata({ acao: 'entra', codigo }, c, db), 'convite_cheio'); await erra(trata({ acao: 'entra', codigo: 'naoexiste' }, c, db), 'convite_nao_existe'); await erra(trata({ acao: 'entra', codigo: "x' or 1" }, c, db), 'codigo');
});

test('ranking aparece depois de cinco partidas e é público', async () => {
  const eu = await pessoa('Campea'); for (let i = 0; i < 5; i++) { const g = await abre(eu, await pessoa('Rival' + i)); await joga(g, ['e2e4', 'e7e5']); await trata({ acao: 'desiste', id: g.id }, g.w === eu ? g.b : g.w, db); }
  const r = await como('anon', '', 'select * from public.ranking order by lugar'); assert.equal(r[0].apelido, 'Campea'); assert.equal(+r[0].lugar, 1); assert.ok(r[0].nota > 1070); assert.ok(r.every(x => x.partidas >= 5));
  assert.deepEqual(Object.keys(r[0]), ['id', 'apelido', 'peca', 'nota', 'partidas', 'vitorias', 'empates', 'derrotas', 'lugar']);
});

test('apagar a conta leva tudo, e o adversário vence a partida que ficou no meio', async () => {
  const a = await pessoa('Ugo'), b = await pessoa('Vera'), g = await abre(a, b); await joga(g, ['e2e4', 'e7e5']);
  await como('authenticated', a, `insert into public.guardadas (id, dados) values ('p1', '{}')`); await como('authenticated', b, 'select public.denuncia_apelido($1)', [a]);
  await como('authenticated', a, 'select public.apaga_conta()');
  assert.equal(await perfil(a), undefined); assert.equal((await pg.query('select 1 from auth.users where id = $1', [a])).rows.length, 0);
  assert.equal((await pg.query('select 1 from public.guardadas where dono = $1', [a])).rows.length, 0); assert.equal((await pg.query('select 1 from public.denuncias where alvo = $1', [a])).rows.length, 0);
  assert.equal((await perfil(b)).vitorias, 1); assert.equal((await como('authenticated', b, 'select * from public.partidas')).length, 1);
});

test('fim de partida: afogado, repetição e só o rei', () => {
  const vai = t => refaz(t.split(' ').map(x => L(x)).join(''));
  assert.equal(acabou(vai('e2e3 a7a5 d1h5 a8a6 h5a5 h7h5 h2h4 a6h6 a5c7 f7f6 c7d7 e8f7 d7b7 d8d3 b7b8 d3h7 b8c8 f7g6 c8e6')).motivo, 'afogado');
  assert.equal(acabou(vai('g1f3 g8f6 f3g1 f6g8 g1f3 g8f6 f3g1 f6g8')).motivo, 'repeticao');
  assert.equal(acabou(vai('e2e4 e7e5')), null); assert.equal(refaz('abc'), null); assert.equal(refaz('ab'), null);
  const bd = Array(64).fill(null); bd[0] = 'bk'; bd[60] = 'wk'; bd[50] = 'wq'; assert.equal(soRei(bd), 'b');
});
