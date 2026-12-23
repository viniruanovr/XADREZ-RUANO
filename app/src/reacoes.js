// O que acontece em volta do lance: as vizinhas reagem a quem passa, o rei se assusta no xeque e o peão vira outra peça.
// Nada aqui muda a partida: são poses somadas às paradas e cenas curtas depois do lance.
import * as THREE from 'three';
import { mesh, ball, G1 } from './models.js';
import { rampa, mistura } from './boneco.js';
import { MOTOBOY } from './motoboy.js';
import { ARARA, POUSADA, asas, inclina, cabeca, pes } from './arara.js';
import { ONCA, SENTADA, P } from './onca.js';
import { venta } from './planta.js';
import { tampa } from './filtro.js';

const { sin, cos, max, min, abs, PI, exp } = Math, bump = (t, a, b, c, d) => rampa(t, a, b) * (1 - rampa(t, c, d));

/* soma à pose parada a reação da peça vizinha. tipo = vizinha, passa = peça que se move, f = 0 (longe) a 1 (colada),
   giro = direção de quem passa vista por ela (radianos), s = segundos. Devolve quanto ela sai do chão */
export function reage(p, tipo, passa, f, giro, s, amigo) {
  if (tipo === 'n' && passa === 'q') { const I = MOTOBOY.i; p[I.torso] += 15 * f; p[I.cabeca] += 24 * f; p[I.mochila] += 8 * f; return 0; }        // abaixa a viseira e se faz de invisível
  if (tipo === 'b') {
    if (passa === 'r') venta(p, 17 * f * sin(giro), 17 * f * cos(giro));                                                                               // se curva para a água
    else if ('nkq'.includes(passa)) { const v = f * (13 + 5 * sin(s * 19)); venta(p, -v * sin(giro), -v * cos(giro)); }                                // o vento de quem passa
    return 0;
  }
  if (tipo === 'r' && 'nq'.includes(passa)) { tampa(p, .022 * f * abs(sin(s * 23)), 0, 5 * f * sin(s * 23)); return 0; }                                // a tampa chacoalha
  if (tipo === 'k' && passa === 'q') { asas(p, .7 * f, 20 + 14 * sin(s * 17), -56, 8, 26); inclina(p, -9 * f * cos(giro), 9 * f * sin(giro)); cabeca(p, 12 * f + 7 * f * sin(s * 17), 0, 0); return 0; }  // reclama com as asas abertas
  if (tipo === 'p' && passa === 'p' && amigo) return .055 * f * abs(sin(s * 11));                                                                       // dois caramelos do mesmo time se cumprimentam
  return 0;
}

/* rei em xeque: de = pose em que ele estava; voo = true, sobe do galho e volta para a mesma casa; false, só um pulinho de susto. t = 0 a 1 */
export function sustoDoRei(ator, t, dur, voo, de) {
  const s = t * dur, p = new Float32Array(POUSADA);
  if (voo) {
    const h = bump(t, .16, .40, .66, .90), a = bump(t, .10, .20, .88, 1), w = sin(s * 21); asas(p, a, 14 + 44 * w, -8 * h - 30 * bump(t, .72, .82, .9, .98), -20 * cos(s * 21)); inclina(p, 14 * h, 5 * sin(s * 7) * h); cabeca(p, 16 * h, 22 * sin(s * 9) * h); pes(p, 40 * h); ator.corpo.position.y = .66 * h + .03 * h * sin(s * 21 - 1.2);
  } else {
    const h = max(0, sin(PI * min(1, max(0, (t - .30) / .26)))), a = bump(t, .24, .34, .74, 1); asas(p, .8 * a, 24 + 26 * sin(s * 24) * a, -56, 8, 24); inclina(p, -10 * a, 0); cabeca(p, 8 * a, 26 * sin(s * 12) * a); ator.corpo.position.y = .17 * h;
  }
  if (de) mistura(p, de, p, bump(t, .12, .30, .80, .94)); ator.b.aplica(p); if (t >= 1) ator.corpo.position.y = 0;
}
// a onça encara de longe: encolhe, orelhas para trás, e a cabeça mira o rei
const PRONTA = mistura(new Float32Array(ONCA.n), SENTADA, P.agacha, .55);
export function encara(ator, t, giro) {
  const a = bump(t, 0, .22, .72, 1), p = mistura(new Float32Array(ONCA.n), SENTADA, PRONTA, a), g = max(-68, min(68, giro * 180 / PI)) * a, r = bump(t, .20, .28, .52, .62), I = ONCA.i;
  for (const n of ['cabeca', 'orelhaE', 'orelhaD']) { p[I[n]] += -9 * r + 1.6 * r * sin(t * 160); p[I[n] + 1] += g; } p[I.peito + 1] += g * .16; ator.b.aplica(p);
}

export const onda = k => { const m = new THREE.Mesh(G1('ondaSom', () => new THREE.TorusGeometry(1, .085, 8, 34)), luz[k] ||= new THREE.MeshBasicMaterial({ color: '#ffa726', transparent: true, opacity: .8, depthWrite: false })); m.raycast = () => {}; m.visible = false; return m; };
const luz = [];
// medalha de campeão, com fita verde e amarela
export function medalha() {
  const g = new THREE.Group(), cubo = G1('cuboLiso', () => new THREE.BoxGeometry(1, 1, 1));
  for (const s of [-1, 1]) { const f = mesh(cubo, s < 0 ? '#16845b' : '#ffd24a', s * .055, .13, -.012, .055, .24, .014); f.rotation.z = -s * .42; g.add(f); }
  const d = mesh(G1('moeda', () => new THREE.CylinderGeometry(.115, .115, .035, 30)), '#ffc928', 0, 0, 0), e = ball(.05, '#fff1b0', 0, 0, .02); d.rotation.x = PI / 2; e.scale.z = .02; g.add(d, e); return g;
}
/* promoção: a medalha cai no peito do caramelo, ele rodopia e quem para é a peça nova. s em segundos, dura DURA */
export const DURA = 1.35;
export function promove(cao, nova, m, frente, alto, s) {
  const TROCA = .72, k = s < TROCA, cai = min(1, s / .26), pega = bump(s, .24, .29, .30, .42), roda = rampa(s, .36, 1.12), giro = roda * 6 * PI, sobe = .42 * sin(PI * min(1, max(0, (s - .34) / .72)));
  cao.visible = k; nova.visible = !k; const a = max(.001, k ? 1 - .75 * rampa(s, .52, TROCA) : 1 - .75 * exp(-(s - TROCA) * 11) * cos((s - TROCA) * 17)), o = k ? cao : nova;
  o.rotation.y = s >= DURA ? 0 : giro; o.position.y = alto + sobe; const am = .16 * pega; o.scale.set(a * (1 + am), a * (1 - am), a * (1 + am)); if (s >= DURA) o.scale.setScalar(1);
  const r = .30 + .12 * sin(PI * roda), v = frente + giro, y = alto + .72 + (1 - cai * cai) * 1.7 + sobe; m.position.set(o.position.x + sin(v) * r, y, o.position.z + cos(v) * r); m.rotation.set(0, v, .16 * sin(s * 26) * exp(-max(0, s - .26) * 5)); m.scale.setScalar(max(.001, 1.15 * min(1, s / .1) * (1 - rampa(s, 1.02, 1.25))));
}
