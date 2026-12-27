// O que o servidor faz com cada pedido do jogo. Sem nada de Supabase aqui, para poder ser testado sozinho.
//   db.rpc(nome, valores) chama uma função do banco; db.partida(id) lê a partida
import { initialState, applyMove, legalMoves, inCheck, posKey, insufficient, opp } from './engine.js';

const L64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
export class Erro extends Error { }

// refaz a partida lance a lance, conferindo todos; null se algum não vale
export function refaz(lances) {
  if (typeof lances !== 'string' || lances.length % 3) return null;
  let st = initialState(); const keys = [posKey(st)];
  for (let i = 0; i < lances.length; i += 3) {
    const f = L64.indexOf(lances[i]), t = L64.indexOf(lances[i + 1]), pr = lances[i + 2] === '.' ? '' : lances[i + 2];
    const m = legalMoves(st).find(x => x.from === f && x.to === t && (x.promo || '') === pr); if (!m) return null;
    st = applyMove(st, m); keys.push(posKey(st));
  }
  return { st, keys };
}
export function acabou({ st, keys }) {
  if (!legalMoves(st).length) return inCheck(st) ? { vencedor: opp(st.turn), motivo: 'mate' } : { vencedor: null, motivo: 'afogado' };
  if (st.half >= 100) return { vencedor: null, motivo: '50lances' };
  if (keys.filter(k => k === keys.at(-1)).length >= 3) return { vencedor: null, motivo: 'repeticao' };
  if (insufficient(st.bd)) return { vencedor: null, motivo: 'material' };
  return null;
}
// lados que só têm o rei: não vencem quando o tempo do outro acaba
export const soRei = bd => ['w', 'b'].filter(c => bd.filter(p => p && p[0] === c).length === 1).join('');

const CODIGO = /^[a-z0-9]{6,12}$/, UUID = /^[0-9a-f-]{36}$/;
const pede = (ok, erro) => { if (!ok) throw new Erro(erro); };

export async function trata(p, uid, db) {
  pede(uid, 'sem_conta'); pede(p && typeof p === 'object', 'pedido');
  const devolve = async id => { const g = await db.partida(id); pede(g && (g.brancas === uid || g.pretas === uid), 'nao_achei'); return { partida: g, agora: new Date().toISOString() }; };
  if (p.acao === 'procura') return devolve(await db.rpc('srv_procura', { p_uid: uid }));
  if (p.acao === 'atual') { const id = await db.rpc('srv_atual', { p_uid: uid }); return id ? devolve(id) : { partida: null }; }
  if (p.acao === 'cancela') { await db.rpc('srv_cancela', { p_uid: uid }); return { partida: null }; }
  if (p.acao === 'convida' || p.acao === 'entra') { pede(CODIGO.test(p.codigo), 'codigo'); return devolve(await db.rpc('srv_' + p.acao, { p_uid: uid, p_codigo: p.codigo })); }

  pede(typeof p.id === 'string' && UUID.test(p.id), 'pedido');
  const { partida: g } = await devolve(p.id);
  if (p.acao === 'le' || g.estado !== 'jogando') return devolve(p.id);
  if (p.acao === 'desiste') await db.rpc('srv_desiste', { p_uid: uid, p_id: g.id });
  else if (p.acao === 'empate') await db.rpc('srv_empate', { p_uid: uid, p_id: g.id });
  else if (p.acao === 'tempo') await db.rpc('srv_tempo', { p_id: g.id, p_so: soRei(refaz(g.lances).st.bd) });
  else if (p.acao === 'lance') {
    pede(typeof p.lance === 'string' && p.lance.length === 3, 'lance');
    if (p.n === g.n) {                               // n diferente: o aparelho está atrasado e só recebe a partida de agora
      pede((g.n % 2 ? g.pretas : g.brancas) === uid, 'nao_e_sua_vez');
      const lances = g.lances + p.lance, r = refaz(lances); pede(r, 'lance');
      const fim = acabou(r);
      const ok = await db.rpc('srv_lance', { p_uid: uid, p_id: g.id, p_n: g.n, p_lances: lances, p_fim: !!fim, p_vencedor: fim?.vencedor ?? null, p_motivo: fim?.motivo ?? null });
      if (!ok) await db.rpc('srv_tempo', { p_id: g.id, p_so: soRei(refaz(g.lances).st.bd) });   // recusou: ou o tempo acabou, ou outro lance chegou antes
    }
  } else throw new Erro('pedido');
  return devolve(p.id);
}
