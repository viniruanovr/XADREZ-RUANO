// Roda o motor (motor/, em WebAssembly) fora da tela, para o jogo não travar. Pedido: { id, lances: ['e2e4', ...], nos }
import caminho from './motor.wasm?url';
const FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const motor = (async () => {
  const r = await fetch(caminho); if (!r.ok) throw Error('motor ' + r.status);
  return (await WebAssembly.instantiate(await r.arrayBuffer(), {})).instance.exports;
})();
motor.catch(() => { }); // o erro volta para quem pediu, logo abaixo
onmessage = async ({ data: { id, lances, nos, limpa } }) => {
  try {
    const m = await motor, pedido = new TextEncoder().encode(FEN + '|' + lances.join(' ')); if (limpa) m.limpa();
    if (pedido.length > m.tamanho()) throw Error('partida longa demais');
    new Uint8Array(m.memory.buffer, m.caixa(), pedido.length).set(pedido);
    const n = m.analisa(pedido.length, nos), [cp, , , ...linha] = new TextDecoder().decode(new Uint8Array(m.memory.buffer, m.caixa(), n).slice()).split(' ');
    if (!n) throw Error('posição sem lance');
    postMessage({ id, cp: +cp, linha });
  } catch (e) { postMessage({ id, erro: String(e?.message || e) }); }
};
