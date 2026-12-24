// O que um time tem de diferente além da pintura: pelo desgrenhado no caramelo do Vermelho e a gola de bandeirinhas da onça.
// É tudo malha montada na hora sobre a escultura, sem arquivo novo. Quem usa o quê está em "enfeite", no skin.json.
import * as THREE from 'three';

const sorte = i => { const s = Math.sin(i * 91.7 + 13.1) * 43758.5453; return s - Math.floor(s); };
const malha = (g, nome) => { let m; g.traverse(o => { if (o.isSkinnedMesh && o.name === nome) m = o; }); return m; };

// ---------- pelo: tufos de argila presos à pele, com os mesmos ossos e a mesma cor do ponto onde nascem ----------
// fio = para onde o pelo corre; vale(x, y, z, osso) = quanto pelo nasce ali, de 0 a 1
const PELO = {
  caramelo: { quantos: 210, tam: .044, fio: [0, -1, -.18], vale: (x, y, z, o) => /^(pe|mao)/.test(o) ? 0 : o === 'cabeca' ? (z > .11 ? 0 : y > .93 ? .7 : z > .05 && Math.abs(x) < .09 ? 0 : 1) : y > .625 && y < .745 ? 0 : o.startsWith('orelha') ? .55 : o === 'peito' && z > 0 ? 1 : .75 },
  corredora: { quantos: 210, tam: .042, fio: [0, -.45, -1], vale: (x, y, z, o) => /^(pe|mao|dedo|canela|antebraco|lingua)/.test(o) ? 0 : o === 'cabeca' ? (z > .34 ? 0 : 1) : o === 'pescoco' && z > .14 ? .25 : o.startsWith('orelha') ? .5 : .8 }
};
function peluda(malha) {
  const g = malha.geometry, regra = PELO[malha.name], ossos = malha.skeleton.bones.map(b => b.name), pos = g.attributes.position, nor = g.attributes.normal, uv = g.attributes.uv, si = g.attributes.skinIndex, sw = g.attributes.skinWeight, idx = g.index;
  const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3(), n = new THREE.Vector3(), f = new THREE.Vector3(), l = new THREE.Vector3(), p = new THREE.Vector3(), q = new THREE.Vector3();
  // sorteio por área: os tufos ficam espalhados por igual
  const soma = []; let total = 0;
  for (let t = 0; t < idx.count; t += 3) { const [i, j, k] = [0, 1, 2].map(d => idx.getX(t + d)); a.fromBufferAttribute(pos, i); b.fromBufferAttribute(pos, j).sub(a); c.fromBufferAttribute(pos, k).sub(a); p.copy(a).addScaledVector(b, 1 / 3).addScaledVector(c, 1 / 3); total += b.cross(c).length() * regra.vale(p.x, p.y, p.z, ossos[si.getX(i)]); soma.push(total); }
  const N = regra.quantos, V = 7, P = [], R = [], U = [], I = [], W = [], T = [], base = pos.count;
  for (let e = 0; e < N; e++) {
    const alvo = (e + sorte(e)) / N * total; let lo = 0, hi = soma.length - 1; while (lo < hi) { const m = lo + hi >> 1; soma[m] < alvo ? lo = m + 1 : hi = m; }
    const i = idx.getX(lo * 3); p.set(0, 0, 0); for (let d = 0; d < 3; d++) p.add(a.fromBufferAttribute(pos, idx.getX(lo * 3 + d)).divideScalar(3)); n.fromBufferAttribute(nor, i).normalize();
    f.set(...regra.fio); f.x += (sorte(e + 500) - .5) * .7; f.addScaledVector(n, -f.dot(n)).normalize(); l.crossVectors(n, f);
    const L = regra.tam * (.7 + .7 * sorte(e + 900)), r = L * .32, o = e * V + base;
    // base de três pontos enterrada na pele, uma cintura mais larga e a ponta levantada
    for (let v = 0; v < V; v++) {
      const g_ = v / 3 * 2 * Math.PI, meio = v > 2 && v < 6;
      if (v === 6) q.copy(p).addScaledVector(f, L).addScaledVector(n, L * .24); else q.copy(p).addScaledVector(l, Math.cos(g_) * r * (meio ? .85 : 1)).addScaledVector(n, Math.sin(g_) * r * .55 + (meio ? L * .13 : -.004)).addScaledVector(f, meio ? L * .5 : 0);
      P.push(q.x, q.y, q.z); a.copy(n); if (v < 6) a.addScaledVector(l, Math.cos(g_) * .7).addScaledVector(n, Math.sin(g_) * .5); else a.addScaledVector(f, .5); a.normalize(); R.push(a.x, a.y, a.z); U.push(uv.getX(i), uv.getY(i));
      for (let d = 0; d < 4; d++) { I.push(si.getComponent(i, d)); W.push(sw.getComponent(i, d)); }
    }
    for (let v = 0; v < 3; v++) { const w = (v + 1) % 3; T.push(o + v, o + w, o + 3 + v, o + w, o + 3 + w, o + 3 + v, o + 3 + v, o + 3 + w, o + 6); }
  }
  const junta = (at, extra, k, Tipo) => { const x = new Tipo(at.count * k + extra.length); for (let i = 0; i < at.count; i++) for (let d = 0; d < k; d++) x[i * k + d] = at.getComponent(i, d); x.set(extra, at.count * k); return new THREE.BufferAttribute(x, k); };
  const s = new THREE.BufferGeometry(); s.setAttribute('position', junta(pos, P, 3, Float32Array)); s.setAttribute('normal', junta(nor, R, 3, Float32Array)); s.setAttribute('uv', junta(uv, U, 2, Float32Array)); s.setAttribute('skinIndex', junta(si, I, 4, Uint16Array)); s.setAttribute('skinWeight', junta(sw, W, 4, Float32Array));
  s.setIndex([...idx.array, ...T]); s.boundingBox = g.boundingBox; s.boundingSphere = g.boundingSphere; return s;
}

// ---------- gola de bandeirinhas da onça: um cordão no pescoço e nove bandeirinhas pousadas nos ombros ----------
const GOLA = {
  onca: { osso: 'peito', centro: [.004, .712, .03], para: [0, -1, -.06], cai: .125 },
  corredora: { osso: 'pescoco', centro: [0, .420, .200], para: [0, -.767, -.642], cai: .115 }
};
const COR = { w: ['#FFC81F', '#FFF3DC'], b: ['#D3132B', '#FFF3DC'] };
function gola(pele, time) {
  const { osso, centro, para, cai } = GOLA[pele.name], C = new THREE.Vector3(...centro), D = new THREE.Vector3(...para).normalize(), X = new THREE.Vector3(1, 0, 0), Z = new THREE.Vector3().crossVectors(X, D);
  const corpo = new THREE.Mesh(pele.geometry, new THREE.MeshBasicMaterial({ side: THREE.DoubleSide })), raio = new THREE.Raycaster(), dir = new THREE.Vector3(), o = new THREE.Vector3();
  const NB = 9, COL = 8, LIN = 5, raios = [];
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
    const cor = cores[b % 2 && b < NB - 1 ? 1 : 0], g = [];
    for (let c = 0; c <= COL; c++) { const u = c / COL * 2 - 1, fim = 1 - .36 * (1 - Math.abs(u)); g.push([]); for (let l = 0; l <= LIN; l++) g[c].push(ponto((b + .5 + u * .46) * COL, fim * l / LIN, .010 + .006 * l / LIN + (b % 2) * .002, cor)); }
    for (let c = 0; c < COL; c++) for (let l = 0; l < LIN; l++) T.push(g[c][l], g[c][l + 1], g[c + 1][l], g[c + 1][l], g[c][l + 1], g[c + 1][l + 1]);
  }
  // cordão
  const S = 6, v = []; for (let i = 0; i < NB * COL; i++) { v.push([]); for (let s = 0; s < S; s++) { const g = s / S * 2 * Math.PI; v[i].push(ponto(i, .02 + Math.cos(g) * .075, .010 + Math.sin(g) * .010, borda)); } }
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
