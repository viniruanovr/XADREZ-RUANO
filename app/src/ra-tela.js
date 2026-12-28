// Botão e telas da realidade aumentada. Cada aparelho tem o seu caminho:
// 'camera' = Chrome do Android: joga em cima da mesa de verdade (src/ra.js). 'chrome' = app Android: a página de dentro do app não
// abre a câmera, então a partida continua no Chrome. 'apple' = iPhone e iPad: mostra a posição parada no visualizador da Apple.
import { $, G, Clay, S } from './state.js';
import { mesa } from './mesa.js';
import { app } from './aparelho.js';
import { aperta } from './historico.js';

let via = '', diz = () => { }, arquivo = '';
const SITE = 'https://viniruanovr.github.io/XADREZ-RUANO/novo'; // sem a barra no fim, o Android não devolve o link para o app
const emRA = () => !!mesa.T3?.ra.ativo;

async function qualVia() {
  if (app) return typeof app.entra === 'function' ? 'chrome' : '';
  if (document.createElement('a').relList?.supports?.('ar')) return 'apple';
  const { temRA } = await import('./ra.js'); return await temRA() ? 'camera' : '';
}
// na mesa com o tablet deitado não faz sentido; e no app só dá para levar partida que cabe no link
export function pintaRA() { $('abreRA').hidden = !via || Clay.lab || G.mode === 'dupla' && Clay.dupla === 'mesa' || via === 'chrome' && !['cpu', 'dupla'].includes(G.mode); }

export async function ligaRA(aviso) {
  diz = aviso; $('abreRA').onclick = abreRA; $('raSai').onclick = saiRA; $('raFixa').onclick = () => mesa.T3.ra.fixa(); $('raMuda').onclick = () => mesa.T3.ra.recoloca();
  $('raApple').addEventListener('close', () => { if (arquivo) URL.revokeObjectURL(arquivo); arquivo = ''; });
  via = await qualVia(); pintaRA();
}
export const saiRA = () => emRA() && mesa.T3.ra.sai();
export const abreRA = () => ({ camera: naCamera, chrome: noChrome, apple: naApple })[via]?.();

// ---------- Chrome do Android ----------
const DICA = { procura: 'Aponte para uma mesa ou para o chão e mexa o aparelho devagar.', achou: 'Achei! Escolha o lugar e toque em Colocar aqui. Pinça muda o tamanho.' };
let some = 0;
async function naCamera() {
  try { await mesa.T3.ra.entra(estado); }
  catch (e) {
    console.warn('realidade aumentada', e);
    diz(e?.name === 'NotAllowedError' ? 'Sem a câmera não dá para pôr o tabuleiro na mesa. Libere a câmera para este site e tente de novo.' : 'Não consegui abrir a câmera em realidade aumentada neste aparelho.');
  }
}
function estado(e) {
  const c = document.body.classList; clearTimeout(some); c.toggle('ra', e !== 'fim'); c.toggle('ra-poe', e === 'procura' || e === 'achou'); $('raFixa').disabled = e !== 'achou';
  // enquanto escolhe o lugar, o relógio e o computador esperam
  S.pauseUntil = e === 'procura' || e === 'achou' ? Infinity : performance.now();
  if (e === 'fim') return; $('raDica').hidden = false; $('raDica').textContent = DICA[e] || 'Ande em volta. Dedo fora das peças gira, pinça muda o tamanho.';
  if (e === 'fixo') some = setTimeout(() => { $('raDica').hidden = true; }, 5000);
}

// ---------- app Android: leva a partida para o Chrome ----------
function noChrome() {
  app.entra(SITE + '#ra=' + [G.mode === 'dupla' ? 'd' : 'c', G.human, G.level, aperta(G.moves.map(m => [m.from, m.to, m.promo || '']))].join(','));
}
// lê o que veio no link: { modo, lado, nivel, lances } ou null
export function doLink(h = location.hash) {
  const m = h.match(/^#ra=([cd]),([wb]),([123]),([\w.-]*)$/); return m && m[4].length % 3 === 0 ? { modo: m[1] === 'd' ? 'dupla' : 'cpu', lado: m[2], nivel: +m[3], lances: m[4] } : null;
}

// ---------- iPhone e iPad ----------
async function naApple() {
  const j = $('raApple'), a = $('raAbre'), b = $('abreRA'); if (b.disabled) return; b.disabled = true; diz('Montando o tabuleiro para a câmera…');
  try {
    const { TAMANHO } = await import('./ra.js'); a.firstElementChild.src = mesa.T3.foto(); mesa.T3.coberta = true; /* sem desenhar a cena, monta bem mais rápido */ arquivo = URL.createObjectURL(await mesa.T3.paraApple(TAMANHO.comeco)); a.href = arquivo; $('aviso').hidden = true; j.showModal();
  } catch (e) { console.warn('usdz', e); diz('Não consegui montar o tabuleiro para a câmera.'); }
  mesa.T3.coberta = $('startModal').classList.contains('on'); b.disabled = false;
}
