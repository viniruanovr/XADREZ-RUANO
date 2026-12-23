// Caramelo e motoboy: terminam parados na casa certa, sem tranco, sem pata solta e com as rodas acima do chão.
import test from 'node:test';
import assert from 'node:assert/strict';
import { SENTADO, CARAMELO, paradaCaramelo } from '../src/caramelo.js';
import { cenaCaramelo } from '../src/caramelo-cena.js';
import { PARADO, MOTOBOY, paradaMotoboy } from '../src/motoboy.js';
import { cenaMotoboy } from '../src/motoboy-cena.js';

const caes = [], motos = [], R2 = Math.SQRT2;
for (const [L, casas, cap] of [[1, 1, null], [2, 2, null], [R2, 1, 'q'], [R2, 1, 'p'], [R2, 1, 'n']]) for (const v of [0, 1, 2]) for (const volta of [0, .785, -.785]) caes.push([L, casas, v, cap, volta]);
for (const [x, z] of [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]]) for (const quina of [{ x: 0, z }, { x, z: 0 }, null]) for (const yaw of [0, Math.PI]) for (const cap of [null, 'p', 'q']) for (const v of [0, 1, 2]) for (const folga of [true, false])
  if (!cap || !quina || Math.hypot(x - quina.x, z - quina.z) > 1.5) motos.push({ A: { x: 0, z: 0 }, B: { x, z }, yaw, quina, cap, v, folga });

test('caramelo termina sentado na casa certa e no tempo', () => {
  for (const c of caes) {
    const s = cenaCaramelo(...c), q = s.quadro(s.dur), onde = c.join(' ');
    assert.ok(!q.corre && Math.abs(q.x - c[0]) < 1e-3 && Math.abs(q.y) < 1e-3 && Math.abs(q.vira) < 1e-6, 'casa ' + onde);
    q.pose.forEach((x, i) => assert.ok(Math.abs(x - SENTADO[i]) < .01, 'pose ' + onde + ' ' + i));
    assert.ok(s.dur <= (c[3] ? 4 : 3.2) && (!c[3] || s.hit > .3 && s.hit < s.dur - .5), 'tempo ' + onde + ' ' + s.dur);
  }
});
test('caramelo: patas firmes e nenhum tranco', () => {
  for (const c of caes) {
    const s = cenaCaramelo(...c), onde = c.join(' '); let antes = null;
    for (let t = 0; t <= s.dur; t += 1 / 120) {
      const q = s.quadro(t); assert.ok(q.pose.every(Number.isFinite), onde);
      if (!q.corre) { antes = null; continue; }
      assert.ok(s.bicho.info.falta < .06, 'pata longe do chão ' + onde + ' ' + t.toFixed(2) + ' ' + s.bicho.info.falta.toFixed(3));
      if (antes !== null) assert.ok(Math.abs(q.x - antes) < .08, 'tranco ' + onde + ' ' + t.toFixed(2)); antes = q.x;
    }
  }
});
test('motoboy termina empinado na casa certa, com duas buzinas, e no tempo', () => {
  for (const c of motos) {
    const s = cenaMotoboy(c), q = s.quadro(s.dur), onde = JSON.stringify(c), f = [Math.sin(c.yaw) * .12312, Math.cos(c.yaw) * .12312];
    assert.ok(Math.hypot(q.x + f[0] - c.B.x, q.z + f[1] - c.B.z) < 1e-3 && Math.abs(q.y - .17328) < 1e-3, 'casa ' + onde);
    assert.ok(Math.abs(Math.sin(q.rumo - c.yaw)) < 1e-6 && Math.cos(q.rumo - c.yaw) > 0 && Math.abs(q.tomba) < .5, 'rumo ' + onde);
    q.pose.forEach((x, i) => { const d = ((x - PARADO[i]) % 360 + 540) % 360 - 180; assert.ok(Math.abs(d) < .05, 'pose ' + onde + ' ' + i + ' ' + x); });
    assert.equal(s.eventos.filter(e => e[1] === 'buzina').length, 2); assert.ok(s.dur < 3.6 && (!c.cap || s.hit > .3 && s.hit < s.dur - .5), 'tempo ' + onde + ' ' + s.dur);
  }
});
test('motoboy: sem tranco, sem andar para trás e sem roda enterrada', () => {
  for (const c of motos) {
    const s = cenaMotoboy(c), onde = JSON.stringify(c); let p = null;
    for (let t = 0; t <= s.dur; t += 1 / 120) {
      const q = s.quadro(t); assert.ok(q.pose.every(Number.isFinite) && [q.x, q.y, q.z, q.rumo, q.tomba, q.sai, q.entra].every(Number.isFinite), onde);
      assert.ok(q.y > -.06, 'roda enterrada ' + onde + ' ' + t.toFixed(2) + ' ' + q.y);
      if (p) {
        const giro = Math.abs(Math.atan2(Math.sin(q.rumo - p.rumo), Math.cos(q.rumo - p.rumo))) * 57.3;
        assert.ok(Math.hypot(q.x - p.x, q.z - p.z) < .062 && Math.abs(q.y - p.y) < .062, 'tranco ' + onde + ' ' + t.toFixed(2)); assert.ok(giro < 7, 'giro ' + onde + ' ' + t.toFixed(2) + ' ' + giro.toFixed(1));
        assert.ok(s.distancia(t) - s.distancia(t - 1 / 120) > -2e-3, 'ré ' + onde + ' ' + t.toFixed(2));
      }
      p = { ...q };
    }
  }
});
test('parados, nenhum dos dois treme nem quebra', () => {
  for (const [parada, M] of [[paradaCaramelo, CARAMELO], [paradaMotoboy, MOTOBOY]]) for (const est of ['calma', 'late', 'escolhida', 'venceu', 'perdeu']) for (const olhar of [null, 40]) {
    const e = {}; for (let t = 0; t < 14000; t += 16) assert.ok(parada(e, t, .016, 5, olhar, est).every(x => Number.isFinite(x) && Math.abs(x) < 200), est);
    assert.equal(e.v.length, M.n);
  }
});
