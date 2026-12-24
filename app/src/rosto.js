// Pecinhas que só aparecem de vez em quando com a peça parada: pálpebras, língua e o pingo do filtro.
import * as THREE from 'three';
import { M, G1 } from './models.js';

// olhos: [x, y, z, rx, ry, saliência, giro, inclinação] no modelo; junta = onde fica o osso da cabeça
export const ROSTOS = {
  arara: { junta: [-.027, .775, .03], cor: { w: '#d99a1c', b: '#f0dfc4' }, olhos: [[-.074, .854, .117, .018, .019, .012, -52, 4], [.010, .854, .124, .018, .019, .012, 40, 4]] },
  onca: { junta: [.005, .715, .02], cor: { w: '#e08a26', b: '#e08a26' }, olhos: [[-.049, .878, .116, .031, .019, .014, -32, 14], [.058, .878, .116, .031, .019, .014, 32, 14]], lingua: [.003, .822, .196] },
  caramelo: { junta: [0, .70, .02], cor: { w: '#dc6a34', b: '#8a4b26' }, olhos: [[.047, .894, .136, .031, .032, .017, 26, 22], [-.090, .859, .128, .031, .032, .017, -38, 14]] }
};
const bola = () => G1('rosto', () => new THREE.SphereGeometry(1, 18, 12)), RAD = Math.PI / 180;

// devolve a função que recebe o que a parada deixou anotado (olho, lingua, gota); sem nada, esconde tudo
export function rosto(tipo, osso, time = 'w') {
  if (tipo === 'filtro') return pingo(osso.torneira);
  const f = ROSTOS[tipo], cabeca = osso.cabeca; if (!f || !cabeca) return null; const lids = [];
  const poe = ([x, y, z], cor) => { const g = new THREE.Group(), m = new THREE.Mesh(bola(), M(cor)); m.raycast = () => {}; g.position.set(x - f.junta[0], y - f.junta[1], z - f.junta[2]); g.add(m); g.visible = false; cabeca.add(g); return g; };
  for (const o of f.olhos) { const g = poe(o, f.cor[time]); g.rotation.set(-o[7] * RAD, o[6] * RAD, 0, 'YXZ'); const linha = new THREE.Mesh(bola(), M('#2a1a12')); linha.raycast = () => {}; g.add(linha); lids.push([g, o]); }
  const l = f.lingua && poe(f.lingua, '#e8747c');
  return ({ olho: fecha = 0, lingua: lambe = 0 } = {}) => {
    // a pálpebra desce de cima para baixo
    for (const [g, o] of lids) { g.visible = fecha > .04; g.children[0].scale.set(o[3], o[4] * fecha, o[5]); g.children[0].position.y = o[4] * (1 - fecha);
      const y = o[4] * (1 - 2 * fecha) + .004; g.children[1].position.set(0, y * .8, o[5] * .55); g.children[1].scale.set(o[3] * .86 * Math.sqrt(Math.max(.05, 1 - (y * .8 / o[4]) ** 2)), .0035, o[5] * .5); }
    if (l) { l.visible = lambe > .04; l.children[0].scale.set(.016, .007, .030 * lambe); l.children[0].position.set(0, -.008 * lambe, .018 * lambe); }
  };
}

// gota que incha na bica, cai na base e some
function pingo(torneira) {
  const m = new THREE.Mesh(bola(), new THREE.MeshStandardMaterial({ color: '#58c4e6', roughness: .2 })); m.raycast = () => {}; m.visible = false; m.scale.setScalar(1e-4); torneira.add(m);
  return ({ gota: g = 0 } = {}) => { m.visible = g > .02 && g < .98; if (!m.visible) return; const n = Math.min(1, g / .45), c = Math.max(0, (g - .45) / .3), b = Math.max(0, (g - .75) / .25), r = .020 * n; m.position.set(0, -.058 - .163 * Math.min(1, c * c), .078); m.scale.set(r * (1 + 1.6 * b) * (1 - b * .6), b ? r * .3 * (1 - b) : r * (1 + .35 * (c > 0 && c < 1)), r * (1 + 1.6 * b) * (1 - b * .6)); };
}
