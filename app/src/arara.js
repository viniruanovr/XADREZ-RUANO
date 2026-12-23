// Arara-azul (rei): corpo, cabeça com a coroa solta, pés, cauda e dois pares de asas: as fechadas da escultura e as abertas.
import { Molde, mistura, rampa } from './boneco.js';
import { sorteio, pisca } from './onca.js';

const lados = ['E', 'D'], ossos = { corpo: null, cabeca: 'corpo', peE: 'corpo', peD: 'corpo', fechadaE: 'corpo', fechadaD: 'corpo' }, ordem = {};
for (const l of lados) { ossos['ombro' + l] = 'corpo'; ossos['punho' + l] = 'ombro' + l; ossos['ponta' + l] = 'punho' + l; for (const n of ['ombro', 'punho', 'ponta']) ordem[n + l] = 'ZXY'; }
Object.assign(ossos, { rabo1: 'corpo', rabo2: 'rabo1', rabo3: 'rabo2' });
export const ARARA = new Molde({
  ossos, ordem, rabo: ['rabo1', 'rabo2', 'rabo3'], ponta: [-.009, -.12, -.055], repouso: [[188, -63], [190, -65], [189, -65]],
  soltas: ['corpo', 'cabeca'], crescem: ['fechadaE', 'fechadaD', 'ombroE', 'ombroD']
});
export const POUSADA = ARARA.pose({ peE: 0, peD: 0, 'ombroE*': 0, 'ombroD*': 0 });
const I = ARARA.i, { sin, cos, abs, max, min, PI, exp, floor } = Math;

/* abre as asas: abre = 0 (fechadas) a 1 (abertas); sobe = graus acima da horizontal; incl = 0 plana como no voo, -90 de frente, com as penas para baixo;
   ponta = quanto a ponta fica para trás do ombro na batida; recolhe = graus que a asa dobra para trás */
export function asas(a, abre, sobe = 0, incl = 0, ponta = 0, recolhe = 0, so = null) {
  const c = min(1, max(0, abre)), volta = 1 - c;
  lados.forEach((l, k) => {
    if (so !== null && so !== k) return; const s = k ? -1 : 1, f = I['fechada' + l], dobra = recolhe + 62 * volta;
    a[I[`ombro${l}*`]] = c < .03 ? 0 : .42 + .58 * rampa(c, 0, .8); a[I[`fechada${l}*`]] = c < .03 ? 1 : max(0, 1 - 1.5 * c); a[f + 2] += s * 46 * c;
    const [o, p, q] = ['ombro', 'punho', 'ponta'].map(n => I[n + l]);
    for (const [i, v, z] of [[o, -.34 * dobra, sobe], [p, .60 * dobra, sobe + ponta * .55], [q, 1.18 * dobra, sobe + ponta * 1.25]]) { a[i] = incl; a[i + 1] = s * v; a[i + 2] = s * z; }
  });
}
// levanta um pouco as asas fechadas do corpo
export const entreabre = (a, g, so = null) => lados.forEach((l, k) => { if (so === null || so === k) { a[I['fechada' + l] + 2] += (k ? -1 : 1) * g; a[I['fechada' + l]] -= g * .3; } });
// inclina o corpo: x para a frente, z para o lado; os pés ficam no galho
export function inclina(a, x, z = 0, cabeca = .35) {
  for (const n of ['corpo', 'fechadaE', 'fechadaD']) { a[I[n]] += x; a[I[n] + 2] += z; } a[I.cabeca] += x * cabeca; a[I.cabeca + 2] += z * cabeca;
  for (const n of ARARA.rabo) a[I[n] + 1] += x * .8;
}
export const cabeca = (a, x, y = 0, z = 0) => { a[I.cabeca] += x; a[I.cabeca + 1] += y; a[I.cabeca + 2] += z; };
// pés recolhidos no voo
export const pes = (a, g) => { a[I.peE] += g; a[I.peD] += g; };

// passarinho não vira a cabeça devagar: pula de um olhar para o outro
const olhares = (s, i) => { const k = floor(s / 1.7), u = rampa(s - k * 1.7, 0, .13), g = n => n % 3 === 2 ? 0 : -46 + 92 * sorteio(n * 7 + 3, i), w = n => -8 + 16 * sorteio(n * 5 + 1, i + 4); return [g(k - 1) + (g(k) - g(k - 1)) * u, w(k - 1) + (w(k) - w(k - 1)) * u]; };

/* mesma combinação das outras paradas: e = memória, olhar = giro em graus ou null, est = calma | escolhida | venceu | perdeu | xeque */
export function paradaArara(e, t, dt, i, olhar, est) {
  e.v ??= new Float32Array(POUSADA); e.alvo ??= new Float32Array(ARARA.n);
  const s = t / 1000 + i * 2.7, a = e.alvo, D = 7.6, u = s % D, sorte = sorteio(floor(s / D), i); a.set(POUSADA); let rapido = 13; e.olho = pisca(s, i);
  const resp = sin(s * 1.9); inclina(a, .7 * resp, 0, .2); entreabre(a, .8 + .8 * resp);
  if (est === 'perdeu') { inclina(a, 9, 0, 0); cabeca(a, 40, 6 * sin(s * .8), 5); entreabre(a, 13); e.olho = max(e.olho, .55); }
  else if (est === 'venceu') { const b = sin(s * 9); asas(a, 1, 18 + 32 * b, -52, -14 * cos(s * 9)); inclina(a, -7, 6 * sin(s * 4.5)); cabeca(a, -9 + 6 * b, 0, 8 * sin(s * 4.5)); rapido = 22; }
  else if (est === 'xeque') {
    // arrepiada: recua, asas meio abertas, cabeça indo de um lado para o outro
    const f = .5 + .5 * sin(s * 1.3), tr = sin(s * 31); inclina(a, -7 + tr * .7, 2 * sin(s * 3.1)); cabeca(a, 7, 34 * sin(s * 3.1) + tr, 0); asas(a, .62 + .10 * f, 24 + 7 * f + tr * 2, -58, 8, 34); e.olho = 0; rapido = 20;
  }
  else if (est === 'escolhida') { const k = max(0, sin(s * 5)); inclina(a, -4, 0); asas(a, .80, 6 + 13 * k, -62, 6 * cos(s * 5), 20); cabeca(a, -4 + 6 * k, olhar === null ? 0 : max(-62, min(62, olhar)), 0); }
  else if (olhar !== null && est !== 'empate') cabeca(a, 4, max(-62, min(62, olhar)), 7 * (sorte < .5 ? 1 : -1));
  else {
    const [g, w] = olhares(s, i); let q = 1;
    if (sorte < .26 || est === 'empate') { // arruma as penas da asa com o bico
      const f = rampa(u, 1, 1.4) * (1 - rampa(u, 3.9, 4.3)), l = floor(sorte * 100) % 2, m = l ? -1 : 1; q = 1 - f; cabeca(a, f * (15 + 5 * sin(u * 17)), m * f * (58 + 4 * sin(u * 8.5)), m * f * -12); entreabre(a, f * 8, l); inclina(a, 0, -m * 4 * f); e.olho = max(e.olho, f * .7);
    } else if (sorte < .46) { // estica uma asa, depois a outra
      for (const l of [0, 1]) { const f = rampa(u, 1 + l * 1.7, 1.5 + l * 1.7) * (1 - rampa(u, 2.2 + l * 1.7, 2.65 + l * 1.7)); if (f > .001) { asas(a, f, -14 + 12 * f, -48, -8, 16 * (1 - f), l); inclina(a, 0, (l ? -1 : 1) * 5 * f); q -= f; } } q = max(0, q);
    } else if (sorte < .62) { // sacode as penas do corpo todo
      const f = rampa(u, 1, 1.15) * (1 - rampa(u, 1.8, 2.2)), z = sin(u * 42); inclina(a, 0, 3.4 * f * z); cabeca(a, 0, 15 * f * z, 0); entreabre(a, f * (9 + 4 * z)); q = 1 - f; if (f > .1) rapido = 40;
    } else if (sorte < .76) { // dança: sobe e desce no galho
      const f = rampa(u, 1, 1.3) * (1 - rampa(u, 4, 4.5)), z = sin(u * 7.4); a[I['corpo@'] + 1] -= .018 * f * (1 + z); inclina(a, 0, 6 * f * sin(u * 3.7)); cabeca(a, -9 * f * z, 0, 11 * f * sin(u * 3.7)); entreabre(a, 6 * f * (1 + z)); q = 1 - f;
    }
    cabeca(a, w * q * .5, g * q, w * q);
  }
  mistura(e.v, e.v, a, 1 - exp(-dt * rapido));
  // tamanho e pés não podem ficar no meio do caminho por muito tempo
  return e.v;
}
