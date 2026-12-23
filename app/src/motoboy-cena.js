// Cenas do motoboy: a moto anda na estrada em L quando o caminho está livre; com peça na frente, salta por cima
// ou passa no corredor, devagar, entre as duas peças do meio.
// Tudo em casas e segundos no ritmo casual. A posição é a do ponto onde o pneu de trás encosta no chão.
import { mistura, rampa, fio, trilho } from './boneco.js';
import { MOTOBOY, PARADO } from './motoboy.js';

const { PI, sin, cos, atan2, atan, hypot, min, max, abs, round, floor } = Math, RAD = PI / 180, I = MOTOBOY.i;
const K = 1.14, BASE = .2 * K, AFUNDA = .048 * K, RECUA = .108 * K, RAIO = .163 * K, RAIOF = .145 * K, ENTRE = .4765 * K, BORDA = .28 * K, G = 12;
export const CHAO = 30.3;                                                      // inclinação com as duas rodas no chão (0 = empinada, como na escultura)
const faixa = (x, a, b) => min(b, max(a, x)), volta = a => atan2(sin(a), cos(a)), bump = (t, a, b, c, d) => rampa(t, a, b) * (1 - rampa(t, c, d));

// reta, curva, reta; ou só a reta. ponto(s) = [x, z, rumo], e continua reto depois das pontas
function trajeto(A, quina, B, r) {
  const d = (p, q) => hypot(q.x - p.x, q.z - p.z), un = (p, q) => { const l = d(p, q); return { x: (q.x - p.x) / l, z: (q.z - p.z) / l }; };
  if (!quina) { const u = un(A, B), n = atan2(u.x, u.z); return { total: d(A, B), curva: () => 0, c0: 9, c1: 9, ponto: s => [A.x + u.x * s, A.z + u.z * s, n] }; }
  const u = un(A, quina), w = un(quina, B), a = d(A, quina) - r, arco = r * PI / 2, b = d(quina, B) - r, lado = u.z * w.x - u.x * w.z, n = atan2(u.x, u.z), C = { x: quina.x - u.x * r + w.x * r, z: quina.z - u.z * r + w.z * r };
  return {
    total: a + arco + b, c0: a, c1: a + arco, lado, curva: s => s > a && s < a + arco ? lado / r : 0,
    ponto(s) {
      if (s <= a) return [A.x + u.x * s, A.z + u.z * s, n];
      if (s >= a + arco) { const e = s - a - arco; return [quina.x + w.x * (r + e), quina.z + w.z * (r + e), n + lado * PI / 2]; }
      const f = (s - a) / r; return [C.x - w.x * r * cos(f) + u.x * r * sin(f), C.z - w.z * r * cos(f) + u.z * r * sin(f), n + lado * f];
    }
  };
}

/* c: { A, B: {x, z}, yaw: para onde a peça olha parada, quina: {x, z} da curva do L livre ou null (salta), cap: tipo da peça capturada ou null, v: variação, folga: a casa de dentro da curva está vazia } */
export function cenaMotoboy({ A, B, yaw, quina, cap, v, folga = true }) {
  const rota = trajeto(A, quina, B, .40), fim = rota.total, ev = [], S = [], Y = [], P = [], corredor = !quina && v === 2 && !cap, salta = !quina && !corredor, grau = !!quina && v === 2, ultima = quina ? hypot(B.x - quina.x, B.z - quina.z) : 0;
  const rumo0 = rota.ponto(0)[2], rumo1 = rota.ponto(fim)[2], ida = volta(rumo0 - yaw), vem = volta(yaw - rumo1);
  const DESCANSO = BASE - AFUNDA; let hit = 0, ar = [], lombada = null, passagem = null;
  const cs = s => s + RECUA;                                                   // do ponto do pneu para o centro da peça

  // 1. o celular toca, ele aceita, vira a moto e acelera parado
  const toca = .10, aceita = .44, gira0 = .30, gira1 = gira0 + (abs(ida) > .1 ? .16 + .08 * abs(ida) : 0), sai = max(aceita + .12, gira1 + .06);
  ev.push([toca, 'pedido'], [aceita, 'aceita'], [sai - .16, 'acelera']);
  S.push([0, 0, 0], [sai, 0, 0]); Y.push([0, DESCANSO, 0], [sai - .16, DESCANSO, 0], [sai, DESCANSO, 0]);
  P.push([0, 0, 0], [gira0, 0], [(gira0 + gira1) / 2, abs(ida) > .1 ? -7 : 0], [gira1, 0], [sai - .10, 7], [sai, 2]);
  let t = sai;

  if (salta) {
    // 2a. rampa curta saindo da base, voo e pouso com a roda de trás
    const r0 = .04, r1 = .60, alta = .40, vx = [2.35, 2.25, 2.3][v], sobe = x => BASE + alta * faixa((x - r0) / (r1 - r0), 0, 1) ** 2;
    lombada = { de: r0, ate: r1, h: sobe };
    const sl = cs(r1), T0 = 2 * sl / vx * .94, decola = t + T0, pouso = fim - vx * .06, voo = (pouso - sl) / vx, y0 = BASE + alta, vy = (BASE - y0 + .5 * 14 * voo * voo) / voo;
    S.push([decola, sl, vx], [decola + voo, pouso, vx], [decola + voo + .15, fim, 0]);
    ar.push([decola, decola + voo, y0, vy, 14]); ev.push([decola, 'pulo'], [decola + voo, 'pousa']);
    const inc = -atan(2 * alta / (r1 - r0)) / RAD; // bico para cima acompanhando a rampa
    P.push([t + T0 * .45, 12], [decola - .05, CHAO + inc], [decola + .02, CHAO + inc - 2]);
    P.push([decola + voo * .5, 6], [decola + voo, -4]);
    t = decola + voo; if (cap) hit = t - .03;
  } else {
    // 2b. sai da base empinando e cai na estrada
    const vs = 2.5, s1 = cs(BORDA - .02), T1 = 2 * s1 / vs, q = sqrtq(BASE), larga = t + T1, cai = larga + q, sc = s1 + vs * q;
    S.push([larga, s1, vs], [cai, sc, vs]); ar.push([larga, cai, BASE, 0, G]); ev.push([larga, 'pulo'], [cai, 'poeira']);
    P.push([larga - .05, -9], [cai, -5]); t = cai;
    if (grau) P.push([t + .14, -3]); else P.push([t + .15, CHAO]);
    const vc = v === 1 ? 3.3 : 2.9, meio = (rota.c0 + rota.c1) / 2;
    if (cap) {
      // 3b. freia de frente para a peça, levanta a traseira, empina e bate com a roda da frente
      const para = fim - .98, vm = 3.4, corre = max(.15, para - sc - .5), T2 = 2 * corre / (vs + vm);
      S.push([t + T2, sc + corre, vm]); t += T2; const f = 2 * (para - sc - corre) / vm; S.push([t + f, para, 0]); ev.push([t, 'freia'], [t + f * .5, 'poeira']);
      P.push([t, CHAO], [t + f * .8, CHAO + 17], [t + f + .14, CHAO], [t + f + .30, -8], [t + f + .42, 13], [t + f + .52, 6], [t + f + .66, 10]);
      hit = t + f + .41; ev.push([hit, 'golpe']); t += f + .66;
      const voo = .40, vh = (fim - .12 - para) / voo; S.push([t, para, 0], [t + .10, para + .05, vh], [t + .10 + voo * .92, fim - .12, vh], [t + .10 + voo * .92 + .15, fim, 0]);
      ar.push([t + .08, t + .10 + voo * .92, 0, (BASE + .5 * G * (voo * .92 + .02) ** 2) / (voo * .92 + .02), G]); ev.push([t + .08, 'pulo'], [t + .10 + voo * .92, 'pousa']);
      P.push([t + .08, -8], [t + .28, 2], [t + .10 + voo * .92, -3]); t += .10 + voo * .92;
    } else {
      // 3a. curva inclinada, lombada no fim da estrada e salto para cima da base nova
      const longe = ultima > 1.5 ? .92 : .46, T = .27, va = longe / T, labio = fim - va * .06 - longe, h = .15, r1 = labio - RECUA, r0 = r1 - .42; lombada = { de: r0, ate: r1, h: x => h * faixa((x - r0) / .42, 0, 1) ** 1.6 };
      const cai0 = t, anda = (s, vel) => { const [, a, b] = S.at(-1), d = s - a; if (d > .02) { t += 2 * d / (b + vel); S.push([t, s, vel]); } };
      if (corredor) {
        // devagar entre as duas peças, buzinando curtinho, e abre o acelerador quando passa
        const m = fim / 2; anda(m - .34, 1.15); ev.push([t - .14, 'bi'], [t + .06, 'bi'], [t + .24, 'bi']); passagem = [t - .30, 0]; anda(m + .22, 1.15); passagem[1] = t + .10; ev.push([t, 'acelera']);
      } else { anda(rota.c0, vc); anda(meio, vc * .94); if (labio > rota.c1 + .1) anda(rota.c1, vc); }
      anda(labio, va);
      // grau: segura a frente no alto, corrigindo no acelerador
      if (grau) { const n = max(2, round((t - .3 - cai0) / .20)); for (let j = 1; j < n; j++) P.push([cai0 + .14 + (t - .44 - cai0) * j / n, j % 2 ? 4 : -4]); for (let j = 0; j < 3; j++) ev.push([cai0 + .2 + j * .17, 'corta']); }
      const y0 = h, vy = (BASE - y0 + .5 * G * T * T) / T; ar.push([t, t + T, y0, vy, G]); ev.push([t, 'pulo'], [t + T, 'pousa']);
      if (grau) P.push([t - .3, 6]); else P.push([t - .20, CHAO]);
      P.push([t - .02, 6], [t + T * .5, -2], [t + T, -4]); S.push([t + T, labio + longe, va], [t + T + .15, fim, 0]); t += T;
    }
  }
  const pousou = t, tq = PI * 2;
  // 4. assenta empinada na base nova, volta para a posição de tabuleiro, duas buzinas
  P.push([t + .10, 9], [t + .24, -4], [t + .36, 1], [t + .46, 0]);
  const g0 = t + .10, g1 = g0 + (abs(vem) > .1 ? .18 + .08 * abs(vem) : 0), dur = max(t + .56, g1 + .20); ev.push([t + .16, 'buzina'], [t + .34, 'buzina']);
  ev.sort((a, b) => a[0] - b[0]);

  const s = trilhoV(S), inc = fio(P), vel = t => (s(t + .012) - s(t - .012)) / .024;
  const chao = x => {                                                          // altura do piso embaixo do pneu de trás, x = distância dele até o começo
    if (lombada && x > lombada.de && x < lombada.ate) return lombada.h(x);
    return x < BORDA ? BASE : x > fim - BORDA && !salta ? BASE : salta && x > 1 ? BASE : 0;
  };
  function alto(t) {
    for (const [a, b, y0, vy, g] of ar) if (t >= a && t < b) return y0 + vy * (t - a) - .5 * g * (t - a) ** 2;
    const y = t > pousou ? BASE : cap && !salta && t > ar[0][1] ? 0 : chao(s(t) - RECUA), so = y > BASE - .001 && y < BASE + .001;
    // borracha: o pneu achata um pouco na base, como na escultura
    return y - (so ? AFUNDA * (t > pousou ? rampa(t, pousou, pousou + .07) + .5 * bump(t, pousou, pousou + .07, pousou + .07, pousou + .2) : 1 - rampa(t, sai, sai + .18)) : 0);
  }
  const freando = t => cap && !salta ? max(0, inc(t) - CHAO) * RAD : 0, liso = (f, t, d) => (f(t - d) + 2 * f(t) + f(t + d)) / 4;
  const inclina = t => { const x = s(t); let k = 0; for (let j = -4; j <= 4; j++) k += rota.curva(x + j * .07 + .06); k /= 9; const w = vel(t); return faixa(atan(w * w * k / 9) / RAD, -TETO, TETO); };
  const deita = t => (liso(inclina, t, .03)), TETO = folga ? v === 1 ? 50 : 40 : 24, andou = s(dur), voltasT = round(andou / RAIO / tq) || 1, voltasF = round(andou / RAIOF / tq) || 1;
  const queima = t => rampa(t, sai - .16, sai + .12);                          // a roda de trás patina antes de sair

  return {
    dur, hit, eventos: ev, rota, fim, salta, lombada, chao, sai, aceita, toca, pousou, passagem,
    distancia: s,
    quadro(t) {
      const x = s(t), g = rampa(t, gira0, gira1 + .001), w = rampa(t, g0, g1 + .001), pisa = x - RECUA;
      let [cx, cz, r] = rota.ponto(x); r = rumo0;
      // o rumo é o da corda entre as duas rodas
      const a = rota.ponto(x - .10), b = rota.ponto(x + ENTRE - .10); if (quina) { r = atan2(b[0] - a[0], b[1] - a[1]); if (x < .02) r = rumo0; if (x > fim - .02) r = rumo1; }
      if (quina) { const e = rampa(x, fim - .3, fim - .02); r = r + volta(rumo1 - r) * e; }
      const rumo = t < sai ? yaw + ida * g : t > g0 ? rumo1 + vem * w : r;
      const p = inc(t), ds = -deita(t), balanco = salta && v === 1 ? 26 * bump(t, ar[0][0], ar[0][0] + .22, ar[0][1] - .22, ar[0][1]) : 0;
      const pose = new Float32Array(MOTOBOY.n), poe = (n, x, y = 0, z = 0) => pose.set([x, y, z], I[n]);
      const n = queima(t);
      const acel = faixa((vel(t + .03) - vel(t - .03)) / .06, -14, 14), sobe = faixa((alto(t - .02) - alto(t - .07)) / .05, -3, 3);
      poe('moto', p); poe('torso', p * .42 + faixa(acel * .7, -8, 9) - 2.5 * sobe, 0, ds * -.12); poe('cabeca', p * .06 + faixa(acel * .3, -4, 4) + (salta ? 10 * bump(t, ar[0][0] + .1, ar[0][0] + .3, ar[0][1] - .1, ar[0][1]) : 0), ds * -.35, ds * -.35);
      poe('mochila', p * .42 + faixa(acel * .7, -8, 9) + 5 * sobe, 0, ds * -.05);
      // olha para o celular quando toca
      pose[I.cabeca] += 13 * bump(t, toca, toca + .10, aceita, aceita + .12);
      // no corredor confere um retrovisor e o outro
      if (passagem) { const w = bump(t, passagem[0], passagem[0] + .15, passagem[1] - .1, passagem[1] + .1); pose[I.cabeca + 1] += 34 * w * sin((t - passagem[0]) / (passagem[1] - passagem[0]) * PI * 2); pose[I.torso] -= 5 * w; }
      const joelho = v === 1 ? 60 * min(1, abs(ds) / 40) : 0; poe('coxaE', p, 0, ds < 0 ? 0 : joelho); poe('coxaD', p, 0, ds < 0 ? -joelho : 0);
      const tr = (x / andou) * 360; poe('rodaT', p + tr * voltasT + 720 * n * (t < dur ? 1 : 0)); poe('rodaF', p + tr * voltasF);
      const y = alto(t) + ENTRE * sin(freando(t)), k = rampa(t, dur - .12, dur); if (k > 0) mistura(pose, pose, fimDe(pose), k);
      return { x: cx + sin(rumo) * -RECUA, z: cz + cos(rumo) * -RECUA, y, rumo, tomba: ds + balanco, giro: balanco * .8, pose, farol: rampa(t, aceita, aceita + .1) * (1 - rampa(t, dur - .15, dur)), chao: chao(pisa),
        velocidade: vel(t), sai: 1 - rampa(t, sai + (salta ? .42 : .34), sai + (salta ? .60 : .50)), entra: cap ? rampa(t, hit + (salta ? -.12 : .10), hit + (salta ? .02 : .28)) : rampa(t, pousou - .52, pousou - .30) };
    }
  };
  // descanso com o mesmo número de voltas nas rodas e na moto, para não girar ao misturar
  function fimDe(p) { const o = new Float32Array(PARADO); for (let k = 3; k < o.length; k++) o[k] += 360 * round((p[k] - o[k]) / 360); return o; }
}
const sqrtq = h => Math.sqrt(2 * h / G);
// distância no tempo: passa por [t, s, v] sem voltar para trás
const trilhoV = p => fio(p);
