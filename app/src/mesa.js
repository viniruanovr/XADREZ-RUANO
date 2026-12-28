// A mesa em uso: 3D (board3d.js, carregada só quando precisa) ou 2D (board2d.js, leve). O jogo fala só com ela.
// As duas têm as mesmas funções; quem joga escolhe a visão, e na sala online cada um usa a sua.
import { Clay } from './state.js';
import { T2 } from './board2d.js';
import { tema } from './temas.js';

let v = null, el3 = null, el2 = null, pedido = 0, carga = null;
export const mesa = {
  T3: null,
  // o jogo preenche: toque numa casa, cena pulada, se a peça pode ser pega e o que fazer quando é solta
  onSquare() { }, onSkip() { }, podePegar: () => false, pegou() { }, soltou: () => false,
  get pronta() { return !!v; }, get duration() { return v ? v.duration : 0; }, // antes de abrir, a mesa aceita as chamadas e não faz nada
  render: (...a) => v?.render(...a), renderHL: () => v?.renderHL(), setSide: (b, ja) => { T2.el && T2.setSide(b); mesa.T3?.setSide(b, ja); },
  // tablet na mesa: de que lado da tela senta o Amarelo (0 baixo, 1 direita, 2 cima, 3 esquerda; null = tela normal) e quanto do lado menor o tabuleiro ocupa
  assenta: (a, parte) => { T2.el && T2.assenta(a); mesa.T3?.assenta(a, parte); }, solta: i => v.solta(i),
  portrait: c => (v || T2).portrait(c), animando: () => !!v?.animando(), pula: () => v?.pula(),
  // para onde é "direita" e "cima" nesta visão, em colunas e linhas do tabuleiro (setas do teclado)
  rumo: (h, c) => (v || T2).rumo(h, c),
  // progresso vai de 0 a 1 enquanto as peças 3D carregam
  async usa(visao, palco, progresso) {
    const vez = ++pedido;
    if (visao === '3d' && !mesa.T3) {
      try { await (carga ||= monta3d(palco, progresso)); } catch (e) { carga = null; throw e; }
      if (vez !== pedido) return false; // enquanto carregava, a pessoa escolheu o 2D
    }
    if (visao === '2d' && !el2) { el2 = palco.appendChild(document.createElement('div')); el2.className = 'mesa2d'; T2.init(el2); }
    if (el3) { el3.hidden = visao !== '3d'; mesa.T3.parada = visao !== '3d'; } if (el2) el2.hidden = visao !== '2d';
    v?.pula(); v = visao === '2d' ? T2 : mesa.T3; Clay.visao = visao; return true;
  }
};
async function monta3d(palco, progresso) {
  const [{ T3 }, { loadSkin }] = await Promise.all([import('./board3d.js'), import('./skin.js'), document.fonts.load('78px "Titan One"', 'a1').catch(() => 0)]); // a letra das casas é desenhada numa textura
  try { await loadSkin(tema().pecas, progresso); } catch (e) { console.warn('skin não carregou, usando as peças de reserva', e); }
  const el = palco.appendChild(document.createElement('div')); el.className = 'mesa3d';
  try { T3.init(el); } catch (e) { el.remove(); throw e; } // aparelho sem WebGL
  await T3.lugar();
  el3 = el; el.hidden = T3.parada = Clay.visao !== '3d'; mesa.T3 = T3;
}

/* toque escolhe, arrastar leva a peça. vista: { casa(e), levanta(casa, e), leva(e) => casa embaixo, devolve(), gira?(dx, dy), aproxima?(razao) }
   o tabuleiro não gira com o dedo; só se a câmera livre estiver ligada nos ajustes, puxando fora das peças */
export function ligaDedo(el, vista) {
  el.style.touchAction = 'none'; const dedos = new Map(); let d = null, vao = 0;
  const larga = () => { if (d?.levou) vista.devolve(); d = null; };
  el.addEventListener('pointerdown', e => {
    if (e.button > 0) return; dedos.set(e.pointerId, e); try { el.setPointerCapture(e.pointerId); } catch (_) { }
    if (dedos.size > 1) { larga(); const [a, b] = [...dedos.values()]; vao = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY); return; }
    d = { e, x: e.clientX, y: e.clientY, casa: vista.casa(e), levou: false, girou: false, folga: e.pointerType === 'mouse' ? 5 : 9 };
  });
  el.addEventListener('pointermove', e => {
    if (!dedos.has(e.pointerId)) { if (e.pointerType === 'mouse') el.style.cursor = mesa.podePegar(vista.casa(e)) ? 'grab' : 'pointer'; return; }
    dedos.set(e.pointerId, e);
    if (dedos.size === 2 && (Clay.livre || Clay.lab || vista.solto?.())) { const [a, b] = [...dedos.values()], n = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY); vista.aproxima?.(vao / n); vao = n; return; }
    if (!d || dedos.size > 1) return; const dx = e.clientX - d.x, dy = e.clientY - d.y;
    if (d.levou) { vista.leva(e); return; }
    if (!d.girou && Math.hypot(dx, dy) < d.folga) return;
    if (!d.girou && mesa.podePegar(d.casa)) { if (vista.animando()) { vista.pula(); mesa.onSkip(); } d.levou = true; el.style.cursor = 'grabbing'; mesa.pegou(d.casa); vista.levanta(d.casa, d.e); vista.leva(e); return; }
    d.girou = true; if (Clay.livre || Clay.lab || vista.solto?.()) vista.gira?.(dx, dy, d);
  });
  const fim = e => {
    if (!dedos.delete(e.pointerId) || !d || dedos.size) return; const { levou, girou, casa } = d; el.style.cursor = '';
    if (levou) { const para = vista.leva(e); d = null; if (e.type === 'pointercancel' || para < 0 || para === casa || !mesa.soltou(casa, para)) vista.devolve(); return; }
    d = null; if (girou || e.type === 'pointercancel') return;
    if (vista.animando()) { vista.pula(); mesa.onSkip(); } const sq = vista.casa(e); if (sq >= 0) mesa.onSquare(sq);
  };
  el.addEventListener('pointerup', fim); el.addEventListener('pointercancel', fim);
}
