// Motoboy (cavalo): ossos, poses e o que ele faz parado.
import { Molde, mistura, rampa } from './boneco.js';

export const MOTOBOY = new Molde({
  ossos: { moto: null, rodaT: 'moto', rodaF: 'moto', torso: 'moto', cabeca: 'torso', mochila: 'torso', coxaE: 'moto', coxaD: 'moto' }, rabo: [], ponta: [0, 0, 0]
});
export const PARADO = MOTOBOY.pose();
const I = MOTOBOY.i;

// inclina a moto levando junto o que está preso nela; o piloto acompanha só uma parte
function empina(a, x, piloto = .5) { for (const n of ['moto', 'rodaT', 'rodaF', 'coxaE', 'coxaD']) a[I[n]] += x; a[I.torso] += x * piloto; a[I.mochila] += x * piloto; a[I.cabeca] += x * piloto * .4; }

/* mesma combinação de paradaCaramelo: e = memória, olhar = giro em graus ou null, est = calma | escolhida | venceu | perdeu */
export function paradaMotoboy(e, t, dt, i, olhar, est) {
  e.v ??= new Float32Array(PARADO); e.alvo ??= new Float32Array(MOTOBOY.n);
  const s = t / 1000 + i * 1.7, a = e.alvo, c = Math.floor(s / 5.5), sorte = Math.abs(Math.sin(c * 12.9 + i * 78.2)) * 43758.5 % 1, u = s / 5.5 % 1, sin = Math.sin;
  a.set(PARADO); a[I.torso] += .8 * sin(s * 2.1); a[I.mochila] += 1.1 * sin(s * 2.1 - .6);
  if (est === 'perdeu') { empina(a, 5, .8); a[I.cabeca] += 32; a[I.torso] += 6; a[I.mochila] += 6; a[I.cabeca + 1] += 9 * sin(s * .7); }
  else if (est === 'escolhida' || est === 'venceu') {
    // motor ligado: treme e dá trancos de acelerador
    const g = Math.max(0, sin(s * (est === 'venceu' ? 4.2 : 3))) ** 6; empina(a, -9 * g + .5 * sin(s * 46), .4); a[I.mochila] += 4 * g;
    if (est === 'venceu') a[I.cabeca] += 7 * sin(s * 8.4); a[I.cabeca + 1] += olhar ?? 0;
  } else {
    const b = rampa(u, .1, .16) * (1 - rampa(u, .52, .6)), lado = i % 2 ? 1 : -1;
    if (olhar !== null) { a[I.cabeca + 1] += olhar * .9; a[I.cabeca] -= 3; }
    else if (sorte < .3) { a[I.cabeca] += 20 * b; a[I.cabeca + 1] += 10 * lado * b; }                        // olha o painel
    else if (sorte < .55) a[I.cabeca + 1] += 42 * lado * b * sin(Math.PI * Math.min(1, u * 1.6));             // procura o endereço
    else if (sorte < .75) { const g = b * Math.max(0, sin(s * 9)) ** 3; empina(a, -6 * g + .4 * b * sin(s * 46), .4); a[I.mochila] += 3 * g; }  // acelera parado
  }
  mistura(e.v, e.v, a, 1 - Math.exp(-dt * 13)); return e.v;
}
