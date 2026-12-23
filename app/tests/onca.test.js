// As cenas da onça: terminam sentada, na casa certa, dentro do tempo combinado.
import test from 'node:test';
import assert from 'node:assert/strict';
import { cenaOnca, SENTADA, ONCA } from '../src/onca.js';

const casos = [];
for (const casas of [1, 2, 3, 4, 5, 6, 7]) for (const L of [casas, casas * Math.SQRT2]) for (const v of [0, 1]) for (const cap of [false, true]) casos.push([L, casas, v, cap]);

test('toda cena termina sentada na casa certa, com um tronco só', () => {
  for (const [L, casas, v, cap] of casos) {
    const c = cenaOnca(L, casas, v, cap), q = c.quadro(c.dur), onde = `${L} ${v} ${cap}`;
    assert.ok(Math.abs(q.x - L) < 1e-3 && Math.abs(q.y) < 1e-3, 'casa ' + onde);
    assert.equal(q.vira, 0, 'orientação ' + onde);
    assert.ok(Math.abs(q.giro) < 1e-6 && Math.abs(q.esc - 1) < .03, 'forma ' + onde);
    assert.deepEqual([q.sai, q.entra], c.junto ? [1, 0] : [0, 1], 'tronco ' + onde);
    q.pose.forEach((x, i) => assert.ok(Math.abs(x - SENTADA[i]) < .01, 'pose ' + onde));
  }
});
test('tempos: até 1,3 s vazia e 2,3 s capturando no casual', () => {
  for (const [L, casas, v, cap] of casos) assert.ok(cenaOnca(L, casas, v, cap).dur <= (cap ? 2.3 : 1.3));
});
test('nenhum quadro quebra nem afunda no tabuleiro', () => {
  for (const [L, casas, v, cap] of casos) {
    const c = cenaOnca(L, casas, v, cap);
    for (let t = 0; t <= c.dur; t += 1 / 120) { const q = c.quadro(t); assert.ok(q.pose.length === ONCA.n && q.pose.every(Number.isFinite)); assert.ok(q.y > -.18 && q.x > -.01 && q.x < L + .01); }
  }
});
