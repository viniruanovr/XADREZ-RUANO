// O lugar em volta do tabuleiro. Cada cenário devolve { grupo, vasos, ceu, luz, anda(t), lado(cor), solta() }.
// luz: o que a cena usa de sol e claridade. ceu: cor ou malha do fundo. Quem monta e troca é board3d.js.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { COL, M, G1, mesh, ball as S, C, Tor } from './models.js';

const base = import.meta.env.BASE_URL + 'cenarios/';
const unit = (color, x, y, z, w, h, d) => mesh(G1('cube', () => new THREE.BoxGeometry()), color, x, y, z, w, h, d);
const joga = raiz => raiz.traverse(o => { if (!o.isMesh && !o.isInstancedMesh) return; if (o.userData.proprio) { o.geometry.dispose(); for (const m of [].concat(o.material)) { m.map?.dispose(); m.dispose(); } } o.dispose?.(); });

// ---------- varanda: mesa de madeira, vasos e cafezinho ----------
function varanda(_, grao) {
  const g = new THREE.Group(), vasos = [], wood = grao.clone(); wood.repeat.set(20, 9); wood.needsUpdate = true;
  const table = new THREE.Mesh(new THREE.CircleGeometry(30, 64), new THREE.MeshStandardMaterial({ color: '#bb7946', roughness: .95, bumpMap: wood, bumpScale: .14 }));
  table.userData.proprio = true; table.rotation.x = -Math.PI / 2; table.position.y = -.42; table.receiveShadow = true; g.add(table);
  for (let i = -7; i <= 7; i++) g.add(unit('#8b4c2b', 0, -.418, i * 1.45, 26, .006, .015));
  for (const [x, z] of [[-5.6, -4.6], [5.7, 4.7], [5.7, -5], [-6, 4.8]]) {
    const vaso = new THREE.Group(); vaso.userData.em = new THREE.Vector3(x, 1, z); vasos.push(vaso); g.add(vaso);
    vaso.add(C(.55, .36, .83, COL.terra, x, 0, z), C(.58, .58, .13, COL.terraL, x, .4, z), C(.5, .5, .1, COL.soil, x, .43, z));
    for (let j = 0; j < 12; j++) {
      const a = j * 2.4, r = .42 + .15 * (j % 3), leaf = S(.32, [COL.green, COL.greenD, '#82923b'][j % 3], x + r * Math.sin(a), .98 + .16 * (j % 4), z + r * Math.cos(a), .78, 2.6, .26);
      leaf.rotation.set(.7, a, 0, 'YXZ'); vaso.add(leaf);
    }
  }
  g.add(C(.38, .29, .62, '#ffe7bd', 3.5, -.1, -5.35), C(.32, .32, .01, '#4a2514', 3.5, .216, -5.35), Tor(.18, .05, '#ffe7bd', 3.88, -.06, -5.35));
  for (let j = -5; j <= 5; j++) g.add(C(.13, .16, 4, COL.terra, j * 2, -.5, -9));
  g.add(unit(COL.terraL, 0, 1.52, -9, 22, .23, .33));
  return {
    grupo: g, vasos, ceu: new THREE.Color('#9dd9ea'), nevoa: new THREE.Fog('#F4E3BF', 22, 40), anda() { }, lado() { }, solta() { joga(g); wood.dispose(); },
    luz: { alto: '#FFF6E3', baixo: '#8A5A3A', claro: 1.1, sol: '#FFF1D6', forca: 2.1, de: [5, 11, 7], lado: .5, exposicao: 1.05, alcance: 7 }
  };
}

// ---------- praça: o 360 feito no Blender, projetado no chão, e a mesa de verdade ----------
const CHAO = -18, OLHO = 4, RAIO = 84;
async function praca(tema) {
  const tex = new THREE.TextureLoader(), gltf = new GLTFLoader(), g = new THREE.Group(), { mesa } = tema, aniso = t => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
  const [fundo, mod, arteW, arteB] = await Promise.all([tex.loadAsync(base + 'praca-360.webp').then(aniso), gltf.loadAsync(base + mesa.arquivo + '.glb'), ...['w', 'b'].map(c => mesa.arte ? tex.loadAsync(base + mesa.arte[c] + '.webp').then(t => { t.flipY = false; return aniso(t); }) : null)]);
  // metade de baixo da esfera achatada até o chão: a câmera gira sem o piso "nadar"
  const h = OLHO - CHAO, geo = new THREE.SphereGeometry(RAIO, 96, 48); geo.scale(1, 1, -1);
  const pos = geo.attributes.position, v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) { v.fromBufferAttribute(pos, i); if (v.y >= 0) continue; const lim = -h * 1.5; v.multiplyScalar(v.y < lim ? -h / v.y : 1 - v.y * v.y / (3 * lim * lim)); pos.setXYZ(i, v.x, v.y, v.z); }
  const ceu = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: fundo, toneMapped: false, fog: false })); ceu.position.y = OLHO; ceu.rotation.y = Math.PI / 2; ceu.userData.proprio = true; g.add(ceu);
  // sombra macia da mesa no piso
  const cv = document.createElement('canvas'); cv.width = cv.height = 128; const x = cv.getContext('2d'), gr = x.createRadialGradient(64, 64, 8, 64, 64, 64); gr.addColorStop(0, 'rgba(20,6,2,.62)'); gr.addColorStop(1, 'rgba(20,6,2,0)'); x.fillStyle = gr; x.fillRect(0, 0, 128, 128);
  const sombra = new THREE.Mesh(new THREE.PlaneGeometry(44, 44), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(cv), transparent: true, depthWrite: false })); sombra.rotation.x = -Math.PI / 2; sombra.position.y = CHAO + .15; sombra.userData.proprio = true; g.add(sombra);
  // mesa: as partes pintadas na cor do time são o material "time" (praça) ou as de lata vermelha (bar)
  const doTime = []; let arte = null;
  mod.scene.traverse(o => {
    if (!o.isMesh) return; const m = o.material; o.userData.proprio = true; o.receiveShadow = true; o.castShadow = !m.transparent; if (m.map) m.map.anisotropy = 8;
    if (m.name === 'time' || m.name.includes("'#A30F18'") && !m.map) doTime.push(m); if (m.name.includes('mesa-verm') && m.map) { arte = m; for (const t of [arteW, arteB]) if (t) { t.repeat.copy(m.map.repeat); t.offset.copy(m.map.offset); t.rotation = m.map.rotation; t.channel = m.map.channel; t.wrapS = m.map.wrapS; t.wrapT = m.map.wrapT; } } // o arquivo leve guarda a escala da imagem nela mesma
  }); g.add(mod.scene);
  // pétalas de ipê caindo e a sombra das folhas balançando na mesa
  const N = 22, petalas = new THREE.InstancedMesh(new THREE.CircleGeometry(.2, 6), new THREE.MeshStandardMaterial({ color: '#FFC928', side: THREE.DoubleSide, roughness: .7 }), N), voa = new THREE.Object3D(), sorte = i => { const s = Math.sin(i * 127.1 + 3.7) * 43758.5; return s - Math.floor(s); };
  const cai = [...Array(N)].map((_, i) => { const a = sorte(i) * 6.28, r = 7.5 + sorte(i + 50) * 13; return { x: Math.sin(a) * r, z: Math.cos(a) * r, f: sorte(i + 99) * 33, v: 1.1 + sorte(i + 140) * .8 }; }); petalas.frustumCulled = false; petalas.userData.proprio = true; g.add(petalas);
  const invisivel = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false, side: THREE.DoubleSide }), galhos = [];
  for (let k = 0; k < 5; k++) {
    const folhas = new THREE.InstancedMesh(new THREE.PlaneGeometry(.95, .6), invisivel, 46);
    for (let i = 0; i < 46; i++) { const q = j => sorte(k * 400 + i * 7 + j); voa.position.set((q(0) - .5) * 6, (q(1) - .5) * 2, (q(2) - .5) * 5); voa.rotation.set(q(3) * 3, q(4) * 3, q(5) * 3); voa.updateMatrix(); folhas.setMatrixAt(i, voa.matrix); }
    folhas.castShadow = true; folhas.frustumCulled = false; folhas.userData.proprio = true; folhas.position.set(-14 + k * 2.6, 17 + k * .5, -1 - k * 2.4); g.add(folhas); galhos.push(folhas);
  }
  return {
    grupo: g, vasos: [], ceu, nevoa: null,
    // calmo = efeitos desligados ou aparelho fraco: tudo no lugar, sem animar
    anda(t, calmo, olho) {
      petalas.visible = !calmo; for (const f of galhos) f.visible = !calmo; if (calmo) return; const s = t / 1000;
      galhos.forEach((f, i) => { f.rotation.z = Math.sin(s * .9 + i) * .09; f.position.y = 17 + i * .5 + Math.sin(s * .6 + i * 2) * .35; });
      /* some perto da câmera, para não tapar o jogo */ cai.forEach((p, i) => { voa.position.set(p.x + Math.sin(s * .8 + i) * 1.2, 15 - (s * p.v + p.f) % 33, p.z + Math.cos(s * .6 + i)); voa.rotation.set(s * 1.3 + i, s + i, i); voa.scale.setScalar(Math.max(1e-4, Math.min(1, voa.position.distanceTo(olho) / 4 - 1.2))); voa.updateMatrix(); petalas.setMatrixAt(i, voa.matrix); }); petalas.instanceMatrix.needsUpdate = true;
    },
    lado(c) { for (const m of doTime) m.color.set(mesa.time[c]); if (arte && (c === 'w' ? arteW : arteB)) arte.map = c === 'w' ? arteW : arteB; },
    solta() { joga(g); arteW?.dispose(); arteB?.dispose(); },
    luz: { alto: '#FFF0DC', baixo: '#A07C5C', claro: 1.15, sol: '#FFD9A8', forca: 3.1, de: [-21, 23, 13], lado: 0, exposicao: .97, alcance: 9.5, reflexo: .8 }
  };
}
const LUGARES = { varanda, praca };
export const montaCenario = (tema, grao) => LUGARES[tema.cenario](tema, grao);
