// Cenas da espada-de-são-jorge: gira no vaso, puxa com as raízes, some na terra e brota adiante, gira as folhas como hélice
// e, na captura, dá golpe de espada. x em casas ao longo do caminho; y em unidades do modelo; segundos no ritmo casual.
import { rampa, fio, trilho, arco, tranco } from './boneco.js';
import { PLANTA, DE_PE, LADO, dobra, todas, tomba, venta, giraCopa } from './planta.js';
import { espirro, acaso } from './particulas.js';

const { PI, sin, cos, abs, max, min, round, ceil, floor } = Math, CHAO = -.168, RAD = PI / 180;
const bump = (t, a, b, c, d) => rampa(t, a, b) * (1 - rampa(t, c, d));

/* L = distância em casas (na diagonal), casas = quantas casas anda, v = variação, cap = tipo da capturada, volta = giro até olhar para onde vai */
export function cenaPlanta(L, casas, v, cap, volta = PI) {
  const ev = [], solo = [], q = { pose: new Float32Array(PLANTA.n), corre: false, vira: 0, giro: 0, esc: 1, sai: 1, entra: 0, rumo: null };
  const terra = (t, x, n = 9, o) => { solo.push(...espirro('terra', t, [x, .05, 0], n, { r: .034, sobe: 1.5, abre: .8, vida: .45, ...o })); }, monte = (t, x, r = .20, vida = .7) => solo.push({ tipo: 'monte', fica: true, t, vida, p: [x, .01, 0], r, g: 0 });
  const folhas = (t, x, y, n, o) => solo.push(...espirro('folha', t, [x, y, 0], n, { r: .075, sobe: 1.2, abre: 1.1, vida: .75, g: 5, ar: 2.2, gira: 7, ...o }));
  const broto = (t, x, z, vida, r) => solo.push({ tipo: 'broto', fica: true, cresce: .3, t, vida, p: [x, .05, z], r, g: 0, rumo: x * 9, inc: .25 * sin(x * 7) });
  const fecha = o => { ev.sort((a, b) => a[0] - b[0]); while (ev.length && ev.at(-1)[0] >= o.dur) ev.pop(); return { hit: 0, junto: false, eventos: ev, particulas: solo, ...o }; };

  // ---- uma casa: leva a base junto ----
  if (casas < 2 && !cap) {
    const p0 = .16, p1 = .48, p2 = .62, dur = 1.0, x = trilho([[0, 0], [p0, 0], [p1, L * .95], [p2, L], [dur, L]]); ev.push([p0, 'pulo'], [p1, 'pousa'], [p1, 'poeira'], [p0 + .02, 'folha']);
    // v0: uma volta no ar, folhas atrasadas; v1: folhas fechadas no pulo e abertas na chegada; v2: arrasta de quina em quina
    if (v === 2) {
      const n = 3, a = .10, T = .25, b = a + n * T, fim = b + .30; ev.length = 0; for (let i = 0; i < n; i++) ev.push([a + (i + 1) * T - .02, 'terra']); ev.push([a, 'folha']);
      return fecha({ dur: fim, junto: true, quadro(t) { q.pose.set(DE_PE); const w = max(0, min(n, (t - a) / T)), k = min(n - 1, floor(w)), u = w - k, l = k % 2 ? 1 : -1, g = (t < b ? sin(PI * u) : 0) * 11 * l; q.x = t >= b ? L : L * (k + rampa(u, .1, .9)) / n; q.y = 0; q.incLado = g; const m = 16 * l * (t < b ? sin(PI * max(0, u - .2) / .8) : 0) + 12 * bump(t, b - .02, b + .02, b + .03, fim) * sin((t - b) * 24); venta(q.pose, 0, -m); q.esc = 1 + tranco(t, b, .05); return q; } });
    }
    return fecha({ dur, junto: true, quadro(t) {
      q.pose.set(DE_PE); q.x = x(t); q.y = t < p1 ? arco(t, p0, p1, 0, 0, .21) : arco(t, p1, p2, 0, 0, .035); q.esc = 1 - .08 * bump(t, .03, .12, p0, p0 + .05) + tranco(t, p1, .10) + tranco(t, p2, .04);
      if (v === 0) { const g = t => 360 * rampa(t, p0 - .02, p1 + .02); q.giro = g(t); const atraso = g(t) - g(t - .07); todas(q.pose, () => [min(24, atraso * .16), -min(34, atraso * .30)]); }
      else todas(q.pose, () => -9 * bump(t, .04, .14, p1 - .08, p1) + 34 * bump(t, p1 - .04, p1 + .08, p1 + .12, dur - .06) + 8 * bump(t, p1 + .05, p1 + .1, dur - .3, dur) * sin((t - p1) * 26));
      const c = t < p1 ? (t - p0) / (p1 - p0) : 0; if (c > 0 && c < 1) venta(q.pose, -9 * sin(PI * c), 0); return q;
    } });
  }

  // ---- mais longe ----
  const longo = casas >= 4, perto = false, D = L, passo = L / casas, brota = !perto && !(cap && casas < 2) && (longo ? v === 2 : v === 1), helice = !perto && longo && v === 0, puxa = !perto && !brota && !helice, F = [], S = [], V = [], G = [], X = [[0, 0, 0]], pulos = [], buracos = [];
  const t0 = .16, para = cap ? D - .82 : D; let t = t0, hit = 0, ini = null, fimCorre = null;
  if (brota) {
    // afunda no vaso de terra da própria casa e brota nas casas do caminho
    const N = cap ? casas - 1 : casas, T = .34; let xi = 0; ev.push([t0 - .06, 'terra']); for (let i = 0; i < N; i++) {
      const xf = cap && i === N - 1 ? para : (i + 1) * passo, a = t0 + i * T * (casas > 4 ? .82 : 1), d = T * (casas > 4 ? .82 : 1); buracos.push([a, a + d * .42, a + d * .52, a + d, xi, xf]); terra(a + d * .20, xi, 10); monte(a + d * .10, xi, .26, .6); terra(a + d * .56, xf, 12); if (i < N - 1 || cap) { monte(a + d * .45, xf, .26, .7); } folhas(a + d * .62, xf, .5, 3, { f: .7 }); ev.push([a + d * .5, 'brota'], [a + d * .56, 'terra']); xi = xf; t = a + d; }
  } else if (!perto) {
    const de = .56, ate = cap ? para : D - .60, viaja = max(0, ate - de), t1 = t0 + .30; pulos.push([t0, t1, 0, CHAO, .15]); ev.push([t0, 'pulo'], [t1, 'pousa'], [t1, 'poeira']); X.push([t0, 0, 0], [t1, de, 1]); t = t1; terra(t1, de, 6);
    const n = max(1, min(4, round(viaja / .52))), T = max(.16, helice ? min(1.75, viaja / 4.4 + .1) : longo ? min(1.7, viaja / 3.6 + .1) : n * .27), a = t, b = t + T; ini = a; fimCorre = b;
    if (helice) {
      X.push([a + .08, de + viaja * .06], [b - .10, de + viaja * .92], [b, ate, 0]); ev.push([a - .05, 'helice'], [a + T * .5, 'helice']); for (let x = de; x < ate; x += .16) { const w = a + T * (x - de) / viaja; solo.push(...espirro('poeira', w, [x, .05, 0], 3, { r: .06, sobe: .5, abre: 1.3, vida: .4, g: 1 })); if (acaso(x * 31) < .35) folhas(w, x, .5, 1); }
    } else if (longo) {
      // desliza na terra e uma trilha de brotos nasce atrás
      X.push([a + T * .15, de + viaja * .1], [b - T * .12, de + viaja * .93], [b, ate, 0]); F.push([a, 0], [a + .10, -11], [b - .12, -9], [b + .02, 11], [b + .18, 0]); for (let x = .30, i = 0; x < ate - .05; x += .17, i++) { const w = a + T * max(0, (x - de) / viaja); broto(w + .06, x, .10 * (i % 2 ? 1 : -1), 1.0, .12 + .05 * acaso(i)); terra(w, x, 2, { r: .024 }); if (i % 3 === 0) ev.push([w + .04, 'brota']); } ev.push([a, 'terra'], [b, 'terra']);
    } else {
      // raízes: finca, puxa, finca, puxa
      for (let i = 0; i < n; i++) { const c = a + T * i / n, d = T / n, x = de + viaja * i / n; X.push([c + d * .38, x, 0], [c + d, x + viaja / n, 0]); F.push([c, 0], [c + d * .30, 13], [c + d * .75, -9]); terra(c + d * .36, x + .30, 5); solo.push(...[-.13, 0, .13].map(z => ({ tipo: 'broto', fica: true, cresce: .35, t: c, vida: d * 1.05, p: [x + .22, .02, z], r: .15, g: 0, inc: 1.35, rumo: -z * 2 }))); ev.push([c + d * .36, 'terra']); } F.push([b, 0]);
    }
    t = b;
  }
  if (cap) {
    const a = t + (perto ? .04 : .06); V.push([a, 0]);
    if (v === 1) {
      // a folha maior desce como cancela, da direita para a esquerda, duas vezes
      hit = a + .30; G.push([a, 0], [a + .16, 58], [a + .30, -30], [a + .44, -62], [a + .60, 26], [a + .76, 0]); ev.push([a + .20, 'corte'], [a + .46, 'corte'], [hit, 'golpe']); folhas(hit, D - .2, .7, 6, { frente: .6 }); t = a + .72;
    } else if (v === 2) {
      // folhas abertas girando: a peça da frente é soprada para longe
      hit = a + .34; ev.push([a + .06, 'helice'], [hit, 'golpe']); for (let i = 0; i < 26; i++) solo.push({ tipo: i % 4 ? 'poeira' : 'folha', t: a + .16 + .016 * i, vida: .5, p: [D - .55, .35 + .5 * acaso(i), .4 * (acaso(i + 3) - .5)], v: [2.6 + acaso(i + 5), .3, 1.2 * (acaso(i + 8) - .5)], g: .5, r: i % 4 ? .05 : .07, gira: 8 }); t = a + .70;
    } else {
      // golpe de espada: arma para trás e desce por cima
      hit = a + .30; ev.push([a + .20, 'corte'], [hit, 'golpe']); folhas(hit, D - .15, .8, 7, { frente: .6 }); t = a + .56;
    }
    V.push([hit, 1], [t, 2]);
  }
  const a = V.length ? V[0][0] : 0, lam = v === 1 ? 'cancela' : v === 2 ? 'helice' : 'espada', s0 = t + .06, s1 = s0 + .30, direto = brota && !cap, dur = direto ? t + .34 : s1 + .42;
  if (!direto) { pulos.push([s0, s1, perto ? 0 : CHAO, 0, .19]); X.push([s0, perto ? 0 : cap ? para : D - .60, 0], [s1, D, 0]); ev.push([s0, 'pulo'], [s1, 'pousa']); }
  const x = fio(X), ff = F.length ? fio(F) : () => 0, fg = G.length ? fio(G) : () => 0;
  const alto = t => { for (const [a, b, y0, y1, h] of pulos) { if (t < a) return y0; if (t < b) return arco(t, a, b, y0, y1, h); } return 0; };
  const t1 = t0 + .30, vaiAte = brota ? t0 + .1 : perto ? .24 : t1, vemDe = direto ? t - .02 : s0 - .04, vemAte = direto ? t + .22 : s1 + .04;
  return fecha({ dur, hit, quadro(t) {
    q.pose.set(DE_PE); q.x = x(t); q.y = alto(t); q.esc = 1; q.giro = 0; const p = q.pose;
    if (brota && t <= buracos.at(-1)[3] + (direto ? 9 : 0)) {
      // no buraco: encolhe para dentro da terra, corre por baixo e sobe esticando
      let f = 0, y = 0, xx = 0; const m = buracos.length; buracos.forEach(([a, b, c, d, xi, xf], i) => { if (t >= a) { const baixo = rampa(t, a, b), cima = rampa(t, c, d); f = baixo * (1 - cima); xx = t < (b + c) / 2 ? xi : xf; const alvo = i === m - 1 && !cap ? 0 : CHAO, de = i ? CHAO : 0; y = (t < c ? de + (-.95 - de) * baixo : -.95 + (alvo + .95) * cima); y += (alvo === 0 ? .05 : .06) * bump(t, d - .10, d, d, d + .10); } });
      q.x = xx; q.y = y; todas(p, () => -10 * f + 26 * bump(t, buracos.at(-1)[3] - .08, buracos.at(-1)[3] + .03, buracos.at(-1)[3] + .06, buracos.at(-1)[3] + .28)); q.giro = 200 * rampa(t, buracos[0][0], buracos[0][1]) - 200 * rampa(t, buracos.at(-1)[2], buracos.at(-1)[3]); q.esc = 1 + .08 * f; if (direto) q.esc += tranco(t, buracos.at(-1)[3], .08);
    } else if (brota && !cap) q.x = D;
    else if (brota && cap && t < s0) { q.x = para; q.y = CHAO; }
    const i = ff(t); if (i) tomba(p, i, 0, .75);
    if (helice) { const g = bump(t, t0 + .06, t1 + .06, fimCorre - .14, fimCorre + .04); todas(p, () => 66 * g); const w = (t - t0 - .06), dT = fimCorre + .10 - t0 - .06, u = max(0, min(1, w / dT)); giraCopa(p, 360 * round(dT * 3.4) * (u < .2 ? 2.78 * u * u : u > .8 ? 1 - 2.78 * (1 - u) ** 2 : .111 + (u - .2) * 1.296)); q.y += g * .10; tomba(p, 9 * g, 0); }
    if (pulos.length) for (const [a, b] of pulos) { const c = (t - a) / (b - a); if (c > 0 && c < 1) venta(p, -14 * sin(PI * c), 0); }
    if (!brota && !perto) q.esc += tranco(t, t1, .07); q.esc -= .08 * bump(t, .02, .11, t0, t0 + .05) * (perto ? 0 : 1);
    if (cap) {
      const e = bump(t, a, a + .12, s0 - .04, s0 + .06);
      if (lam === 'espada') { const g = fgolpe(t - a); dobra(p, 0, g, 0, [.42, .74, 1.02]); tomba(p, g * .17, 0, 0); todas(p, f => f ? -6 * e : 0); }
      else if (lam === 'cancela') { const g = fg(t); dobra(p, 0, 58 * e, 0, [.5, .8, 1]); giraCopa(p, g); tomba(p, 5 * e, 0); }
      else { const g = bump(t, a, a + .16, a + .54, a + .70), u = max(0, min(1, (t - a) / .70)); todas(p, () => 58 * g); giraCopa(p, 1080 * u * u * (3 - 2 * u)); tomba(p, 12 * g, 0); }
    }
    if (!direto) { q.esc += -.07 * bump(t, s0 - .07, s0 - .01, s0, s0 + .05) + tranco(t, s1, .10); todas(p, () => 24 * bump(t, s1 - .03, s1 + .06, s1 + .10, dur - .05)); }
    q.rumo = volta * rampa(t, .05, vaiAte) * (1 - rampa(t, vemDe, vemAte));
    q.sai = 1 - (brota ? rampa(t, t0 + .10, t0 + .26) : rampa(t, perto ? s0 + .12 : t0 + .18, perto ? s0 + .32 : t0 + .38)); q.entra = direto ? rampa(t, buracos.at(-1)[2] - .06, buracos.at(-1)[2] + .12) : rampa(t, cap ? hit + .14 : s1 - .42, cap ? hit + .34 : s1 - .22); return q;
  } });
}
// ângulo da folha maior no golpe: arma para trás, desce com tudo, treme e volta
const fgolpe = fio([[0, 0], [.16, -46], [.30, 84], [.36, 72], [.42, 78], [.62, 0]]);
