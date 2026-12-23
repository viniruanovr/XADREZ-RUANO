// Boneco articulado: poses em ângulos absolutos (graus), misturadas por número.
// Uma pose descreve só o que muda; osso não citado acompanha o osso pai.
import * as THREE from 'three';

const RAD = Math.PI / 180, Q = () => new THREE.Quaternion(), E = new THREE.Euler();
const quat = (x, y, z, out, ordem = 'YXZ') => out.setFromEuler(E.set(x * RAD, y * RAD, z * RAD, ordem));

// ficha: { ossos: { nome: pai }, rabo: [nomes], ponta: [x,y,z], soltas: [ossos que também saem do lugar],
//          crescem: [ossos que mudam de tamanho], ordem: { osso: ordem dos giros, se não for YXZ } }
export class Molde {
  constructor(ficha) {
    this.ossos = Object.keys(ficha.ossos).filter(n => !ficha.rabo.includes(n));
    this.pai = ficha.ossos; this.rabo = ficha.rabo; this.ponta = ficha.ponta; this.repouso = ficha.repouso;
    this.soltas = ficha.soltas || []; this.crescem = ficha.crescem || []; this.ordem = ficha.ordem || {};
    const fixo = 3 + this.ossos.length * 3 + this.rabo.length * 2, tam = fixo + this.soltas.length * 3; this.n = tam + this.crescem.length;
    this.i = {}; this.ossos.forEach((n, k) => this.i[n] = 3 + k * 3); this.rabo.forEach((n, k) => this.i[n] = 3 + this.ossos.length * 3 + k * 2); this.soltas.forEach((n, k) => this.i[n + '@'] = fixo + k * 3); this.crescem.forEach((n, k) => this.i[n + '*'] = tam + k);
  }
  // descrição legível -> vetor: { raiz:[x,y,z], quadril:20 ou [x,y,z], 'tampa@':[x,y,z] fora do lugar, 'asa*':tamanho, rabo:[[giro,altura],...] }
  pose(d = {}) {
    const v = new Float32Array(this.n);
    if (d.raiz) v.set(d.raiz, 0);
    for (const n of this.ossos) {
      const k = this.i[n], p = d[n];
      if (p === undefined) { const q = this.pai[n]; if (q) v.copyWithin(k, this.i[q], this.i[q] + 3); }
      else if (typeof p === 'number') { v[k] = p; }
      else v.set(p, k);
    }
    this.rabo.forEach((n, k) => v.set(d.rabo ? d.rabo[Math.min(k, d.rabo.length - 1)] : this.repouso[k], this.i[n]));
    for (const n of this.soltas) if (d[n + '@']) v.set(d[n + '@'], this.i[n + '@']);
    for (const n of this.crescem) v[this.i[n + '*']] = d[n + '*'] ?? 1;
    return v;
  }
}
export function mistura(out, a, b, t) { for (let k = 0; k < out.length; k++) out[k] = a[k] + (b[k] - a[k]) * t; return out; }

// roteiro: [[tempo, pose, curva?], ...] com tempos crescentes; devolve a pose no instante t
const suave = x => x * x * (3 - 2 * x);
export function roteiro(out, chaves, t) {
  let k = 0; while (k < chaves.length - 1 && t >= chaves[k + 1][0]) k++;
  const a = chaves[k], b = chaves[k + 1]; if (!b) { out.set(a[1]); return out; }
  const u = Math.min(1, Math.max(0, (t - a[0]) / (b[0] - a[0]))); return mistura(out, a[1], b[1], (b[2] || suave)(u));
}

export const rampa = (t, a, b) => suave(Math.min(1, Math.max(0, (t - a) / (b - a))));
// salto de altura a até b, com "pico" acima da reta entre as duas
export function arco(t, t0, t1, a, b, pico) { const u = Math.min(1, Math.max(0, (t - t0) / (t1 - t0))); return a + (b - a) * u + pico * 4 * u * (1 - u); }
// achata e volta tremendo depois de um pouso
export const tranco = (t, t0, f) => t < t0 ? 0 : -f * Math.sin((t - t0) * 26) * Math.exp(-(t - t0) * 11);
// passa por todos os pontos [tempo, valor] sem voltar para trás (cúbica monótona)
export function trilho(p) {
  const n = p.length, d = [], m = []; for (let i = 0; i < n - 1; i++) d.push((p[i + 1][1] - p[i][1]) / Math.max(1e-6, p[i + 1][0] - p[i][0]));
  for (let i = 0; i < n; i++) m.push(i === 0 ? d[0] : i === n - 1 ? d[n - 2] : d[i - 1] * d[i] <= 0 ? 0 : 2 * d[i - 1] * d[i] / (d[i - 1] + d[i]));
  return t => {
    if (t <= p[0][0]) return p[0][1]; let i = 0; while (i < n - 1 && t >= p[i + 1][0]) i++; if (i === n - 1) return p[i][1];
    const h = p[i + 1][0] - p[i][0], u = (t - p[i][0]) / h, u2 = u * u, u3 = u2 * u;
    return (2 * u3 - 3 * u2 + 1) * p[i][1] + (u3 - 2 * u2 + u) * h * m[i] + (3 * u2 - 2 * u3) * p[i + 1][1] + (u3 - u2) * h * m[i + 1];
  };
}

// curva que passa por [tempo, valor, velocidade]; sem velocidade, chega suave
export function fio(p) {
  p = p.slice().sort((a, b) => a[0] - b[0]).filter((q, i, l) => i === l.length - 1 || l[i + 1][0] - q[0] > .004); const n = p.length;
  const m = p.map((q, i) => { if (q[2] !== undefined) return q[2]; if (!i || i === n - 1) return 0; const a = (q[1] - p[i - 1][1]) / (q[0] - p[i - 1][0]), b = (p[i + 1][1] - q[1]) / (p[i + 1][0] - q[0]); return a * b <= 0 ? 0 : 2 * a * b / (a + b); });
  return t => {
    if (t <= p[0][0]) return p[0][1]; let i = 0; while (i < n - 1 && t >= p[i + 1][0]) i++; if (i === n - 1) return p[i][1];
    const h = p[i + 1][0] - p[i][0], u = (t - p[i][0]) / h, u2 = u * u, u3 = u2 * u;
    return (2 * u3 - 3 * u2 + 1) * p[i][1] + (u3 - 2 * u2 + u) * h * m[i] + (3 * u2 - 2 * u3) * p[i + 1][1] + (u3 - u2) * h * m[i + 1];
  };
}

// coroa solta: segue o movimento real da cabeça, sobe um pouco quando ela desce rápido e quica na volta.
// passa a cena inteira antes de tocar, para o resultado não depender da velocidade do aparelho.
// poe(t) põe a cena no instante t e diz em que cabeça a coroa está: { cabeca, base }
export function ensaiaCoroa(coroa, poe, dur, escala, eixo) {
  const EIXO = eixo ? new THREE.Vector3(...eixo) : TOPO;
  const N = Math.ceil(dur * 90) + 1, dt = dur / (N - 1), p = [], ax = [], z = new THREE.Vector3();
  for (let i = 0; i < N; i++) { const { cabeca, base } = poe(i * dt); cabeca.updateWorldMatrix(true, false); p.push(base.clone().applyMatrix4(cabeca.matrixWorld)); ax.push(z.setFromMatrixColumn(cabeca.matrixWorld, 2).clone().normalize()); }
  // tira o tremor da amostragem antes de derivar
  for (let v = 0; v < 2; v++) for (let i = 1, a = p[0].clone(); i < N - 1; i++) { const c = p[i].clone(); p[i].multiplyScalar(2).add(a).add(p[i + 1]).divideScalar(4); a = c; }
  const h = new Float32Array(N), g = new Float32Array(N), sub = 6, s = dt / sub, TETO = .05; let y = 0, v = 0, a = 0, w = 0;
  for (let i = 1; i < N - 1; i++) {
    const ay = Math.max(-60, Math.min(60, (p[i + 1].y - 2 * p[i].y + p[i - 1].y) / dt / dt)), l = Math.max(0, i - 3), r = Math.min(N - 1, i + 3);
    const af = z.copy(p[r]).sub(p[i]).divideScalar(Math.max(1, r - i)).sub(p[i].clone().sub(p[l]).divideScalar(Math.max(1, i - l))).divideScalar(dt * dt * 3).dot(ax[i]);
    for (let j = 0; j < sub; j++) {
      const f = -24 - ay - 14 * y / TETO; if (y > 0 || f > 0) { v += f * s; y += v * s; } if (y <= 0) { y = 0; v = v < -.45 ? -v * .4 : 0; } if (y > TETO) { y = TETO; v = Math.min(v, 0); }
      w += (-420 * a - 19 * w - 1.6 * Math.max(-40, Math.min(40, af))) * s; a = Math.max(-.3, Math.min(.3, a + w * s));
    }
    h[i] = y / escala; g[i] = a * (.4 + .6 * Math.min(1, y / .06));
  }
  return (t, base) => {
    const f = Math.min(N - 1.001, Math.max(0, t / dt)), i = f | 0, u = f - i, fim = 1 - rampa(t, dur * .95, dur);
    coroa.position.copy(base).addScaledVector(EIXO, (h[i] + (h[i + 1] - h[i]) * u) * fim); coroa.rotation.set((g[i] + (g[i + 1] - g[i]) * u) * fim, 0, 0);
  };
}
const TOPO = new THREE.Vector3(0, .936, -.351);

export class Boneco {
  constructor(cena, molde) {
    this.molde = molde; this.osso = {}; this.base = new THREE.Vector3(); this.abs = {};
    cena.traverse(o => { if (o.isBone && o.name in molde.pai) this.osso[o.name] = o; if (o.name === 'coroa') this.coroa = o; if (o.name === 'tronco') this.tronco = o; });
    this.raiz = this.osso[molde.ossos[0]]; this.base.copy(this.raiz.position);
    for (const n in molde.pai) this.abs[n] = Q();
    if (this.coroa) this.coroaBase = this.coroa.position.clone();
    this.v = molde.pose(); this.tq = Q(); this.qq = Q(); this.lugar = molde.soltas.map(n => this.osso[n].position.clone());
    // direção de cada trecho do rabo na escultura
    this.rep = molde.rabo.map((n, k) => {
      const d = (k < molde.rabo.length - 1 ? this.osso[molde.rabo[k + 1]].position.clone() : new THREE.Vector3(...molde.ponta)).normalize();
      return [Math.atan2(d.x, d.z) / RAD, Math.asin(d.y) / RAD];
    });
    this.inv = this.rep.map(([g, h]) => quat(-h, g, 0, Q()).invert());
  }
  aplica(v) {
    const m = this.molde; this.raiz.position.set(this.base.x + v[0], this.base.y + v[1], this.base.z + v[2]);
    for (const n of m.ossos) {
      const k = m.i[n], a = quat(v[k], v[k + 1], v[k + 2], this.abs[n], m.ordem[n]), p = m.pai[n];
      p ? this.osso[n].quaternion.copy(this.tq.copy(this.abs[p]).invert().multiply(a)) : this.osso[n].quaternion.copy(a);
    }
    m.soltas.forEach((n, k) => { const i = m.i[n + '@'], p = this.lugar[k]; this.osso[n].position.set(p.x + v[i], p.y + v[i + 1], p.z + v[i + 2]); });
    for (const n of m.crescem) this.osso[n].scale.setScalar(Math.max(.001, v[m.i[n + '*']]));
    m.rabo.forEach((n, k) => {
      const i = m.i[n], a = quat(-v[i + 1], v[i], 0, this.abs[n]).multiply(this.inv[k]);
      this.osso[n].quaternion.copy(this.tq.copy(this.abs[m.pai[n]]).invert().multiply(a));
    });
  }
}
