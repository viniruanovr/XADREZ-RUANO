// A análise com o motor de verdade (motor.wasm), nas contas que o jogo usa
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const caixa = {}; globalThis.localStorage = { getItem: k => caixa[k] ?? null, setItem: (k, v) => { caixa[k] = v; } };
const An = await import('../src/analise/analise.js'), { aperta } = await import('../src/historico.js');
const m = (await WebAssembly.instantiate(readFileSync(new URL('../src/analise/motor.wasm', import.meta.url)), {})).instance.exports;
const motor = async (lances, nos, limpa) => {
  if (limpa) m.limpa(); const p = new TextEncoder().encode('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1|' + lances.join(' ')); new Uint8Array(m.memory.buffer, m.caixa(), p.length).set(p);
  const n = m.analisa(p.length, nos), [cp, , , ...linha] = new TextDecoder().decode(new Uint8Array(m.memory.buffer, m.caixa(), n)).split(' '); return { cp: +cp, linha };
};
const lances = s => s.split(' ').map(An.doUci), pastor = lances('e2e4 e7e5 d1h5 b8c6 f1c4 g8f6 h5f7'), a = await An.analisa(pastor, { motor }), js = An.julga(a, pastor);

test('mate do pastor: o erro feio é do Vermelho, no Cf6, e o mate é o melhor lance', () => {
  assert.deepEqual(js.map(j => An.grave(j.nota)), [false, false, false, false, false, true, false]); assert.equal(js[5].nota, 'feio'); assert.equal(js[6].nota, 'melhor');
  assert.equal(An.mateEm(a.cp[6]), 1); assert.equal(a.cp[7], -30000); assert.equal(An.resumo(js, 'b').feio, 1); assert.equal(An.resumo(js, 'w').erro, 0);
});
test('só o erro de quem joga aqui vira desafio, e uma vez só', () => {
  const mv = aperta(pastor); assert.equal(An.criaDesafios(mv, a, ['w']), 0); assert.equal(An.criaDesafios(mv, a, ['b']), 1); assert.equal(An.criaDesafios(mv, a, ['b']), 0); assert.equal(An.proximo().lado, 'b');
});
test('resolver: aceita o melhor e o quase tão bom, recusa o erro e o lance que deixa o mate', async () => {
  const d = An.proximo(), l = ([from, to, promo]) => ({ from, to, promo });
  assert.equal(await An.resolve(d, l(d.melhor), motor), 'melhor'); assert.equal(await An.resolve(d, l(d.feito), motor), 'mesmo'); assert.equal(await An.resolve(d, l(An.doUci('a7a6')), motor), 'nao');
  const outros = await Promise.all(['g7g6', 'd8e7', 'd8f6'].map(u => An.resolve(d, l(An.doUci(u)), motor))); assert.ok(outros.filter(r => r !== 'nao').length >= 2, outros.join());
});
test('errou volta para a fila, acertou sai', () => { const d = An.proximo(); An.marca(d, false); assert.ok(An.proximo()); An.marca(d, true); assert.equal(An.proximo(), undefined); assert.equal(An.desafios().length, 1); });
test('posição sem lance não trava o motor, e empate no fim vale zero', async () => {
  assert.ok(Number.isNaN((await motor(['f2f3', 'e7e5', 'g2g4', 'd8h4'], 1000)).cp) || (await motor(['f2f3', 'e7e5', 'g2g4', 'd8h4'], 1000)).linha.length === 0);
  assert.equal((await An.analisa(lances('g1f3 g8f6 f3g1 f6g8'), { motor, empate: true })).cp[4], 0);
});
test('guarda e apaga', () => { An.guarda('abc', a); assert.deepEqual(An.guardada('abc').cp, a.cp); An.esquece(); assert.equal(An.guardada('abc'), undefined); assert.equal(An.desafios().length, 0); });
