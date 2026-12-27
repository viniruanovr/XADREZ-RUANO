import test from 'node:test';
import assert from 'node:assert/strict';
const caixa = {}; globalThis.localStorage = { getItem: k => caixa[k] ?? null, setItem: (k, v) => { caixa[k] = v; } };
const H = await import('../src/historico.js');
const p = (id, o = {}) => ({ id, dt: id, modo: 'cpu', lado: 'w', nivel: 2, win: 'w', n: 4, mv: '', ...o });

test('lances apertados voltam iguais', () => { const mv = [[52, 36, ''], [0, 63, 'q'], [62, 1, 'n']]; assert.deepEqual(H.abre(H.aperta(mv)), mv); assert.deepEqual(H.abre(''), []); });
test('pontos: nível, empate, ajuda e só contra o computador', () => {
  assert.equal(H.pontos(p(1)), 25); assert.equal(H.pontos(p(1, { nivel: 3 })), 60); assert.equal(H.pontos(p(1, { win: null, nivel: 3 })), 20);
  assert.equal(H.pontos(p(1, { ajuda: true, nivel: 3 })), 30); assert.equal(H.pontos(p(1, { win: 'b' })), 0); assert.equal(H.pontos(p(1, { modo: 'online' })), 0);
});
test('a mesma partida não entra duas vezes e a sequência para na primeira que não é vitória', () => {
  H.limpa(); H.registra(p(1, { win: 'b' })); H.registra(p(2)); H.registra(p(3)); H.registra(p(3, { win: 'b' })); assert.equal(H.lista().length, 3); assert.equal(H.soma(H.lista()).seguidas, 0);
  H.registra(p(3)); H.registra(p(4, { modo: 'dupla' })); const s = H.soma(H.lista()); assert.deepEqual([s.v, s.d, s.seguidas, s.pontos], [2, 1, 2, 50]); H.tira(3); assert.equal(H.lista().length, 3);
});
test('guarda no máximo 200', () => { H.limpa(); for (let i = 0; i < 230; i++) H.registra(p(i)); assert.equal(H.lista().length, 200); assert.equal(H.lista()[0].id, 229); });
