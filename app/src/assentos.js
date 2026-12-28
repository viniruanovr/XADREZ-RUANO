// Tablet deitado na mesa: tabuleiro parado no meio, um jogador de cada lado, e cada um com o seu painel virado para ele.
// Assentos na tela: 0 baixo, 1 direita, 2 cima, 3 esquerda. O Vermelho senta sempre de frente para o Amarelo.
import { opp, inCheck } from './engine.js';
import { $, G, Clay, S, cur, guardaAjustes } from './state.js';
import { mesa } from './mesa.js';
import { imagem } from './arte2d.js';
import { TEAM_NAME, NOME_CURTO, capturadas, drawCoords, showStart, trocaVisao, undo } from './app.js';

export const naMesa = () => G.mode === 'dupla' && Clay.dupla === 'mesa' && Clay.aparelho === 'tablet' && !Clay.lab;
const FAIXA = 124; // menor faixa que cabe um painel, em px
const ang = () => screen.orientation?.angle ?? 0;
let base = null, antes = ''; // assento do Amarelo quando sentaram e o ângulo da tela naquela hora

// quem senta onde agora. Se a tela girar sozinha, o jogo continua no mesmo lugar da mesa de verdade
function assento() {
  const deitado = innerWidth > innerHeight, impar = deitado === (Clay.assento === 'pontas');
  if (base) { const s = (((base.s + Math.round((ang() - base.a) / 90)) % 4) + 4) % 4; if (s % 2 === +impar) return s; }
  base = { s: +impar, a: ang() }; return base.s;
}
export const sentaram = () => { base = null; };
export const giroDe = c => (assento() + (c === 'b' ? 2 : 0)) % 4 * -90;
// janelas abrem viradas para quem chamou
export const viraJanela = c => document.body.style.setProperty('--quem', (c && naMesa() ? giroDe(c) : 0) + 'deg');

// põe tabuleiro e painéis no lugar. Devolve false quando a partida não é na mesa
export function arruma() {
  const sim = naMesa(); document.body.classList.toggle('na-mesa', sim); $('pontas').hidden = !sim;
  if (!sim) { if (antes) mesa.assenta(null); antes = ''; viraJanela(); return false; }
  const W = innerWidth, H = innerHeight, C = Math.min(W, H), q = Math.min(C, Math.max(W, H) - 2 * FAIXA), sobra = (Math.max(W, H) - q) / 2, s = assento();
  document.body.style.setProperty('--tab', q + 'px');
  for (const p of $('pontas').children) {
    const eu = (s + (p.dataset.c === 'b' ? 2 : 0)) % 4, ponta = Clay.assento === 'pontas', onde = ponta ? eu : (eu + 1) % 4; // nos lados compridos, o painel fica à direita de cada um
    const [x, y] = [[W / 2, H - sobra / 2], [W - sobra / 2, H / 2], [W / 2, sobra / 2], [sobra / 2, H / 2]][onde];
    Object.assign(p.style, { left: x + 'px', top: y + 'px', width: (ponta ? C : sobra) + 'px', height: (ponta ? sobra : C) + 'px', rotate: eu * -90 + 'deg' });
  }
  const agora = [s, q / C, !!mesa.T3, Clay.visao].join(); if (agora !== antes) { antes = agora; mesa.assenta(s, q / C); } return true;
}

export function pintaPontas() {
  if (!naMesa()) return;
  const st = cur(), o = G.over && G.fimVisto ? G.over : null;
  for (const p of $('pontas').children) {
    const c = p.dataset.c, vez = !G.over && st.turn === c, { caps, frente } = capturadas(c);
    p.className = 'ponta ' + (o ? (!o.win ? 'empate' : o.win === c ? 'joga venceu' : 'perdeu') : vez ? 'joga' : '');
    p.querySelector('strong').textContent = o ? (!o.win ? 'Empate' : o.win === c ? 'Você venceu!' : 'O ' + TEAM_NAME[o.win] + ' venceu') : TEAM_NAME[c];
    p.querySelector('small').textContent = o ? (!o.win ? o.sub : o.sub.startsWith('Tempo') ? (o.win === c ? 'Acabou o tempo do outro lado' : 'Seu tempo acabou') : o.win === c ? 'Xeque-mate no lance ' + Math.ceil(G.moves.length / 2) : 'Seu rei ficou sem saída')
      : !vez ? 'Vez do ' + TEAM_NAME[opp(c)] : inCheck(st) ? 'Xeque! Proteja o rei arara' : G.moves.length ? 'Sua vez' : 'Você começa';
    p.querySelector('.caps').innerHTML = caps.map(x => `<img src="${imagem(x)}" alt="${NOME_CURTO[x[1]]}">`).join('') + (frente > 0 ? `<b>+${frente}</b>` : '');
    p.querySelector('[data-faz=desfaz]').disabled = !G.moves.length || Clay.mode === 'competitive';
    p.querySelector('[data-faz=visao] span').textContent = Clay.visao === '2d' ? 'Ver em 3D' : 'Ver em 2D';
  }
}

export function ligaPontas(novoJogo) {
  const ic = n => `<svg class="ic" aria-hidden="true"><use href="#i-${n}"/></svg>`, bt = (f, i, t) => `<button data-faz="${f}">${ic(i)}<span>${t}</span></button>`;
  $('pontas').innerHTML = ['w', 'b'].map(c => `<section class="ponta" data-c="${c}" aria-label="Lado do ${TEAM_NAME[c]}"><div><header><img class="rei" src="${imagem(c + 'k')}" alt=""><div class="fala"><strong></strong><small></small></div><b class="relogio" data-relogio="${c}"></b></header>
   <footer><div class="caps"></div><nav>${bt('denovo', 'nova', 'Jogar de novo') + bt('desfaz', 'volta', 'Desfazer') + bt('visao', 'olho', 'Ver em 2D') + bt('ajustes', 'ajuste', 'Ajustes') + bt('menu', 'casa', 'Menu')}</nav></footer></div></section>`).join('');
  const FAZ = { denovo: novoJogo, desfaz: undo, menu: () => showStart('startHome'), ajustes: () => $('settings').showModal(), visao: () => trocaVisao(Clay.visao === '2d' ? '3d' : '2d') };
  $('pontas').onclick = e => { const b = e.target.closest('button'); if (!b) return; viraJanela(b.closest('.ponta').dataset.c); FAZ[b.dataset.faz](); };
  addEventListener('resize', () => { if (arruma()) pintaPontas(); });
}

// ---------- aparelho: celular, tablet ou computador ----------
export function detecta() {
  if (!matchMedia('(pointer:coarse)').matches) return 'pc';
  return Math.min(screen.width, screen.height) >= 600 ? 'tablet' : 'celular';
}
export function usaAparelho(qual, guarda) {
  Clay.aparelho = qual; if (guarda) guardaAjustes(); mesa.T3?.qualidade(); // o motor gráfico depende do aparelho
  for (const a of ['celular', 'tablet', 'pc']) document.body.classList.toggle('ap-' + a, a === qual);
}
