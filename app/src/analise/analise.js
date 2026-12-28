// Análise da partida: pede ao motor quanto vale cada posição, acha os erros e guarda o resultado neste aparelho.
// Aqui não há nada de tela; quem desenha é tela.js. Pontos ("cp") são centésimos de peão; mate em n meios-lances = 30000 - n.
import { initialState, legalMoves, applyMove, inCheck, sqName } from '../engine.js';
import { abre } from '../historico.js';

export const NOS = 25000, NOS_CONFERE = 160000, MATE = 29000;
// chance de vencer, de 0 a 1. O 560 foi medido: é o que mais concorda com a régua do Stockfish nas mesmas partidas
export const chance = cp => cp >= MATE ? 1 : cp <= -MATE ? 0 : 1 / (1 + Math.exp(-cp / 560));
export const nota = perda => perda >= .3 ? 'feio' : perda >= .2 ? 'erro' : perda >= .1 ? 'vacilo' : '';
export const NOME = { feio: 'Erro feio', erro: 'Erro', vacilo: 'Vacilo', melhor: 'Melhor lance' };
export const uci = ([f, t, p]) => sqName(f) + sqName(t) + (p || '');
export const doUci = u => { const c = s => (8 - s[1]) * 8 + 'abcdefgh'.indexOf(s[0]); return [c(u.slice(0, 2)), c(u.slice(2, 4)), u[4] || '']; };
const igual = (a, b) => !!a && !!b && a[0] === b[0] && a[1] === b[1] && (a[2] || '') === (b[2] || '');

// ---------- conversa com o motor ----------
let w = null, seq = 0; const espera = new Map();
const cai = erro => { for (const [, nao] of espera.values()) nao(Error(erro)); espera.clear(); w?.terminate(); w = null; };
export const para = () => cai('parou');
export function pensa(lances, nos, limpa = false) {
  if (!w) {
    w = new Worker(new URL('./worker.js', import.meta.url), { type: 'module' });
    w.onmessage = ({ data }) => { const p = espera.get(data.id); espera.delete(data.id); if (!p) return; if (data.erro) p[1](Error(data.erro)); else p[0](data); };
    w.onerror = () => cai('motor não abriu');
  }
  return new Promise((sim, nao) => { const id = ++seq; espera.set(id, [sim, nao]); w.postMessage({ id, lances, nos, limpa }); });
}

/* mv = lances [de, para, promoção]; empate = a partida acabou empatada nesta última posição.
   Devolve { cp, melhor }: quanto vale cada posição para quem está na vez (n + 1 posições) e o melhor lance de cada uma. */
export async function analisa(mv, { empate = false, aoAndar = () => { }, motor = pensa } = {}) {
  const n = mv.length, U = mv.map(uci), cp = Array(n + 1), melhor = Array(n + 1).fill(null), ve = async (i, nos, limpa) => { const r = await motor(U.slice(0, i), nos, limpa); cp[i] = r.cp; melhor[i] = doUci(r.linha[0]); };
  let st = initialState(); for (const [f, t, p] of mv) st = applyMove(st, legalMoves(st).find(m => m.from === f && m.to === t && (m.promo || '') === (p || '')));
  let i = n; if (!legalMoves(st).length) cp[i--] = inCheck(st) ? -30000 : 0; else if (empate) cp[i--] = 0;
  // de trás para a frente: o que o motor viu adiante ajuda a julgar o lance anterior
  const total = i + 1; for (let feitas = 0; i >= 0; i--) { await ve(i, NOS, !feitas); aoAndar(++feitas / total * .85); }
  // onde parece haver erro, olha de novo com mais calma antes de acusar alguém
  const suspeitos = mv.map((_, k) => k).filter(k => perdaDe({ cp, melhor }, mv, k) >= .1), de = new Set(suspeitos.flatMap(k => melhor[k + 1] ? [k, k + 1] : [k]));
  let k = 0; for (const p of [...de].sort((a, b) => b - a)) { await ve(p, NOS_CONFERE); aoAndar(.85 + ++k / de.size * .15); }
  return { cp, melhor };
}
// quanto da chance de vencer o lance i jogou fora
export function perdaDe(a, mv, i) { return igual(mv[i], a.melhor[i]) ? 0 : Math.max(0, chance(a.cp[i]) - chance(-a.cp[i + 1])); }
export function julga(a, mv) { return mv.map((m, i) => ({ perda: perdaDe(a, mv, i), nota: igual(m, a.melhor[i]) ? 'melhor' : nota(perdaDe(a, mv, i)) })); }
export const grave = n => n === 'feio' || n === 'erro';
export function resumo(js, lado) {
  const l = js.filter((_, i) => (i % 2 ? 'b' : 'w') === lado), c = n => l.filter(j => j.nota === n).length;
  return { feio: c('feio'), erro: c('erro'), vacilo: c('vacilo'), precisao: l.length ? Math.round(100 * Math.exp(-5 * l.reduce((s, j) => s + j.perda, 0) / l.length)) : null };
}
// em quantos lances sai o mate (positivo: de quem está na vez), ou 0
export const mateEm = cp => Math.abs(cp) < MATE ? 0 : Math.sign(cp) * Math.ceil((30000 - Math.abs(cp)) / 2);

// ---------- guardado neste aparelho ----------
const le = c => { try { const d = JSON.parse(localStorage.getItem(c)); return Array.isArray(d) ? d : []; } catch (e) { return []; } };
const grava = (c, l) => { try { localStorage.setItem(c, JSON.stringify(l)); } catch (e) { } };
const ANALISES = 'xadrezAnalises', DESAFIOS = 'xadrezDesafios';
export const guardada = mv => le(ANALISES).find(x => x.mv === mv);
export function guarda(mv, a) { grava(ANALISES, [{ mv, cp: a.cp, melhor: a.melhor }, ...le(ANALISES).filter(x => x.mv !== mv)].slice(0, 40)); }

// ---------- desafios: os erros de quem joga aqui viram posições para resolver ----------
// { mv: lances até a posição, lado, feito: o lance errado, melhor, cp, ok: resolvido }
export const desafios = () => le(DESAFIOS);
export function criaDesafios(mv, a, lados) {
  const l = desafios(), tem = new Set(l.map(d => d.mv)), M = abre(mv), novos = [];
  julga(a, M).forEach((j, i) => { const lado = i % 2 ? 'b' : 'w', antes = mv.slice(0, i * 3); if (grave(j.nota) && lados.includes(lado) && !tem.has(antes)) novos.push({ mv: antes, lado, feito: M[i], melhor: a.melhor[i], cp: a.cp[i], ok: false }); });
  if (novos.length) grava(DESAFIOS, [...novos, ...l].slice(0, 100)); return novos.length;
}
export const proximo = () => desafios().find(d => !d.ok);
// certo de primeira sai da fila; quem errou ou viu a resposta encontra a posição de novo no fim dela
export function marca(d, ok) { const l = desafios().filter(x => x.mv !== d.mv), novo = { ...d, ok }; if (ok) l.push(novo); else { const i = l.findIndex(x => x.ok); l.splice(i < 0 ? l.length : i, 0, novo); } grava(DESAFIOS, l); }
export const esquece = () => { grava(ANALISES, []); grava(DESAFIOS, []); };

// o lance m resolve o desafio? Vale o melhor lance e qualquer outro quase tão bom
export async function resolve(d, m, motor = pensa) {
  const lance = [m.from, m.to, m.promo || '']; if (igual(lance, d.melhor)) return 'melhor'; if (igual(lance, d.feito)) return 'mesmo';
  const mv = [...abre(d.mv), lance]; let st = initialState(); for (const [f, t, p] of mv) st = applyMove(st, legalMoves(st).find(x => x.from === f && x.to === t && (x.promo || '') === p));
  const cp = legalMoves(st).length ? -(await motor(mv.map(uci), NOS_CONFERE, true)).cp : inCheck(st) ? 30000 : 0;
  return chance(d.cp) - chance(cp) < .06 ? 'serve' : 'nao';
}
