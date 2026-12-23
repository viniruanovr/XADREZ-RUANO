// O que aparece em volta do motoboy: estrada, rampa, celular com o pedido de comida, farol e a coxinha do caramelo.
import * as THREE from 'three';
import { M, mesh, ball, G1 } from './models.js';

const cubo = () => G1('cuboLiso', () => new THREE.BoxGeometry(1, 1, 1)), bloco = (c, x, y, z, a, b, d) => mesh(cubo(), c, x, y, z, a, b, d), sat = x => Math.min(1, Math.max(0, x));

/* estrada feita de tiras que nascem na frente da moto e somem atrás dela; sobe onde o chão da cena sobe (rampa e lombada) */
export function estrada(cena) {
  const { rota, chao, lombada, salta, fim } = cena, ini = salta ? lombada.de : .16, ate = salta ? lombada.ate : fim - .30, N = Math.round((ate - ini) / .062), passo = (ate - ini) / N, g = new THREE.Group();
  const piso = s => salta ? lombada.h(s) : lombada && s >= lombada.de && s <= lombada.ate ? lombada.h(s) : 0, tiras = [];
  for (let j = 0; j < N; j++) {
    const s = ini + (j + .5) * passo, a = rota.ponto(s - passo / 2), b = rota.ponto(s + passo / 2), h0 = piso(s - passo / 2 + 1e-4), h1 = piso(s + passo / 2 - 1e-4), y = Math.max(0, (h0 + h1) / 2);
    tiras.push({ s, x: (a[0] + b[0]) / 2, z: (a[1] + b[1]) / 2, r: rota.ponto(s)[2], y, inc: -Math.atan2(h1 - h0, passo), c: Math.hypot(passo, h1 - h0) * (1.12 + (Math.abs(rota.curva(s - passo)) + Math.abs(rota.curva(s + passo)) > 0 ? .78 : 0)), risco: j % 4 < 2 });
  }
  const O = new THREE.Object3D(), I = (c, n) => { const m = new THREE.InstancedMesh(cubo(), M(c), n); m.frustumCulled = false; m.receiveShadow = true; g.add(m); return m; };
  const asfalto = I('#4d4545', N), faixa = I('#ffc928', N), riscos = I('#fff5dc', N * 2), terra = I('#c9603a', N); asfalto.castShadow = terra.castShadow = true; O.rotation.order = 'YXZ';
  return {
    grupo: g,
    // x = onde está a moto; e = 0 a 1, estrada surgindo no começo
    anda(x, e, some) {
      tiras.forEach((q, j) => {
        const k = Math.max(1e-4, sat((e * (fim + .4) - q.s) * 5) * (1 - sat((x - q.s - .75) * 4)) * (1 - some)), cai = k < .02 ? -9 : (1 - k) * -.05, sx = Math.sin(q.r), cx = Math.cos(q.r), alto = q.y * k;
        const poe = (m, n, lado, y, a, b, c, inc) => { O.position.set(q.x + cx * lado, y, q.z - sx * lado); O.rotation.set(inc, q.r, 0); O.scale.set(a * k, b, c); O.updateMatrix(); m.setMatrixAt(n, O.matrix); };
        poe(asfalto, j, 0, .014 + alto + cai, .56, .03, q.c, q.inc); poe(faixa, j, 0, .031 + alto + cai, .03, .006, q.c, q.inc);
        for (const l of [0, 1]) poe(riscos, j * 2 + l, l ? .225 : -.225, .031 + alto + cai, q.risco ? .03 : 1e-4, .006, q.c, q.inc);
        poe(terra, j, 0, alto / 2 + (k < .02 ? -9 : 0), q.y > .01 ? .50 : 1e-4, Math.max(1e-4, alto), passo * 1.02, 0);
      });
      for (const m of [asfalto, faixa, riscos, terra]) m.instanceMatrix.needsUpdate = true;
    },
    fim() { for (const m of [asfalto, faixa, riscos, terra]) m.dispose(); }
  };
}

// celular que toca na frente dele e fica verde quando ele aceita o pedido; na tela, um lanche
export function celular() {
  const g = new THREE.Group(), tela = bloco('#53c7f0', 0, 0, -.022, .185, .30, .012), ok = bloco('#49cf62', 0, 0, -.024, .185, .30, .012), b = '#fff5dc';
  g.add(bloco('#2c2a2e', 0, 0, 0, .225, .38, .04), tela, ok, bloco(b, 0, .03, -.032, .125, .125, .006), bloco('#e0962f', 0, .062, -.037, .085, .032, .008), bloco('#5da84c', 0, .038, -.038, .095, .010, .008), bloco('#7a3b1d', 0, .022, -.037, .088, .018, .008), bloco('#e0962f', 0, .000, -.037, .085, .020, .008), bloco(b, 0, -.10, -.032, .12, .025, .006));
  return { grupo: g, anda(t, toca, aceita) {
    const nasce = sat((t - toca + .08) / .12), some = sat((t - aceita - .16) / .12), toca1 = t > toca && t < aceita ? 1 : 0;
    g.visible = nasce > 0 && some < 1; g.scale.setScalar(Math.max(.001, (nasce + .25 * Math.sin(Math.PI * nasce)) * (1 - some) * (1 + .18 * Math.sin(Math.PI * sat((t - aceita) / .14)))));
    g.children[0].parent.rotation.z = toca1 * .16 * Math.sin(t * 75); ok.visible = t >= aceita; tela.visible = !ok.visible;
  } };
}

// facho do farol, preso na moto
export function farol() {
  const m = new THREE.Mesh(G1('facho', () => { const c = new THREE.ConeGeometry(.17, .62, 20, 8, true); c.translate(0, -.31, 0); c.rotateX(-Math.PI / 2); const p = c.attributes.position, k = new Float32Array(p.count * 3); for (let i = 0; i < p.count; i++) k.fill(Math.max(0, 1 - p.getZ(i) / .62) ** 1.6, i * 3, i * 3 + 3); c.setAttribute('color', new THREE.BufferAttribute(k, 3)); return c; }), new THREE.MeshBasicMaterial({ color: '#ffe9a0', vertexColors: true, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending }));
  m.position.set(0, .765 - .315, .285 + .108); m.rotation.x = -.2; m.renderOrder = 3; return m;
}

// coxinha: o petisco que tira o caramelo do caminho
export function petisco() {
  const g = new THREE.Group(), c = '#d98a2b', a = ball(.088, c, 0, 0, 0), b = mesh(G1('bico', () => new THREE.ConeGeometry(.072, .15, 18)), c, 0, .092, 0); for (let i = 0; i < 9; i++) g.add(ball(.012, '#f0b45a', .083 * Math.cos(i * 2.4), -.03 + .009 * i, .083 * Math.sin(i * 2.4))); g.add(a, b); return g;
}
// castanha que a arara joga para o caramelo
export function castanha() { const g = new THREE.Group(), a = ball(.075, '#8a4f24', 0, 0, 0), b = ball(.05, '#c99a63', 0, .045, 0); a.scale.y *= .8; b.scale.y *= .5; g.add(a, b); return g; }
