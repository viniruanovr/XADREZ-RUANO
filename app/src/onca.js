// Onça (rainha): ossos e poses.
import { Molde, mistura, roteiro, trilho, rampa, arco, tranco, espelho } from './boneco.js';

export const ONCA = new Molde({
  ossos: { quadril: null, peito: 'quadril', cabeca: 'peito', orelhaE: 'cabeca', orelhaD: 'cabeca', bracoE: 'peito', maoE: 'bracoE', bracoD: 'peito', maoD: 'bracoD',
    coxaE: 'quadril', peE: 'coxaE', coxaD: 'quadril', peD: 'coxaD', rabo1: 'quadril', rabo2: 'rabo1', rabo3: 'rabo2', rabo4: 'rabo3' },
  rabo: ['rabo1', 'rabo2', 'rabo3', 'rabo4'], ponta: [.048, .001, .102]
});
// braço: negativo joga a pata para a frente, positivo para trás
export const POSES = {
  sentada: {},
  agacha: { quadril: 14, peito: 30, cabeca: -4, bracoE: -32, maoE: 20, bracoD: -32, maoD: 20, coxaE: 0, coxaD: 0, orelhaE: -18, orelhaD: -18, rabo: [[-160, -20], [-170, 10], [-180, 25], [-180, 45]] },
  salto: { quadril: 52, peito: 66, cabeca: 6, bracoE: -68, maoE: -78, bracoD: -58, maoD: -70, coxaE: 88, peE: 100, coxaD: 78, peD: 92, rabo: [[-180, -5], [-180, 15], [-180, 25], [-180, 30]] },
  estica: { quadril: 60, peito: 74, cabeca: 8, bracoE: -62, maoE: -72, bracoD: -46, maoD: -58, coxaE: 96, peE: 112, coxaD: 82, peD: 98, rabo: [[-180, 10], [-180, 5], [-180, 15], [-180, 30]] },
  junta: { quadril: 78, peito: 92, cabeca: 10, bracoE: 40, maoE: 62, bracoD: 26, maoD: 52, coxaE: 18, peE: 10, coxaD: 4, peD: 0, rabo: [[-180, 25], [-180, 35], [-180, 30], [-180, 10]] },
  freia: { quadril: 22, peito: 30, cabeca: 0, bracoE: -42, maoE: -48, bracoD: -36, maoD: -44, coxaE: -14, peE: -8, coxaD: -18, peD: -10, rabo: [[-180, 20], [-180, 45], [-180, 65], [-180, 75]] },
  passoA: { quadril: 66, peito: 72, cabeca: 4, bracoE: -28, maoE: -20, bracoD: 22, maoD: 34, coxaE: 60, peE: 70, coxaD: 24, peD: 24, rabo: [[-180, -30], [-180, 0], [-180, 25], [-180, 55]] },
  rasteja: { quadril: 84, peito: 92, cabeca: 4, bracoE: -84, maoE: 34, bracoD: -30, maoD: 84, coxaE: 34, peE: 40, coxaD: 8, peD: 14, orelhaE: -24, orelhaD: -24, rabo: [[-180, -5], [-180, -5], [-180, 0], [-180, 18]] },
  pousa: { quadril: 74, peito: 88, cabeca: 6, bracoE: -26, maoE: -16, bracoD: -14, maoD: -4, coxaE: 64, peE: 76, coxaD: 52, peD: 62, orelhaE: -10, orelhaD: -10, rabo: [[-180, 20], [-180, 40], [-180, 45], [-180, 40]] },
  empurra: { quadril: 40, peito: 56, cabeca: 2, bracoE: -40, maoE: 30, bracoD: -26, maoD: 44, coxaE: 60, peE: 74, coxaD: 50, peD: 62, rabo: [[-180, -20], [-180, 5], [-180, 20], [-180, 35]] },
  espreguica: { quadril: 58, peito: 84, cabeca: -14, bracoE: -58, maoE: -76, bracoD: -58, maoD: -76, coxaE: 22, peE: 8, coxaD: 22, peD: 8, orelhaE: -14, orelhaD: -14, rabo: [[-180, 30], [-180, 55], [-180, 75], [-180, 60]] },
  patada: { quadril: 34, peito: 44, cabeca: 6, bracoE: -96, maoE: -80, bracoD: -20, maoD: -10, coxaE: 6, peE: 4, coxaD: 6, peD: 4, orelhaE: -20, orelhaD: -20, rabo: [[-180, 10], [-180, 30], [-180, 50], [-180, 60]] },
  ajeita: { quadril: 0, peito: -2, cabeca: [24, -6, 14], bracoE: [-142, 0, 4], maoE: [-176, 0, 10], orelhaE: [34, 0, 12] }
};
POSES.passoB = espelho(POSES.passoA);

// ponto mais baixo de cada pose com a raiz parada; sobe ou desce o corpo para todas pisarem na mesma altura
const PISO = { sentada: .1749, agacha: .1483, salto: .1491, estica: .11, junta: -.0736, freia: .1749, passoA: -.051, passoB: -.051, rasteja: -.0065, pousa: -.0754, empurra: .0712, espreguica: .1238, patada: .0816, ajeita: .1749 };
const CHAO = -PISO.sentada;                                                   // altura do corpo quando ela está no tabuleiro, fora do tronco
const P = Object.fromEntries(Object.entries(POSES).map(([n, d]) => [n, ONCA.pose({ ...d, raiz: [0, PISO.sentada - PISO[n], 0] })]));
export const SENTADA = P.sentada;

// um galope completo: estica no ar, pousa, junta no ar, empurra
const GALOPE = [[0, P.estica], [.3, P.pousa], [.52, P.junta], [.78, P.empurra], [1, P.estica]];
const fora = t => t * (2 - t), dentro = t => t * t;

/* Cenas de movimento. Tempos em segundos no ritmo casual.
   q: x = caminho andado, y = altura, vira = 0 na pose original e 1 na direção do lance, giro = derrapada (graus),
   sai/entra = quanto do tronco velho e do novo está fora do tabuleiro, junto = o tronco vai com ela, esc = achatamento */
export const porte = casas => casas < 2 ? 'curto' : casas < 4 ? 'medio' : 'longo';
// L = distância em linha reta, casas = quantas casas ela anda, v = variação (0 ou 1)
export function cenaOnca(L, casas, v, cap) {
  const k = cap ? .5 : 0, tipo = porte(casas), A = P.agacha, tmp = new Float32Array(ONCA.n);
  let dur, chaves, x, y, vira, giro = () => 0, sai, entra, esc, hit = 0, galope = null, eventos, junto = false;
  // patada antes de subir na casa nova
  const pata = (t0, volta) => cap ? [[t0 + .10, P.patada, fora], [t0 + .17, mistura(new Float32Array(ONCA.n), P.patada, P.freia, 1.25), fora], [t0 + .30, P.freia], [t0 + .42, volta]] : [];
  if (tipo === 'longo') {
    const desliza = v === 1, g1 = desliza ? .66 : .84, fr = desliza ? .92 : .97, pu = fr + .03 + k, no = pu + .14;
    dur = 1.3 + k; hit = fr + .15;
    chaves = [[0, SENTADA], [.11, A], [.16, A], [.23, P.salto, fora], [.35, P.pousa], [g1, P.estica], [g1 + .09, P.freia, fora], [fr, P.freia], ...pata(fr, A), [pu, A], [pu + .07, P.salto, fora], [no, A, dentro],
      ...(desliza ? [[no + .06, SENTADA], [no + .13, P.ajeita], [no + .19, P.ajeita], [dur - .02, SENTADA]] : [[no + .09, SENTADA]])];
    x = trilho([[0, 0], [.15, 0], [.35, 1.15], [g1, L - (desliza ? 2.05 : 1.3)], [fr, L - .82], [pu, L - .82], [no, L], [dur, L]]);
    y = t => t < .35 ? arco(t, .15, .35, 0, CHAO, .2) : t < pu ? CHAO + (galope(t) ? .045 * (1 + Math.cos(4 * Math.PI * galope(t))) * rampa(t, .35, .42) * (1 - rampa(t, g1 - .04, g1 + .03)) : 0) : arco(t, pu, no, CHAO, 0, .13);
    const n = Math.max(1, Math.round((L - 2.4) / 1.5)); galope = t => t > .35 && t < g1 + .05 ? .3 + (n - .3) * Math.min(1, (t - .35) / (g1 - .35)) : 0;
    vira = t => rampa(t, .02, .13) * (1 - rampa(t, pu, no + .02));
    if (desliza) giro = t => -46 * arco(t, g1, fr + .03, 0, 0, 1) + 9 * Math.sin((t - fr) * 30) * rampa(t, fr - .04, fr) * (1 - rampa(t, fr, fr + .1));
    sai = t => 1 - rampa(t, .18, .32); entra = t => rampa(t, pu - .15, pu - .01);
    esc = t => 1 - .10 * rampa(t, .03, .12) * (1 - rampa(t, .15, .19)) + tranco(t, .35, .05) + tranco(t, no, .11);
    eventos = [[.16, 'pulo'], [.35, 'poeira'], [.35, 'passo'], ...Array.from({ length: n }, (_, i) => [.35 + (g1 - .35) * (i + .5) / n, 'passo']), ...(desliza ? [0, 1, 2, 3].map(i => [g1 + .04 + i * .05, 'poeira']) : [[g1 + .06, 'poeira']]), [no, 'pousa']];
  } else if (tipo === 'medio') {
    const bote = v === 1, fr = bote ? .72 : .74, pu = fr + .04 + k, no = pu + (bote ? .19 : .14), falta = bote ? 1 : .82;
    dur = (bote ? 1.14 : 1.1) + k; hit = fr + .15;
    chaves = [[0, SENTADA], [.1, A], [.14, A], [.19, P.salto, fora], [.28, P.pousa], ...(bote ? [[.36, P.rasteja], [.46, espelhoV(P.rasteja)], [.56, P.rasteja], [.62, A], [fr, A]] : [[.38, P.passoA], [.52, P.passoB], [.64, P.passoA], [fr, P.freia, fora]]), ...pata(fr, A), [pu, A],
      [pu + .08, P.salto, fora], [no, A, dentro], [no + .09, SENTADA]];
    x = trilho([[0, 0], [.13, 0], [.28, Math.min(.85, L - falta)], [bote ? .6 : fr, L - falta], [pu, L - falta], [no, L], [dur, L]]);
    y = t => t < .28 ? arco(t, .13, .28, 0, CHAO, .12) : t < pu ? CHAO : arco(t, pu, no, CHAO, 0, bote ? .3 : .13);
    vira = t => rampa(t, .02, .12) * (1 - rampa(t, pu + .02, no + .02));
    // rebola antes do bote
    if (bote) giro = t => 13 * Math.sin((t - .58) * 70) * rampa(t, .58, .62) * (1 - rampa(t, fr - .03, fr));
    sai = t => 1 - rampa(t, .15, .27); entra = t => rampa(t, pu - .15, pu - .01);
    esc = t => 1 - .08 * rampa(t, .03, .1) * (1 - rampa(t, .13, .17)) + tranco(t, .28, .04) + tranco(t, no, bote ? .13 : .1);
    eventos = [[.13, 'pulo'], [.28, 'passo'], [.28, 'poeira'], ...(bote ? [[pu, 'poeira']] : [[.4, 'passo'], [.54, 'passo'], [.66, 'passo']]), [no, 'pousa']];
  } else if (v === 1) {
    // espreguiça e muda de casa num passo só, de tronco para tronco
    const p0 = .4 + k, p1 = p0 + .18; dur = .92 + k; hit = .4 + .15;
    chaves = [[0, SENTADA], [.16, P.espreguica], [.28, P.espreguica], [.38, A], ...pata(.4, A), [p0, A], [p0 + .09, P.passoA, fora], [p1, A], [p1 + .12, SENTADA]];
    x = trilho([[0, 0], [.4, 0], ...(cap ? [[.5, .3], [.7, .3], [.88, .05]] : []), [p0 + .02, 0], [p1, L], [dur, L]]);
    y = t => arco(t, p0, p1, 0, 0, .07);
    vira = t => rampa(t, .02, .12) * (1 - rampa(t, p0 + .06, p1 + .05));
    sai = t => 1 - rampa(t, p0 + .12, p1 + .1); entra = t => rampa(t, p0 - .18, p0);
    esc = t => 1 + tranco(t, p1, .06); eventos = [[p0, 'pulo'], [p1, 'pousa']];
  } else {
    // pulinho levando o tronco junto
    const p0 = .15 + k, p1 = p0 + .3, p2 = p1 + .15; dur = .9 + k; hit = .06 + .15; junto = true;
    chaves = [[0, SENTADA], [.06, A], ...pata(.06, A), [p0, A], [p0 + .12, SENTADA], [p1, SENTADA], [p1 + .06, A], [p1 + .2, SENTADA]];
    x = trilho([[0, 0], [p0, 0], [p1, L * .93], [p2, L], [dur, L]]);
    y = t => t < p1 ? arco(t, p0, p1, 0, 0, .26) : arco(t, p1, p2, 0, 0, .05);
    vira = t => cap ? rampa(t, 0, .1) * (1 - rampa(t, .4, .55)) : 0; sai = () => 1; entra = () => 0;
    esc = t => 1 - .1 * rampa(t, p0 - .11, p0 - .03) * (1 - rampa(t, p0, p0 + .04)) + tranco(t, p1, .13) + tranco(t, p2, .05); eventos = [[p0, 'pulo'], [p1, 'poeira'], [p1, 'pousa']];
  }
  if (cap) eventos.push([hit, 'golpe']);
  eventos.sort((a, b) => a[0] - b[0]);
  const q = { pose: new Float32Array(ONCA.n) };
  return { dur, hit: cap ? hit : 0, junto, eventos, quadro(t) {
    roteiro(q.pose, chaves, t); const f = galope?.(t);
    if (f) mistura(q.pose, q.pose, roteiro(tmp, GALOPE, f % 1), rampa(t, .35, .42) * (1 - rampa(t, chaves[5][0] - .03, chaves[5][0] + .05)));
    q.x = x(t); q.y = y(t); q.vira = vira(t); q.giro = giro(t); q.sai = sai(t); q.entra = entra(t); q.esc = esc(t);
    return q;
  } };
}
function espelhoV(v) { const o = new Float32Array(v), i = ONCA.i; for (const [a, b] of [['bracoE', 'bracoD'], ['maoE', 'maoD'], ['coxaE', 'coxaD'], ['peE', 'peD']]) for (let k = 0; k < 3; k++) { o[i[a] + k] = v[i[b] + k] * (k ? -1 : 1); o[i[b] + k] = v[i[a] + k] * (k ? -1 : 1); } return o; }

// ---------- parada: respira, bate a ponta do rabo, olha em volta, acompanha o lance ----------
const BOCEJO = ONCA.pose({ quadril: -3, peito: -6, cabeca: [-34, 0, 4], orelhaE: -58, orelhaD: -58 });
const ATENTA = ONCA.pose({ quadril: 3, peito: 7, cabeca: -2, orelhaE: 8, orelhaD: 8 }), CAIDA = ONCA.pose({ quadril: 8, peito: 20, cabeca: 52, orelhaE: 26, orelhaD: 26 });
/* e: memória da peça; olhar: giro em graus para onde ela deve olhar (ou null); est: 'calma' | 'escolhida' | 'venceu' | 'perdeu' */
export function paradaOnca(e, t, dt, i, olhar, est) {
  e.v ??= new Float32Array(SENTADA); e.alvo ??= new Float32Array(ONCA.n);
  const s = t / 1000 + i * 1.7, a = e.alvo, I = ONCA.i, ciclo = (s % 17) / 17, boc = est === 'calma' ? rampa(ciclo, .80, .84) * (1 - rampa(ciclo, .88, .93)) : 0;
  mistura(a, SENTADA, est === 'escolhida' ? ATENTA : est === 'perdeu' ? CAIDA : BOCEJO, est === 'calma' ? boc : est === 'venceu' ? .45 : 1);
  a[I.peito] += 1.1 * Math.sin(s * 1.9); a[I.cabeca] -= .8 * Math.sin(s * 1.9 - .5);
  // orelha treme de vez em quando
  const tr = Math.max(0, Math.sin(s * .9 + 2) - .93) * 14; a[I.orelhaE + 2] += tr * 12 * Math.sin(s * 38);
  if (est !== 'perdeu') { const g = olhar ?? 16 * Math.sin(s * .37) * (1 - boc); a[I.cabeca + 1] += g; a[I.orelhaE + 1] += g; a[I.orelhaD + 1] += g; a[I.peito + 1] += g * .3; }
  const bate = Math.max(0, Math.sin(s * .7)) ** 2 * (est === 'escolhida' ? 1.8 : 1); a[I.rabo4 + 1] += 26 * bate * (.5 + .5 * Math.sin(s * 5)); a[I.rabo3 + 1] += 7 * bate * (.5 + .5 * Math.sin(s * 5 - .8));
  mistura(e.v, e.v, a, 1 - Math.exp(-dt * 9)); return e.v;
}
