// Onça (rainha): ossos e poses.
import { Molde, mistura, rampa } from './boneco.js';

export const ONCA = new Molde({
  ossos: { quadril: null, peito: 'quadril', cabeca: 'peito', orelhaE: 'cabeca', orelhaD: 'cabeca', bracoE: 'peito', maoE: 'bracoE', bracoD: 'peito', maoD: 'bracoD',
    coxaE: 'quadril', peE: 'coxaE', coxaD: 'quadril', peD: 'coxaD', rabo1: 'quadril', rabo2: 'rabo1', rabo3: 'rabo2', rabo4: 'rabo3' },
  rabo: ['rabo1', 'rabo2', 'rabo3', 'rabo4'], ponta: [.048, .001, .102],
  repouso: [[-146, -80], [-64.5, -2.8], [-25, 0], [25, .5]]                  // rabo enrolado na base, como na escultura
});
// braço: negativo joga a pata para a frente, positivo para trás
export const POSES = {
  sentada: {},
  agacha: { quadril: 14, peito: 30, cabeca: -4, bracoE: -32, maoE: 20, bracoD: -32, maoD: 20, coxaE: 0, coxaD: 0, orelhaE: -18, orelhaD: -18 },
  ajeita: { quadril: 0, peito: -2, cabeca: [24, -6, 14], bracoE: [-142, 0, 4], maoE: [-176, 0, 10], orelhaE: [34, 0, 12] }
};

// ponto mais baixo de cada pose com a raiz parada; sobe ou desce o corpo para todas pisarem na mesma altura
const PISO = { sentada: .1749, agacha: .1483, ajeita: .1749 };
export const P = Object.fromEntries(Object.entries(POSES).map(([n, d]) => [n, ONCA.pose({ ...d, raiz: [0, PISO.sentada - PISO[n], 0] })]));
export const SENTADA = P.sentada;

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
