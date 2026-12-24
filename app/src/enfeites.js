// O que um time tem de diferente além da pintura: pelo desgrenhado no caramelo do Vermelho e a gola de bandeirinhas da onça.
// Pensado para também sair na impressora (bico 0,4 mm, peão de 42 mm e rainha de 64 mm): nada mais fino que 1,2 mm, nenhuma ponta solta
// no ar e nada que comece sem apoio embaixo.
// É tudo malha montada na hora sobre a escultura, sem arquivo novo. Quem usa o quê está em "enfeite", no skin.json.
import * as THREE from 'three';

const sorte = i => { const s = Math.sin(i * 91.7 + 13.1) * 43758.5453; return s - Math.floor(s); };
const malha = (g, nome) => { let m; g.traverse(o => { if (o.isSkinnedMesh && o.name === nome) m = o; }); return m; };

// ---------- pelo: mechas de argila em relevo, com os mesmos ossos e a mesma cor do ponto onde nascem ----------
// cada mecha sobe da pele, faz uma barriga e volta para a pele na ponta, como onda modelada: imprime sem suporte
// fio = para onde o pelo corre; vale(x, y, z, osso) = quanto pelo nasce ali, de 0 a 1. 1 = altura da peça (42 mm)
const PELO = {
  caramelo: { quantos: 150, tam: .115, fio: [0, -1, -.18], vale: (x, y, z, o) => /^(pe|mao|rabo)/.test(o) ? 0 : o === 'cabeca' ? (z > .09 ? 0 : y > .93 ? .7 : z > .05 && Math.abs(x) < .09 ? 0 : 1) : y > .60 && y < .75 ? 0 : o.startsWith('orelha') ? .6 : o === 'peito' && z > 0 ? 1 : .8 },
  corredora: { quantos: 150, tam: .105, fio: [0, -.35, -1], vale: (x, y, z, o) => /^(pe|mao|dedo|canela|antebraco|lingua|rabo)/.test(o) ? 0 : o === 'cabeca' ? (z > .32 ? 0 : 1) : o === 'pescoco' && z > .11 ? 0 : o.startsWith('orelha') ? .6 : .8 }
};
function peluda(malha) {
  const g = malha.geometry, regra = PELO[malha.name], ossos = malha.skeleton.bones.map(b => b.name), pos = g.attributes.position, nor = g.attributes.normal, uv = g.attributes.uv, si = g.attributes.skinIndex, sw = g.attributes.skinWeight, idx = g.index;
  const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3(), n = new THREE.Vector3(), f = new THREE.Vector3(), l = new THREE.Vector3(), p = new THREE.Vector3(), q = new THREE.Vector3();
  // sorteio por área: os tufos ficam espalhados por igual
  const soma = []; let total = 0;
  for (let t = 0; t < idx.count; t += 3) { const [i, j, k] = [0, 1, 2].map(d => idx.getX(t + d)); a.fromBufferAttribute(pos, i); b.fromBufferAttribute(pos, j).sub(a); c.fromBufferAttribute(pos, k).sub(a); p.copy(a).addScaledVector(b, 1 / 3).addScaledVector(c, 1 / 3); total += b.cross(c).length() * regra.vale(p.x, p.y, p.z, ossos[si.getX(i)]); soma.push(total); }
  // corte da mecha: 5 pontos de lado a lado, 4 cortes ao longo e duas pontas rentes à pele
  const N = regra.quantos, LADO = [-1, -.6, 0, .6, 1], CORTE = [[.16, .72, .75], [.42, 1, 1], [.68, .86, .82], [.88, .46, .4]], P = [], R = [], U = [], I = [], W = [], T = [], base = pos.count, solto = at => Float32Array.from({ length: at.count * 3 }, (_, i) => at.getComponent(i / 3 | 0, i % 3)), pts = solto(pos), nrm = solto(nor);
  for (let e = 0; e < N; e++) {
    const alvo = (e + sorte(e)) / N * total; let lo = 0, hi = soma.length - 1; while (lo < hi) { const m = lo + hi >> 1; soma[m] < alvo ? lo = m + 1 : hi = m; }
    const i = idx.getX(lo * 3); p.set(0, 0, 0); for (let d = 0; d < 3; d++) p.add(a.fromBufferAttribute(pos, idx.getX(lo * 3 + d)).divideScalar(3)); n.fromBufferAttribute(nor, i).normalize();
    f.set(...regra.fio); f.x += (sorte(e + 500) - .5) * .6; f.addScaledVector(n, -f.dot(n)).normalize(); l.crossVectors(n, f);
    const L = regra.tam * (.8 + .45 * sorte(e + 900)), r = L * .27, alto = L * .24, o = base + P.length / 3;
    // acompanha a curva do corpo: cada corte assenta no ponto da pele mais perto dele; onde a pele vira de lado (borda da orelha), a mecha não nasce
    const pele = [0, ...CORTE.map(c => c[0]), 1].map(u => {
      q.copy(p).addScaledVector(f, L * (u - .4)); let perto = 9, v = 0;
      for (let j = 0, k = 0; j < pos.count; j++, k += 3) { const x = pts[k] - q.x, y = pts[k + 1] - q.y, z = pts[k + 2] - q.z, d = x * x + y * y + z * z; if (d < perto && nrm[k] * n.x + nrm[k + 1] * n.y + nrm[k + 2] * n.z > .2) { perto = d; v = j; } }
      const m = new THREE.Vector3().fromBufferAttribute(nor, v).normalize(), fora = a.fromBufferAttribute(pos, v).sub(q).dot(m);
      return { em: q.clone().addScaledVector(m, fora), m, longe: Math.sqrt(perto - Math.min(perto, fora * fora)) };
    });
    if (pele.some(c => c.longe > .022 || c.m.dot(n) < .45)) continue;
    const poe = (q, a) => { P.push(q.x, q.y, q.z); a.normalize(); R.push(a.x, a.y, a.z); U.push(uv.getX(i), uv.getY(i)); for (let d = 0; d < 4; d++) { I.push(si.getComponent(i, d)); W.push(sw.getComponent(i, d)); } };
    CORTE.forEach(([u, larga, sobe], k) => { const { em, m } = pele[k + 1]; for (const g_ of LADO) poe(q.copy(em).addScaledVector(l, g_ * r * larga).addScaledVector(m, alto * sobe * (1 - g_ * g_) - .006 - .012 * g_ * g_), a.copy(m).addScaledVector(l, g_ * .8).addScaledVector(f, (u - .42) * .9)); });
    for (const [c, vira] of [[pele[0], -.4], [pele[5], .6]]) poe(q.copy(c.em).addScaledVector(c.m, -.010), a.copy(c.m).addScaledVector(f, vira));
    for (let k = 0; k < 3; k++) for (let v = 0; v < 4; v++) { const w = o + k * 5 + v; T.push(w, w + 5, w + 1, w + 1, w + 5, w + 6); }
    for (let v = 0; v < 4; v++) T.push(o + 20, o + v, o + v + 1, o + 21, o + 16 + v, o + 15 + v);
  }
  const junta = (at, extra, k, Tipo) => { const x = new Tipo(at.count * k + extra.length); for (let i = 0; i < at.count; i++) for (let d = 0; d < k; d++) x[i * k + d] = at.getComponent(i, d); x.set(extra, at.count * k); return new THREE.BufferAttribute(x, k); };
  const s = new THREE.BufferGeometry(); s.setAttribute('position', junta(pos, P, 3, Float32Array)); s.setAttribute('normal', junta(nor, R, 3, Float32Array)); s.setAttribute('uv', junta(uv, U, 2, Float32Array)); s.setAttribute('skinIndex', junta(si, I, 4, Uint16Array)); s.setAttribute('skinWeight', junta(sw, W, 4, Float32Array));
  s.setIndex([...idx.array, ...T]); s.boundingBox = g.boundingBox; s.boundingSphere = g.boundingSphere; return s;
}

// ---------- gola de bandeirinhas da onça: um cordão no pescoço e oito bandeirinhas grossas (1,3 mm) coladas nos ombros ----------
const GOLA = {
  onca: { osso: 'peito', centro: [.004, .712, .03], para: [0, -1, -.06], cai: .125 },
  corredora: { osso: 'pescoco', centro: [0, .420, .200], para: [0, -.767, -.642], cai: .115 }
};
const COR = { w: ['#FFC81F', '#FFF3DC'], b: ['#D3132B', '#FFF3DC'] };
function gola(pele, time) {
  const { osso, centro, para, cai } = GOLA[pele.name], C = new THREE.Vector3(...centro), D = new THREE.Vector3(...para).normalize(), X = new THREE.Vector3(1, 0, 0), Z = new THREE.Vector3().crossVectors(X, D);
  const corpo = new THREE.Mesh(pele.geometry, new THREE.MeshBasicMaterial({ side: THREE.DoubleSide })), raio = new THREE.Raycaster(), dir = new THREE.Vector3(), o = new THREE.Vector3();
  const NB = 8, COL = 8, LIN = 5, raios = [];
  // distância da pele ao eixo do pescoço, por volta e altura; nunca encolhe para baixo, senão a bandeirinha entraria no corpo
  for (let i = 0; i < NB * COL; i++) {
    const g = i / (NB * COL) * 2 * Math.PI; dir.copy(X).multiplyScalar(Math.sin(g)).addScaledVector(Z, Math.cos(g)); let antes = 0; raios[i] = [];
    for (let l = 0; l <= LIN; l++) { o.copy(C).addScaledVector(D, cai * l / LIN); raio.set(o, dir); const t = raio.intersectObject(corpo).filter(h => h.distance < .17).at(-1)?.distance ?? antes; raios[i][l] = antes = Math.max(antes, Math.min(t, antes ? antes + .035 : t)); }
  }
  const P = [], K = [], T = [], cores = COR[time].map(c => new THREE.Color(c)), borda = new THREE.Color(COR[time][0]).multiplyScalar(.72);
  const ponto = (i, t, solta, cor) => {
    const n = NB * COL, k = ((i % n) + n) % n, k0 = Math.floor(k), f = k - k0, l = Math.max(0, Math.min(LIN - .001, t * LIN)), l0 = Math.floor(l), v = (a, b) => raios[a % n][b], r = (v(k0, l0) * (1 - f) + v(k0 + 1, l0) * f) * (1 - l + l0) + (v(k0, l0 + 1) * (1 - f) + v(k0 + 1, l0 + 1) * f) * (l - l0) + solta;
    const g = k / n * 2 * Math.PI; o.copy(C).addScaledVector(D, cai * t).addScaledVector(X, Math.sin(g) * r).addScaledVector(Z, Math.cos(g) * r); P.push(o.x, o.y, o.z); K.push(cor.r, cor.g, cor.b); return P.length / 3 - 1;
  };
  for (let b = 0; b < NB; b++) {
    const cor = cores[b % 2], g = [], h = [];
    // frente a 1,3 mm da pele, mais fina embaixo para não formar degrau; atrás dela, uma parede que entra no corpo
    for (let c = 0; c <= COL; c++) { const u = c / COL * 2 - 1, fim = 1 - .30 * (1 - Math.abs(u)); g.push([]); h.push([]); for (let l = 0; l <= LIN; l++) for (const [m, fora] of [[g, l === LIN ? .012 : .021], [h, -.012]]) m[c].push(ponto((b + .5 + u * .5) * COL, fim * l / LIN, fora, cor)); }
    const q = (a, b, c, d) => T.push(a, b, c, c, b, d);
    for (let c = 0; c < COL; c++) { for (let l = 0; l < LIN; l++) q(g[c][l], g[c][l + 1], g[c + 1][l], g[c + 1][l + 1]); q(g[c][LIN], h[c][LIN], g[c + 1][LIN], h[c + 1][LIN]); }
  }
  // cordão
  const S = 6, v = []; for (let i = 0; i < NB * COL; i++) { v.push([]); for (let s = 0; s < S; s++) { const g = s / S * 2 * Math.PI; v[i].push(ponto(i, .02 + Math.cos(g) * .095, .016 + Math.sin(g) * .012, borda)); } }
  for (let i = 0; i < v.length; i++) for (let s = 0; s < S; s++) { const a = v[i], b = v[(i + 1) % v.length], w = (s + 1) % S; T.push(a[s], b[s], a[w], b[s], b[w], a[w]); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); geo.setAttribute('color', new THREE.Float32BufferAttribute(K, 3)); geo.setIndex(T); geo.computeVertexNormals();
  const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: .8 })), i = pele.skeleton.bones.findIndex(b => b.name === osso);
  // a malha foi feita na pose da escultura; a inversa do osso leva para o lugar dela dentro dele
  m.matrix.copy(pele.skeleton.boneInverses[i]); m.matrix.decompose(m.position, m.quaternion, m.scale); m.name = 'gola'; m.castShadow = m.receiveShadow = true; pele.skeleton.bones[i].add(m);
}

const feitas = new Map();
export const ENFEITES = {
  pelo(g) { for (const n of Object.keys(PELO)) { const m = malha(g, n); if (!m) continue; if (!feitas.has(m.geometry)) feitas.set(m.geometry, peluda(m)); m.geometry = feitas.get(m.geometry); } },
  gola(g, time) { for (const n of Object.keys(GOLA)) { const m = malha(g, n); if (m) gola(m, time); } }
};
