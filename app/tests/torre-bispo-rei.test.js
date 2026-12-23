// Cenas da torre (filtro), do bispo (espada-de-são-jorge) e do rei (arara): começam na casa de origem, terminam na de destino e nunca quebram no meio.
import test from 'node:test';
import assert from 'node:assert/strict';
import { cenaFiltro } from '../src/filtro-cena.js';
import { cenaPlanta } from '../src/planta-cena.js';
import { cenaArara } from '../src/arara-cena.js';

const lances = [];
for (const v of [0, 1, 2]) for (const cap of [undefined, 'p', 'n', 'b', 'r', 'q']) for (const volta of [0, .785, -2.356, Math.PI]) {
  for (const n of [1, 2, 3, 4, 7]) { lances.push(['torre', cenaFiltro, n, n, v, cap, volta]); lances.push(['bispo', cenaPlanta, n * Math.SQRT2, n, v, cap, volta]); }
  lances.push(['rei', cenaArara, 1, 1, v, cap, volta], ['rei', cenaArara, Math.SQRT2, 1, v, cap, volta]);
  if (!cap) for (const r of ['curto', 'longo']) lances.push(['rei no roque', cenaArara, 2, 2, v, cap, volta, r]);
}
const nome = ([q, , , n, v, cap]) => `${q}, ${n} casa(s), variação ${v}, captura ${cap || 'nenhuma'}`;

test('torre, bispo e rei terminam parados na casa certa', () => {
  for (const l of lances) {
    const [, cena, L, n, v, cap, volta, r] = l, c = cena(L, n, v, cap, volta, r), i = { ...c.quadro(0) }, f = c.quadro(c.dur);
    assert.ok(Math.abs(i.x) < .01, 'começa fora: ' + nome(l)); assert.ok(Math.abs(f.x - L) < .01, 'termina fora: ' + nome(l)); assert.ok(Math.abs(f.y) < .01, 'termina no ar: ' + nome(l));
    const giro = ((f.rumo ?? volta * f.vira) + f.giro * Math.PI / 180) / Math.PI / 2; assert.ok(Math.abs(giro - Math.round(giro)) < .01, 'termina virada: ' + nome(l));
    if (!c.junto) { assert.ok(f.sai < .01 && f.entra > .99, 'base fora do lugar: ' + nome(l)); }
  }
});
test('torre, bispo e rei: tempo, golpe e quadros', () => {
  for (const l of lances) {
    const [, cena, L, n, v, cap, volta, r] = l, c = cena(L, n, v, cap, volta, r); assert.ok(c.dur > .6 && c.dur < (n > 3 ? 3.9 : 3.2), `dura ${c.dur}: ` + nome(l)); if (cap) assert.ok(c.hit > .2 && c.hit < c.dur - .3, 'golpe: ' + nome(l));
    for (const [t] of c.eventos) assert.ok(t >= 0 && t <= c.dur + .01, 'evento fora: ' + nome(l));
    for (let t = 0; t <= c.dur; t += 1 / 30) { const q = c.quadro(t); assert.ok([q.x, q.y, q.esc, q.giro].every(Number.isFinite) && q.pose.every(Number.isFinite), 'quadro quebrado: ' + nome(l)); assert.ok(q.esc > .6 && q.esc < 1.5, 'deforma demais: ' + nome(l)); }
  }
});
