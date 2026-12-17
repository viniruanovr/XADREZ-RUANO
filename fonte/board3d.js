// ===== Tabuleiro e peças em 3D (Three.js) =====
const T3 = {};
(function () {
  const COL = {
    ink: '#2A1A10', terra: '#C2643A', terraD: '#A8502B', terraL: '#D88257',
    caramel: '#C97B3D', caramelD: '#9B5726', caramelL: '#EDB57A', pink: '#E2566E',
    orange: '#DE7838', orangeD: '#B95A26', red: '#D7322A', redD: '#A11E18',
    green: '#3E9B4F', greenD: '#1F5E33', greenL: '#6DBB5A', soil: '#5A3420',
    jacket: '#3B3B3F', ocre: '#D9902F', ocreL: '#F6DDA8', bark: '#7A4424', barkL: '#A9663A',
    blue: '#2347B5', blueD: '#16307E', branch: '#B5582F', yellow: '#F5CE2E', grey: '#8A8A90'
  };
  const TEAM3 = { w: { c: '#F2C230', l: '#FFE58A' }, b: { c: '#12994A', l: '#5FCB82' } };

  // ---------- ajudantes de modelagem ----------
  const mats = {};
  const M = (c, rough = 0.78) => mats[c + rough] || (mats[c + rough] = new THREE.MeshStandardMaterial({ color: c, roughness: rough, metalness: 0 }));
  const geoC = {};
  const G1 = (k, f) => geoC[k] || (geoC[k] = f());
  function mesh(geo, color, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1) {
    const m = new THREE.Mesh(geo, M(color));
    m.position.set(x, y, z); m.scale.set(sx, sy, sz);
    m.castShadow = true; m.receiveShadow = true;
    return m;
  }
  const S = (r, c, x, y, z, sx, sy, sz) => mesh(G1('s', () => new THREE.SphereGeometry(1, 28, 20)), c, x, y, z, r * (sx || 1), r * (sy || 1), r * (sz || 1));
  const C = (rt, rb, h, c, x = 0, y = 0, z = 0) => mesh(new THREE.CylinderGeometry(rt, rb, h, 32), c, x, y, z);
  const Cap = (r, len, c, x = 0, y = 0, z = 0) => mesh(new THREE.CapsuleGeometry(r, len, 6, 14), c, x, y, z);
  const Tor = (R, r, c, x = 0, y = 0, z = 0) => mesh(new THREE.TorusGeometry(R, r, 12, 32), c, x, y, z);
  const Box = (w, h, d, c, x = 0, y = 0, z = 0) => mesh(new THREE.BoxGeometry(w, h, d), c, x, y, z);
  const rot = (o, x = 0, y = 0, z = 0) => { o.rotation.set(x, y, z); return o; };

  function base(g, t, R) {
    g.add(C(R + .01, R + .02, .05, COL.terraD, 0, .025, 0));
    g.add(C(R + .015, R + .015, .045, t.c, 0, .07, 0));
    g.add(C(R, R + .01, .035, COL.terra, 0, .108, 0));
    g.add(rot(Tor(R - .01, .012, COL.terraL, 0, .125, 0), Math.PI / 2));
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
      g.add(S(.022, COL.ink, s * .05, T + .43, .115));
      g.add(S(.007, '#ffffff', s * .05 + .008, T + .44, .135));
    }
    g.add(S(.13, COL.caramel, 0, T + .39, .02));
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
      const leaf = mesh(new THREE.ConeGeometry(.065, h, 14), i % 2 ? COL.greenD : COL.green, 0, h / 2, 0, 1, 1, .38);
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
    g.add(S(.1, COL.red, 0, T + .64, -.08));
    g.add(S(.075, COL.ink, 0, T + .63, -.01, 1, .7, .8));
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
  const proto = {};
  function makePiece(code) {
    if (!proto[code]) {
      const g = BUILD[code[1]](TEAM3[code[0]]);
      g.scale.setScalar(1.12);
      const wrap = new THREE.Group(); wrap.add(g); wrap.userData.face = g;
      proto[code] = wrap;
    }
    return proto[code].clone();
  }

  // ---------- textura do ladrilho ----------
  function tileTexture() {
    const cv = document.createElement('canvas'); cv.width = cv.height = 2048;
    const x = cv.getContext('2d'), Q = 40, k = 2048 / 320;
    x.scale(k, k);
    for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
      const X = c * Q, Y = r * Q;
      if ((r + c) % 2) {
        x.fillStyle = '#1F5E33'; x.fillRect(X, Y, Q, Q);
        x.fillStyle = '#E9D9B0';
        for (const [dx, dy, a] of [[0, 0, 0], [Q, 0, 90], [Q, Q, 180], [0, Q, 270]]) {
          x.save(); x.translate(X + dx, Y + dy); x.rotate(a * Math.PI / 180); x.fill(new Path2D('M0 0h10a10 10 0 0 1-10 10z')); x.restore();
        }
        x.fill(new Path2D(`M${X + 20} ${Y + 8}Q${X + 26} ${Y + 14} ${X + 20} ${Y + 20}Q${X + 14} ${Y + 14} ${X + 20} ${Y + 8}ZM${X + 20} ${Y + 32}Q${X + 26} ${Y + 26} ${X + 20} ${Y + 20}Q${X + 14} ${Y + 26} ${X + 20} ${Y + 32}ZM${X + 8} ${Y + 20}Q${X + 14} ${Y + 14} ${X + 20} ${Y + 20}Q${X + 14} ${Y + 26} ${X + 8} ${Y + 20}ZM${X + 32} ${Y + 20}Q${X + 26} ${Y + 14} ${X + 20} ${Y + 20}Q${X + 26} ${Y + 26} ${X + 32} ${Y + 20}Z`));
        x.fillStyle = '#1F5E33'; x.beginPath(); x.arc(X + 20, Y + 20, 2.2, 0, 7); x.fill();
      } else { x.fillStyle = '#F3E6C6'; x.fillRect(X, Y, Q, Q); }
      x.strokeStyle = 'rgba(42,26,16,.22)'; x.lineWidth = .8; x.strokeRect(X + .4, Y + .4, Q - .8, Q - .8);
    }
    const tx = new THREE.CanvasTexture(cv);
    tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8;
    return tx;
  }
  function labelTex(txt) {
    const cv = document.createElement('canvas'); cv.width = cv.height = 128;
    const x = cv.getContext('2d');
    x.fillStyle = '#FFF6E3'; x.font = '88px "Lilita One", Rubik, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillText(txt, 64, 70);
    const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; return tx;
  }

  // ---------- cena ----------
  let renderer, scene, camera, pieceLayer, hlLayer, boardPlane, host;
  const cam = { theta: 0, phi: .72, radius: 14, tTheta: 0 };
  const tweens = [];
  let pieceObjs = new Map();

  T3.init = function (el) {
    host = el;
    renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
    el.appendChild(renderer.domElement);
    scene = new THREE.Scene();
    scene.background = new THREE.Color('#F4E3BF');
    scene.fog = new THREE.Fog('#F4E3BF', 22, 40);
    camera = new THREE.PerspectiveCamera(38, 1, .1, 100);

    scene.add(new THREE.HemisphereLight('#FFF6E3', '#8A5A3A', 1.1));
    const sun = new THREE.DirectionalLight('#FFF1D6', 2.1);
    sun.position.set(5, 11, 7); sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    Object.assign(sun.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7, near: 1, far: 30 });
    sun.shadow.bias = -0.0005; sun.shadow.radius = 4;
    scene.add(sun);
    const fill = new THREE.DirectionalLight('#FFD9B0', .5); fill.position.set(-6, 5, -4); scene.add(fill);

    // mesa
    const table = new THREE.Mesh(new THREE.CircleGeometry(30, 64), new THREE.MeshStandardMaterial({ color: '#E3C99A', roughness: .95 }));
    table.rotation.x = -Math.PI / 2; table.position.y = -.42; table.receiveShadow = true; scene.add(table);
    // moldura terracota
    const frame = new THREE.Mesh(new THREE.BoxGeometry(9.3, .4, 9.3), M(COL.terra, .85));
    frame.position.y = -.21; frame.castShadow = true; frame.receiveShadow = true; scene.add(frame);
    const lip = new THREE.Mesh(new THREE.BoxGeometry(8.12, .02, 8.12), M(COL.ink));
    lip.position.y = -.005; scene.add(lip);
    // casas
    const top = new THREE.MeshStandardMaterial({ map: tileTexture(), roughness: .55 });
    const board = new THREE.Mesh(new THREE.BoxGeometry(8, .06, 8), [M(COL.terra), M(COL.terra), top, M(COL.terra), M(COL.terra), M(COL.terra)]);
    board.position.y = -.03 + .02; board.receiveShadow = true; scene.add(board);
    boardPlane = board;
    // coordenadas
    const lab = (txt, x, z) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(.42, .42), new THREE.MeshBasicMaterial({ map: labelTex(txt), transparent: true }));
      m.rotation.x = -Math.PI / 2; m.position.set(x, .002, z); scene.add(m); return m;
    };
    for (let i = 0; i < 8; i++) {
      lab('abcdefgh'[i], i - 3.5, 4.32); const a2 = lab('abcdefgh'[i], i - 3.5, -4.32); a2.rotation.z = Math.PI;
      lab(String(8 - i), -4.32, i - 3.5); const b2 = lab(String(8 - i), 4.32, i - 3.5); b2.rotation.z = Math.PI;
    }
    pieceLayer = new THREE.Group(); scene.add(pieceLayer);
    hlLayer = new THREE.Group(); scene.add(hlLayer);

    new ResizeObserver(resize).observe(el); resize();
    bindPointer();
    requestAnimationFrame(loop);
  };

  function resize() {
    const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
    cam.minR = w / h < 1 ? 17.5 : 14;
    if (cam.radius < cam.minR) cam.radius = cam.minR;
  }

  const sqPos = i => new THREE.Vector3((i & 7) - 3.5, .02, (i >> 3) - 3.5);

  function loop(t) {
    requestAnimationFrame(loop);
    // câmera
    cam.theta += (cam.tTheta - cam.theta) * .12;
    const r = cam.radius;
    camera.position.set(Math.sin(cam.theta) * Math.sin(cam.phi) * r, Math.cos(cam.phi) * r, Math.cos(cam.theta) * Math.sin(cam.phi) * r);
    camera.lookAt(0, -.6, 0);
    // animações
    for (let i = tweens.length - 1; i >= 0; i--) {
      const tw = tweens[i], k = Math.min(1, (t - (tw.t0 ??= t)) / tw.dur);
      tw.fn(k < 1 ? k : 1);
      if (k >= 1) { tweens.splice(i, 1); tw.done && tw.done(); }
    }
    // peça selecionada flutua
    pieceLayer.children.forEach(o => { const f = o.children[0]; if (f) f.rotation.y = Math.atan2(camera.position.x - o.position.x, camera.position.z - o.position.z) + (o.userData.yaw || 0); });
    pieceObjs.forEach((o, sq) => { if (!o.userData.anim) o.position.y = sq === G.sel ? .02 + .1 + Math.sin(t / 180) * .03 : .02; });
    renderer.render(scene, camera);
  }

  const ease = k => k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;

  T3.render = function (anim) {
    const st = cur();
    pieceLayer.clear(); pieceObjs = new Map();
    st.bd.forEach((p, i) => {
      if (!p) return;
      const o = makePiece(p);
      o.userData.sq = i; if (p[1] === 'n') o.userData.yaw = p[0] === 'w' ? -1.1 : 1.1;
      o.position.copy(sqPos(i));
      const a = anim && anim.find(([f, tt]) => tt === i);
      if (a) {
        const from = sqPos(a[0]), to = sqPos(i), d = from.distanceTo(to);
        o.userData.anim = true; o.position.copy(from);
        tweens.push({ dur: 260 + d * 40, fn: k => { const e = ease(k); o.position.lerpVectors(from, to, e); o.position.y = .02 + Math.sin(e * Math.PI) * Math.min(.9, .25 + d * .1); }, done: () => { o.userData.anim = false; } });
      }
      pieceLayer.add(o); pieceObjs.set(i, o);
    });
    // peça capturada some encolhendo
    const m = anim && G.moves[G.moves.length - 1];
    if (m && m.cap) {
      const capSq = m.ep ? m.to + (m.piece[0] === 'w' ? 8 : -8) : m.to;
      const o = makePiece(m.cap); o.userData.capt = true; o.position.copy(sqPos(capSq)); pieceLayer.add(o);
      tweens.push({ dur: 380, fn: k => { const s = 1 - ease(k); o.scale.setScalar(Math.max(.001, s)); o.rotation.y = k * 3; }, done: () => pieceLayer.remove(o) });
    }
    T3.renderHL();
  };

  // destaques
  const hlMat = {};
  const HM = (c, o) => hlMat[c + o] || (hlMat[c + o] = new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: o, depthWrite: false }));
  let checkTex;
  T3.renderHL = function () {
    const st = cur(); hlLayer.clear();
    const sq = (i, c, o, y = .006) => { const m = new THREE.Mesh(G1('pl', () => new THREE.PlaneGeometry(1, 1)), HM(c, o)); m.rotation.x = -Math.PI / 2; const p = sqPos(i); m.position.set(p.x, y, p.z); hlLayer.add(m); };
    const lm = G.moves[G.moves.length - 1];
    if (lm) { sq(lm.from, '#F2C230', .42); sq(lm.to, '#F2C230', .5); }
    if (inCheck(st)) {
      if (!checkTex) {
        const cv = document.createElement('canvas'); cv.width = cv.height = 128; const x = cv.getContext('2d');
        const gr = x.createRadialGradient(64, 64, 4, 64, 64, 64); gr.addColorStop(0, 'rgba(215,50,42,.95)'); gr.addColorStop(.5, 'rgba(215,50,42,.55)'); gr.addColorStop(1, 'rgba(215,50,42,0)');
        x.fillStyle = gr; x.fillRect(0, 0, 128, 128); checkTex = new THREE.CanvasTexture(cv);
      }
      const m = new THREE.Mesh(G1('pl', () => new THREE.PlaneGeometry(1, 1)), new THREE.MeshBasicMaterial({ map: checkTex, transparent: true, depthWrite: false }));
      m.rotation.x = -Math.PI / 2; const p = sqPos(st.bd.indexOf(st.turn + 'k')); m.position.set(p.x, .008, p.z); m.scale.setScalar(1.25); hlLayer.add(m);
    }
    if (G.sel >= 0) {
      sq(G.sel, '#F2C230', .75, .007);
      const seen = new Set();
      for (const mv of legalMoves(st)) if (mv.from === G.sel && !seen.has(mv.to)) {
        seen.add(mv.to);
        const p = sqPos(mv.to);
        const geo = mv.cap ? G1('ring', () => new THREE.RingGeometry(.38, .47, 40)) : G1('dot', () => new THREE.CircleGeometry(.14, 28));
        const m = new THREE.Mesh(geo, HM('#2A1A10', mv.cap ? .45 : .4)); m.rotation.x = -Math.PI / 2; m.position.set(p.x, .012, p.z); hlLayer.add(m);
      }
    }
  };

  T3.setSide = function (black) {
    const target = black ? Math.PI : 0;
    // menor caminho
    let d = target - (cam.tTheta % (Math.PI * 2));
    if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2;
    cam.tTheta += d;
  };
  T3.spin = () => { cam.tTheta += Math.PI; };
  T3.cam = cam;
  T3.screenOf = i => { camera.updateMatrixWorld(); const p = sqPos(i).project(camera), rc = renderer.domElement.getBoundingClientRect(); return [rc.left + (p.x + 1) / 2 * rc.width, rc.top + (1 - p.y) / 2 * rc.height]; };

  // ---------- ponteiro: clique escolhe, arrastar gira, roda aproxima ----------
  function pick(e) {
    const rc = renderer.domElement.getBoundingClientRect();
    const v = new THREE.Vector2((e.clientX - rc.left) / rc.width * 2 - 1, -((e.clientY - rc.top) / rc.height) * 2 + 1);
    camera.updateMatrixWorld(); pieceLayer.updateMatrixWorld(true);
    const ray = new THREE.Raycaster(); ray.setFromCamera(v, camera);
    const hit = ray.intersectObjects(pieceLayer.children, true)[0];
    if (hit) { let o = hit.object; while (o && o.userData.sq === undefined) o = o.parent; if (o) return o.userData.sq; }
    const h2 = ray.intersectObject(boardPlane)[0];
    if (h2) {
      const c = Math.floor(h2.point.x + 4), r = Math.floor(h2.point.z + 4);
      if (c >= 0 && c < 8 && r >= 0 && r < 8) return r * 8 + c;
    }
    return -1;
  }
  T3.pick = pick;
  function bindPointer() {
    const el = renderer.domElement; el.style.touchAction = 'none';
    const pts = new Map(); let down = null, pinch0 = 0;
    el.addEventListener('pointerdown', e => {
      pts.set(e.pointerId, e); try { el.setPointerCapture(e.pointerId); } catch (_) { }
      if (pts.size === 1) down = { x: e.clientX, y: e.clientY, th: cam.tTheta, ph: cam.phi, moved: false };
      else { const [a, b] = [...pts.values()]; pinch0 = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY) / cam.radius; down && (down.moved = true); }
    });
    el.addEventListener('pointermove', e => {
      if (!pts.has(e.pointerId)) return; pts.set(e.pointerId, e);
      if (pts.size === 2) { const [a, b] = [...pts.values()]; const d = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY); cam.radius = Math.min(22, Math.max(cam.minR * .7, d / pinch0)); return; }
      if (!down) return;
      const dx = e.clientX - down.x, dy = e.clientY - down.y;
      if (!down.moved && Math.hypot(dx, dy) < 6) return;
      down.moved = true;
      cam.tTheta = down.th - dx * .008; cam.theta = cam.tTheta;
      cam.phi = Math.min(1.25, Math.max(.2, down.ph - dy * .006));
    });
    const up = e => {
      pts.delete(e.pointerId);
      if (down && !down.moved && pts.size === 0) { const sq = pick(e); if (sq >= 0) T3.onSquare(sq); }
      if (pts.size === 0) down = null;
    };
    el.addEventListener('pointerup', up); el.addEventListener('pointercancel', e => { pts.delete(e.pointerId); down = null; });
    el.addEventListener('wheel', e => { e.preventDefault(); cam.radius = Math.min(22, Math.max(cam.minR * .7, cam.radius * (1 + Math.sign(e.deltaY) * .08))); }, { passive: false });
  }
  T3.resetView = () => { cam.phi = .72; cam.radius = cam.minR || 14; };
})();
