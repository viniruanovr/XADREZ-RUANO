// Uma skin é uma pasta em public/skins/<id>/ com um skin.json e os modelos leves.
// Trocar de tema (Golden City, parceiros) é só apontar para outra pasta.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { clone as clonaBoneco } from 'three/examples/jsm/utils/SkeletonUtils.js';

import { ENFEITES } from './enfeites.js';

export const SKIN = { id: null, nome: '', models: {} };
const base = import.meta.env.BASE_URL + 'skins/';

export async function loadSkin(id, onProgress = () => {}) {
  const dir = base + id + '/';
  const res = await fetch(dir + 'skin.json');
  if (!res.ok) throw new Error('skin ' + id + ': ' + res.status);
  const cfg = await res.json();
  const gltf = new GLTFLoader(), tex = new THREE.TextureLoader();
  const lidas = {}, map = (file, color) => lidas[file] ||= le(file, color); // uma imagem usada em dois lugares é lida uma vez só
  const le = async (file, color) => {
    const t = await tex.loadAsync(dir + file);
    t.flipY = false; t.anisotropy = 4;
    if (color) t.colorSpace = THREE.SRGBColorSpace;
    return t;
  };
  // porTime: uma peça que muda de escultura de um time para o outro (o vira-lata do Vermelho) tem modelo próprio, com os mesmos ossos
  const models = {}, list = Object.entries(cfg.pecas).flatMap(([k, p]) => [[k, p], ...Object.entries(p.porTime || {}).map(([t, q]) => [t + k, { ...p, ...q, so: true }])]);
  let done = 0;
  // uma peça que falha fica de fora e o jogo usa a versão de reserva dela
  await Promise.all(list.map(async ([key, p]) => {
    try {
      const [g, w, b, n] = await Promise.all([
        gltf.loadAsync(dir + p.arquivo + '.glb'), map(p.arquivo + '.webp', true), p.so ? null : map(p.arquivo + (list.some(l => l[0] === 'b' + key) ? '' : '-vermelho') + '.webp', true), map(p.arquivo + '-n.webp')
      ]);
      const mat = m => new THREE.MeshStandardMaterial({ map: m, normalMap: n, normalMapType: p.boneco ? THREE.TangentSpaceNormalMap : THREE.ObjectSpaceNormalMap, roughness: .82, metalness: 0 });
      const m = models[key] = { scene: g.scene, altura: p.altura, giro: p.giro, so: p.so, boneco: p.boneco, enfeite: p.enfeite, mats: { w: mat(w), b: mat(b || w) } };
      // corpo usado só para correr; sem ele a peça ainda joga, deslizando
      if (p.corrida) {
        const f = p.corrida, [c, cw, cb, cn] = await Promise.all([gltf.loadAsync(dir + f + '.glb'), map(f + '.webp', true), map(f + '-vermelho.webp', true), map(f + '-n.webp')]);
        const pele = t => new THREE.MeshStandardMaterial({ map: t, normalMap: cn, roughness: .82, metalness: 0 });
        m.corrida = { scene: c.scene, mats: { w: pele(cw), b: pele(cb) } };
      }
    } catch (e) { console.warn('modelo não carregou:', key, e); }
    onProgress(++done / list.length);
  }));
  Object.assign(SKIN, { id, nome: cfg.nome, models });
}

// devolve um grupo no tamanho certo, ou null se a skin não tem essa peça
export function skinPiece(code) {
  const m = SKIN.models[code] || SKIN.models[code[1]];
  if (!m) return null;
  const g = m.boneco ? clonaBoneco(m.scene) : m.scene.clone();
  g.userData.boneco = m.boneco; g.userData.giro = m.giro;
  g.traverse(o => { if (o.isMesh) { o.material = m.mats[code[0]]; o.castShadow = o.receiveShadow = true; if (o.isSkinnedMesh) o.frustumCulled = false; } });
  if (!m.so) ENFEITES[m.enfeite?.[code[0]]]?.(g, code[0]); // escultura própria do time já traz tudo; o enfeite fica só no corpo de corrida
  g.scale.multiplyScalar(m.altura);
  return g;
}
export function skinCorrida(code) {
  const m = SKIN.models[code] || SKIN.models[code[1]], c = m?.corrida; if (!c) return null;
  const g = clonaBoneco(c.scene); g.name = 'corredora';
  g.traverse(o => { if (o.isMesh) { o.material = c.mats[code[0]]; o.castShadow = o.receiveShadow = true; o.frustumCulled = false; } });
  ENFEITES[m.enfeite?.[code[0]]]?.(g, code[0]);
  return g;
}
