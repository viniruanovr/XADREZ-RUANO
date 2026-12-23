import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { WebSocketServer, createWebSocketStream } from 'ws';
import Aedes from 'aedes';
import { abreSala, chaves, cifra, compara, decifra, valida } from '../src/online.js';
import { separa } from '../src/rele.js';

const espera = async (f, ms = 8000) => { const t = Date.now(); while (!f()) { if (Date.now() - t > ms) throw Error('não aconteceu: ' + f); await new Promise(r => setTimeout(r, 25)); } };
class SemPeer { constructor() { this.h = {}; } on(k, f) { this.h[k] = f; } connect() { return null; } destroy() { this.destroyed = true; } reconnect() { } }

async function servidor(porta = 0) {
  const aedes = new Aedes();
  const http = createServer(), wss = new WebSocketServer({ server: http }), vistos = [];
  aedes.on('publish', p => { if (p.topic.startsWith('xadrezim/')) vistos.push(Buffer.from(p.payload)); });
  wss.on('connection', s => aedes.handle(createWebSocketStream(s)));
  await new Promise(r => http.listen(porta, r));
  return { url: 'ws://127.0.0.1:' + http.address().port, porta: http.address().port, vistos, fecha: () => new Promise(r => { for (const c of wss.clients) c.terminate(); aedes.close(() => http.close(r)); }) };
}
function jogador(papel, eu, reles, partida = { j: papel === 'w' ? 1 : 0, mv: [] }, codigo = 'teste2') {
  const x = { p: partida };
  x.sala = abreSala({ codigo, papel, eu, Peer: SemPeer, reles, partida: () => x.p, aoReceber: d => { x.p = d; }, aoMudar() { } });
  x.joga = (...m) => { x.p = { j: x.p.j, mv: [...x.p.mv, m] }; x.sala.manda(); };
  return x;
}
test('cifra: só quem tem o código lê', async () => {
  const a = await chaves('abc234'), b = await chaves('abc235');
  assert.notEqual(a.topico, b.topico);
  const c = await cifra(a.chave, { t: 'oi', n: 3 });
  assert.deepEqual(await decifra(a.chave, c), { t: 'oi', n: 3 });
  await assert.rejects(decifra(b.chave, c));
});
test('quem está na frente', () => {
  const m = [[52, 36, '']], n = [...m, [12, 28, '']];
  assert.equal(compara({ j: 1, mv: m }, { j: 1, mv: n }), 'aplica');
  assert.equal(compara({ j: 1, mv: n }, { j: 1, mv: m }), 'manda');
  assert.equal(compara({ j: 1, mv: n }, { j: 1, mv: n }), '');
  assert.equal(compara({ j: 1, mv: n }, { j: 2, mv: [] }), 'aplica');
  assert.equal(compara({ j: 1, mv: [[51, 35, '']] }, { j: 1, mv: n }), '');
  assert.ok(!valida({ mv: [[99, 1, '']] })); assert.ok(!valida({ mv: 'x' }));
});
test('pacotes MQTT partidos e grudados', () => {
  const [p, r] = separa(new Uint8Array([0x20, 2, 0, 0, 0x90, 3, 0, 1, 0, 0x30, 9]));
  assert.equal(p.length, 2); assert.equal(r.length, 2);
});
test('sala só pela reserva: entra, joga, cai, volta, revanche e sala cheia', async () => {
  const s1 = await servidor(), s2 = await servidor(), R = [s1.url, s2.url];
  const a = jogador('w', 'A', R); await espera(() => a.sala.reserva);
  assert.equal(a.sala.situacao(), 'esperando');
  let b = jogador('b', 'B', R);
  await espera(() => a.sala.situacao() === 'junto' && b.sala.situacao() === 'junto' && b.p.j === 1);
  a.joga(52, 36, ''); await espera(() => b.p.mv.length === 1);
  b.joga(12, 28, ''); await espera(() => a.p.mv.length === 2);
  // terceiro aparelho não entra nem recebe a partida
  const c = jogador('b', 'C', R); await espera(() => c.sala.cheia);
  assert.equal(a.sala.amigo, 'B'); assert.equal(c.p.mv.length, 0); c.sala.fecha();
  // o verde fecha; o amarelo joga sozinho; o verde volta com o que tinha guardado
  b.sala.fecha(); await espera(() => a.sala.situacao() === 'ausente');
  a.joga(62, 45, ''); await new Promise(r => setTimeout(r, 400)); assert.equal(b.p.mv.length, 2);
  b = jogador('b', 'B', R, b.p); await espera(() => b.p.mv.length === 3);
  // um dos servidores cai: segue pelo outro
  await s1.fecha(); await espera(() => a.sala.reserva && b.sala.reserva);
  b.joga(1, 18, ''); await espera(() => a.p.mv.length === 4);
  // os dois caem e um volta: ninguém perde lance
  await s2.fecha(); await espera(() => !a.sala.reserva && !b.sala.reserva);
  a.joga(61, 34, ''); const s3 = await servidor(s2.porta); a.sala.acorda(); b.sala.acorda();
  await espera(() => b.p.mv.length === 5, 15000);
  a.p = { j: 2, mv: [] }; a.sala.manda(); await espera(() => b.p.j === 2 && !b.p.mv.length);
  for (const v of [...s1.vistos, ...s2.vistos]) assert.ok(!/full|"t"/.test(v.toString('latin1')));
  a.sala.fecha(); b.sala.fecha(); await new Promise(r => setTimeout(r, 400)); await s3.fecha();
});
