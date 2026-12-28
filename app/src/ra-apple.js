// A mesa em USDZ, o formato que o iPhone abre na câmera (AR Quick Look): a posição do momento, com as peças paradas.
// O arquivo é montado no próprio aparelho. Cada tipo de peça entra uma vez só, com os ossos já dobrados na pose de parada.
import * as THREE from 'three';
import { USDZExporter } from 'three/examples/jsm/exporters/USDZExporter.js';

const LADO = 9.3, FUNDO = .41;

// junta as malhas de uma peça por cor ou pintura, já na pose. O formato não tem cor por vértice: malha colorida assim vira uma por cor
function assa(o) {
  o.updateMatrixWorld(true); const montes = new Map(), p = new THREE.Vector3(), a = new THREE.Vector3(), n = new THREE.Vector3();
  o.traverseVisible(m => {
    if (!m.isMesh || !m.material.isMeshStandardMaterial) return;
    const g = m.geometry, { position: P, normal: N, uv: U, color: K } = g.attributes, mat = m.material, nt = new THREE.Matrix3().getNormalMatrix(m.matrixWorld), pts = [], nrm = [];
    if (m.isSkinnedMesh) m.skeleton.update();
    for (let i = 0; i < P.count; i++) {
      p.fromBufferAttribute(P, i); n.fromBufferAttribute(N, i);
      if (m.isSkinnedMesh) { a.copy(p).addScaledVector(n, .01); m.applyBoneTransform(i, p); m.applyBoneTransform(i, a); n.copy(a).sub(p); }
      p.applyMatrix4(m.matrixWorld); n.applyMatrix3(nt).normalize(); pts.push(p.x, p.y, p.z); nrm.push(n.x, n.y, n.z);
    }
    const total = g.index ? g.index.count : P.count, vi = i => g.index ? g.index.getX(i) : i;
    for (let t = 0; t < total; t += 3) {
      const v0 = vi(t), cor = K ? new THREE.Color(K.getX(v0), K.getY(v0), K.getZ(v0)).getHexString() : '', chave = mat.uuid + cor;
      let b = montes.get(chave); if (!b) montes.set(chave, b = { mat, cor, P: [], N: [], U: [], I: [], novo: new Map() });
      for (let k = 0; k < 3; k++) {
        const v = vi(t + k), id = m.id + ':' + v; let j = b.novo.get(id);
        if (j === undefined) { b.novo.set(id, j = b.P.length / 3); b.P.push(pts[v * 3], pts[v * 3 + 1], pts[v * 3 + 2]); b.N.push(nrm[v * 3], nrm[v * 3 + 1], nrm[v * 3 + 2]); if (U) b.U.push(U.getX(v), U.getY(v)); else b.U.push(0, 0); }
        b.I.push(j);
      }
    }
  });
  return [...montes.values()].map(b => {
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(b.P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(b.N, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(b.U, 2)); g.setIndex(b.I);
    return [g, new THREE.MeshStandardMaterial({ color: b.cor ? '#' + b.cor : b.mat.color, map: b.mat.map, roughness: b.mat.roughness, metalness: 0 })];
  });
}
// tampo inteiro numa imagem só: moldura, casas e letras
function tampo(cores, ladrilho) {
  const cv = document.createElement('canvas'); cv.width = cv.height = 1024; const x = cv.getContext('2d'), u = 1024 / LADO, em = c => (c + LADO / 2) * u;
  x.fillStyle = cores.moldura; x.fillRect(0, 0, 1024, 1024); x.fillStyle = cores.friso || '#2A1A10'; x.fillRect(em(-4.08), em(-4.08), 8.16 * u, 8.16 * u); x.drawImage(ladrilho.image, em(-4), em(-4), 8 * u, 8 * u);
  x.fillStyle = cores.letra; x.font = Math.round(.26 * u) + 'px "Titan One", Rubik, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
  const letra = (t, c, l, vira) => { x.save(); x.translate(em(c), em(l)); if (vira) x.rotate(Math.PI); x.fillText(t, 0, 0); x.restore(); };
  for (let i = 0; i < 8; i++) { letra('abcdefgh'[i], i - 3.5, 4.35); letra('abcdefgh'[i], i - 3.5, -4.35, true); letra(String(8 - i), -4.35, i - 3.5); letra(String(8 - i), 4.35, i - 3.5, true); }
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t;
}

/* bd: casas da posição; faz(codigo): monta a peça; casa(i): onde fica; lado: do tabuleiro, em metros */
export async function montaUSDZ({ bd, faz, casa, cores, ladrilho, lado, gira }) {
  const cena = new THREE.Scene(), raiz = new THREE.Group(), prontas = new Map(), k = lado / LADO; raiz.scale.setScalar(k); raiz.position.y = FUNDO * k; raiz.rotation.y = gira ? Math.PI : 0; cena.add(raiz);
  const caixa = new THREE.Mesh(new THREE.BoxGeometry(LADO, .4, LADO), new THREE.MeshStandardMaterial({ color: cores.moldura, roughness: .72 })); caixa.position.y = -.21; raiz.add(caixa);
  const cima = new THREE.Mesh(new THREE.PlaneGeometry(LADO, LADO).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ map: tampo(cores, ladrilho), roughness: .6 })); cima.position.y = .002; raiz.add(cima); ladrilho.dispose();
  bd.forEach((c, i) => {
    if (!c) return; if (!prontas.has(c)) prontas.set(c, assa(faz(c)));
    for (const [g, m] of prontas.get(c)) { const o = new THREE.Mesh(g, m); o.position.copy(casa(i)); raiz.add(o); }
  });
  cena.updateMatrixWorld(true);
  return new Blob([await new USDZExporter().parse(cena, { quickLookCompatible: true })], { type: 'model/vnd.usdz+zip' });
}
