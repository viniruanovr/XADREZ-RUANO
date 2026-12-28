// ===== Tabuleiro 2D: jogo de botão visto de cima =====
// Leve de propósito: só elementos da página e animação do navegador, sem Three.js e sem modelos.
import { legalMoves, inCheck } from './engine.js';
import { G, Clay, cur } from './state.js';
import { imagem } from './arte2d.js';
import { som } from './sound.js';
import { ligaDedo } from './mesa.js';
import { chapado, aoTrocarTema } from './temas.js';

export const T2 = { duration: 0 };
let casas, marcas, pecas, efeitos, virado = false, assento = null, mao = null, vivas = [], tempos = [];
// tablet na mesa: o quadro inteiro gira para o lado em que o Amarelo senta, e a conta das casas continua a mesma por dentro
const div = (cl, pai) => { const e = document.createElement('div'); e.className = cl; pai?.appendChild(e); return e; };
const lugar = i => { const x = i & 7, y = i >> 3; return virado ? [7 - x, 7 - y] : [x, y]; }, poe = (e, i) => { const [x, y] = lugar(i); e.style.left = x * 12.5 + '%'; e.style.top = y * 12.5 + '%'; };

// ladrilho hidráulico chapado, nas cores do tema, com a flor só insinuada para não brigar com as peças
function ladrilho() {
  const cor = chapado(); let s = ''; for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) {
    const esc = (x + y) % 2, X = x * 40, Y = y * 40, c = esc ? cor.escura : cor.clara, f = cor.insinua[esc ? 0 : 1];
    s += `<path d="M${X} ${Y}h40v40h-40z" fill="${c}"/><path fill="${f}" d="M${X + 20} ${Y + 6}q7 7 0 14q-7-7 0-14zM${X + 20} ${Y + 34}q7-7 0-14q-7 7 0 14zM${X + 6} ${Y + 20}q7-7 14 0q-7 7-14 0zM${X + 34} ${Y + 20}q-7-7-14 0q7 7 14 0zM${X} ${Y}h8a8 8 0 0 1-8 8zM${X + 40} ${Y}h-8a8 8 0 0 0 8 8zM${X} ${Y + 40}h8a8 8 0 0 0-8-8zM${X + 40} ${Y + 40}h-8a8 8 0 0 1 8-8z"/>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" shape-rendering="geometricPrecision">${s}</svg>`;
}
function coordenadas() {
  T2.el.querySelectorAll('.coord').forEach(e => e.remove());
  // na mesa, cada jogador tem as letras e os números virados para ele
  for (const dele of assento === null ? [''] : ['', ' dele']) for (let k = 0; k < 8; k++) for (const lado of ['baixo', 'esq']) { const e = div('coord ' + lado + dele, T2.el.firstChild), n = virado ? 7 - k : k; e.textContent = lado === 'baixo' ? 'abcdefgh'[n] : 8 - n; e.style[lado === 'baixo' ? 'left' : 'top'] = 4.5 + (k + .5) * 11.375 + '%'; }
}
T2.init = el => {
  T2.el = el; const q = div('quadro', el); casas = div('casas', q); casas.innerHTML = ladrilho(); marcas = div('camada', casas); pecas = div('camada', casas); efeitos = div('camada', casas); coordenadas(); ligaDedo(casas, vista);
  aoTrocarTema(() => { casas.firstChild.outerHTML = ladrilho(); });
};
T2.portrait = imagem;
T2.setSide = b => { virado = !!b; coordenadas(); T2.render(); };
T2.assenta = a => { assento = a; if (a !== null) virado = false; T2.el.firstChild.style.rotate = a ? a * -90 + 'deg' : ''; T2.el.classList.toggle('na-mesa', a !== null); coordenadas(); T2.render(); };
T2.rumo = (h, c) => { let x = h, y = -c; for (let i = 0; i < (assento || 0); i++) [x, y] = [-y, x]; return virado ? [-x, -y] : [x, y]; };
T2.animando = () => vivas.length > 0;
T2.pula = () => { tempos.splice(0).forEach(clearTimeout); vivas.splice(0).forEach(a => a.finish()); if (efeitos) efeitos.textContent = ''; pecas?.querySelectorAll('.sai').forEach(e => e.remove()); };

const novo = (code, i, cl = '') => { const e = div('botao ' + code[1] + ' ' + cl, pecas), im = document.createElement('img'); im.src = imagem(code); im.alt = ''; im.draggable = false; e.appendChild(im); poe(e, i); e.dataset.casa = i; e.dataset.time = code[0]; return e; };
// anima e guarda, para dar para pular tudo de uma vez
function move(e, quadros, op) { const a = e.animate(quadros, { fill: 'backwards', ...op }); vivas.push(a); a.onfinish = () => { vivas = vivas.filter(x => x !== a); op.fim?.(); }; return a; }
const depois = (ms, f) => { const t = setTimeout(() => { tempos.splice(tempos.indexOf(t), 1); f(); }, ms); tempos.push(t); };
const RASTRO = { wn: '#F5C22B', bk: '#D8232F', p: '#C9743A', n: '#E0402C', b: '#2F7A45', r: '#49B8DC', q: '#EBAA3F', k: '#1F55C4' };

/* anim = [[de, para], ...] do último lance; solto = a peça foi arrastada e já está em cima da casa */
T2.render = function (anim, _, solto) {
  T2.pula(); mao = null; pecas.textContent = ''; T2.duration = 0;
  const st = cur(), m = anim && G.moves.at(-1), calmo = Clay.reduce || Clay.mode === 'competitive', els = {};
  st.bd.forEach((p, i) => { if (p) els[i] = novo(p, i); });
  if (m) {
    const passo = Math.max(Math.abs((m.from & 7) - (m.to & 7)), Math.abs((m.from >> 3) - (m.to >> 3))), ms = calmo ? 110 : Clay.mode === 'cinematic' ? 420 + passo * 45 : 260 + passo * 28, k = m.piece[1], perto = solto && !calmo;
    let hit = 0;
    for (const [de, para] of anim) {
      const e = els[para], [ax, ay] = lugar(de), [bx, by] = lugar(para), dx = (ax - bx) * 100, dy = (ay - by) * 100, dono = para === m.to; if (!e) continue; e.style.zIndex = 3;
      if (dono && solto) { hit = 0; move(e, [{ transform: `translate(${solto.x}%,${solto.y}%) scale(1.22)` }, { transform: 'scale(.93)', offset: .7 }, { transform: 'none' }], { duration: calmo ? 60 : 170, easing: 'ease-out', fim: () => { e.style.zIndex = ''; } }); continue; }
      // cada peça desliza do seu jeito: a moto faz a curva, a arara voa por cima, as outras escorregam como botão
      const alto = k === 'k' && !m.castle || dono && m.castle ? 1.28 : 1.06, meio = Math.abs(dx) > Math.abs(dy) ? [0, dy] : [dx, 0];
      const q = calmo ? [{ transform: `translate(${dx}%,${dy}%)` }, { transform: 'none' }] : k === 'n' && dono ? [{ transform: `translate(${dx}%,${dy}%)` }, { transform: `translate(${meio[0]}%,${meio[1]}%) scale(1.1) rotate(${dx > 0 ? -14 : 14}deg)`, offset: .56 }, { transform: 'scale(.95)', offset: .88 }, { transform: 'none' }]
        : [{ transform: `translate(${dx}%,${dy}%)` }, { transform: `translate(${dx * .42}%,${dy * .42}%) scale(${alto})`, offset: .45 }, { transform: 'scale(.94)', offset: .86 }, { transform: 'none' }];
      move(e, q, { duration: ms, easing: m.cap && !calmo ? 'cubic-bezier(.5,0,.6,1)' : 'cubic-bezier(.3,.1,.25,1)', fim: () => { e.style.zIndex = ''; } }); if (dono) hit = ms * (calmo ? .7 : .74);
      if (!calmo && Clay.fx && !(k === 'n' && dono)) { const r = div('rastro', efeitos), L = Math.hypot(dx, dy) / 100; r.style.cssText = `left:${(ax + .5) * 12.5}%;top:${(ay + .5) * 12.5 - 2.4}%;width:${L * 12.5}%;transform-origin:0 50%;rotate:${Math.atan2(-dy, -dx)}rad;background:linear-gradient(90deg,transparent,${RASTRO[st.bd[para]] || RASTRO[st.bd[para][1]]}99)`; move(r, [{ opacity: 1, transform: 'scaleX(0)' }, { opacity: .8, transform: 'none', offset: .6 }, { opacity: 0, transform: 'none' }], { duration: ms * 1.4, fill: 'both', fim: () => r.remove() }); }
    }
    let total = solto ? 170 : ms;
    if (m.cap) {
      // botão capturado: leva o tranco e sai voando da mesa
      const casa = m.ep ? m.to + (m.piece[0] === 'w' ? 8 : -8) : m.to, v = novo(m.cap, casa, 'sai'), [ax, ay] = lugar(m.from), [bx, by] = lugar(m.to), L = Math.hypot(bx - ax, by - ay) || 1, ux = (bx - ax) / L, uy = (by - ay) / L, s = (m.from + m.to) % 2 ? 1 : -1, dist = 330;
      v.style.zIndex = 2; const d = calmo ? 130 : 560;
      move(v, calmo ? [{ opacity: 1 }, { opacity: 0 }] : [{ transform: 'none', opacity: 1 }, { transform: `translate(${(ux - uy * s * .55) * dist}%,${(uy + ux * s * .55) * dist - 60}%) rotate(${s * 620}deg) scale(1.25)`, opacity: 1, offset: .7 }, { transform: `translate(${(ux - uy * s * .55) * dist * 1.35}%,${(uy + ux * s * .55) * dist * 1.35}%) rotate(${s * 860}deg) scale(.5)`, opacity: 0 }], { duration: d, delay: hit, easing: 'ease-out', fill: 'both', fim: () => v.remove() });
      if (!calmo && Clay.fx) for (let j = 0; j < 9; j++) { const f = div('faisca', efeitos), a = j * .7 + .3; f.style.left = (bx + .5) * 12.5 + '%'; f.style.top = (by + .5) * 12.5 + '%'; f.style.background = j % 3 ? '#FFC928' : (RASTRO[m.cap] || RASTRO[m.cap[1]]); move(f, [{ transform: 'translate(-50%,-50%) scale(1)', opacity: 1 }, { transform: `translate(${Math.cos(a) * 420 - 50}%,${Math.sin(a) * 420 - 50}%) scale(.2)`, opacity: 0 }], { duration: 380, delay: hit, easing: 'ease-out', fill: 'both', fim: () => f.remove() }); }
      total = Math.max(total, hit + d * .8);
    }
    if (Clay.mode !== 'competitive') { depois(solto ? 90 : hit || ms * .8, () => som(m.cap ? 'estala' : 'clac')); if (k === 'n' && !solto && !Clay.reduce) som('acelera'); }
    if (m.promo) {
      // o botão do caramelo vira e mostra a peça nova do outro lado
      const e = els[m.to], cao = novo(m.piece, m.to, 'sai'); cao.style.zIndex = 4; const g = calmo ? 60 : 260;
      if (!solto) e.getAnimations().forEach(a => { const w = cao.animate(a.effect.getKeyframes(), a.effect.getTiming()); vivas.push(w); w.onfinish = () => { vivas = vivas.filter(x => x !== w); }; });
      const nova = e.firstChild; nova.style.opacity = 0; move(cao.firstChild, [{ transform: 'none' }, { transform: 'scale(1.25) rotateY(90deg)' }], { duration: g, delay: total, fill: 'both', easing: 'ease-in', fim: () => cao.remove() });
      move(nova, [{ opacity: 1, transform: 'scale(1.25) rotateY(-90deg)' }, { opacity: 1, transform: 'none' }], { duration: g * 1.4, delay: total + g, fill: 'forwards', easing: 'cubic-bezier(.3,1.6,.5,1)', fim: () => { nova.getAnimations().forEach(a => a.cancel()); nova.style.opacity = ''; } }); depois(total + g, () => som('medalha')); total += g * 2.4;
    }
    T2.duration = total;
  }
  if (inCheck(st) && !calmo && m) { const r = els[st.bd.indexOf(st.turn + 'k')]; move(r.firstChild, [0, -7, 6, -5, 4, 0].map(x => ({ transform: `translateX(${x}%) rotate(${x}deg)` })), { duration: 420, delay: T2.duration * .8 }); }
  if (G.over?.win) for (const e of Object.values(els)) { const c = st.bd[e.dataset.casa]; if (c[0] !== G.over.win && c[1] === 'k') e.classList.add('caiu'); else if (c[0] === G.over.win) e.classList.add('festa'); }
  T2.renderHL();
};

T2.renderHL = function () {
  const st = cur(); marcas.textContent = ''; casas.querySelector('.seta')?.remove(); const m = (i, cl) => poe(div('marca ' + cl, marcas), i), u = G.moves.at(-1);
  if (u) { m(u.from, 'ultimo'); m(u.to, 'ultimo'); } if (inCheck(st)) m(st.bd.indexOf(st.turn + 'k'), 'xeque');
  pecas.querySelectorAll('.sel').forEach(e => e.classList.remove('sel'));
  if (G.foco >= 0) m(G.foco, 'foco');
  if (G.dica) { const [a, b] = [lugar(G.dica[0]), lugar(G.dica[1])].map(([x, y]) => [x + .5, y + .5]), L = Math.hypot(b[0] - a[0], b[1] - a[1]), s = div('seta', casas); m(G.dica[1], 'dica'); s.innerHTML = `<svg viewBox="0 0 8 8"><path transform="translate(${a}) rotate(${Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI})" d="M.1-.11H${L - .4}V-.3L${L} 0L${L - .4}.3V.11H.1z"/></svg>`; }
  if (G.sel < 0) return; m(G.sel, 'sel'); pecas.querySelector(`[data-casa="${G.sel}"]:not(.sai)`)?.classList.add('sel');
  for (const i of new Set(legalMoves(st).filter(x => x.from === G.sel).map(x => x.to))) m(i, st.bd[i] ? 'come' : 'vai');
};

// ---------- dedo e mouse ----------
// onde o dedo está dentro do quadro, de 0 a 1, já descontado o giro
function noQuadro(e) {
  const r = casas.getBoundingClientRect(); let x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
  for (let i = 0; i < (assento || 0); i++) [x, y] = [1 - y, x]; return [x, y];
}
const vista = {
  animando: T2.animando, pula: T2.pula,
  casa(e) { const [x, y] = noQuadro(e).map(v => Math.floor(v * 8)); if (x < 0 || y < 0 || x > 7 || y > 7) return -1; return virado ? (7 - y) * 8 + 7 - x : y * 8 + x; },
  levanta(i) { mao = { el: pecas.querySelector(`[data-casa="${i}"]:not(.sai)`), i, alvo: div('marca alvo', marcas) }; mao.el.classList.add('mao'); },
  // o botão cresce na mão; no toque ele se afasta um pouco do dono para o dedo não tampar
  leva(e) {
    if (!mao) return -1; const [u, v] = noQuadro(e), [x, y] = lugar(mao.i), toque = e.pointerType !== 'mouse'; mao.x = (u * 8 - x - .5) * 100; mao.y = (v * 8 - y - .5) * 100 - (!toque ? 0 : assento !== null && mao.el.dataset.time === 'b' ? -45 : 45);
    mao.el.style.transform = `translate(${mao.x}%,${mao.y}%) scale(${toque ? 1.45 : 1.22})`; const i = vista.casa(e); mao.alvo.hidden = i < 0; if (i >= 0) poe(mao.alvo, i); return i;
  },
  devolve() { if (!mao) return; const { el, alvo } = mao, de = el.style.transform; alvo.remove(); el.style.transform = ''; el.classList.remove('mao'); mao = null; move(el, [{ transform: de }, { transform: 'none' }], { duration: 150, easing: 'ease-out' }); }
};
// deslocamento da peça na mão, contado da casa onde ela foi solta
T2.solta = para => { if (!mao) return null; const [ax, ay] = lugar(mao.i), [bx, by] = lugar(para); return { x: mao.x + (ax - bx) * 100, y: mao.y + (ay - by) * 100 }; };
