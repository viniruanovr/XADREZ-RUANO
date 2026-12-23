// Cenas do caramelo: pulinho, faro, corrida, bolinha, derrapada e o latido que espanta a outra peça.
import { rampa } from './boneco.js';
import { cenario, alinha } from './quatro-patas-cena.js';
import { CACHORRO } from './quadrupede.js';
import { CARAMELO, SENTADO, PRONTO, cabeca } from './caramelo.js';

const TOPO = .2325, { sin, min, max, PI, abs } = Math, faixa = (x, a, b) => min(b, max(a, x));
const SENTA = alinha({ molde: CARAMELO, pronta: PRONTO, quadril: [.34, -.09], peito: [.14, .07], cabeca: [.22, .04], junta: [.0798, 0], jp: [.362, .145], jc: [.5098, .2501], incl: -54, arco: 14, pesc: -14 });
// quanto cada gomo do rabo em pé precisa girar para deitar na base e enrolar para a direita dele
const DEITA = [0, -40, -58, -70, -80, -96, -112], ENROLA = [0, 40, 70, 100, 125, 140, 150];

// bolinha: quica na frente dele e some quando ele alcança
const bolinha = (de, ate, quiques, t0, t1, fim, piso = 0) => t => {
  const u = faixa((t - t0) / (t1 - t0), 0, 1); return { x: de + (ate - de) * u, y: .06 + piso * u + .30 * abs(sin(PI * quiques * u)) * (1 - .35 * u), gira: u * (ate - de) / .075, some: t < t0 || t > fim, tam: rampa(t, t0, t0 + .06) * (1 - rampa(t, fim - .07, fim)) };
};

// a mesma bolinha fugindo: sempre um palmo à frente do focinho, sobe na base nova e ele a alcança na chegada
const foge = ({ D, troca, frente, tr }) => t => {
  const x = Math.min(tr.x(t) + .46 - .10 * rampa(t, frente - .25, frente), D + .12), q = abs(sin(PI * (t - troca) / .24));
  return { x, y: .06 + TOPO * max(1 - rampa(x, .30, .42), rampa(x, D - .36, D - .24)) + .20 * q, gira: x / .075, some: t < troca || t > frente + .05, tam: rampa(t, troca, troca + .08) * (1 - rampa(t, frente - .03, frente + .05)) };
};

export const cenaCaramelo = cenario({
  ALTURA: 1.04, TOPO, MOLDE: CARAMELO, SENTADA: SENTADO, PRONTA: PRONTO, SENTA, corpo: CACHORRO, perto: 1,
  jeito(tipo, v, cap) {
    if (cap) return {};
    if (tipo === 'curto') return v === 1 ? {
      // fareja a casa da frente antes de pular
      prepara(k, t, ev) { const f = (u, x) => k(t + u, { x: .04 + x, y: TOPO + .235, incl: 13, arco: 4, pesc: 44, cab: 27 }); f(.14, 0); f(.22, .012); k(t + .22, { cab: 20 }); f(.30, 0); k(t + .38, { cab: 20 }); f(.46, .012); ev.push([t + .16, 'fareja'], [t + .32, 'fareja']); k(t + .60, { x: 0, y: TOPO + .195, incl: 3, arco: 17, pesc: 8, cab: 0 }); return t + .60; }
    } : { objeto: ({ D, troca, frente }) => bolinha(.40, D + .02, 1.5, troca + .06, frente - .16, frente + .04, TOPO) };
    return { bote: false, freia: v === 2, objeto: v === 1 ? foge : undefined };
  },
  // abaixa a frente com o rabo no alto, late duas vezes e a outra peça sai pulando
  golpe({ k, ev, t, x, h, cap, acerta }) {
    k(t, { x, y: h + .30, dz: 0, incl: 0, arco: 4, pesc: 4, cab: 0 });
    k(t + .16, { x: x - .03, y: h + .245, incl: 17, arco: -9, pesc: -22, cab: -4 }); let u = t + .20;
    const moto = cap === 'n'; for (const f of moto ? [.7, .9, 1] : [.7, 1]) { k(u, { pesc: -14, cab: 6 }); k(u + .07, { y: h + .245 + .05 * f, incl: 13 - 12 * f, pesc: -36, cab: -26 * f }); k(u + .17, { x: x - .02, y: h + .245, incl: 17, pesc: -20, cab: 0 }); ev.push([u + .04, 'late']); u += .21; }
    acerta(u - .15); if (moto) { ev.push([u - .15, 'tomba']); k(u + .10, { y: h + .25, incl: 14, pesc: -18, cab: 0 }); k(u + .20, { y: h + .265, incl: 8, pesc: -24, cab: -8 }); u += .26; } k(u + .04, { x, y: h + .27, incl: 3, arco: 8, pesc: 4, cab: 0 }); return u + .04;
  },
  extra(tr, { troca, assenta, w, passo, cap, hit }) {
    const sentado = t => 1 - rampa(t, troca - .04, troca + .15) + rampa(t, assenta - .22, assenta - .02), alto = t => tr.y(t) - .30 * sin((tr.incl(t) + tr.arco(t)) * PI / 180);
    tr.torto = t => 13.7 * sentado(t); tr.lado = t => .0147 * sentado(t); tr.olha = () => 0;
    // orelhas: sobem quando a cabeça desce, colam quando ela sobe
    const vel = t => (alto(t) - alto(t - .03)) / .03;
    tr.orelha = t => (faixa(-20 * vel(t - .01), -16, 62) + faixa(-20 * vel(t - .035), -16, 62)) / 2 * (1 - sentado(t)) + 6 * w(t);
    // rabo em pé, abanando; mais baixo na corrida
    tr.rabo = (t, i) => { const e = sentado(t); return (-14 * w(t) - (i > 2 ? 10 * w(t) : 0)) * (1 - e) + DEITA[i] * e; };
    tr.balanca = (t, i) => ENROLA[i] * sentado(t);
    tr.abana = (t, i) => { const g = cap && t > hit - .5 && t < hit + .5 ? 1.5 : 1; return g * (5 + 4.5 * i) * sin(t * (w(t) > .5 ? 21 : 27) - i * .35) * (1 - sentado(t)) * (1 - .45 * w(t)); };
  },
  solto(pose, sobe) { cabeca(pose, faixa(sobe * 30, -9, 9), 0, 0, faixa(-sobe * 170, -14, 52)); }
});
