// Caramelo (peão): ossos, poses e o que ele faz parado.
import { Molde, mistura, rampa } from './boneco.js';

export const CARAMELO = new Molde({
  ossos: { quadril: null, peito: 'quadril', cabeca: 'peito', orelhaE: 'cabeca', orelhaD: 'cabeca', bracoE: 'peito', maoE: 'bracoE', bracoD: 'peito', maoD: 'bracoD',
    coxaE: 'quadril', peE: 'coxaE', coxaD: 'quadril', peD: 'coxaD', rabo1: 'quadril', rabo2: 'rabo1', rabo3: 'rabo2', rabo4: 'rabo3' },
  rabo: ['rabo1', 'rabo2', 'rabo3', 'rabo4'], ponta: [-.021, -.001, .048],
  repouso: [[-110, -44], [-63, -9], [-40, -1.5], [-24, -1]]                  // rabo deitado na base, como na escultura
});
const I = CARAMELO.i;
export const SENTADO = CARAMELO.pose(), PRONTO = CARAMELO.pose({ quadril: 6, peito: 24, cabeca: 2, bracoE: -22, maoE: 14, bracoD: -22, maoD: 14, coxaE: 0, coxaD: 0 });
const LATE = CARAMELO.pose({ quadril: -2, peito: -4, cabeca: [-20, 0, 0] }), TRISTE = CARAMELO.pose({ quadril: 4, peito: 12, cabeca: [40, 0, 6] });

// vira a cabeça (e as orelhas com ela); sobe = quanto as orelhas levantam
export function cabeca(a, x, y, z, sobe = 0) { for (const n of ['cabeca', 'orelhaE', 'orelhaD']) { a[I[n]] += x; a[I[n] + 1] += y; a[I[n] + 2] += z; } a[I.orelhaE + 2] += sobe; a[I.orelhaD + 2] -= sobe; }

/* e: memória da peça; olhar: giro em graus para onde deve olhar (ou null); est: 'calma' | 'late' | 'escolhida' | 'venceu' | 'perdeu' */
export function paradaCaramelo(e, t, dt, i, olhar, est) {
  e.v ??= new Float32Array(SENTADO); e.alvo ??= new Float32Array(CARAMELO.n);
  const s = t / 1000 + i * 2.3, a = e.alvo, c = Math.floor(s / 6.5), sorte = Math.abs(Math.sin(c * 12.9 + i * 78.2)) * 43758.5 % 1, u = s / 6.5 % 1, feliz = est === 'escolhida' || est === 'venceu';
  a.set(est === 'perdeu' ? TRISTE : SENTADO); a[I.peito] += .9 * Math.sin(s * 2.4);
  if (est === 'perdeu') cabeca(a, 0, 6 * Math.sin(s * .5), 0, -8);
  else {
    // de vez em quando: entorta a cabeça, olha para o lado ou solta um latidinho
    const b = est === 'calma' && olhar === null ? rampa(u, .1, .18) * (1 - rampa(u, .5, .6)) : 0, lado = i % 2 ? 1 : -1;
    if (olhar !== null) cabeca(a, -4, olhar, 0, 16);
    else if (sorte < .3) cabeca(a, 0, 0, -30 * b, 8 * b);
    else if (sorte < .55) cabeca(a, 0, 34 * lado * b, 0);
    if (feliz) cabeca(a, -3 + 3 * Math.sin(s * 9), 0, 5 * Math.sin(s * 3.1), 8 + 5 * Math.sin(s * 9));
    if (est === 'venceu' || est === 'late') { const l = Math.max(0, Math.sin(s * (est === 'late' ? 11 : 5))) ** 3; mistura(a, a, LATE, l * .7); if (est === 'late') a[I.cabeca + 1] = a[I.orelhaE + 1] = a[I.orelhaD + 1] = olhar ?? 0; }
  }
  // abana o rabo: varre a base; feliz abana sem parar
  const abana = est === 'perdeu' ? 0 : feliz ? 1 : olhar !== null ? .6 : Math.max(0, Math.sin(s * .9)) ** 3, z = .5 - .5 * Math.cos(s * (feliz ? 17 : 12));
  a[I.rabo2] -= 26 * abana * z; a[I.rabo3] -= 48 * abana * z; a[I.rabo4] -= 66 * abana * z;
  mistura(e.v, e.v, a, 1 - Math.exp(-dt * 14)); return e.v;
}
