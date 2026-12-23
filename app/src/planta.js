// Espada-de-são-jorge (bispo): vaso, copa e cinco folhas de três ossos, e o que ela faz parada.
import { Molde, mistura, rampa } from './boneco.js';
import { sorteio } from './onca.js';

const ossos = { vaso: null, copa: 'vaso' }; for (let f = 1; f <= 5; f++) { ossos[`f${f}a`] = 'copa'; ossos[`f${f}b`] = `f${f}a`; ossos[`f${f}c`] = `f${f}b`; }
export const PLANTA = new Molde({ ossos, rabo: [], soltas: [] });
export const DE_PE = PLANTA.pose();
const I = PLANTA.i, { sin, cos, abs, max, min, PI, sign } = Math, RAD = PI / 180, FUNDO = .125;
// para que lado cada folha cai (graus, 0 = frente)
export const LADO = [4, 138, -88, 42, -156];

// dobra a folha f (0 a 4): fora = para fora do vaso, lado = para o lado, em graus na ponta; a base dobra menos que a ponta
export function dobra(a, f, fora, lado = 0, peso = [.42, .74, 1]) {
  const r = LADO[f] * RAD; [...'abc'].forEach((s, k) => { const i = I[`f${f + 1}${s}`]; a[i] += (fora * cos(r) - lado * sin(r)) * peso[k]; a[i + 2] -= (fora * sin(r) + lado * cos(r)) * peso[k]; });
}
export const todas = (a, fn) => { for (let f = 0; f < 5; f++) { const q = fn(f); Array.isArray(q) ? dobra(a, f, ...q) : dobra(a, f, q); } };
// gira a copa inteira em volta do vaso
export function giraCopa(a, y) { for (const n of PLANTA.ossos) if (n !== 'vaso') a[I[n] + 1] += y; }
// tomba vaso e folhas na quina do fundo: x para a frente, z para o lado; mole = quanto as folhas ficam para trás
export function tomba(a, x, z, mole = 0) {
  for (const n of PLANTA.ossos) { a[I[n]] += x; a[I[n] + 2] += z; }
  if (mole) todas(a, f => { const r = LADO[f] * RAD; return [-(x * cos(r) - z * sin(r)) * mole, (x * sin(r) + z * cos(r)) * mole]; });
  a[0] -= sign(z) * FUNDO * (1 - cos(z * RAD)); a[2] += sign(x) * FUNDO * (1 - cos(x * RAD)); a[1] += FUNDO * (abs(sin(z * RAD)) + abs(sin(x * RAD)));
}
// joga todas as folhas para um lado do mundo da peça: x para a frente, z para o lado
export const venta = (a, x, z) => todas(a, f => { const r = LADO[f] * RAD; return [x * cos(r) - z * sin(r), -x * sin(r) - z * cos(r)]; });

/* mesma combinação das outras paradas: e = memória, olhar = giro em graus ou null, est = calma | escolhida | venceu | perdeu */
export function paradaPlanta(e, t, dt, i, olhar, est) {
  e.v ??= new Float32Array(DE_PE); e.alvo ??= new Float32Array(PLANTA.n);
  const s = t / 1000 + i * 2.1, a = e.alvo, D = 7.2, u = s % D, sorte = sorteio(Math.floor(s / D), i), livre = est === 'calma' && olhar === null; a.set(DE_PE);
  // sempre: uma brisa leve passa pelas folhas, uma depois da outra
  todas(a, f => [1.6 * sin(s * 1.5 + f * 1.3), 1.4 * sin(s * 1.1 + f * 2)]);
  if (est === 'perdeu') todas(a, f => [62 + 6 * f % 9 + 3 * sin(s * 1.2 + f), 0]);
  else if (est === 'venceu') { const g = 13 * sin(s * 6); tomba(a, 0, g * .5, .5); todas(a, f => [10 + 12 * sin(s * 12 + f), g]); }
  else if (est === 'escolhida') { todas(a, f => f ? -5 + 3 * sin(s * 7 + f) : 0); dobra(a, 0, 15 * sin(s * 5.2), 0); if (olhar !== null) giraCopa(a, max(-50, min(50, olhar)) * .5); }   // folhas juntas e a maior em guarda
  else if (olhar !== null) { const r = olhar * RAD; venta(a, 13 * cos(r), -13 * sin(r)); }                                                   // inclina para ver o lance
  else if (sorte < .30) { const f = rampa(u, .6, 1.3) * (1 - rampa(u, 3.4, 4.4)); venta(a, 5 * f * sin(u * 5.5), f * (12 + 6 * sin(u * 7))); }      // rajada de vento
  else if (sorte < .52) { const f = rampa(u, .6, 1.7) * (1 - rampa(u, 2.7, 3.1)), b = rampa(u, 2.8, 3.0) * (1 - rampa(u, 3.1, 4.0)); todas(a, k => 24 * f - 7 * b * sin((u - 2.8) * 22) + (k ? 0 : -9 * f)); }   // abre, se espreguiça e fecha
  else if (sorte < .74) { const f = rampa(u, .7, 1.1) * (1 - rampa(u, 2.8, 3.3)), k = 1 + Math.floor(sorte * 50) % 4; dobra(a, k, f * (-7 + 9 * sin(u * 16)), 0, [.1, .5, 1.2]); dobra(a, 0, f * 4 * sin(u * 16 + 1), 0, [0, .4, 1]); }   // uma folha cutuca a do lado
  else if (sorte < .86) { const f = rampa(u, .6, .7) * Math.exp(-max(0, u - .7) * 1.6); todas(a, k => [f * 10 * sin((u - .6) * 19 + k), 0]); }          // arrepio
  if (!livre && est === 'calma') a[I.copa + 1] += 0;
  mistura(e.v, e.v, a, 1 - Math.exp(-dt * 11)); return e.v;
}
