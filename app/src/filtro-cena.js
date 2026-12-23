// Cenas do filtro: pula batendo a tampa, escorrega na poça, anda gingando, surfa no próprio jato e molha quem captura.
// x em casas ao longo do caminho; y em unidades do modelo (0 = em cima da base); segundos no ritmo casual.
import { rampa, fio, trilho, arco, tranco } from './boneco.js';
import { FILTRO, EM_PE, tomba, tampa, registro } from './filtro.js';
import { espirro, acaso } from './particulas.js';

const { PI, sin, cos, abs, max, min, round, ceil, floor } = Math, CHAO = -.172, ALT = 1.12 * 1.14, BICA = [.228 * ALT, .35 * ALT];
const bump = (t, a, b, c, d) => rampa(t, a, b) * (1 - rampa(t, c, d));
// tampa solta: pula, quica duas vezes e assenta; devolve altura e os instantes em que bate
function quica(t0, alto, d = .30) { const l = [[t0, d, alto], [t0 + d, d * .55, alto * .30], [t0 + d * 1.55, d * .34, alto * .11]]; return { y: t => { for (const [a, k, h] of l) if (t > a && t < a + k) { const u = (t - a) / k; return h * 4 * u * (1 - u); } return 0; }, bate: l.map(([a, k]) => a + k), fim: t0 + d * 1.89 }; }

/* L = distância em casas, casas = quantas anda, v = variação, cap = tipo da capturada, volta = giro até olhar para onde vai */
export function cenaFiltro(L, casas, v, cap, volta = PI) {
  const ev = [], gotas = [], pulos = [], q = { pose: new Float32Array(FILTRO.n), corre: false, vira: 0, giro: 0, esc: 1, sai: 1, entra: 0, rumo: null, inc: null };
  const agua = (t, p, n, o) => gotas.push(...espirro('agua', t, p, n, { r: .032, ...o })), poca = (t, x, r, vida = 1, z = 0) => gotas.push({ tipo: 'poca', fica: true, t, vida, p: [x, .03, z], r, g: 0 });
  const bate = c => c.bate.forEach(t => ev.push([t, 'tampa']));
  const fecha = o => { ev.sort((a, b) => a[0] - b[0]); while (ev.length && ev.at(-1)[0] >= o.dur) ev.pop(); return { hit: 0, junto: false, eventos: ev, particulas: gotas, ...o }; };

  // ---- uma casa: leva a base junto ----
  if (casas < 2 && !cap) {
    if (v === 0) {
      const p0 = .16, p1 = .46, p2 = .60, dur = 1.02, x = trilho([[0, 0], [p0, 0], [p1, L * .95], [p2, L], [dur, L]]), c = quica(p0 + .10, .23, .32); bate(c); ev.push([p0, 'pulo'], [p1, 'pousa'], [p1, 'poeira']); agua(p0 + .16, [L * .45, 1.35, 0], 5, { sobe: 1.2, abre: .35, r: .022 });
      return fecha({ dur, junto: true, quadro(t) { q.pose.set(EM_PE); q.x = x(t); q.y = t < p1 ? arco(t, p0, p1, 0, 0, .20) : arco(t, p1, p2, 0, 0, .03); q.esc = 1 - .07 * bump(t, .03, .12, p0, p0 + .05) + tranco(t, p1, .09) + tranco(t, p2, .03); const y = c.y(t); tampa(q.pose, y, 0, 14 * sin((t - p0) * 13) * min(1, y * 9)); return q; } });
    }
    if (v === 1) {
      // pinga uma gota, a poça cresce e ele escorrega nela
      const a = .42, b = 1.02, dur = 1.34, x = fio([[a, 0, 0], [a + .12, L * .06], [b, L, 0]]), c = quica(b + .02, .07, .18); bate(c); ev.push([.08, 'pinga'], [.30, 'pinga'], [a, 'agua'], [b, 'pousa']);
      for (const t of [.06, .24]) gotas.push({ tipo: 'agua', t, vida: .34, p: [BICA[0], BICA[1], 0], v: [0, 0, 0], g: 9, r: .036 }); for (let i = 0; i < 6; i++) poca(.32 + i * .10, .34 + i * L * .14, .30 - .02 * abs(i - 2), .95, .05 * sin(i * 2)); agua(a + .14, [.45, .04, .2], 5, { abre: .7 }); agua(b - .05, [L + .25, .05, 0], 9, { frente: .5 });
      return fecha({ dur, junto: true, quadro(t) { q.pose.set(EM_PE); q.x = x(t); q.y = 0; q.vira = rampa(t, .12, .36) * (1 - rampa(t, b - .05, b + .22)); const l = -8 * bump(t, a, a + .12, b - .16, b) + 7 * bump(t, b - .1, b, b + .03, b + .2); q.incFrente = l; registro(q.pose, 80 * bump(t, 0, .06, .34, .44)); tampa(q.pose, c.y(t) + .02 * bump(t, a, a + .1, b - .2, b) * abs(sin(t * 30)), -l * .6); return q; } });
    }
    // anda gingando, um pé de cada vez, como quem arrasta um filtro cheio
    const n = 3, a = .10, T = .24, b = a + n * T, dur = b + .26; for (let i = 0; i < n; i++) ev.push([a + (i + 1) * T - .02, 'passo'], [a + (i + 1) * T, 'tampa']); ev.push([b, 'pousa']);
    return fecha({ dur, junto: true, quadro(t) {
      q.pose.set(EM_PE); const w = max(0, min(n, (t - a) / T)), k = min(n - 1, floor(w)), u = w - k, lado = k % 2 ? 1 : -1, ang = (t < b ? sin(PI * u) : 0) * 10 * lado; q.x = L * (k + rampa(u, .1, .9)) / n; if (t >= b) q.x = L; q.y = 0; q.vira = 0;
      const pos = [0, 15, -15, 0]; q.giro = pos[k] + (pos[k + 1] - pos[k]) * rampa(u, .1, .9); if (t >= b) q.giro = 0; q.incLado = ang; q.esc = 1 + tranco(t, b, .05); tampa(q.pose, .035 * abs(sin(PI * u)) * (t < b ? 1 : 0), 0, -ang * .8); return q;
    } });
  }

  // ---- mais longe: desce da base, atravessa pelo chão e sobe na base nova ----
  const longo = casas >= 4, perto = cap && casas < 2, D = L, jato = longo && v !== 1, surfa = longo && v === 1, ginga = !longo && v === 1, roda = !longo && v === 2;
  const de = .58, ate = cap ? D - .80 : D - .60, t0 = .16, t1 = t0 + .30, viaja = max(0, ate - de), jeito = cap ? v : 0;
  const X = [[0, 0, 0], [t0, 0, 0]], Y = [[0, 0], [t0, 0]], R = [], F = [], Z = [], C = [], G = []; let t = t0, ultima = 0, tp = [];
  const rumoVai = jato ? volta + (volta > .1 ? -PI : PI) : volta;                     // no jato a torneira aponta para trás
  if (!perto) {
    pulos.push([t0, t1, 0, CHAO, .16]); ev.push([t0, 'pulo'], [t1, 'pousa'], [t1, 'poeira']); X.push([t1, de]); t = t1; agua(t1, [de, .05, 0], 6); poca(t1 - .02, de, .34, .8);
    const veloc = jato ? 4.6 : surfa ? 3.9 : ginga ? 1.75 : 2.7, T = max(.18, min(1.3, viaja / veloc)), a = t, b = t + T; if (viaja > .05) X.push([b - T * .12, de + viaja * .93], [b, ate, 0]); else X[2][2] = 0; t = b; tp = [a, b];
    if (jato || surfa || roda) for (let x = de; x < ate; x += .20) poca(a + (x - de) / max(.1, viaja) * T, x, .24 + .06 * acaso(x * 7), .75, .07 * sin(x * 9));
    if (jato) {
      // o próprio jato empurra: gotas saem para trás o tempo todo
      ev.push([a - .02, 'jato'], [a + T * .4, 'agua']); for (let i = 0; i < 84; i++) { const u = i / 84, w = a - .10 + (T * .96) * u, x = de + viaja * min(1, max(0, (w - a) / T)) - BICA[0]; gotas.push({ tipo: i % 5 ? 'agua' : 'espuma', t: w, vida: .34, p: [x, .40, .02 * sin(i)], v: [-2.2 - acaso(i), -.2 + .9 * acaso(i + 40), .7 * (acaso(i + 80) - .5)], g: 7, r: .048 * (.7 + .6 * acaso(i + 7)) }); }
      F.push([a - .10, 0], [a + .10, 13], [b - .16, 11], [b, -8], [b + .16, 0]);
    } else if (surfa) {
      ev.push([a, 'agua'], [a + T * .5, 'agua'], [b, 'freia']); F.push([a, 0], [a + .12, -11], [b - .20, -9], [b, 15], [b + .22, 0]);
      for (let i = 0; i < 40; i++) { const u = i / 40, w = a + T * u, x = de + viaja * u; gotas.push({ tipo: i % 3 ? 'agua' : 'espuma', t: w, vida: .42, p: [x + .18, .06, .24 * (i % 2 ? 1 : -1)], v: [.9, 1.0 + .8 * acaso(i), (i % 2 ? 1 : -1) * (.5 + .5 * acaso(i + 3))], g: 7, r: .05 * (.7 + .6 * acaso(i + 7)) }); }
      agua(b, [ate + .1, 1.25, 0], 16, { frente: 1.1, sobe: 1.1, abre: .5 }); poca(b + .1, ate + .45, .40, .8);
    } else if (ginga) {
      const n = max(2, round(viaja / .34)); for (let i = 0; i < n; i++) { const w = a + T * (i + .5) / n, l = i % 2 ? 1 : -1; Z.push([a + T * i / n, 0], [w, 11 * l]); G.push([w, 13 * l]); C.push([w, -15 * l]); ev.push([a + T * (i + 1) / n, 'passo'], [w, 'tampa']); } Z.push([b, 0]); G.push([b, 0]); C.push([b, 0]); G.unshift([a, 0]); C.unshift([a, 0]);
    } else if (roda) {
      // pião: gira duas voltas espirrando água em volta
      ev.push([a, 'agua'], [b, 'tampa']); G.push([a - .05, 0, 0], [b + .05, 720, 0]); for (let i = 0; i < 30; i++) { const u = i / 30, w = a + T * u, an = u * 4 * PI; gotas.push({ tipo: 'agua', t: w, vida: .36, p: [de + viaja * u + .26 * cos(an), .42, .26 * sin(an)], v: [1.7 * cos(an), .6, 1.7 * sin(an)], g: 8, r: .036 }); } Z.push([a, 0], [a + T * .3, 7], [a + T * .7, -7], [b, 0]);
    } else { ev.push([a, 'agua']); F.push([a - .04, 0], [a + .10, -13], [b - .12, -11], [b, 9], [b + .16, 0]); agua(a + .06, [de + .1, .05, .2], 6, { abre: .7 }); agua(b, [ate + .28, .05, 0], 8, { frente: .7 }); }
  }
  let hit = 0; const cimaF = [], cimaP = [], tampaF = [], tampaY = []; let abre = null;
  if (cap) {
    const a = t + (perto ? .02 : .08), alvo = D - (perto ? 0 : ate);
    if (jeito === 2) {
      // a tampa voa como disco, acerta a outra peça e volta para o lugar
      hit = a + .34; tampaF.push([a + .10, 0, 0], [hit, alvo / ALT - .12], [hit + .30, 0, 0]); tampaY.push([a, 0], [a + .10, .10], [hit, -.24], [hit + .16, .16], [hit + .30, 0]); F.push([a, 0], [a + .10, -12], [a + .20, 10], [hit + .1, 0]); ev.push([a + .10, 'corte'], [hit, 'golpe'], [hit, 'tampa'], [hit + .30, 'tampa']); t = hit + .36;
    } else if (jeito === 1) {
      // cabeçada: a câmara de cima sai do lugar, bate e volta
      hit = a + .32; cimaP.push([a, 0, 0, 0], [a + .16, .10, -.10, -16], [hit, .06, .26, 58], [hit + .14, .10, .10, 22], [hit + .30, 0, 0, 0]); F.push([a, 0], [a + .16, -9], [hit, 12], [hit + .3, 0]); ev.push([a + .16, 'tampa'], [hit, 'golpe'], [hit + .30, 'tampa']); agua(hit, [D - .25, .9, 0], 14, { frente: .9, sobe: 1.4 }); t = hit + .36;
    } else {
      // abre o registro e o jato leva a peça embora
      hit = a + .24; abre = [a, a + .10, a + .52, a + .62]; F.push([a, 0], [a + .10, -9], [a + .50, -7], [a + .62, 0]); ev.push([a, 'tampa'], [a + .10, 'jato'], [a + .32, 'jato'], [hit, 'agua']); const x0 = D - alvo + BICA[0];
      for (let i = 0; i < 60; i++) { const w = a + .10 + .42 * i / 60; gotas.push({ tipo: i % 6 ? 'agua' : 'espuma', t: w, vida: .36, p: [x0, BICA[1] + .02, .015 * sin(i * 3)], v: [(alvo - BICA[0]) / .17 + .4 * acaso(i), 1.1 + .25 * acaso(i + 4), .28 * (acaso(i + 9) - .5)], g: 15, r: .046 * (.7 + .6 * acaso(i)) }); }
      for (const w of [0, .10, .20]) agua(hit + w, [D - .2, .45, 0], 8, { frente: .7, sobe: 1.6, abre: 1 }); poca(hit, D - .1, .40, 1); t = a + .64;
    }
  }
  // sobe na base nova, vira de volta e a tampa quica
  const s0 = t + .08, s1 = s0 + (perto ? .36 : .30), dur = s1 + .52; pulos.push([s0, s1, perto ? 0 : CHAO, 0, perto ? .20 : .20]); X.push([s0, perto ? 0 : ate, 0], [s1, D, 0]); ev.push([s0, 'pulo'], [s1, 'pousa']);
  const c = quica(s1 - .14, .15, .26), c1 = quica(t0 + .10, .10, .22); bate(c); if (!perto) bate(c1);
  const x = fio(X), tr = l => l.length ? fio(l) : () => 0, ff = tr(F), fz = tr(Z), fc = tr(C), fg = tr(G), tf = tr(tampaF), ty = tr(tampaY), cy = tr(cimaP.map(k => [k[0], k[1]])), cz = tr(cimaP.map(k => [k[0], k[2]])), cr = tr(cimaP.map(k => [k[0], k[3]]));
  const solo = t => { for (const [a, b, y0, y1, h] of pulos) { if (t < a) return y0; if (t < b) return arco(t, a, b, y0, y1, h); } return 0; };
  return fecha({ dur, hit, quadro(t) {
    q.pose.set(EM_PE); q.x = x(t); q.y = solo(t); const vai = rampa(t, .06, perto ? .24 : t1), vem = rampa(t, s0 - .04, s1 + .04), i = rampa(t, t0, t0 + .06);
    q.rumo = rumoVai * vai * (1 - vem) + (jato && tp[0] ? 0 : 0) + (volta - rumoVai) * bump(t, (tp[1] ?? 9) - .02, (tp[1] ?? 9) + .10, s0 - .04, s1 + .04) * (cap && jato ? 1 : 0) + fg(t) * PI / 180 * (t < s1 ? 1 : 0);
    q.esc = 1 - .07 * bump(t, .02, .11, t0, t0 + .05) + (perto ? 0 : tranco(t, t1, .07)) - .07 * bump(t, s0 - .07, s0 - .01, s0, s0 + .05) + tranco(t, s1, .09);
    const f = ff(t), z = fz(t); tomba(q.pose, jato && !(cap && t > tp[1] + .05) ? -f : f, z); q.pose[FILTRO.i.cima + 1] += fc(t); q.pose[FILTRO.i.tampa + 1] += fc(t);
    const solta = c.y(t) + (perto ? 0 : c1.y(t)), treme = tp.length ? bump(t, tp[0], tp[0] + .1, tp[1] - .1, tp[1]) * abs(sin(t * 27)) * .045 : 0; tampa(q.pose, solta + treme + ty(t), -f * .5 + 40 * tf(t) * 0, 10 * sin(t * 21) * min(1, (solta + treme) * 8) - z * .7, tf(t)); if (tampaF.length) q.pose[FILTRO.i.tampa + 1] += 720 * rampa(t, tampaF[0][0], tampaF.at(-1)[0]);
    const ci = FILTRO.i['cima@']; q.pose[ci + 1] += cy(t); q.pose[ci + 2] += cz(t); q.pose[FILTRO.i.cima] += cr(t); q.pose[FILTRO.i.tampa] += cr(t);
    registro(q.pose, abre ? 160 * bump(t, abre[0], abre[1], abre[2], abre[3]) : jato && tp.length ? 160 * bump(t, tp[0] - .14, tp[0], tp[1] - .1, tp[1] + .06) : 0);
    q.sai = 1 - rampa(t, perto ? s0 + .12 : t0 + .18, perto ? s0 + .32 : t0 + .38); q.entra = rampa(t, cap ? hit + .16 : s1 - .40, cap ? hit + .36 : s1 - .20); return q;
  } });
}
