// Encontros próprios de cada dupla: o que a peça capturada faz e os adereços da cena.
// Ninguém se machuca: a peça sai correndo, voando, embrulhada para viagem ou distraída com alguma coisa.
// Cada cena recebe c (veja prepara) e devolve w => {} ; w = segundos contados do golpe (negativo = antes dele).
import * as THREE from 'three';
import { mesh, ball, G1 } from './models.js';
import { rampa } from './boneco.js';
import { espera, foge, vasoRola, filtroGira } from './saidas.js';
import { PLANTA, DE_PE, todas, giraCopa, venta } from './planta.js';
import { FILTRO, EM_PE, tampa } from './filtro.js';
import { MOTOBOY, PARADO } from './motoboy.js';
import { onda } from './reacoes.js';

const { sin, cos, max, min, abs, PI, exp, atan2, floor } = Math, Y = new THREE.Vector3(0, 1, 0), sat = x => min(1, max(0, x)), volta = a => atan2(sin(a), cos(a));
const bump = (t, a, b, c, d) => rampa(t, a, b) * (1 - rampa(t, c, d)), EUL = new THREE.Euler(0, 0, 0, 'YXZ');

// ---------- adereços ----------
const cubo = () => G1('cuboLiso', () => new THREE.BoxGeometry(1, 1, 1)), bloco = (c, x, y, z, a, b, d) => mesh(cubo(), c, x, y, z, a, b, d);
const cano = (r1, r2, h, c, x = 0, y = 0, z = 0) => mesh(G1(`cano${r1}_${r2}_${h}`, () => new THREE.CylinderGeometry(r1, r2, h, 22)), c, x, y, z);
const grupo = (...m) => { const g = new THREE.Group(); if (m.length) g.add(...m); return g; };
export const graveto = () => { const g = grupo(cano(.028, .034, .34, '#8a5a2e'), cano(.014, .018, .12, '#8a5a2e', .04, .07)); g.children[0].rotation.z = g.children[1].rotation.z = PI / 2; g.children[1].rotation.z = .9; return g; };
const bola = () => { const a = ball(.095, '#f5ce2e', 0, 0, 0), b = mesh(G1('risco', () => new THREE.TorusGeometry(.089, .018, 10, 26)), '#c83d24'); return grupo(a, b); };
const tigela = () => grupo(cano(.17, .12, .09, '#c83d24', 0, .045), cano(.145, .145, .012, '#6fcfea', 0, .092));
const meia = () => grupo(bloco('#fff1d8', 0, 0, 0, .10, .075, 1), bloco('#c83d24', 0, .002, .22, .105, .08, .10), bloco('#16845b', 0, .002, -.05, .105, .08, .10), bloco('#c83d24', 0, .002, -.32, .105, .08, .10));
const osso = () => grupo(bloco('#fff0d2', 0, 0, 0, .19, .055, .055), ...[-.1, .1].flatMap(x => [-.032, .032].map(y => ball(.045, '#fff0d2', x, y, 0))));
const pena = time => { const m = ball(.17, time === 'b' ? '#C8141E' : '#2560B4', 0, 0, 0), h = bloco('#ffd24a', 0, 0, 0, .012, .012, .40); m.scale.set(.045, .016, .17); return grupo(m, h); };
// bag térmica do motoboy: quatro abas em cima, faixa refletiva e o garfo e a faca na frente; abre(0 a 1)
function bag(time, l = .56, h = .50) {
  const [c, d, k] = time === 'b' ? ['#C8141E', '#8A0E15', '#F3E8D0'] : ['#F1B92B', '#B9861A', '#2b2524'], prata = '#e9edf0', g = new THREE.Group(), t = .026; g.add(bloco(d, 0, t / 2, 0, l, t, l)); for (const [x, z] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) g.add(bloco(c, x * l / 2, h / 2, z * l / 2, x ? t : l + t, h, x ? l : t), bloco(prata, x * (l / 2 + .015), h * .84, z * (l / 2 + .015), x ? .006 : l + t, .035, x ? l + t : .006));
  const abas = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([x, z]) => { const q = new THREE.Group(); q.position.set(x * l / 2, h, z * l / 2); q.add(bloco(c, -x * l / 4, 0, -z * l / 4, x ? l / 2 : l - .03, t, x ? l - .03 : l / 2)); g.add(q); return { q, x, z }; });
  const f = l / 2 + .016; g.add(bloco(k, .07, h * .40, f, .028, .24, .008), bloco(k, .08, h * .52, f, .045, .12, .008), bloco(k, -.07, h * .34, f, .024, .18, .008), bloco(k, -.07, h * .50, f, .10, .024, .008)); for (const x of [-.11, -.07, -.03]) g.add(bloco(k, x, h * .60, f, .018, .09, .008));
  const ziper = bloco('#ffd24a', 0, h + .016, 0, .03, .008, l + .02); g.add(ziper);
  g.userData.abre = e => { for (const { q, x, z } of abas) q.rotation.set(-z * -2.2 * e, 0, -x * 2.2 * e); ziper.visible = e < .02; }; g.userData.abre(0); return g;
}
// saco de papel de lanche: boca dobrada, grampo e a mancha de gordura que todo saco bom tem
function saco() {
  const g = grupo(), c = '#d9a566', d = '#bd8648'; g.add(bloco(c, 0, .25, 0, .40, .50, .28)); for (const s of [-1, 1]) { const v = bloco(d, s * .202, .25, 0, .008, .50, .05); g.add(v); }
  g.add(bloco('#e6b87c', 0, .53, .01, .41, .09, .30), bloco('#d8dcdf', 0, .53, .165, .08, .014, .008), bloco('#fff1d8', 0, .28, .143, .20, .17, .006), bloco('#c83d24', 0, .31, .148, .14, .022, .006), bloco('#8a7a66', 0, .26, .148, .14, .014, .006), bloco('#8a7a66', -.02, .23, .148, .10, .014, .006));
  const m = ball(1, '#b27a3c', .12, .10, .139); m.scale.set(.05, .04, .008); g.add(m); return g;
}
// copão de suco para viagem, com tampa e canudo
function copo() { const k = cano(.018, .018, .30, '#c83d24', .05, .70); k.rotation.z = -.22; return grupo(cano(.21, .155, .50, '#fff5dc', 0, .25), cano(.197, .176, .17, '#f2a127', 0, .27), cano(.225, .225, .035, '#e9edf0', 0, .515), cano(.185, .205, .05, '#f7f9fa', 0, .55), k); }
const panos = [];
function paraquedas() {
  const g = new THREE.Group(), n = 8; for (let i = 0; i < n; i++) { const m = mesh(G1('gomo', () => new THREE.SphereGeometry(.62, 5, 9, 0, PI * 2 / n, 0, PI * .42)), i % 2 ? '#ffc928' : '#c83d24'); m.material = panos[i % 2] ||= Object.assign(m.material.clone(), { side: THREE.DoubleSide }); m.rotation.y = i * 2 * PI / n; g.add(m); }
  for (let i = 0; i < 4; i++) { const a = i * PI / 2 + .4, f = cano(.006, .006, .72, '#fff5dc', .26 * cos(a), -.13, .26 * sin(a)); f.rotation.set(.62 * sin(a), 0, -.62 * cos(a)); g.add(f); } return g;
}
const folhaGrande = c => { const m = ball(1, c, 0, 0, 0); m.scale.set(.15, .50, .035); return m; };
function cancela() { const g = grupo(cano(.035, .045, .52, '#8a5533', 0, .26)), b = new THREE.Group(); b.position.y = .5; for (let i = 0; i < 5; i++) { const f = ball(1, i % 2 ? '#e7d34a' : '#3f8b46', .11 + i * .17, 0, 0); f.scale.set(.105, .045, .02); b.add(f); } g.add(b); g.userData.braco = b; return g; }
const flor = () => { const g = grupo(cano(.012, .014, .16, '#3f8b46', 0, .08), ball(.032, '#ffc928', 0, .17, 0)); for (let i = 0; i < 5; i++) { const a = i * PI * .4, m = ball(.034, ['#e8567a', '#ff9fb6', '#f7f0ff'][i % 3], .045 * cos(a), .17, .045 * sin(a)); g.add(m); } return g; };

// ---------- ferramentas ----------
// { a: ator capturado, time: de quem captura, yaw, S: escala do tabuleiro, p: casa, golpe, lado: direções, quem(): onde está quem captura, i, poe(objeto) }
export function prepara(c) {
  const z = new THREE.Vector3(), { a } = c;
  c.alt = a.alt; c.antes = espera(a, c.yaw, c.i, c.p, c.quem); c.rumo = atan2(c.lado.x, c.lado.z); c.rumoG = atan2(c.golpe.x, c.golpe.z);
  // ponto do mundo: l casas para o lado da fuga, g casas na direção do golpe
  c.ponto = (l, y, g = 0, o = z) => o.copy(c.p).addScaledVector(c.lado, l).addScaledVector(c.golpe, g).setY(c.p.y + y);
  // corpo no mesmo sistema; giro em radianos a partir da posição de tabuleiro
  c.corpo = (l, y, g, giro = 0, x = 0, zz = 0, e = 1, ey = e) => { const k = a.corpo; k.position.copy(c.lado).multiplyScalar(l).addScaledVector(c.golpe, g).divideScalar(c.S).applyAxisAngle(Y, -c.yaw); k.position.y = y / c.S; EUL.set(x, giro, zz); k.rotation.set(0, 0, 0); k.quaternion.setFromEuler(EUL); k.scale.set(c.alt * e, c.alt * ey, c.alt * e); };
  c.base = w => a.ped.scale.setScalar(max(.001, 1 - rampa(w, 0, .15)));
  c.inteira = () => { a.escultura.visible = true; if (a.corre) a.corre.visible = false; };
  // onde está a boca de quem corre
  c.boca = (o, f = .17) => { const h = (a.corre?.visible ? a.c : a.b).osso.cabeca; h.updateWorldMatrix(true, false); return o.set(0, .03, f).applyMatrix4(h.matrixWorld); };
  return c;
}
const vai = (c, sai, antes = c.antes) => w => w < -.03 ? antes(w) : sai(w);
const some = (m, e) => { m.visible = e > .01; m.scale.setScalar(max(.001, e)); };
const FUNDO = .168;                                                            // do corpo até o chão, sem a base (unidades do modelo)

// ---------- caramelo e onça ----------
// cabo de guerra com uma meia: puxa de lá, puxa de cá, ela escapa e ele sai correndo com o prêmio
function meiaPuxada(c) {
  const f = foge(c.a, c.yaw, c.S, c.lado), m = c.poe(meia()), b = new THREE.Vector3(), q = new THREE.Vector3();
  return w => {
    const e = rampa(w, -.62, -.48);
    if (w < 0) { c.antes(w); const puxa = .05 * sin(w * 24) * e; c.a.corpo.position.addScaledVector(q.copy(c.golpe).applyAxisAngle(Y, -c.yaw), puxa); c.a.corpo.rotation.x = 0; } else f(w);
    c.boca(b); some(m, e * (1 - rampa(w, .40, .55)));
    if (w < 0) { q.copy(c.quem()); const d = max(.24, min(.7, b.distanceTo(q.setY(b.y)) - .30)); m.position.copy(b).addScaledVector(c.golpe, -d / 2); m.position.y = b.y - .02 + .02 * sin(w * 40); m.rotation.set(0, c.rumoG, 0); m.scale.z = max(.001, d * e); }
    else { m.position.copy(b).addScaledVector(c.lado, .02).setY(b.y - .06); m.rotation.set(.5 + .5 * sin(w * 26), c.rumo, 0); m.scale.z = .34 * (1 - rampa(w, .40, .55)) + .001; }
  };
}
// alguma coisa passa na frente e ele vai atrás: tigela com água, bola
function vaiAtras(c, coisa, alto, giro, deOnde = -.5) {
  const f = foge(c.a, c.yaw, c.S, c.lado), m = c.poe(coisa), q = new THREE.Vector3();
  return w => { if (w < -.03) c.antes(w); else f(w); const u = rampa(w, -.55, -.08), d = .30 * u + 1.5 * sat(w / .74) ** 1.2; c.ponto(d, alto + (w < 0 ? .10 : .16) * abs(sin(w * 11)) * giro, deOnde * (1 - u), q); m.position.copy(q); m.rotation.set(giro ? w * 13 : 0, c.rumo, giro ? 0 : .10 * sin(w * 20)); some(m, rampa(w, -.60, -.46) * (1 - rampa(w, .40, .56))); };
}
// pulo de susto: sobe esticado, com as costas arqueadas, e só depois corre
function susto(c, alto = .78, ondas = 0) {
  const f = foge(c.a, c.yaw, c.S, c.lado), ruge = ondas ? rugido(c) : () => {};
  return w => {
    if (w < -.03) c.antes(w); else { f(max(0, w - .20)); const u = sat(w / .36); c.a.corpo.position.y += alto * 4 * u * (1 - u); c.a.corpo.scale.y *= 1 + .22 * sin(PI * u); if (w < .36) c.a.corpo.rotation.z = .16 * sin(w * 60) * (1 - u); c.base(w); }
    ruge(w);
  };
}
// bag aberta e cheirosa: gato nenhum resiste. Pula dentro, as abas fecham e a bag vai embora aos pulinhos
function pulaNaBag(c) {
  const m = c.poe(bag(c.time)), D = .60;
  return w => {
    const nasce = rampa(w, -.62, -.44), u = sat((w + .10) / .34), dentro = w > .24, fecha = rampa(w, .22, .34), h = max(0, w - .40), pulo = h > 0 ? abs(sin(h * 15)) * .16 : 0, e = 1 - rampa(w, .62, .80);
    if (w < -.10) c.antes(w); else { c.inteira(); c.a.b.aplica(c.a.f.parada({}, 1500, .016, 1, null, 'escolhida')); const k = 1 - .42 * rampa(w, 0, .22); c.corpo(D * u, .50 * 4 * u * (1 - u) + (1 - u) * 0 - .06 * u, 0, volta(c.rumo - c.yaw) * rampa(w, -.10, .06) * (1 - rampa(w, .1, .3)), 0, 0, k); c.a.corpo.visible = !dentro || fecha < .8; c.base(w); }
    c.ponto(D + 1.0 * h, .0 + pulo, 0, m.position); m.rotation.set(0, c.rumo + PI + .14 * sin(w * 20) * (dentro ? 1 : 0), dentro ? .10 * sin(h * 15) : 0); m.userData.abre(1 - fecha); const q = 1 + .16 * bump(w, .22, .27, .28, .36); some(m, nasce * e); m.scale.y *= 2 - q; m.scale.x *= q; m.scale.z *= q;
  };
}
// folhas sobem em roda e fecham como cortina; quando abrem, não tem mais ninguém
function cortina(c) {
  const N = 9, l = Array.from({ length: N }, (_, k) => c.poe(folhaGrande(['#3f8b46', '#5da84c', '#2f6f3a'][k % 3])));
  return w => {
    const sobe = rampa(w, -.42, .06), fecha = rampa(w, -.05, .16), abre = rampa(w, .34, .62);
    if (w < .1) c.antes(min(w, -.03)); c.a.corpo.visible = w < .17; const k = 1 - .35 * rampa(w, 0, .16); c.a.corpo.scale.multiplyScalar(k); c.base(w);
    l.forEach((m, j) => { const a = j * 2 * PI / N + .9 * fecha + 2.6 * abre, r = .50 - .22 * fecha + .30 * abre, e = sobe * (1 - rampa(w, .46, .66)); m.visible = e > .01; m.position.copy(c.p).add(m.position.set(sin(a) * r, 0, cos(a) * r)); m.position.set(c.p.x + sin(a) * r, c.p.y + .46 * e - .1 * abre, c.p.z + cos(a) * r); EUL.set(-.30 * fecha + .9 * abre + .06 * sin(w * 24 + j), a, 0); m.quaternion.setFromEuler(EUL); m.scale.set(.165 * e, .52 * e, .035); });
  };
}
// uma gota no bigode: sacode a cabeça, a pata, o corpo inteiro, e vai embora ofendida
function sacode(c) { const f = foge(c.a, c.yaw, c.S, c.lado); return w => { if (w < -.03) return c.antes(w); f(max(0, w - .16)); const k = bump(w, 0, .04, .26, .40); c.a.corpo.rotation.z += .20 * k * sin(w * 62); c.a.corpo.rotation.y += .22 * k * sin(w * 47); c.base(w); }; }
// a pena desce dançando até o nariz: atchim
function espirra(c) {
  const f = foge(c.a, c.yaw, c.S, c.lado), m = c.poe(pena(c.time)), b = new THREE.Vector3(), q = new THREE.Vector3();
  return w => {
    if (w < 0) { c.antes(w); const k = rampa(w, -.30, -.05); c.a.corpo.rotation.x = -.16 * k; c.a.corpo.scale.y *= 1 + .07 * k; } else { f(max(0, w - .16)); const u = sat(w / .20); c.a.corpo.rotation.x += .42 * sin(PI * u); c.a.corpo.scale.y *= 1 - .16 * sin(PI * u); c.base(w); }
    c.boca(b, .24); const u = rampa(w, -.72, -.10);
    if (w < 0) m.position.copy(b).add(q.set(.20 * sin(w * 10) * (1 - u), .72 * (1 - u) + .04, 0)); else m.position.y += .02, m.position.addScaledVector(c.golpe, -.05 * exp(-w * 5));
    m.rotation.set(.5 * sin(w * 10), c.rumoG + w * 2, .5 * cos(w * 9)); some(m, rampa(w, -.74, -.62) * (1 - rampa(w, .30, .45)));
  };
}

// ---------- motoboy ----------
// põe a moto com o pneu de trás no ponto dado, girada e tombada em volta dele; casa = onde está o grupo da peça
export function poeMoto(corpo, alt, casa, yaw, pneu, rumo, tomba, S) {
  EUL.set(0, rumo, tomba * PI / 180); corpo.position.set(0, -.152 * alt, .108 * alt).applyEuler(EUL).multiplyScalar(S).add(pneu).sub(casa).divideScalar(S).applyAxisAngle(Y, -yaw); EUL.y -= yaw; corpo.rotation.copy(EUL);
}
// base comum: f(w) diz onde ela está (l, g, y), para onde aponta (rumo), quanto empina (inc) e tomba
function moto(c, f) {
  const { a, yaw, p, S } = c, pose = new Float32Array(PARADO.length), I = MOTOBOY.i, pneu = new THREE.Vector3(), fr = new THREE.Vector3();
  return w => {
    const q = { l: 0, g: 0, y: .173, rumo: yaw, inc: 0, tomba: 0, e: 1, olha: 0, braco: 0, ...f(w) }, k = c.alt * q.e; pose.set(PARADO);
    for (const n of ['moto', 'rodaT', 'rodaF', 'coxaE', 'coxaD']) pose[I[n]] = q.inc; pose[I.torso] = q.inc * .5 + q.braco; pose[I.mochila] = q.inc * .45; pose[I.cabeca] = q.inc * .25; pose[I.cabeca + 1] = q.olha; pose[I.torso + 2] = -q.tomba * .3; if (q.roda) { pose[I.rodaT] += q.roda; pose[I.rodaF] += q.roda; } a.b.aplica(pose);
    pneu.copy(p).addScaledVector(c.lado, q.l).addScaledVector(c.golpe, q.g).addScaledVector(fr.set(sin(q.rumo), 0, cos(q.rumo)), -.108 * k * S); pneu.y = p.y + q.y; a.corpo.scale.setScalar(k); poeMoto(a.corpo, k, p, yaw, pneu, q.rumo, q.tomba, S); c.base(w - .02);
  };
}
const CHAO = 30.3, desce = w => .173 * (1 - rampa(w, -.02, .13)), treme = w => bump(w, -.5, -.3, -.05, .02), encara = (c, w) => 38 * treme(w) * sin(w * 9);
// racha e poça: perde a traseira e sai girando pelo chão
const derrapa = c => moto(c, w => { const u = rampa(w, 0, .66), k = 1 - (1 - sat(w / .66)) ** 2; return { l: .98 * k, g: .30 * sin(PI * u), y: w < 0 ? .173 + .02 * treme(w) * abs(sin(w * 30)) : desce(w), rumo: c.yaw + (w > 0 ? 3 * PI * k : 0), inc: w < 0 ? -9 * treme(w) : CHAO * rampa(w, 0, .13), tomba: 20 * bump(w, 0, .1, .34, .6) * (1 + .3 * sin(w * 30)), e: max(.001, 1 - rampa(w, .50, .70)), olha: encara(c, w) }; });
// cancela fechada: dá meia-volta e vai procurar outro caminho
function cancelaFecha(c) {
  const m = c.poe(cancela()), d = volta(c.rumo - c.yaw), f = moto(c, w => { const u = max(0, w - .16); return { l: 1.7 * u * u + .25 * u, y: desce(w), rumo: c.yaw + d * rampa(w, -.04, .20), inc: w < 0 ? -5 * treme(w) : CHAO * rampa(w, 0, .12) - 26 * bump(w, .14, .22, .3, .46), roda: 900 * u, tomba: 14 * bump(w, -.02, .08, .12, .22), e: max(.001, 1 - rampa(w, .56, .76)), olha: encara(c, w) }; });
  return w => { f(w); c.ponto(-.36, 0, -.30, m.position); m.rotation.y = atan2(-c.lado.z, c.lado.x); const cai = rampa(w, -.30, -.08), t = w > -.08 ? 6 * sin((w + .08) * 34) * exp(-(w + .08) * 9) : 0; m.userData.braco.rotation.z = (78 * (1 - cai) + t) * PI / 180; some(m, rampa(w, -.52, -.38) * (1 - rampa(w, .40, .56))); };
}
// rugido: engata a ré e some de marcha a ré, tremendo
function deRe(c) { const ondas = rugido(c), d = volta(c.rumo + PI - c.yaw), f = moto(c, w => { const u = max(0, w - .10); return { l: 1.5 * u * u + .35 * u, y: desce(w), rumo: c.yaw + d * rampa(w, -.02, .18) + .16 * sin(w * 21) * rampa(w, .1, .2), inc: w < 0 ? -8 * treme(w) : CHAO * rampa(w, 0, .12), roda: -900 * u, tomba: 9 * sin(w * 27) * rampa(w, .05, .15), e: max(.001, 1 - rampa(w, .56, .76)), braco: -10 * rampa(w, -.05, .1) }; }); return w => { f(w); ondas(w); }; }
function rugido(c) { const l = [0, 1, 2].map(k => c.poe(onda(k))), q = new THREE.Vector3(); return w => l.forEach((m, k) => { const u = (w + .42 - k * .12) / .44; m.visible = u > 0 && u < 1; if (!m.visible) return; q.copy(c.quem()).setY(.85); m.position.lerpVectors(q, c.ponto(0, .75, 0), u); m.rotation.set(0, c.rumoG, 0); m.scale.setScalar(.10 + .34 * u); m.material.opacity = .85 * (1 - u); }); }
// o vento abre a mochila: era um paraquedas
function saiVoando(c) {
  const m = c.poe(paraquedas()), f = moto(c, w => { const u = max(0, w); return { l: .55 * rampa(w, .05, .9), g: .30 * rampa(w, .05, .8), y: .173 + 1.15 * u + 1.2 * u * u, rumo: c.yaw + .7 * u, inc: w < 0 ? -7 * treme(w) : 16 * rampa(w, 0, .2), tomba: 13 * sin(w * 7) * rampa(w, 0, .2), e: max(.001, 1 - rampa(w, .56, .84)), olha: encara(c, w) }; }), q = new THREE.Vector3();
  return w => { f(w); const e = rampa(w, -.10, .16) * (1 - rampa(w, .56, .84)); c.a.corpo.updateWorldMatrix(true, false); m.position.copy(q.set(0, 1.02, -.05).applyMatrix4(c.a.corpo.matrixWorld)); m.position.y += .30 * e; m.rotation.set(0, w * 1.2, .16 * sin(w * 7)); some(m, e); m.scale.y *= .35 + .65 * rampa(w, -.02, .20) + .08 * sin(w * 25) * exp(-max(0, w) * 5); };
}

// ---------- espada-de-são-jorge ----------
function vaso(c, f) {
  const pose = new Float32Array(PLANTA.n); return w => { if (w < -.45) return c.antes(w); pose.set(DE_PE); const q = { l: 0, g: 0, y: 0, giro: 0, x: 0, z: 0, e: 1, ...f(w, pose) }; c.a.b.aplica(pose); c.corpo(q.l, q.y, q.g, q.giro, q.x, q.z, q.e, q.ey ?? q.e); c.base(w); };
}
// as folhas viram hélice e o vaso decola
const decola = c => vaso(c, (w, p) => { const g = rampa(w, -.42, .10), u = max(0, w - .02); todas(p, k => [52 * g, 24 * g]); giraCopa(p, 1700 * (w + .42) * (.35 + .65 * g)); return { l: .45 * rampa(w, .1, .8), y: 1.0 * u + 2.4 * u * u + .015 * g * sin(w * 70), x: .12 * sin(w * 9) * rampa(w, 0, .2), z: .14 * cos(w * 8) * rampa(w, 0, .2), e: max(.001, 1 - rampa(w, .50, .78)) }; });
// água demais: incha, cresce e estica até sair do quadro
function cresce(c) { const l = Array.from({ length: 5 }, () => c.poe(flor())); const f = vaso(c, (w, p) => { const g = rampa(w, -.05, .34), u = max(0, w - .34), t = sin(w * 34) * bump(w, -.05, .05, .3, .4); todas(p, k => [-12 * g + 7 * t, 5 * t]); return { y: 5.5 * u * u + .9 * u, l: .10 * g, e: (1 + .28 * g) * max(.001, 1 - rampa(w, .56, .82)), ey: (1 + .85 * g + .06 * t) * max(.001, 1 - rampa(w, .62, .84)), z: .05 * t }; }); return w => { f(w); l.forEach((m, k) => { const a = k * 1.26, e = rampa(w, .02 + k * .05, .16 + k * .05) * (1 - rampa(w, .60, .78)); c.ponto(.42 * cos(a), 0, .42 * sin(a), m.position); m.rotation.set(.12 * sin(w * 12 + k), a, 0); some(m, 1.25 * e); }); }; }
// a onça passa raspando: o vaso rodopia no lugar e sai cambaleando
const rodopia = c => vaso(c, (w, p) => { const g = rampa(w, -.03, .08), v = 1300 * max(0, w) * (1 - .35 * sat(w / .8)); todas(p, () => [26 * g, -22 * g]); const t = (.10 + .18 * rampa(w, .2, .6)) * g; return { l: .95 * rampa(w, .05, .68), g: .16 * sin(max(0, w) * 9), y: w > 0 ? .10 * sin(PI * sat(w / .2)) - FUNDO * c.alt * c.S * rampa(w, .06, .2) * .6 : 0, giro: v * PI / 180, x: t * cos(w * 15), z: t * sin(w * 15), e: max(.001, 1 - rampa(w, .46, .70)) }; });
// esgrima: três golpes de folha, a dele se fecha e ele se retira aos pulinhos
const esgrima = c => vaso(c, (w, p) => { const luta = bump(w, -.45, -.38, -.04, .02), g = rampa(w, .0, .14), a = volta(c.rumoG + PI - c.yaw), t = sin((w + .45) * 21), h = max(0, w - .10); venta(p, luta * 30 * t * cos(a), luta * -30 * t * sin(a)); todas(p, () => -9 * g); if (g) venta(p, 9 * g * sin(w * 22), 0); return { l: 1.25 * h, y: h > 0 ? .20 * abs(sin(h * 13)) - FUNDO * c.alt * c.S * .6 * rampa(w, .06, .2) : .03 * luta * abs(t), z: 0, e: max(.001, (1 - .12 * g) * (1 - rampa(w, .54, .76))), x: .1 * luta * t }; });
// osso enterrado: o caramelo cava, o osso pula e o vaso sai rolando
function ossoAchado(c) { const f = vai(c, vasoRola(c.a, c.yaw, c.S, c.lado, c.golpe)), m = c.poe(osso()); return w => { f(w); const u = sat((w + .30) / .62); c.ponto(-.18 * u, .10 + 1.1 * 4 * u * (1 - u) * .8, -.30 - .10 * u, m.position); m.rotation.set(w * 11, c.rumoG, w * 13); some(m, rampa(w, -.32, -.24) * (1 - rampa(w, .34, .46)) * 1.3); }; }

// ---------- para viagem: o vaso vira saco de lanche com cheiro-verde e o filtro vira copão de suco ----------
function paraViagem(c) {
  const m = c.poe(c.planta ? saco() : copo()), folha = c.poe(c.planta ? folhaGrande('#3f8b46') : grupo()), q = new THREE.Vector3(), d = new THREE.Vector3();
  return w => {
    const e = rampa(w, -.22, -.04); if (w < -.10) c.antes(w); else { const k = 1 - .55 * rampa(w, -.10, .06); c.corpo(0, 0, 0, 0, 0, 0, k); c.base(w); } c.a.corpo.visible = w < .06;
    // a embalagem cai por cima, assenta e pula para dentro da bag
    const u = rampa(w, .16, .52), alto = w < -.02 ? 1.0 * (1 - rampa(w, -.22, -.02) ** 2) : 0; c.ponto(0, alto, 0, q); d.copy(c.quem()).setY(c.p.y + .95); m.position.lerpVectors(q, d, u); m.position.y += 1.0 * 4 * u * (1 - u) * .7; const am = bump(w, -.02, .03, .05, .15);
    m.rotation.set(0, c.rumoG + PI + 3 * u, .12 * sin(w * 30) * (1 - u) * rampa(w, .03, .08)); some(m, e * (1 - .72 * u) * (1 - rampa(w, .48, .56))); m.scale.y *= 1 - .22 * am; m.scale.x *= 1 + .12 * am; m.scale.z *= 1 + .12 * am;
    const s = m.scale.y; folha.visible = m.visible && w > 0; folha.scale.set(.09 * s, .24 * s, .03 * s); folha.position.copy(m.position).add(q.set(.06, .66, 0).multiplyScalar(s).applyAxisAngle(Y, m.rotation.y)); folha.rotation.set(.1 * sin(w * 20), m.rotation.y, -.35, 'YXZ');
  };
}

// ---------- filtro de barro ----------
function filtro(c, f) {
  const pose = new Float32Array(FILTRO.n); return w => { if (w < -.45) return c.antes(w); pose.set(EM_PE); const q = { l: 0, g: 0, y: 0, giro: 0, x: 0, z: 0, e: 1, ...f(w, pose) }; c.a.b.aplica(pose); c.corpo(q.l, q.y, q.g, q.giro, q.x, q.z, q.e, q.ey ?? q.e); c.base(w); };
}
// bebe tudo: o filtro murcha gole a gole e sai de fininho
function esvazia(c, coisa) {
  const m = coisa && c.poe(coisa), l = coisa ? [] : Array.from({ length: 6 }, () => c.poe(flor()));
  const f = filtro(c, (w, p) => { const g = rampa(w, -.42, .14), gole = abs(sin((w + .42) * 17)) * bump(w, -.42, -.36, .08, .16), h = max(0, w - .20); tampa(p, .03 * gole + .10 * bump(w, .12, .18, .2, .3), 0, 8 * gole); return { l: 1.35 * h, y: h > 0 ? .13 * abs(sin(h * 15)) - FUNDO * c.alt * c.S * .6 * rampa(w, .16, .28) : 0, z: h > 0 ? .10 * sin(h * 15) : 0, e: (1 + .16 * g - .05 * gole) * max(.001, 1 - rampa(w, .56, .78)), ey: (1 - .46 * g + .06 * gole) * max(.001, 1 - rampa(w, .56, .78)) }; });
  const q = new THREE.Vector3(); return w => { f(w); if (m) { c.ponto(0, .02, -.42, m.position); m.rotation.y = c.rumoG; m.children[1].scale.y = 1; m.children[1].position.y = .092 - .05 * rampa(w, -.1, .2); some(m, rampa(w, -.62, -.5) * (1 - rampa(w, .30, .44))); } l.forEach((k, j) => { const a = j * 1.05; q.copy(c.quem()); k.position.set(q.x + .46 * sin(a), c.p.y, q.z + .46 * cos(a)); k.rotation.set(.14 * sin(w * 11 + j), a, 0); some(k, 1.3 * rampa(w, .06 + j * .04, .22 + j * .04) * (1 - rampa(w, .62, .78))); }); };
}
// patada na torneira: o jato vira foguete
const foguete = c => filtro(c, (w, p) => { const t = bump(w, -.2, -.1, .05, .1), u = max(0, w - .10); tampa(p, .05 * abs(sin(w * 40)) * rampa(w, -.2, 0), 0, 7 * sin(w * 38) * rampa(w, -.2, 0)); return { y: .5 * u + 5.2 * u * u + .02 * t * abs(sin(w * 60)), l: .30 * rampa(w, .1, .7), z: .05 * sin(w * 44) + .16 * rampa(w, .1, .6) * (c.lado.x > 0 ? -1 : 1) * 0, giro: 5 * u * u, e: max(.001, 1 - rampa(w, .54, .76)), ey: (1 + .10 * rampa(w, .06, .2) - .12 * bump(w, -.12, 0, .04, .12)) * max(.001, 1 - rampa(w, .54, .76)) }; });
// banho: ela abre o registro e ele sai surfando na própria poça
const surfa = c => filtro(c, (w, p) => { const g = rampa(w, -.02, .12); p[FILTRO.i.registro + 1] += 150 * rampa(w, -.4, -.2); tampa(p, .04 * abs(sin(w * 24)) * g, 0, 9 * sin(w * 24) * g); return { l: 1.25 * sat(w / .74) ** 1.4, y: w > 0 ? .10 * sin(PI * sat(w / .2)) - FUNDO * c.alt * c.S * .6 * rampa(w, .06, .2) + .05 * abs(sin(w * 11)) * g : 0, giro: volta(c.rumo - c.yaw) * rampa(w, 0, .16), x: -.22 * g + .10 * sin(w * 11) * g, z: .10 * sin(w * 13) * g, e: max(.001, 1 - rampa(w, .54, .76)) }; });
// dois jatos se chocam; o dele perde força, a tampa sai voando e ele gira
function tampaVoa(c) { const f = filtroGira(c.a, c.yaw, c.S, c.lado, c.golpe), cor = c.time === 'w' ? '#C8141E' : '#F1B92B', m = c.poe(grupo(cano(.15, .17, .05, cor, 0, 0), ball(.045, cor, 0, .05, 0))); // a tampa é da cor de quem foi capturado
  return w => { if (w < -.03) c.antes(w); else f(w); if (c.a.b.osso.tampa) c.a.b.osso.tampa.scale.setScalar(w > 0 ? .001 : 1); const u = max(0, w); c.ponto(-.35 * u, .95 + 3.6 * u - 2.6 * u * u, .25 * u, m.position); m.rotation.set(w * 9, w * 14, w * 5); some(m, w < 0 ? 0 : 1 - rampa(w, .58, .78)); }; }

// ---------- partículas ----------
// ponto de cada uma: [ao longo do golpe a partir da casa, altura, para o lado do golpe]; s = para que lado a peça sai
const R = (n, f) => Array.from({ length: n }, (_, i) => f(i));
const PARTES = {
  terraVoa: (t, r, s) => R(26, i => ({ tipo: 'terra', t: t - .42 + .021 * i, vida: .5, p: [-.30, .06, .16 * (r(i) - .5)], v: [-1.0 - .8 * r(i + 5), 1.7 + r(i + 9), .8 * (r(i + 3) - .5)], g: 8, r: .022 + .02 * r(i + 7), gira: 7 })),
  jatos: t => R(54, i => { const u = i / 54; return { tipo: i % 6 ? 'agua' : 'espuma', t: t - .42 + .44 * u, vida: .22, p: [-.24, .52, .02 * sin(i)], v: [-2.0, .5 + .5 * sin(i * 7), .4 * sin(i * 5)], g: 7, r: .040 }; }),
  choque: (t, r) => R(30, i => { const a = i * 2.4; return { tipo: i % 3 ? 'agua' : 'espuma', t: t - .32 + .012 * i, vida: .38, p: [-.44, .56, 0], v: [.5 * cos(a), 1.2 + .8 * r(i), 1.3 * sin(a)], g: 6, r: .035 + .02 * r(i + 3) }; }),
  chuva: (t, r) => R(34, i => ({ tipo: 'agua', t: t - .50 + .018 * i, vida: .34, p: [-.05 + .3 * (r(i) - .5), 1.55, .4 * (r(i + 4) - .5)], v: [0, -1.4, 0], g: 5, r: .032 })),
  pocaCheia: (t, r, s) => R(7, i => ({ tipo: 'poca', fica: true, t: t - .45 + .10 * i, vida: 1.0, p: [.04 * sin(i * 3), .04, s * .19 * i], r: .27 - .012 * i, g: 0 })),
  fumaca: (t, r, s) => R(22, i => ({ tipo: 'poeira', t: t + .02 * i, vida: .42, p: [.12 * sin(i), .06, s * .95 * (1 - (1 - i / 22) ** 2)], v: [.5 * (r(i) - .5), .5 + .4 * r(i + 2), -s * .3], g: .6, r: .07 + .04 * r(i + 6) })),
  escape: (t, r, s) => R(18, i => ({ tipo: 'poeira', t: t + .10 + .025 * i, vida: .4, p: [0, .10, s * (.1 + .9 * (i / 18) ** 2)], v: [.4 * (r(i) - .5), .4, -s * .7], g: .4, r: .055 + .03 * r(i) })),
  fagulhas: (t, r) => R(24, i => { const k = floor(i / 8), a = i * 2.4; return { tipo: 'fagulha', t: t - .38 + k * .14 + .004 * i, vida: .30, p: [-.40, .85 + .1 * r(i), 0], v: [1.1 * cos(a), .9 + .7 * r(i + 2), 1.1 * sin(a)], g: 6, r: .024 + .012 * r(i) }; }),
  folhas: (t, r, s) => R(12, i => ({ tipo: 'folha', t: t - .02 + .02 * i, vida: .9, p: [0, .5 + .4 * r(i), 0], v: [1.3 * (r(i + 2) - .5), 1.3 + r(i + 5), 1.5 * (r(i + 8) - .5) + s * .5], g: 4, ar: 1.8, r: .075, gira: 7 })),
  jatoBaixo: (t, r) => R(54, i => { const w = .08 + .5 * i / 54, a = i * 2.4; return { tipo: i % 4 ? 'agua' : 'espuma', t: t + w - .06, vida: .40, p: [.05 * cos(a), .10 + max(0, .5 * (w - .1) + 5.2 * (w - .1) ** 2), .05 * sin(a)], v: [.9 * cos(a), -1.5, .9 * sin(a)], g: 5, r: .05 + .02 * r(i) }; }),
  espuma: (t, r, s) => R(30, i => ({ tipo: i % 2 ? 'espuma' : 'agua', t: t + .022 * i, vida: .42, p: [.20 * (r(i) - .5), .06, s * 1.25 * (i / 30) ** 1.4], v: [.9 * (r(i + 4) - .5), 1.1 + .6 * r(i + 2), -s * .5], g: 7, r: .042 })),
  corre: (t, r, s) => R(8, i => ({ tipo: 'poeira', t: t + .18 + .03 * i, vida: .45, p: [0, .06, s * (.1 + .08 * i)], v: [.5 * (r(i) - .5), .5, -s * .3], g: 1, r: .06 + .03 * r(i) })),
  gotinhas: (t, r) => R(26, i => { const a = i * 2.4; return { tipo: 'agua', t: t + .012 * i, vida: .36, p: [0, .75 + .2 * r(i), 0], v: [1.7 * cos(a), .7 + r(i + 1), 1.7 * sin(a)], g: 7, r: .026 }; }),
  atchim: (t, r) => R(20, i => ({ tipo: i % 3 ? 'poeira' : 'espuma', t: t + .003 * i, vida: .36, p: [-.24, .74, .1 * (r(i) - .5)], v: [-1.9 * r(i + 2) - .4, .3 * (r(i + 3) - .3), 1.0 * (r(i + 4) - .5)], g: .8, r: .03 + .03 * r(i) })),
  penas: (t, r) => R(6, i => ({ tipo: 'pena', t: t - .1 + .05 * i, vida: 1.0, p: [.2 * (r(i) - .5), 1.0 + .3 * r(i + 2), 0], v: [1.2 * (r(i + 3) - .3), .8, 1.4 * (r(i + 5) - .5)], g: 3, ar: 2.4, r: .08, gira: 4 }))
};

/* dupla = quem captura + quem é capturada. ataque: qual das três cenas de ataque combina; cena(c); partes: partículas; sons: [segundos a partir do golpe, som] */
export const DUPLAS = {
  pp: { cena: meiaPuxada, partes: ['corre'], sons: [[-.50, 'rosna'], [-.22, 'rosna'], [0, 'estica'], [.12, 'late']] },
  pb: { cena: ossoAchado, partes: ['terraVoa', 'folhas'], sons: [[-.42, 'terra'], [-.20, 'terra'], [-.26, 'brota'], [.04, 'terra']] },
  pr: { cena: c => esvazia(c, tigela()), partes: [], sons: [[-.42, 'bolha'], [-.18, 'bolha'], [.06, 'bolha'], [.16, 'tampa'], [.30, 'passo'], [.46, 'passo']] },
  pq: { cena: c => susto(c, .78), partes: ['corre'], sons: [[-.05, 'fino'], [.02, 'mia'], [.34, 'pousa']] },
  nn: { cena: derrapa, partes: ['fumaca'], sons: [[-.40, 'acelera'], [0, 'freia'], [.26, 'freia']] },
  nb: { cena: c => paraViagem(Object.assign(c, { planta: true })), partes: [], sons: [[-.05, 'papelao'], [.08, 'amassa'], [.18, 'pulo'], [.48, 'papelao']] },
  nr: { cena: paraViagem, partes: [], sons: [[-.04, 'estala'], [.04, 'bolha'], [.18, 'pulo'], [.48, 'papelao']] },
  nq: { cena: pulaNaBag, partes: [], sons: [[-.58, 'papelao'], [-.08, 'pulo'], [.22, 'fita'], [.44, 'mia'], [.52, 'passo'], [.70, 'passo']] },
  bp: { petisco: graveto, sons: [[-.42, 'corte'], [.06, 'late']] },
  bn: { cena: cancelaFecha, partes: ['escape'], sons: [[-.30, 'folha'], [-.09, 'passo'], [-.02, 'freia'], [.14, 'acelera']] },
  bb: { cena: esgrima, partes: ['fagulhas'], sons: [[-.38, 'corte'], [-.24, 'corte'], [-.10, 'corte'], [.02, 'folha'], [.22, 'passo'], [.45, 'passo']] },
  br: { cena: c => esvazia(c, null), partes: [], sons: [[-.42, 'bolha'], [-.18, 'bolha'], [.06, 'bolha'], [.12, 'brota'], [.22, 'brota'], [.32, 'brota']] },
  bq: { cena: cortina, partes: ['folhas'], sons: [[-.36, 'folha'], [0, 'corte'], [.12, 'mia'], [.36, 'folha']] },
  rp: { ataque: 0, cena: c => vaiAtras(c, tigela(), .02, 0), partes: ['corre'], sons: [[-.40, 'agua'], [.05, 'late'], [.3, 'late']] },
  rn: { ataque: 0, cena: derrapa, partes: ['pocaCheia', 'gotinhas'], sons: [[-.30, 'agua'], [0, 'freia'], [.16, 'agua']] },
  rb: { ataque: 0, cena: cresce, partes: ['gotinhas'], sons: [[-.20, 'agua'], [.02, 'brota'], [.14, 'brota'], [.26, 'brota'], [.38, 'pulo']] },
  rr: { ataque: 0, cena: tampaVoa, partes: ['jatos', 'choque', 'pocaCheia'], sons: [[-.40, 'jato'], [-.14, 'jato'], [0, 'tampa'], [.08, 'agua']] },
  rq: { ataque: 0, cena: sacode, partes: ['gotinhas', 'corre'], sons: [[-.05, 'pinga'], [.02, 'mia'], [.10, 'fareja']] },
  qp: { cena: c => { const s = susto(c, .80, 3), m = c.poe(bola()); return w => { s(w); c.ponto(.25 - .1 * w, .11 + .34 * abs(sin(w * 10)) * exp(-abs(w) * 1.5), -.12 + .55 * w, m.position); m.rotation.set(w * 9, c.rumoG, 0); some(m, rampa(w, -.62, -.5) * (1 - rampa(w, .5, .66))); }; }, partes: ['corre'], sons: [[-.40, 'ruge'], [0, 'fino'], [.34, 'pousa']] },
  qn: { cena: deRe, partes: ['escape'], sons: [[-.40, 'ruge'], [.05, 'acelera'], [.20, 'bi'], [.34, 'bi'], [.48, 'bi']] },
  qb: { cena: rodopia, partes: ['folhas'], sons: [[-.03, 'corte'], [.02, 'folha'], [.12, 'helice']] },
  qr: { cena: foguete, partes: ['jatoBaixo'], sons: [[0, 'tampa'], [.04, 'jato'], [.24, 'jato'], [.44, 'jato']] },
  qq: { cena: c => susto(c, .55, 3), partes: ['corre'], sons: [[-.42, 'ruge'], [-.02, 'mia'], [.34, 'pousa']] },
  kp: { ataque: 2, castanha: true, sons: [[.06, 'late']] },
  kn: { ataque: 1, cena: saiVoando, partes: ['penas'], sons: [[-.10, 'vento'], [.02, 'abre'], [.24, 'plana']] },
  kb: { ataque: 1, cena: decola, partes: ['folhas'], sons: [[-.40, 'helice'], [-.05, 'helice'], [.25, 'helice']] },
  kr: { ataque: 2, cena: surfa, partes: ['pocaCheia', 'espuma', 'chuva'], sons: [[-.40, 'bica'], [-.30, 'agua'], [0, 'agua'], [.20, 'tampa']] },
  kq: { ataque: 1, cena: espirra, partes: ['atchim', 'corre'], sons: [[-.20, 'inspira'], [0, 'atchim']] }
};
export const partesDaDupla = (d, t, acaso, s) => (d.partes || []).flatMap(n => PARTES[n](t, acaso, s));
