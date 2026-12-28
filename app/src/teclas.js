// Teclado: setas andam pelo tabuleiro e pelos menus, Enter escolhe, Esc volta. O controle vai usar os mesmos caminhos.
import { $, G, Clay } from './state.js';
import { mesa } from './mesa.js';
import { undo, renderHL } from './app.js';

const SETAS = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] };
const ATALHOS = { d: 'tip', r: 'again', f: 'flipBtn', m: 'sndBtn', a: 'config', q: 'giraE', e: 'giraD', c: 'centra' };
const visivel = e => e.offsetParent && !e.disabled;
// a tela que está na frente e aceita as setas; null = tabuleiro
const naFrente = () => document.querySelector('dialog[open]') || document.querySelector('.modal.on') || document.querySelector('.menu.on');

// leva o foco para o botão mais perto naquela direção
function andaMenu(tela, [h, c]) {
  const bs = [...tela.querySelectorAll('button,a[href],input:not([type=checkbox]),.chave input')].filter(visivel), em = document.activeElement;
  if (!bs.includes(em)) return bs.find(b => !b.matches('[data-back]') && b.tabIndex >= 0 && !b.closest('form'))?.focus();
  const meio = e => { const r = (e.closest('.chave') || e).getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; }, [x, y] = meio(em);
  let melhor = null, m = 1e9;
  for (const b of bs) { const [u, v] = meio(b), frente = (u - x) * h - (v - y) * c, lado = Math.abs((u - x) * c) + Math.abs((v - y) * h); if (b !== em && frente > 4 && frente + lado * 1.6 < m) { m = frente + lado * 1.6; melhor = b; } }
  melhor?.focus();
}

export function ligaTeclas() {
  document.addEventListener('keydown', e => {
    if (Clay.lab || e.altKey) return;
    const tela = naFrente(), seta = SETAS[e.key], escreve = e.target?.matches?.('input:not([type=checkbox]),select');
    if (tela) {
      if (seta && !(escreve && !seta[1])) { e.preventDefault(); andaMenu(tela, seta); }
      else if (e.key === 'Escape' && tela.tagName !== 'DIALOG') window.voltar();
      return;
    }
    if (escreve || !mesa.pronta) return;
    if (e.ctrlKey || e.metaKey) { if (e.key.toLowerCase() === 'z') { e.preventDefault(); undo(); } return; }
    if (G.mode === 'rever' && !document.body.classList.contains('desafiando') && (seta?.[0] || e.key === ' ')) { e.preventDefault(); document.activeElement?.blur(); $(e.key === ' ' ? 'rvToca' : seta[0] > 0 ? 'rvFrente' : 'rvTras').click(); return; }
    if (seta) {
      e.preventDefault(); document.activeElement?.blur();
      const [dx, dy] = mesa.rumo(...seta), i = G.foco < 0 ? (G.human === 'w' ? 52 : 11) : G.foco, x = (i & 7) + dx, y = (i >> 3) + dy;
      if (G.foco < 0) G.foco = i; else if (x >= 0 && x < 8 && y >= 0 && y < 8) G.foco = y * 8 + x;
      renderHL();
    } else if ((e.key === 'Enter' || e.key === ' ') && G.foco >= 0 && !document.activeElement?.matches('button')) {
      e.preventDefault(); if (mesa.animando()) { mesa.pula(); mesa.onSkip(); } mesa.onSquare(G.foco);
    } else if (e.key === 'Escape') { if (G.sel >= 0 || G.foco >= 0) { G.sel = G.foco = -1; renderHL(); } else window.voltar(); }
    else if (e.key.toLowerCase() === 'v') $(Clay.visao === '2d' ? 'visao3' : 'visao2').click();
    else { const b = $(ATALHOS[e.key.toLowerCase()]); if (b && visivel(b)) b.click(); }
  });
  // quem volta para o dedo ou o mouse não precisa da marca
  document.addEventListener('pointerdown', () => { if (G.foco >= 0) { G.foco = -1; renderHL(); } }, true);
}
