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
  agacha: { quadril: 14, peito: 30, cabeca: -4, bracoE: -32, maoE: 20, bracoD: -32, maoD: 20, coxaE: 0, coxaD: 0, orelhaE: -18, orelhaD: -18 }
};

// ponto mais baixo de cada pose com a raiz parada; sobe ou desce o corpo para todas pisarem na mesma altura
const PISO = { sentada: .1749, agacha: .1483 };
export const P = Object.fromEntries(Object.entries(POSES).map(([n, d]) => [n, ONCA.pose({ ...d, raiz: [0, PISO.sentada - PISO[n], 0] })]));
export const SENTADA = P.sentada;

// ---------- parada: respira, bate a ponta do rabo, olha em volta, lambe os beiços, acompanha o lance ----------
const ATENTA = ONCA.pose({ quadril: 3, peito: 7, cabeca: -2, orelhaE: 8, orelhaD: 8 }), CAIDA = ONCA.pose({ quadril: 8, peito: 20, cabeca: 52, orelhaE: 26, orelhaD: 26 });
const ORGULHO = ONCA.pose({ quadril: -1, peito: -3, cabeca: -13, orelhaE: -16, orelhaD: -16 });
// focinho baixo e um pouco de lado, para lamber os beiços
const LAMBE = ONCA.pose({ quadril: 1, peito: 5, cabeca: [17, 9, 7], orelhaE: [26, 9, 14], orelhaD: [26, 9, 0] });
const vira = (a, x, y, z) => { for (const n of ['cabeca', 'orelhaE', 'orelhaD']) { a[ONCA.i[n]] += x; a[ONCA.i[n] + 1] += y; a[ONCA.i[n] + 2] += z; } };
// número fixo por peça e por vez: cada uma faz um gesto diferente, sem combinar com as vizinhas
export const sorteio = (c, i) => Math.abs(Math.sin(c * 12.9 + i * 78.2)) * 43758.5 % 1;
// pálpebras: piscada curta de tempos em tempos
export const pisca = (s, i) => { const c = 3.4 + 1.3 * sorteio(3, i), u = (s + i) % c; return Math.max(0, 1 - Math.abs(u - .09) / .085, sorteio(Math.floor((s + i) / c), i) < .3 ? 1 - Math.abs(u - .33) / .085 : 0); };

/* e: memória da peça; olhar: giro em graus para onde ela deve olhar (ou null); est: 'calma' | 'escolhida' | 'venceu' | 'perdeu'
   deixa em e.olho (0 aberto, 1 fechado) e e.lingua o que o rosto faz */
export function paradaOnca(e, t, dt, i, olhar, est) {
  e.v ??= new Float32Array(SENTADA); e.alvo ??= new Float32Array(ONCA.n);
  const s = t / 1000 + i * 1.7, a = e.alvo, I = ONCA.i, D = 9.5, u = s % D, sorte = sorteio(Math.floor(s / D), i), livre = est === 'calma' && olhar === null; let quieta = 1;
  a.set(est === 'escolhida' ? ATENTA : est === 'perdeu' ? CAIDA : est === 'venceu' ? ORGULHO : SENTADA); e.olho = est === 'perdeu' ? .45 : pisca(s, i); e.lingua = 0;
  a[I.peito] += 1.1 * Math.sin(s * 1.9); vira(a, -.8 * Math.sin(s * 1.9 - .5), 0, 0);
  if (livre && sorte < .34) {
    // lambe os beiços três vezes, de olhos quase fechados
    const f = rampa(u, .6, 1.1) * (1 - rampa(u, 3.6, 4.3)), l = rampa(u, 1.0, 1.2) * (1 - rampa(u, 3.2, 3.5)), onda = .5 - .5 * Math.cos((u - 1) * 8.4);
    mistura(a, a, LAMBE, f); vira(a, -9 * l * onda, 0, 4 * l * Math.sin((u - 1) * 4.2)); e.lingua = l * onda; e.olho = Math.max(e.olho, .75 * l); quieta = 1 - f;
  } else if (livre && sorte < .56) {
    // olha por cima do ombro, sem pressa
    const lado = sorte < .45 ? 1 : -1, g = lado * (rampa(u, .6, 1.5) * (1 - rampa(u, 3.4, 4.3)) * 62); vira(a, -3 * Math.abs(g) / 62, g, 0); a[I.peito + 1] += g * .16; quieta = 1 - Math.abs(g) / 62;
  } else if (livre && sorte < .72) {
    // sacode a cabeça e as orelhas
    const f = rampa(u, .8, 1.0) * (1 - rampa(u, 1.5, 1.9)), z = Math.sin((u - .8) * 34); vira(a, 7 * f, 9 * f * z, 15 * f * z); a[I.orelhaE + 2] += 16 * f * Math.sin((u - .86) * 34); a[I.orelhaD + 2] += 16 * f * Math.sin((u - .86) * 34); e.olho = Math.max(e.olho, f); quieta = 1 - f;
  }
  // orelha treme de vez em quando
  const tr = Math.max(0, Math.sin(s * .9 + 2) - .93) * 14; a[I.orelhaE + 2] += tr * 12 * Math.sin(s * 38);
  if (est !== 'perdeu') { const g = olhar ?? 13 * Math.sin(s * .37) * quieta; vira(a, 0, g, 0); a[I.peito + 1] += g * .16; }
  const bate = Math.max(0, Math.sin(s * .7)) ** 2 * (est === 'escolhida' ? 1.8 : 1); a[I.rabo4 + 1] += 26 * bate * (.5 + .5 * Math.sin(s * 5)); a[I.rabo3 + 1] += 7 * bate * (.5 + .5 * Math.sin(s * 5 - .8));
  mistura(e.v, e.v, a, 1 - Math.exp(-dt * 13)); return e.v;
}
