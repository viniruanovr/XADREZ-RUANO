// Cenas de movimento das peças de quatro patas (onça e caramelo). Parada a peça é a escultura; para correr entra
// o corpo de quatro patas, trocado num instante em que a cabeça das duas está no mesmo lugar.
// Aqui tudo é em unidades do modelo (a peça tem 1 de altura) e em segundos no ritmo casual.
import { mistura, roteiro, rampa, tranco, arco, trilho, fio } from './boneco.js';
import { anda, GALOPE, PATAS, J } from './quadrupede.js';

const G = 10, { PI, sin, cos, abs, sqrt, min, max, round } = Math, RAD = PI / 180;
const gira = (a, [y, z]) => [y * cos(a * RAD) - z * sin(a * RAD), y * sin(a * RAD) + z * cos(a * RAD)], sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
const bump = (t, a, b, c, d) => rampa(t, a, b) * (1 - rampa(t, c, d));

export const porte = casas => casas < 2 ? 'curto' : casas < 4 ? 'medio' : 'longo';

// corpo de corrida sentado com a cabeça exatamente onde está a da escultura encolhida.
// escultura: juntas [y, z] do quadril à cabeça; junta: onde cai, na cabeça da escultura, a junta da cabeça do corpo de corrida
export function alinha({ molde, pronta: v, quadril, peito, cabeca, junta, jp = J.pescoco, jc = J.cabeca, incl, arco: arq, pesc }) {
  const i = molde.i, soma = (a, b) => [a[0] + b[0], a[1] + b[1]], cab = v[i.cabeca];
  const c = soma(soma(soma([quadril[0] + v[1], quadril[1] + v[2]], gira(v[i.quadril], peito)), gira(v[i.peito], cabeca)), gira(cab, junta));
  const V = sub(sub(sub(c, gira(pesc, sub(jc, jp))), gira(incl + arq, sub(jp, J.peito))), gira(incl, sub(J.peito, J.ventre)));
  return { y: V[0], dz: V[1] - J.ventre[1], incl, arco: arq, pesc, cab };
}

/* bicho: { ALTURA: casas por unidade do modelo, TOPO: altura do piso da base, MOLDE, SENTADA, PRONTA (encolhida), SENTA (de alinha),
   corpo: molde da corrida, perto: até que distância pula de base em base, extra(tr, tempos): trilhas próprias, golpe(ferramentas): captura própria,
   jeito(tipo, v, cap): { bote, freia, prepara, objeto } da variação, solto(pose, sobe): o que balança no pulinho } */
export function cenario(bicho) {
const { ALTURA, TOPO, MOLDE, SENTADA, PRONTA, SENTA } = bicho, escultura = new Float32Array(MOLDE.n);
/* L = distância em casas (linha reta), casas = quantas casas anda, v = variação (0 ou 1), cap = captura,
   volta = quanto ela precisa virar para olhar para onde vai (radianos) */
function cena(L, casas, v, cap, volta = PI) {
  const tipo = porte(casas); return tipo === 'curto' && !v && !cap ? pulinho(L) : corrida(L / ALTURA, tipo, v, cap, volta);
}

function corrida(D, tipo, v, cap, volta) {
  const K = { x: [], y: [], dz: [], incl: [], arco: [], pesc: [], cab: [] }, ap = { TE: [], TD: [], FE: [], FD: [] }, ev = [], roda = abs(volta) > .4;
  const k = (t, o) => { for (const n in o) Array.isArray(o[n]) ? K[n].push([t, ...o[n]]) : K[n].push([t, o[n]]); };
  const poe = (p, t0, x, h, extra) => ap[p].push({ t0, t1: 99, x, h, ...extra }), tira = (p, t) => { ap[p].at(-1).t1 = t; };
  const pisa = (t, x, h) => { poe('FE', t, x + .115, h); poe('FD', t, x + .095, h); poe('TE', t, x - .075, h); poe('TD', t, x - .06, h); };
  const giros = [], quadris = []; let w = () => 0, passo = () => 0, vira, viraVolta = () => 1, hit = 0, sai, entra, fora = {};

  // 1. sentada -> agachada sobre as quatro patas; se o caminho é para outro lado, vira num pulinho
  const troca = .12; let t = troca;
  k(t, { ...SENTA, x: 0, y: [SENTA.y, -.7], incl: [SENTA.incl, 260] });
  pisa(-1, 0, TOPO);
  if (roda) {
    const a = t + .07, b = a + .16; k(a, { y: [TOPO + .245, .75], dz: 0, incl: -14, arco: 12, pesc: -10 }); k((a + b) / 2, { y: TOPO + .285, incl: -8, arco: 6 }); k(b, { y: [TOPO + .245, -.75], incl: 0, arco: 10 });
    PATAS.forEach(p => tira(p, a)); pisa(b, 0, TOPO); vira = t => rampa(t, a - .01, b + .01); ev.push([a, 'passo'], [b, 'passo']); t = b + .06;
  } else { vira = t => rampa(t, troca, troca + .12); t += .10; }
  k(t, { x: 0, y: TOPO + .195, dz: 0, incl: 3, arco: 17, pesc: 20, cab: 5 });

  // salto: empurra com as patas de trás em (x, h), voa e chega com o corpo em x1 e altura y1
  const salto = (t, x, h, sobe, x1, y1, vf, o = {}) => {
    const f = t + .11, y0 = h + .335, av = .13, vy = sobe, d = vy * vy - 2 * G * (y1 - y0), voo = (vy + sqrt(max(0, d))) / G, vx = (x1 - x - av) / voo;
    k(t - .03, { x }); k(f, { x: [x + av, vx], y: [y0, vy], incl: -20, arco: -12, pesc: -8, cab: -7 }); k(f + voo, { x: [x1, vf ?? vx], y: [y1, vy - G * voo], incl: o.incl ?? 13, arco: o.arco ?? -5, pesc: 24, cab: 13 });
    if (voo > .24) k(f + voo * .5, { incl: -2, arco: o.meio ?? 7, pesc: 8, cab: 6 });
    tira('FE', t + .03); tira('FD', t + .015); tira('TE', f + .005); tira('TD', f - .01); ev.push([f - .02, 'pulo']); return f + voo;
  };
  const voo = (vy, dy) => (vy + sqrt(vy * vy - 2 * G * dy)) / G;

  // 2. rebolada antes do bote
  const jeito = bicho.jeito?.(tipo, v, cap) || {}, bote = jeito.bote ?? (tipo === 'medio' && v === 1), freia = cap || (jeito.freia ?? (tipo === 'longo' && v === 1)),
    para = cap ? min(cap === 'n' ? .86 : .74, D - .30) : .60;                       // onde freia: na captura sobra espaço para o focinho não entrar na outra peça
  if (jeito.prepara) t = jeito.prepara(k, t, ev);
  if (bote) { const a = t; t += .30; k(t, { x: 0, y: TOPO + .200, dz: 0, incl: 6, arco: 14, pesc: 40, cab: 19 }); quadris.push(t => 17 * sin((t - a) * 42) * bump(t, a, a + .06, a + .22, a + .30)); }

  let xS = 0, hS = TOPO, frente;                                // de onde sai o último salto; frente = quando pousa no tronco novo
  const noTronco = tipo === 'curto' && D < (bicho.perto || .8) || !cap && (tipo === 'curto' || bote), sobeS = t0 => { sai = t => 1 - rampa(t, t0, t0 + .2); };
  if (!noTronco) {
    // 3. desce do tronco e corre
    const sobe = bote ? 1.7 : .55, f1 = voo(sobe, .30 - (TOPO + .335)), f2 = voo(2.3, TOPO + .325 - .335), T = .30, quer = tipo === 'longo' ? 4.2 : 2.5, av = .13;
    const fimX = freia ? D - para : D - .10, conta = N => (fimX - av) / (freia ? f1 + (N ? T * N : 0) + .095 : f1 + T * (N - .08) + f2);
    const custo = n => { const d = conta(n) - quer; return d > 0 ? d * 2.2 : -d; };
    let N = freia ? 0 : 1; const Nmax = tipo === 'curto' || bote ? 0 : 5; for (let n = N; n <= Nmax; n++) if (custo(n) < custo(N)) N = n;
    const vx = conta(N), t0 = t, tG = salto(t, 0, TOPO, sobe, av + vx * f1, .30); sobeS(t0 + .2); ev.push([tG, 'poeira'], [tG, 'passo']);
    let tE = tG, x = av + vx * f1;
    if (N) {
      const tt = f => tG + (f - .45) * T; passo = t => .45 + (t - tG) / T;
      for (const p of PATAS) for (let n = 0; n <= N; n++) { const f = n + GALOPE.toca[p]; if (f > .44 && f < N + .3) { poe(p, tt(f), null, 0); tira(p, tt(f + GALOPE.dura)); if (p === 'TE' || p === 'FE') ev.push([tt(f), 'passo']); } }
      tE = tt(N + .37); x += vx * (tE - tG);
      w = t => bump(t, tG, tG + .07, tE - .09, tE); k(tG + .09, { y: .285, pesc: 20, cab: 10 }); if (N > 1 || freia) k(tE - .09, { y: .285 });
      if (freia) { tE = tt(N + .45); x += vx * .08 * T; }
    }
    if (freia) {
      // 4. freia: patas da frente fincam e arrastam, o quadril desce
      const db = vx * .095, desl = min(.16, db * .45), cd = .2; xS = D - para;
      k(tE, { x: [x, vx], y: [.30, -.6], incl: 6, arco: 2, pesc: 14, cab: 4 }); k(tE + .11, { y: .235, incl: -15, arco: 17, pesc: -14, cab: 5 }); k(tE + .25, { x: xS, y: .30, incl: -1, arco: 5, pesc: 2, cab: 3 });
      [['FE', 0, .150], ['FD', .02, .13], ['TE', .06, -.13], ['TD', .08, -.11]].forEach(([p, d, z]) => poe(p, tE + d, xS + z - desl * (z > 0 ? 1 : .8), 0, { corre: desl * (z > 0 ? 1 : .8), cd }));
      ev.push([tE + .03, 'poeira'], [tE + .10, 'poeira'], [tE + .02, 'passo']);
      if (!cap) { const a = tE; giros.push(t => -42 * rampa(t, a, a + .22)); t = tE + .30; } else t = tE + .24;
      hS = 0;
    } else {
      k(tE, { x: [x, vx] }); xS = null; frente = tE + f2;
      k(tE, { y: [.335, 2.3], incl: -19, arco: -12, pesc: -8, cab: -7 }); k(tE + f2 * .5, { incl: -8, arco: 9, pesc: 4, cab: 4 }); k(frente, { x: [D - .10, vx], y: [TOPO + .325, 2.3 - G * f2], incl: 11, arco: -3, pesc: 22, cab: 12 }); ev.push([tE - .02, 'pulo']);
    }
  }

  // 5. patada: a pata direita arma para trás e varre a casa; na variação, um tapinha antes
  if (cap && bicho.golpe) t = bicho.golpe({ k, giros, ev, t, x: xS, h: hS, v, cap, acerta: a => { hit = a; } });
  else if (cap) {
    const dois = v === 1 && tipo === 'curto', h = hS, x = xS, chave = [], a = t; let u = a;
    const soco = (forca, d) => { chave.push([u + .10 * d, x + .20, h + .27, 40], [u + .17 * d, x + .34 + .25 * forca, h + .30 + .05 * forca, -50], [u + .23 * d, x + .32 + .20 * forca, h + .12, -10]);
      k(u + .10 * d, { x: x - .01, y: h + .315, incl: -11, arco: 5, pesc: -12, cab: 0 }); k(u + .17 * d, { x: x + .13 * forca, y: h + .30, incl: 2, arco: -3, pesc: -14, cab: 17 }); k(u + .25 * d, { pesc: 14, cab: 12 }); hit = u + .165 * d; };
    chave.push([a, x + .15, h, 0]); k(a, { x, y: h + .30, incl: 0, arco: 4, pesc: 4, cab: 4, dz: 0 });
    if (dois) { soco(.55, .8); u += .20; } soco(1, 1); u += .31; chave.push([u, x + .15, h, 0]); k(u, { x, y: h + .27, incl: 2, arco: 9, pesc: 10, cab: 4 });
    const tr = [1, 2, 3].map(c => trilho(chave.map(q => [q[0], q[c]]))), c = { no: 0, u: 0 }; fora.FD = t => { if (t < a || t > u) return null; c.x = tr[0](t); c.y = tr[1](t); c.pulso = tr[2](t); return c; };
    const g = fio([[a, 0], [hit - .07, 13], [hit + .01, -15], [hit + .12, 0]]); giros.push(g);
    tira('FD', a); poe('FD', u, x + .15, h); ev.push([hit, 'golpe']); t = u;
  }
  // 6. último salto, para cima do tronco novo
  if (xS !== null) {
    const reto = hS > 0 && !cap, chao = hS === 0, vy = reto ? 1.15 + .42 * D : chao ? 2.35 : 1.25;
    if (hS === 0 || cap) { t += .07; k(t, { x: xS, y: hS + .215, incl: 5, arco: 16, pesc: 20, cab: 6 }); }
    if (noTronco) sobeS(t + .15); const s0 = t; frente = salto(t, xS, hS, vy, D - .10, TOPO + .325);
    if (freia && !cap) giros.push(t => 42 * rampa(t, s0 + .05, frente));
  }
  // o tronco novo só brota com a casa livre
  const br = cap ? hit + .10 : frente - .38; entra = t => rampa(t, br, br + .2);

  // 7. chegada: frente pousa, o corpo comprime, as de trás chegam; vira de volta e senta
  [['FE', 0, .115], ['FD', .02, .095], ['TE', .065, -.075], ['TD', .08, -.06]].forEach(([p, d, z]) => poe(p, frente + d, D + z, TOPO));
  K.x.at(-1)[2] = min(2.6, K.x.at(-1)[2]);
  ev.push([frente + .02, 'pousa']); t = frente + .12; k(t, { x: D + .03, y: TOPO + .20, incl: 3, arco: 17, pesc: 17, cab: 9 });
  if (roda) {
    const a = t + .05, b = a + .16; k(a, { x: D, y: [TOPO + .245, .75], incl: -8, arco: 11, pesc: -8, cab: 2 }); k((a + b) / 2, { y: TOPO + .285, incl: -14 }); k(b, { y: [TOPO + .245, -.75], incl: -22, arco: 12, dz: 0 });
    PATAS.forEach(p => tira(p, a)); pisa(b, D, TOPO); viraVolta = t => 1 - rampa(t, a - .01, b + .01); ev.push([a, 'passo'], [b, 'passo']); t = b + .09;
  } else { const a = t; k(t + .06, { x: D, dz: 0 }); viraVolta = t => 1 - rampa(t, a, a + .13); t += .15; }
  const assenta = t, dur = t + .22; k(t, { ...SENTA, x: D });

  const tr = {}; for (const n in K) tr[n] = fio(K[n]);
  const g = n => { const base = tr[n]; return t => { const m = w(t); return m ? base(t) * (n === 'y' ? 1 : 1 - m) + m * GALOPE[n](passo(t)) : base(t); }; };
  for (const n of ['incl', 'arco', 'y', 'pesc', 'cab']) tr[n] = g(n);
  // sentada: calcanhares deitados no chão e patas de trás para a frente, como todo gato
  tr.senta = t => max(1 - rampa(t, troca, troca + .11), rampa(t, assenta - .11, assenta));
  tr.gingado = t => quadris.reduce((s, f) => s + f(t), 0);
  // rabo (da onça): enrolado quando sentada, solto e atrasado em relação ao quadril quando corre
  const enrola = t => 1 - rampa(t, troca - .06, troca + .16) + rampa(t, assenta - .30, assenta - .07), ritmo = t => w(t) ? 9 * w(t) * sin(2 * PI * passo(t)) : 0;
  tr.rabo = (t, i) => { const e = enrola(t); return (6 + i * 2.5 + ritmo(t)) * (1 - e) - 34 * e * (i < 3 ? 1 : .2); };
  tr.balanca = (t, i) => (34 * i - 8) * enrola(t) + 7 * sin(t * 9 - i * .5) * (1 - enrola(t));
  bicho.extra?.(tr, { troca, assenta, w, passo, frente, dur, cap, hit });
  const corpo = anda(tr, ap, fora, bicho.corpo);
  // apoios sem lugar marcado: a pata cai bem embaixo do ombro (ou do quadril) no meio do apoio
  for (const p of PATAS) for (const a of ap[p]) if (a.x === null) a.x = corpo.junta(p, (a.t0 + a.t1) / 2) + (p[0] === 'F' ? .015 : .03);

  // voos longos: a frente se estica cedo para alcançar, a traseira fica para trás empurrando
  for (const p of PATAS) ap[p].forEach((a, i, l) => { const g = i ? a.t0 - l[i - 1].t1 : 0; if (g > .24) { a.alto = p[0] === 'F' ? .13 : .07; a.jeito = p[0] === 'F' ? .72 : 1.45; } });

  ev.sort((a, b) => a[0] - b[0]);
  const q = { pose: new Float32Array(MOLDE.n), esc: 1 }, sobe = [[0, PRONTA], [.22, SENTADA]], desce = [[0, SENTADA], [troca, PRONTA]];
  return { dur, hit, junto: false, eventos: ev, troca, assenta, bicho: corpo, tr, objeto: jeito.objeto?.({ D, troca, frente, tr, hit }), quadro(t) {
    q.corre = t >= troca && t < assenta;
    if (q.corre) { q.pose = corpo.pose(t); q.x = tr.x(t) * ALTURA; } else { q.pose = escultura; roteiro(q.pose, t < troca ? desce : sobe, t < troca ? t : t - assenta); q.x = t < troca ? 0 : D * ALTURA; }
    q.y = 0; q.vira = vira(t) * viraVolta(t); q.giro = q.corre ? giros.reduce((s, f) => s + f(t), 0) : 0; q.sai = sai(t); q.entra = entra(t); return q;
  } };
}

// uma casa: a própria escultura dá um pulinho levando o tronco
function pulinho(L) {
  const p0 = .15, p1 = .45, p2 = .60, dur = .9, chaves = [[0, SENTADA], [.08, PRONTA], [p0, PRONTA], [p0 + .12, SENTADA], [p1, SENTADA], [p1 + .06, PRONTA], [p1 + .22, SENTADA]];
  const x = trilho([[0, 0], [p0, 0], [p1, L * .93], [p2, L], [dur, L]]), q = { pose: new Float32Array(MOLDE.n), corre: false, vira: 0, sai: 1, entra: 0 };
  return { dur, hit: 0, junto: true, eventos: [[p0, 'pulo'], [p1, 'poeira'], [p1, 'pousa']], quadro(t) {
    roteiro(q.pose, chaves, t); q.x = x(t); q.y = t < p1 ? arco(t, p0, p1, 0, 0, .24) : arco(t, p1, p2, 0, 0, .04);
    bicho.solto?.(q.pose, t < p1 ? arco(t + .03, p0, p1, 0, 0, .24) - arco(t - .03, p0, p1, 0, 0, .24) : arco(t + .03, p1, p2, 0, 0, .04) - arco(t - .03, p1, p2, 0, 0, .04));
    // inclina para trás na saída e para a frente na chegada, como quem acompanha o pulo
    q.giro = 0; q.esc = 1 - .09 * bump(t, .03, .12, p0, p0 + .05) + tranco(t, p1, .11) + tranco(t, p2, .04); return q;
  } };
}
return cena;
}
