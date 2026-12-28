// Partículas das cenas: água, terra, folhas, penas. Cada uma sai de um ponto, voa e some; tudo é função do tempo,
// então a cena pode ser pausada, acelerada ou revista sem mudar o resultado.
import * as THREE from 'three';
import { G1 } from './models.js';

const esfera = () => G1('gota', () => new THREE.SphereGeometry(1, 10, 8)), caco = () => G1('caco', () => new THREE.DodecahedronGeometry(1));
const TIPOS = {
  agua: [esfera, '#58c4e6', .82, [1, 1, 1]], espuma: [esfera, '#eefaff', .9, [1, 1, 1]], poca: [esfera, '#6fcfea', .62, [1, .05, 1]],
  terra: [caco, '#7a4a2c', 1, [1, 1, 1]], monte: [esfera, '#8a5533', 1, [1, .42, 1]], folha: [esfera, '#4f8f3a', 1, [.42, .10, 1]], broto: [esfera, '#79b34a', 1, [.20, 1, .34]],
  pena: [esfera, '#1f52c0', 1, [.24, .06, 1]], poeira: [esfera, '#ecd9ad', .55, [1, .8, 1]], fagulha: [esfera, '#ffd24a', .95, [1, 1, 1]]
};
export const TODAS = Object.keys(TIPOS);
// a pena tem a cor da arara de cada time
const PENA = { w: '#2a72cf', b: '#d8182b' };
const tinta = {}, O = new THREE.Object3D(), sat = x => Math.min(1, Math.max(0, x));

/* lista: { tipo, t: quando nasce, vida, p: [ao longo do caminho, altura, para o lado], v: velocidade, g: gravidade, r: tamanho, gira, fica: nasce e murcha no lugar }
   o grupo fica na casa de origem, com o eixo z apontando para onde a peça vai */
export function particulas(lista, A, rumo, time = 'w') {
  const g = new THREE.Group(), malhas = []; g.position.copy(A); g.rotation.y = rumo;
  for (const k in TIPOS) {
    const l = lista.filter(q => q.tipo === k); if (!l.length) continue; const [geo, base, op, forma] = TIPOS[k], cor = k === 'pena' ? PENA[time] : base, qual = k + cor;
    const m = new THREE.InstancedMesh(geo(), tinta[qual] ||= new THREE.MeshStandardMaterial({ color: cor, emissive: cor, emissiveIntensity: op < 1 ? .38 : .06, roughness: op < 1 ? .25 : .8, transparent: op < 1, opacity: op, depthWrite: op === 1 || k === 'agua' }), l.length); m.frustumCulled = false; m.castShadow = op === 1; m.raycast = () => {}; g.add(m); malhas.push([m, l, forma]);
  }
  const tudo = {
    grupo: g,
    anda(s) {
      for (const [m, l, f] of malhas) {
        l.forEach((q, i) => {
          const w = s - q.t, u = w / q.vida; let e = 0;
          if (u > 0 && u < 1) {
            e = q.r * (q.fica ? Math.min(1, u / (q.cresce ?? .18)) * (1 - sat((u - .72) / .28)) : Math.min(1, w / .04) * (1 - sat((u - .6) / .4)));
            const gr = q.g ?? 9, [vx, vy, vz] = q.v || [0, 0, 0], ar = q.ar ? (1 - Math.exp(-q.ar * w)) / q.ar : w; let y = q.p[1] + vy * ar - .5 * gr * w * w * (q.ar ? .25 : 1); if (!q.fica && y < .03) y = .03;
            O.position.set(q.p[2] + vz * ar + (q.dança ? q.dança * Math.sin(w * 7 + i) : 0), y, q.p[0] + vx * ar);
            const a = q.gira ?? 0; O.rotation.set(a * w * .8 + (q.inc || 0), (q.rumo ?? i * 2.4) + a * w, a * w * .5);
            O.scale.set(e * f[0], e * f[1], e * f[2]);
          } else { O.position.set(0, -9, 0); O.scale.setScalar(1e-4); }
          O.updateMatrix(); m.setMatrixAt(i, O.matrix);
        });
        m.instanceMatrix.needsUpdate = true;
      }
    },
    fim() { for (const [m] of malhas) m.dispose(); g.removeFromParent(); }
  };
  tudo.anda(-1); return tudo;                                               // começa invisível, mesmo antes do primeiro quadro
}
// número repetível entre 0 e 1: os dois aparelhos veem as mesmas gotas
export const acaso = i => { const x = Math.sin(i * 127.1 + 3.7) * 43758.5453; return x - Math.floor(x); };
// espirro em volta de um ponto
export function espirro(tipo, t, p, n, o = {}) {
  const { f = 1, r = .03, vida = .5, sobe = 1.7, abre = .9, g, ar, gira = 6, frente = 0 } = o;
  return Array.from({ length: n }, (_, i) => { const a = i * 2.399 + p[0] * 5, k = .45 + .55 * acaso(i + p[0] * 13 + t * 7); return { tipo, t: t + .03 * acaso(i + 5), vida: vida * (.75 + .5 * acaso(i + 9)), p, v: [Math.cos(a) * abre * k * f + frente, sobe * f * (.55 + .6 * acaso(i + 2)), Math.sin(a) * abre * k * f], g, ar, gira, r: r * (.6 + .7 * acaso(i + 4)) }; });
}
