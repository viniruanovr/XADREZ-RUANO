// Como cada peça capturada sai de cena. Ninguém se machuca: caramelo e onça fogem correndo, o vaso rola e o filtro sai girando.
// Cada função devolve w => {} ; w = segundos contados do golpe (negativo = antes dele).
import * as THREE from 'three';
import { rampa } from './boneco.js';
import { PLANTA, DE_PE, todas, giraCopa, dobra } from './planta.js';
import { FILTRO, EM_PE, tampa } from './filtro.js';

const Y = new THREE.Vector3(0, 1, 0), { sin, cos, max, min, abs, PI, exp } = Math, sat = x => min(1, max(0, x));
// põe o corpo num ponto do tabuleiro contado a partir da casa: d = direção no mundo
function lugar(corpo, yaw, escala, d, dist, alto, frente, avanco) { corpo.position.copy(d).multiplyScalar(dist).addScaledVector(frente, avanco).divideScalar(escala).applyAxisAngle(Y, -yaw); corpo.position.y = alto; }
const base = (ped, w) => { const e = max(.001, 1 - rampa(w, 0, .15)); ped.scale.setScalar(e); };

// antes do golpe a peça percebe quem vem: vira o rosto e se encolhe
export function espera(ator, yaw, i, onde, quem) {
  const mem = {}; let antes = null;
  return w => {
    const q = quem(), a = Math.atan2(q.x - onde.x, q.z - onde.z) - yaw, olhar = max(-68, min(68, Math.atan2(sin(a), cos(a)) * 180 / PI)), t = (w + 20) * 1000; ator.b.aplica(ator.f.parada(mem, t, antes === null ? .016 : max(0, w - antes), i, olhar, 'calma')); antes = w;
    const m = rampa(w, -.42, -.22); ator.corpo.scale.set(ator.alt * (1 + .05 * m), ator.alt * (1 - .10 * m), ator.alt * (1 + .05 * m)); ator.corpo.position.y = 0; ator.corpo.rotation.y = 0; if (m) ator.corpo.position.x = .008 * m * sin(w * 70);
  };
}
// quadrúpedes: salta da base e corre para o lado até sumir
export function foge(ator, yaw, escala, lado) {
  const { f, b, c, corpo, escultura, corre, ped, alt } = ator, rumo = Math.atan2(lado.x, lado.z), volta = Math.atan2(sin(rumo - yaw), cos(rumo - yaw)), cena = f.cena(4, 4, 0, null, volta); let t0 = 0; while (t0 < cena.dur && cena.quadro(t0).x < .10) t0 += .01;
  return w => {
    const q = cena.quadro(min(cena.dur, t0 + w * .62)), e = max(.001, 1 - rampa(q.x, .78, 1.30)), a = q.esc * alt * e, l = alt * e / Math.sqrt(q.esc);
    lugar(corpo, yaw, escala, lado, q.x, q.y * alt + .10 * sin(PI * sat(w / .24)), lado, 0); corpo.rotation.set(0, volta * rampa(w, -.02, .10), 0); corpo.scale.set(l, a, l); base(ped, w);
    escultura.visible = !q.corre; corre.visible = q.corre; (q.corre ? c : b).aplica(q.pose);
  };
}
// vaso: tomba para a frente do golpe e rola de lado, soltando terra e folhas
export function vasoRola(ator, yaw, escala, lado, golpe) {
  const { b, corpo, ped, alt } = ator, pose = new Float32Array(PLANTA.n), fora = new THREE.Vector3().crossVectors(Y, golpe).normalize(), rola = new THREE.Vector3().crossVectors(Y, lado).normalize(), Q = new THREE.Quaternion(), R = new THREE.Quaternion(), G = new THREE.Quaternion().setFromAxisAngle(Y, -yaw), H = new THREE.Quaternion().setFromAxisAngle(Y, yaw), p = new THREE.Vector3(), RAIO = .135, FUNDO = .168;
  return w => {
    const cai = rampa(w, -.02, .20), d = .92 * rampa(w, .02, .62), e = max(.001, 1 - rampa(w, .40, .62)), bate = w > .2 ? .05 * abs(sin((w - .2) * 16)) * exp(-(w - .2) * 7) : .20 * sin(PI * sat((w + .02) / .22));
    pose.set(DE_PE); todas(pose, f => [18 * cai + 16 * sin(w * 21 + f * 1.4) * cai, 10 * sin(w * 17 + f) * cai]); b.aplica(pose);
    // deita (o topo vai para a frente do golpe) e gira em volta do próprio eixo enquanto anda para o lado
    Q.setFromAxisAngle(fora, PI / 2 * .93 * cai); R.setFromAxisAngle(rola, d * .9 / (RAIO * alt)); Q.premultiply(R);
    corpo.quaternion.copy(G).multiply(Q).multiply(H); corpo.scale.setScalar(alt * e);
    p.copy(lado).multiplyScalar(d).addScaledVector(golpe, .10 * cai).divideScalar(escala).applyAxisAngle(Y, -yaw); p.y = (FUNDO + (RAIO - FUNDO) * cai) * alt * e + bate; corpo.position.copy(p).sub(new THREE.Vector3(0, FUNDO * alt * e, 0).applyQuaternion(corpo.quaternion)); base(ped, w);
  };
}
// filtro: sai girando como pião, a tampa pula e a água espirra em roda
export function filtroGira(ator, yaw, escala, lado, golpe) {
  const { b, corpo, ped, alt } = ator, pose = new Float32Array(FILTRO.n), I = FILTRO.i;
  return w => {
    const g = rampa(w, -.04, .12), e = max(.001, 1 - rampa(w, .44, .66)), giro = 1500 * max(0, w) * (1 - .35 * sat(w / .7)), tomba = (7 + 15 * rampa(w, .15, .6)) * g * PI / 180, fase = w * 15, d = .86 * rampa(w, 0, .60);
    pose.set(EM_PE); tampa(pose, max(0, 1.9 * w - 4.2 * w * w) * (w > 0 ? 1 : 0) + .01 * g, 60 * g * sin(w * 9), 40 * g); pose[I.registro + 1] += 90 * g; b.aplica(pose);
    lugar(corpo, yaw, escala, lado, d, .16 * sin(PI * sat((w + .02) / .22)) - (w > .1 ? .168 * alt * rampa(w, .06, .2) * .6 : 0), golpe, .10 * g); corpo.rotation.set(tomba * cos(fase), giro * PI / 180, tomba * sin(fase), 'XZY'); corpo.scale.setScalar(alt * e); base(ped, w);
  };
}
// o que voa em volta de cada uma, no mesmo formato das outras partículas (p e v no referencial do golpe)
export function restos(tipo, t, acaso, s) {
  const l = []; const n = (k, f) => { for (let i = 0; i < k; i++) l.push(f(i, acaso(i + 11), acaso(i + 31), acaso(i + 53))); };
  if (tipo === 'b') { n(12, (i, a, b, c) => ({ tipo: 'terra', t: t + .10 + .025 * i, vida: .5, p: [.1 + .2 * a, .22, s * (.05 + .05 * i)], v: [1.2 * a, 1 + b, s * (.6 + c)], g: 8, r: .022 + .018 * b, gira: 6 })); n(7, (i, a, b, c) => ({ tipo: 'folha', t: t + .04 * i, vida: .85, p: [.1, .55 + .3 * a, s * .08 * i], v: [.8 * a, .9 + .6 * b, s * (.4 + .8 * c)], g: 4, ar: 2, r: .07, gira: 6 })); }
  if (tipo === 'r') n(34, (i, a, b, c) => { const g = i * .9, d = .86 * i / 34; return { tipo: i % 4 ? 'agua' : 'espuma', t: t + .015 * i, vida: .45, p: [.1, .42, s * d], v: [cos(g) * (1.5 + a), .6 + .8 * b, sin(g) * (1.5 + c)], g: 7, r: .030 + .02 * b, gira: 2 }; });
  if (tipo === 'r') n(4, i => ({ tipo: 'poca', fica: true, t: t + .08 + .1 * i, vida: .8, p: [.08, .04, s * .22 * i], r: .22, g: 0 }));
  if (tipo === 'p' || tipo === 'q') n(8, (i, a, b, c) => ({ tipo: 'poeira', t: t + .03 * i, vida: .45, p: [0, .06, s * (.1 + .08 * i)], v: [.5 * (a - .5), .5 + .4 * b, s * -.3 * c], g: 1, r: .06 + .03 * a }));
  return l;
}
