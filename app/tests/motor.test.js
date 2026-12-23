import test from 'node:test';
import assert from 'node:assert/strict';
import { initialState, legalMoves, applyMove, inCheck, sqName, bestMove } from '../src/engine.js';

const perft = (s, d) => d ? legalMoves(s).reduce((n, m) => n + perft(applyMove(s, m), d - 1), 0) : 1;
const play = seq => seq.split(' ').reduce((s, u) => {
  const m = legalMoves(s).find(x => sqName(x.from) + sqName(x.to) === u); assert.ok(m, u); return applyMove(s, m);
}, initialState());

test('contagem de posições (perft 3)', () => assert.equal(perft(initialState(), 3), 8902));
test('mate do louco', () => { const s = play('f2f3 e7e5 g2g4 d8h4'); assert.ok(inCheck(s)); assert.equal(legalMoves(s).length, 0); });
test('en passant', () => assert.equal(play('e2e4 a7a6 e4e5 d7d5 e5d6').bd[27], null));
test('roque curto', () => { const s = play('e2e4 e7e5 g1f3 b8c6 f1c4 f8c5 e1g1'); assert.equal(s.bd[62], 'wk'); assert.equal(s.bd[61], 'wr'); });
test('computador responde com lance legal', () => { const s = play('e2e4'), b = bestMove(s, 1); assert.ok(legalMoves(s).some(m => m.from === b.from && m.to === b.to)); });
