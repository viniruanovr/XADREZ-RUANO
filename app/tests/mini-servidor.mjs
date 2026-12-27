// Servidor de brinquedo para testar conta e ranking no navegador: node tests/mini-servidor.mjs 8120
// Usa o mesmo banco e as mesmas regras do servidor de verdade; só o login é de mentira (o uid vem no pedido).
import { createServer } from 'node:http';
import { abreBanco } from './banco.js';
import { Erro, trata } from '../supabase/functions/jogo/regras.js';

const { pg, como, db, pessoa } = await abreBanco();
const COLUNAS = 'id,apelido,peca,nota,partidas,vitorias,empates,derrotas';
const FAZ = {
  novo: () => pessoa(),
  jogo: (u, p) => trata(p, u, db),
  rpc: (u, { nome, valores = {} }) => { const k = Object.keys(valores); return como('authenticated', u, `select public.${nome}(${k.map((n, i) => `${n} => $${i + 1}`)})`, Object.values(valores)).then(() => null); },
  perfil: async (u, id) => (await como('authenticated', u, `select ${COLUNAS} from public.perfis where id = $1`, [id]))[0] || null,
  ranking: u => como(u ? 'authenticated' : 'anon', u, 'select * from public.ranking order by lugar, apelido limit 100').then(l => l.map(p => ({ ...p, lugar: +p.lugar }))),
  partida: async (u, id) => (await como('authenticated', u, 'select * from public.partidas where id = $1', [id]))[0] || null,
  guardadas: u => como('authenticated', u, 'select id, dados from public.guardadas'),
  guarda: async (u, l) => { for (const p of l) await como('authenticated', u, 'insert into public.guardadas (id, dados) values ($1, $2) on conflict (dono, id) do update set dados = excluded.dados', [String(p.id), p]); return null; },
  esquece: u => como('authenticated', u, 'delete from public.guardadas').then(() => null),
  sql: (u, q) => pg.query(q).then(r => r.rows) // só para o roteiro do teste preparar a cena
};
createServer(async (req, res) => {
  const cab = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': '*', 'Content-Type': 'application/json' };
  if (req.method === 'OPTIONS') return res.writeHead(200, cab).end();
  let t = ''; for await (const x of req) t += x;
  try { const { u, faz, v } = JSON.parse(t); const r = await FAZ[faz](u, v) ?? null; res.writeHead(200, cab).end(JSON.stringify({ r })); }
  catch (e) { const nosso = e instanceof Erro || e.code === 'P0001'; if (!nosso) console.error(e); res.writeHead(200, cab).end(JSON.stringify({ erro: e.message, doServidor: nosso })); }
}).listen(+process.argv[2] || 8120);
