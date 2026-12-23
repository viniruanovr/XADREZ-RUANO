// As cenas da onça: pata firme no chão, terminam sentadas na casa certa e dentro do tempo combinado.
import test from 'node:test';
import assert from 'node:assert/strict';
import { SENTADA } from '../src/onca.js';
import { cenaOnca } from '../src/onca-cena.js';

const casos = [];
for (const casas of [1, 2, 3, 4, 5, 6, 7]) for (const L of [casas, casas * Math.SQRT2]) for (const v of [0, 1]) for (const cap of [false, true]) for (const volta of [0, Math.PI / 2, -Math.PI]) casos.push([L, casas, v, cap, volta]);

test('toda cena termina sentada na casa certa, com um tronco só', () => {
  for (const c of casos) {
    const s = cenaOnca(...c), q = s.quadro(s.dur), onde = c.join(' ');
    assert.ok(!q.corre && Math.abs(q.x - c[0]) < 1e-3 && Math.abs(q.y) < 1e-3, 'casa ' + onde);
    assert.ok(Math.abs(q.vira) < 1e-6 && Math.abs(q.giro) < 1e-6 && Math.abs(q.esc - 1) < .03, 'forma ' + onde);
    assert.deepEqual([q.sai, q.entra], s.junto ? [1, 0] : [0, 1], 'tronco ' + onde);
    q.pose.forEach((x, i) => assert.ok(Math.abs(x - SENTADA[i]) < .01, 'pose ' + onde));
  }
});
test('tempos no ritmo casual', () => {
  for (const c of casos) { const { dur, hit } = cenaOnca(...c); assert.ok(dur <= (c[3] ? 3.75 : 3.5), c.join(' ') + ' ' + dur); assert.ok(!c[3] || hit > .3 && hit < dur - .5); }
});
test('nenhum quadro quebra, nenhuma pata escorrega ou afunda', () => {
  for (const c of casos) {
    const s = cenaOnca(...c), onde = c.join(' '); let antes = null;
    for (let t = 0; t <= s.dur; t += 1 / 120) {
      const q = s.quadro(t); assert.ok(q.pose.every(Number.isFinite) && [q.x, q.y, q.vira, q.giro, q.sai, q.entra, q.esc].every(Number.isFinite), onde + ' ' + t);
      assert.ok(q.x > -.05 && q.x < c[0] + .1, 'fora do caminho ' + onde);
      if (!q.corre) { antes = null; continue; }
      assert.ok(s.bicho.info.falta < .06, 'pata longe do chão ' + onde + ' ' + t.toFixed(2) + ' ' + s.bicho.info.falta.toFixed(3));
      if (antes !== null) assert.ok(Math.abs(q.x - antes) < .09, 'tranco no caminho ' + onde + ' ' + t.toFixed(2));
      antes = q.x;
    }
  }
});
