// Corrida de quatro patas: o corpo segue uma trilha e cada pata tem uma lista de apoios no chão.
// Enquanto apoiada, a pata fica parada no lugar (nada de escorregar); a perna se dobra para alcançar.
import { Molde, trilho, rampa } from './boneco.js';

const RAD = Math.PI / 180, { sin, cos, atan2, hypot, max, min, PI, abs } = Math;
// juntas em pé, [y, z]; as mesmas de tools/articular/corrida.py
const J = { quadril: [.315, -.19], ventre: [.325, -.03], peito: [.325, .12], pescoco: [.362, .150], cabeca: [.486, .258],
  braco: [.285, .165], antebraco: [.165, .125], mao: [.05, .15], solaF: [0, .178], coxa: [.305, -.195], canela: [.185, -.125], pe: [.095, -.245], dedo: [.024, -.205], solaT: [0, -.19] };
const ossos = { quadril: null, ventre: 'quadril', peito: 'ventre', pescoco: 'peito', cabeca: 'pescoco' };
for (const s of 'ED') Object.assign(ossos, { ['braco' + s]: 'peito', ['antebraco' + s]: 'braco' + s, ['mao' + s]: 'antebraco' + s, ['coxa' + s]: 'quadril', ['canela' + s]: 'coxa' + s, ['pe' + s]: 'canela' + s, ['dedo' + s]: 'pe' + s });
for (let k = 1; k < 7; k++) ossos['rabo' + k] = k > 1 ? 'rabo' + (k - 1) : 'quadril';
export const CORRIDA = new Molde({ ossos, rabo: [], ponta: [0, 0, 0] });
export const CACHORRO = new Molde({ ossos: { ...ossos, orelhaE: 'cabeca', orelhaD: 'cabeca', lingua: 'cabeca' }, rabo: [], ponta: [0, 0, 0] });

const gira = (a, [y, z]) => { const c = cos(a * RAD), s = sin(a * RAD); return [y * c - z * s, y * s + z * c]; };
const soma = (a, b) => [a[0] + b[0], a[1] + b[1]], sub = (a, b) => [a[0] - b[0], a[1] - b[1]], ang = v => atan2(v[1], v[0]) / RAD, tam = v => hypot(v[0], v[1]);
const volta = a => ((a + 180) % 360 + 360) % 360 - 180;
// dobra de dois ossos: devolve os giros absolutos; lado escolhe para onde a junta do meio aponta,
// teto é o quanto ela pode subir (90 = na horizontal), para o joelho não furar as costas
function dobra(A, B, a0, m0, b0, lado, teto = -999) {
  const u = sub(m0, a0), w = sub(b0, m0), p = tam(u), q = tam(w), v = sub(B, A), d = min(p + q - 1e-4, max(abs(p - q) + .012, tam(v)));
  const h = Math.acos(max(-1, min(1, (p * p + d * d - q * q) / (2 * p * d)))) / RAD, g = ang(v), g1 = max(teto, (g + 360) % 360 + lado * h), M = soma(A, [p * cos(g1 * RAD), p * sin(g1 * RAD)]);
  const E = soma(A, [cos(g * RAD) * d, sin(g * RAD) * d]);
  const g2 = ang(sub(E, M)), P = soma(M, [q * cos(g2 * RAD), q * sin(g2 * RAD)]);
  return [volta(g1 - ang(u)), volta(g2 - ang(w)), tam(sub(P, B))];
}

export const PATAS = ['TE', 'TD', 'FE', 'FD'];                  // traseiras e dianteiras, esquerda (+x) e direita
const ombro = p => p[0] === 'F' ? J.braco[1] : J.coxa[1];

/* trilhas: x, y (altura do meio do corpo), incl (inclinação), arco (coluna: + encolhida), pesc, cab, rabo; todas função de t
   (e, se houver: lado, torto = cabeça inclinada, olha, abana, orelha)
   apoios[pata] = [{ t0, t1, x, h, corre }] em ordem; x no caminho, h = altura do piso, corre = quanto desliza (freada) */
export function anda(tr, apoios, fora = {}, molde = CORRIDA) {
  const v = new Float32Array(molde.n), I = molde.i, poe = (n, x, y = 0, z = 0) => { const k = I[n]; v[k] = x; v[k + 1] = y; v[k + 2] = z; };
  const info = { falta: 0, patas: {} };
  const pata = (p, t) => {
    const l = apoios[p]; let i = 0; while (i < l.length - 1 && t >= l[i + 1].t0) i++;
    const a = l[i], b = l[i + 1];
    if (t <= a.t1 || !b) { const u = min(1, max(0, (t - a.t0) / max(.01, a.cd || a.t1 - a.t0))); return { x: a.x + (a.corre || 0) * u * (2 - u), y: a.h, u, no: 1 }; }
    const u = (t - a.t1) / (b.t0 - a.t1), x0 = a.x + (a.corre || 0), s = Math.pow(u, b.jeito || 1) ** 2 * (3 - 2 * Math.pow(u, b.jeito || 1)), alto = (b.alto ?? .085) * min(1, (b.t0 - a.t1) / .1);
    // sobe rápido, viaja encolhida e desce esticando
    return { x: x0 + (b.x - x0) * (s * .8 + u * .2), y: a.h + (b.h - a.h) * rampa(u, a.h > b.h ? .35 : 0, a.h > b.h ? 1 : .6) + alto * sin(PI * Math.pow(u, .8)), u, no: 0 };
  };
  // onde está o ombro ou o quadril no caminho
  const junta = (p, t) => { const aV = tr.incl(t), f = tr.arco(t), V = [0, J.ventre[1] + tr.dz(t)], F = p[0] === 'F', a = F ? aV + f : aV - f, M = F ? soma(V, gira(aV, sub(J.peito, J.ventre))) : sub(V, gira(a, sub(J.ventre, J.quadril))); return tr.x(t) + soma(M, gira(a, F ? sub(J.braco, J.peito) : sub(J.coxa, J.quadril)))[1]; };
  return { info, pata, junta, pose(t) {
    const x = tr.x(t), aV = tr.incl(t), f = tr.arco(t), aQ = aV - f, aT = aV + f;
    const V = [tr.y(t), J.ventre[1] + tr.dz(t)], Q = sub(V, gira(aQ, sub(J.ventre, J.quadril))), T = soma(V, gira(aV, sub(J.peito, J.ventre)));
    v[0] = tr.lado?.(t) || 0; v[1] = Q[0] - J.quadril[0]; v[2] = Q[1] - J.quadril[1];
    poe('quadril', aQ, tr.gingado?.(t) || 0); poe('ventre', aV); poe('peito', aT); poe('pescoco', tr.pesc(t)); poe('cabeca', tr.cab(t), tr.olha?.(t) || 0, tr.torto?.(t) || 0);
    info.falta = 0;
    for (const p of PATAS) {
      const s = p[1], F = p[0] === 'F', c = fora[p]?.(t) || pata(p, t), se = F ? 0 : tr.senta?.(t) || 0, S = [c.y, c.x - x + .07 * se]; info.patas[p] = c;
      if (F) {
        const A = soma(T, gira(aT, sub(J.braco, J.peito))), rel = S[1] - A[1];
        // punho: plana no apoio, levanta o calcanhar no fim, dobra para trás no ar
        const ap = c.pulso ?? (c.no ? 34 * rampa(-rel, .05, .19) : 34 + 42 * sin(PI * min(1, c.u * 1.25)) - 40 * rampa(c.u, .5, 1));
        const W = soma(S, gira(ap, sub(J.mao, J.solaF))), [a, b, e] = dobra(A, W, J.braco, J.antebraco, J.mao, 1);
        poe('braco' + s, a); poe('antebraco' + s, b); poe('mao' + s, ap); info.falta = max(info.falta, c.no ? e : 0);
      } else {
        const A = soma(Q, gira(aQ, sub(J.coxa, J.quadril))), rel = S[1] - A[1];
        const am = c.no ? (-6 + 52 * rampa(-rel, -.12, .22)) * (1 - se) - 50 * se : 46 + 26 * sin(PI * min(1, c.u * 1.3)) - 62 * rampa(c.u, .35, 1), ad = c.no ? 0 : 34 * sin(PI * c.u);
        const D = soma(S, gira(ad, sub(J.dedo, J.solaT))), H = soma(D, gira(am, sub(J.pe, J.dedo))), [a, b, e] = dobra(A, H, J.coxa, J.canela, J.pe, -1, c.no ? 40 : 40 + 60 * min(1, 3 * c.u, 5 * (1 - c.u)));
        poe('coxa' + s, a); poe('canela' + s, b); poe('pe' + s, am); poe('dedo' + s, ad); info.falta = max(info.falta, c.no ? e : 0);
      }
    }
    // rabo: cada gomo repete o movimento do quadril um pouco depois
    for (let k = 1; k < 7; k++) { const d = t - k * .034; poe('rabo' + k, tr.rabo(d, k) - .55 * (tr.incl(d) - tr.arco(d)), tr.balanca?.(d, k) || 0, tr.abana?.(d, k) || 0); }
    // orelhas moles e língua acompanham a cabeça e balançam com ela
    if (I.orelhaE) { const c = tr.cab(t), o = tr.orelha(t), z = tr.torto?.(t) || 0, y = tr.olha?.(t) || 0; poe('orelhaE', c, y, z + o); poe('orelhaD', c, y, z - o); poe('lingua', c - o * .5, y, z); }
    return v;
  } };
}

// Galope: ritmo das patas, coluna, pescoço e cabeça medidos na corrida do gato do Mesh2Motion (CC0) e suavizados em ondas.
// Pescoço e cabeça andam juntos: descem quando as patas da frente pousam e sobem quando as de trás empurram.
const onda = (m, ...h) => f => h.reduce((s, [a, d], k) => s + a * cos(2 * PI * (k + 1) * (f - d)), m);
export const GALOPE = { toca: { TE: 0, TD: .11, FE: .47, FD: .56 }, dura: .26, arco: onda(1, [13, .96], [2.5, .22]), incl: onda(2, [8, .60], [1.4, .25]), y: onda(-.004, [.010, .34], [.011, .25]),
  pesc: onda(12, [11, .55], [4.5, .22]), cab: onda(6, [9, .53], [4, .22]) };
export const TROTE = { toca: { TE: 0, FD: .03, TD: .5, FE: .53 }, dura: .46, arco: () => 3, incl: () => 0, y: f => .010 * cos(4 * PI * (f - .02)) };
export { J, trilho, ombro };
