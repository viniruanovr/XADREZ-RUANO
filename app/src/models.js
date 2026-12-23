// Peças de reserva, montadas em código: aparecem quando a skin não tem o modelo 3D da peça.
import * as THREE from 'three';

const COL = {
  ink: '#2A1A10', terra: '#C5653D', terraD: '#A8502B', terraL: '#D88257',
  caramel: '#C97B3D', caramelD: '#9B5726', caramelL: '#EDB57A', pink: '#E2566E',
  orange: '#DE7838', orangeD: '#B95A26', red: '#C83D24', redD: '#A11E18',
  green: '#3E9B4F', greenD: '#456B36', greenL: '#6DBB5A', soil: '#5A3420',
  jacket: '#3B3B3F', ocre: '#D9902F', ocreL: '#F6DDA8', bark: '#7A4424', barkL: '#A9663A',
  blue: '#164BA5', blueD: '#16307E', branch: '#B5582F', yellow: '#F5CE2E', grey: '#8A8A90'
};
const TEAM3 = { w: { c: '#FFC928', l: '#FFE58A' }, b: { c: '#16845B', l: '#5FCB82' } };

// ---------- ajudantes de modelagem ----------
const mats = {};
const M = (c, rough = 0.78) => mats[c + rough] || (mats[c + rough] = new THREE.MeshStandardMaterial({ color: c, roughness: rough, metalness: 0 }));
const geoC = {};
const G1 = (k, f) => geoC[k] || (geoC[k] = f());
function mesh(geo, color, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1) {
  const m = new THREE.Mesh(geo, M(color,color===COL.ink?.24:.87));
  m.position.set(x, y, z); m.scale.set(sx, sy, sz);
  m.castShadow = true; m.receiveShadow = true;
  return m;
}
const S = (r, c, x, y, z, sx, sy, sz) => mesh(G1('s', () => new THREE.SphereGeometry(1, 18, 12)), c, x, y, z, r * (sx || 1), r * (sy || 1), r * (sz || 1));
const C = (rt, rb, h, c, x = 0, y = 0, z = 0) => mesh(new THREE.CylinderGeometry(rt, rb, h, 32), c, x, y, z);
const Cap = (r, len, c, x = 0, y = 0, z = 0) => mesh(new THREE.CapsuleGeometry(r, len, 6, 14), c, x, y, z);
const Tor = (R, r, c, x = 0, y = 0, z = 0) => mesh(new THREE.TorusGeometry(R, r, 12, 32), c, x, y, z);
const Box = (w, h, d, c, x = 0, y = 0, z = 0) => mesh(new THREE.BoxGeometry(w, h, d), c, x, y, z);
const rot = (o, x = 0, y = 0, z = 0) => { o.rotation.set(x, y, z); return o; };

function base(g, t, R) {
  g.add(C(R + .01, R + .02, .05, COL.terraD, 0, .025, 0));
  g.add(C(R + .015, R + .015, .045, t.c, 0, .07, 0));
  g.add(C(R, R + .01, .035, t.c, 0, .108, 0));
  g.add(rot(Tor(R - .012, .032, t.c, 0, .126, 0), Math.PI / 2));
  g.add(C(R - .01, R - .01, .01, COL.terra, 0, .125, 0));
  return .13;
}
function crown(g, t, y, r, z = 0) {
  g.add(C(r, r * .92, .06, t.c, 0, y + .03, z));
  for (let i = 0; i < 5; i++) {
    const a = i / 5 * Math.PI * 2;
    g.add(mesh(G1('cone', () => new THREE.ConeGeometry(.026, .07, 10)), t.c, Math.sin(a) * r * .85, y + .09, z + Math.cos(a) * r * .85));
  }
  g.add(S(.018, t.l, 0, y + .035, z + r + .005));
}

// ---------- PEÃO: caramelo ----------
function peao(t) {
  const g = new THREE.Group(), T = base(g, t, .3);
  g.add(rot(Cap(.032, .12, COL.caramel, .1, T + .06, -.16), 1.1, 0, -.5));
  g.add(S(.17, COL.caramel, 0, T + .14, -.03, 1, .95, 1.05));
  g.add(S(.1, COL.caramelL, 0, T + .2, .09, 1, 1.25, .7));
  for (const s of [-1, 1]) {
    g.add(Cap(.045, .13, COL.caramel, s * .065, T + .1, .1));
    g.add(S(.05, COL.caramelL, s * .065, T + .025, .14, 1, .6, 1.2));
    g.add(rot(S(.065, COL.caramelD, s * .125, T + .38, 0, .45, 1.25, .85), 0, 0, s * .35));
    g.add(S(.022, COL.ink, s * .058, T + .43, .147));
    g.add(S(.007, '#ffffff', s * .058 + .008, T + .44, .167));
  }
  g.add(S(.145, COL.caramel, 0, T + .39, .02));
  g.add(S(.07, COL.caramelL, 0, T + .355, .115, 1.15, .8, 1));
  g.add(S(.028, COL.ink, 0, T + .38, .185, 1.2, .9, 1));
  g.add(S(.032, COL.pink, 0, T + .3, .15, 1, .5, .7));
  g.add(rot(Tor(.105, .026, t.c, 0, T + .27, .01), Math.PI / 2 + .25));
  g.add(S(.03, t.l, 0, T + .235, .12, 1, 1, .6));
  return g;
}

// ---------- TORRE: filtro de barro ----------
function torre(t) {
  const g = new THREE.Group(), T = base(g, t, .33);
  g.add(C(.11, .15, .08, COL.orangeD, 0, T + .04, 0));
  g.add(C(.205, .2, .4, COL.orange, 0, T + .28, 0));
  g.add(C(.212, .212, .045, COL.red, 0, T + .16, 0));
  g.add(C(.212, .212, .045, COL.red, 0, T + .4, 0));
  g.add(C(.209, .209, .012, COL.orangeD, 0, T + .3, 0));
  const lid = mesh(new THREE.SphereGeometry(.205, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), COL.orange, 0, T + .48, 0, 1, .55, 1);
  g.add(lid);
  g.add(C(.05, .06, .03, COL.orangeD, 0, T + .6, 0));
  g.add(S(.05, t.c, 0, T + .64, 0));
  g.add(rot(C(.024, .024, .1, COL.orangeD, 0, T + .2, .24), Math.PI / 2));
  g.add(C(.02, .02, .05, COL.orangeD, 0, T + .175, .28));
  return g;
}

// ---------- BISPO: espada-de-são-jorge no vaso ----------
function bispo(t) {
  const g = new THREE.Group(), T = base(g, t, .32);
  g.add(C(.2, .15, .28, COL.terra, 0, T + .14, 0));
  g.add(C(.181, .181, .045, t.c, 0, T + .13, 0));
  g.add(C(.225, .22, .055, COL.terra, 0, T + .3, 0));
  g.add(C(.2, .2, .01, COL.soil, 0, T + .33, 0));
  const leaves = [[0, .62, .05], [1.2, .5, .32], [2.4, .55, .3], [3.6, .47, .34], [4.8, .52, .3], [.6, .4, .45], [3, .42, .42]];
  leaves.forEach(([a, h, tilt], i) => {
    const piv = new THREE.Group();
    piv.position.set(Math.sin(a) * .06, T + .32, Math.cos(a) * .06);
    piv.rotation.set(0, a, 0, 'YXZ');
    const lean = new THREE.Group(); lean.rotation.x = tilt; piv.add(lean);
    const leaf = mesh(new THREE.LatheGeometry([[0,-.5],[.055,-.38],[.082,-.14],[.073,.13],[.043,.34],[0,.5]].map(([x,y])=>new THREE.Vector2(x,h*y)),16), i % 2 ? COL.greenD : COL.green, 0, h / 2, 0, 1, 1, .38);
    lean.add(leaf);
    const stripe = mesh(new THREE.ConeGeometry(.04, h * .8, 10), i % 2 ? COL.green : COL.greenL, 0, h * .42, .018, 1, 1, .2);
    lean.add(stripe);
    g.add(piv);
  });
  return g;
}

// ---------- CAVALO: motoboy dando grau ----------
function cavalo(t) {
  const g = new THREE.Group(), T = base(g, t, .34);
  const wheel = (y, z, R) => {
    g.add(rot(Tor(R, .045, COL.ink, 0, y, z), 0, Math.PI / 2));
    g.add(rot(C(R * .45, R * .45, .1, COL.ocre, 0, y, z), 0, 0, Math.PI / 2));
  };
  wheel(T + .13, -.12, .1);
  wheel(T + .46, .19, .09);
  g.add(rot(Cap(.025, .36, COL.grey, 0, T + .3, .04), -.85));
  g.add(rot(Cap(.075, .26, COL.red, 0, T + .3, 0), -.95));
  g.add(rot(Box(.13, .06, .16, COL.ink, 0, T + .3, -.1), -.6));
  g.add(rot(Cap(.085, .15, COL.jacket, 0, T + .44, -.1), .35));
  for (const s of [-1, 1]) {
    g.add(rot(Cap(.03, .2, COL.jacket, s * .09, T + .47, .04), -1.25));
    g.add(rot(Cap(.035, .15, COL.jacket, s * .07, T + .3, -.03), -.5));
    g.add(S(.03, COL.ink, s * .1, T + .5, .15));
  }
  g.add(rot(Cap(.012, .2, COL.grey, 0, T + .52, .15), 0, 0, Math.PI / 2));
  g.add(S(.119, COL.red, 0, T + .64, -.08));
  g.add(S(.075, COL.ink, 0, T + .63, -.01, 1, .7, .8));
  const phone=Box(.095,.14,.023,COL.ink,.075,T+.585,.17); phone.name='celular';g.add(phone);
  g.add(S(.043,COL.yellow,0,T+.46,.29));
  g.add(Box(.22, .2, .2, t.c, 0, T + .5, -.27));
  g.add(Box(.02, .1, .01, COL.ink, 0, T + .5, -.16));
  g.add(Box(.1, .02, .01, COL.ink, 0, T + .5, -.16));
  return g;
}

// ---------- RAINHA: onça-pintada no tronco ----------
function rainha(t) {
  const g = new THREE.Group(), T = base(g, t, .34);
  g.add(C(.22, .25, .22, COL.bark, 0, T + .11, 0));
  for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; g.add(rot(Box(.025, .2, .02, COL.barkL, Math.sin(a) * .232, T + .1, Math.cos(a) * .232), 0, a)); }
  g.add(C(.225, .225, .02, COL.barkL, 0, T + .225, 0));
  g.add(rot(Tor(.12, .008, COL.bark, 0, T + .236, 0), Math.PI / 2));
  const T2 = T + .235;
  g.add(rot(Cap(.032, .22, COL.ocre, .19, T2 - .02, -.02), .3, 0, .25));
  g.add(S(.15, COL.ocre, 0, T2 + .14, -.03, 1, 1.12, 1));
  for (const s of [-1, 1]) g.add(S(.095, COL.ocre, s * .1, T2 + .08, -.03));
  g.add(S(.09, COL.ocreL, 0, T2 + .17, .09, 1, 1.35, .6));
  for (const s of [-1, 1]) {
    g.add(Cap(.042, .14, COL.ocre, s * .065, T2 + .09, .1));
    g.add(S(.048, COL.ocreL, s * .065, T2 + .02, .14, 1, .6, 1.2));
    g.add(S(.045, COL.ocre, s * .1, T2 + .48, 0, 1, 1, .6));
    g.add(S(.025, COL.ink, s * .1, T2 + .48, .02, 1, 1, .4));
    g.add(S(.024, '#F7D24A', s * .052, T2 + .41, .115, 1, .7, .6));
    g.add(S(.014, COL.ink, s * .052, T2 + .41, .128));
  }
  g.add(S(.13, COL.ocre, 0, T2 + .38, .02, 1.15, .95, 1));
  g.add(S(.066, COL.ocreL, 0, T2 + .335, .11, 1.25, .8, .9));
  g.add(S(.026, '#5A2E1A', 0, T2 + .365, .17, 1.2, .8, 1));
  // rosetas
  const spots = [];
  const ell = (cx, cy, cz, rx, ry, rz, n, seed, zmin, ok = () => true) => {
    for (let i = 0; i < n; i++) {
      const u = ((i * 0.618 + seed) % 1), v = ((i * 0.381 + seed * 1.7) % 1);
      const th = u * Math.PI * 2, ph = .35 + v * 1.9;
      const nx = Math.sin(ph) * Math.cos(th), ny = Math.cos(ph), nz = Math.sin(ph) * Math.sin(th);
      if (nz > zmin && ok(nx, ny, nz)) spots.push([cx + nx * rx, cy + ny * ry, cz + nz * rz, i % 3 === 0 ? .022 : .015]);
    }
  };
  ell(0, T2 + .14, -.03, .151, .168, .151, 55, .13, -0.35);
  ell(0, T2 + .4, .02, .15, .124, .131, 30, .41, -0.6, (nx, ny, nz) => ny > .35 && nz < .75 || Math.abs(nx) > .8);
  for (const sx of [-1, 1]) {
    [[.12, .2, .06], [.14, .1, .03], [.1, .04, .1], [.065, .15, .13], [.065, .07, .14], [.1, .29, .07], [.115, .38, .07], [.05, .47, .085]].forEach(([x, y, z], k) => spots.push([sx * x, T2 + y, z, k % 2 ? .016 : .021]));
  }
  spots.push([0, T2 + .49, .07, .014]);
  spots.forEach(([x, y, z, r]) => {
    const n = new THREE.Vector3(x, y - (y > T2 + .3 ? T2 + .4 : T2 + .14), z - (y > T2 + .3 ? .02 : -.03)).normalize();
    const sp = S(r * 1.25, '#9E5E16', x, y, z, 1, 1, .5); sp.lookAt(sp.position.clone().add(n)); g.add(sp);
    const u = new THREE.Vector3().crossVectors(n, new THREE.Vector3(0, 1, 0)).normalize(), v = new THREE.Vector3().crossVectors(n, u);
    for (let k = 0; k < 5; k++) { const a = k / 5 * Math.PI * 2, d = r * 1.25; const p = new THREE.Vector3(x, y, z).addScaledVector(u, Math.cos(a) * d).addScaledVector(v, Math.sin(a) * d).addScaledVector(n, .004); g.add(S(r * .42, COL.ink, p.x, p.y, p.z)); }
  });
  g.add(rot(Tor(.11, .025, t.c, 0, T2 + .27, .01), Math.PI / 2 + .2));
  g.add(S(.028, t.l, 0, T2 + .24, .12, 1, 1, .6));
  crown(g, t, T2 + .48, .085);
  return g;
}

// ---------- REI: arara-azul no galho em Y ----------
function rei(t) {
  const g = new THREE.Group(), T = base(g, t, .33);
  g.add(C(.05, .065, .26, COL.branch, 0, T + .13, -.02));
  for (const s of [-1, 1]) {
    g.add(rot(Cap(.04, .2, COL.branch, s * .09, T + .34, -.02), 0, 0, s * -.65));
    g.add(S(.045, COL.branch, s * .165, T + .43, -.02));
  }
  g.add(rot(Cap(.05, .3, COL.blueD, 0, T + .28, -.1, 1.5, 1, .5), -.25));
  g.add(S(.12, COL.blue, 0, T + .5, 0, 1, 1.45, 1));
  for (const s of [-1, 1]) {
    g.add(rot(S(.09, COL.blueD, s * .095, T + .48, -.02, .45, 1.55, 1), 0, 0, s * .12));
    g.add(S(.03, COL.ink, s * .045, T + .32, .06, 1, .7, 1.3));
    g.add(rot(Tor(.024, .009, COL.yellow, s * .07, T + .76, .055), 0, s * 1.15));
    g.add(S(.013, COL.ink, s * .078, T + .76, .066));
  }
  g.add(S(.115, COL.blue, 0, T + .74, .02));
  g.add(S(.05, COL.yellow, 0, T + .68, .09, 1.2, .7, .9));
  g.add(S(.065, COL.ink, 0, T + .715, .13, .8, 1, 1.15));
  g.add(rot(mesh(G1('beak', () => new THREE.ConeGeometry(.04, .09, 12)), COL.ink, 0, T + .66, .18), Math.PI * .85));
  g.add(S(.045, '#3a3a3a', 0, T + .665, .115, .9, .8, 1));
  crown(g, t, T + .84, .075);
  return g;
}

const BUILD = { p: peao, r: torre, b: bispo, n: cavalo, q: rainha, k: rei };

export { COL, TEAM3, M, G1, mesh, S as ball, C, Cap, Tor, Box, rot, BUILD };
