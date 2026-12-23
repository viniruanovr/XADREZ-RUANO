// Filtro de barro (torre): ossos, poses e o que ele faz parado.
import { Molde, mistura, rampa } from './boneco.js';
import { sorteio } from './onca.js';

export const FILTRO = new Molde({ ossos: { baixo: null, cima: 'baixo', tampa: 'cima', torneira: 'baixo', registro: 'torneira' }, rabo: [], soltas: ['cima', 'tampa'] });
export const EM_PE = FILTRO.pose();
const I = FILTRO.i, { sin, cos, abs, max, min, PI, sign } = Math, RAD = PI / 180, PE = .148;

// tomba o filtro inteiro na quina do pé: x para a frente, z para o lado (graus)
export function tomba(a, x, z) {
  for (const n of FILTRO.ossos) { a[I[n]] += x; a[I[n] + 2] += z; }
  a[0] += -sign(z) * PE * (1 - cos(z * RAD)); a[2] += sign(x) * PE * (1 - cos(x * RAD)); a[1] += PE * (abs(sin(z * RAD)) + abs(sin(x * RAD)));
}
// tampa: altura fora do lugar e inclinação
export function tampa(a, y, x = 0, z = 0, frente = 0) { a[I['tampa@'] + 1] += y; a[I['tampa@'] + 2] += frente; a[I.tampa] += x; a[I.tampa + 2] += z; }
export const registro = (a, g) => { a[I.registro + 1] += g; };

/* mesma combinação das outras paradas: e = memória, olhar = giro em graus ou null, est = calma | escolhida | venceu | perdeu; e.gota = 0 a 1, pingo caindo */
export function paradaFiltro(e, t, dt, i, olhar, est) {
  e.v ??= new Float32Array(EM_PE); e.alvo ??= new Float32Array(FILTRO.n);
  const s = t / 1000 + i * 2.9, a = e.alvo, D = 6.8, u = s % D, sorte = sorteio(Math.floor(s / D), i), livre = est === 'calma' && olhar === null; a.set(EM_PE); e.gota = 0;
  if (est === 'perdeu') { tomba(a, 0, 5); tampa(a, .012, 0, 19); a[I['tampa@']] -= .03; a[I.cima + 2] += 4; e.gota = s * .8 % 1; }
  else if (est === 'venceu') { const g = 9 * sin(s * 6); tomba(a, 0, g); tampa(a, .10 * abs(sin(s * 6)), 0, 9 * sin(s * 6)); }
  else if (est === 'escolhida') { const q = abs(sin(s * 5.2)); tampa(a, .035 * q, 0, 5 * sin(s * 5.2)); registro(a, 26 * sin(s * 2.6)); for (const n of ['baixo', 'cima', 'torneira', 'tampa', 'registro']) a[I[n] + 1] += olhar === null ? 0 : max(-24, min(24, olhar * .35)); }
  else if (olhar !== null) { a[I.cima + 1] += olhar * .22; a[I.tampa + 1] += olhar * .22; tampa(a, .008, 3); }              // a parte de cima acompanha o lance
  else if (sorte < .34) { const f = rampa(u, .6, 1.0) * (1 - rampa(u, 2.9, 3.4)); tampa(a, f * .016 * abs(sin(s * 23)), 0, f * 3.5 * sin(s * 23)); }      // a água borbulha e a tampa treme
  else if (sorte < .74) { const n = sorte < .54 ? 2 : 1; for (let k = 0; k < n; k++) { const w = (u - .8 - k * 1.5) / 1.1; if (w > 0 && w < 1) e.gota = w; } registro(a, 20 * rampa(u, .5, .9) * (1 - rampa(u, 4, 4.5))); }   // pinga
  else if (sorte < .86) { const f = rampa(u, .6, .8) * (1 - rampa(u, 2.4, 2.8)); tomba(a, 0, f * 3.4 * sin((u - .6) * 9)); tampa(a, 0, 0, f * -4 * sin((u - .6) * 9)); }   // balança no pé, como quem se ajeita
  if (est === 'calma' && !livre) e.gota = 0;
  mistura(e.v, e.v, a, 1 - Math.exp(-dt * (est === 'calma' ? 22 : 16))); return e.v;
}
