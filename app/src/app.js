import { Peer } from 'peerjs';
import { abreSala } from './online.js';
import { ligaApp, app } from './aparelho.js';
import { initialState, legalMoves, applyMove, inCheck, posKey, toSAN, insufficient, bestMove, opp } from './engine.js';
import { $, G, Clay, S, cur, guardaAjustes } from './state.js';
import { TEMAS, tema, trocaTema, pintaTela } from './temas.js';
import { letreiro, logo, simbolo } from './marca.js';
import { mesa } from './mesa.js';
import { imagem } from './arte2d.js';
import { ligaTeclas } from './teclas.js';
import { sfx, tone } from './sound.js';
import { arruma, detecta, ligaPontas, naMesa, pintaPontas, sentaram, usaAparelho, viraJanela } from './assentos.js';
import { abre, aperta, desenha, limpa, registra, tira } from './historico.js';
import { abreTela, acabou, conta, esquecePartidas, guardaPartida, ligaConta, paraDeProcurar, procura, semVolta, voltaValendo } from './conta.js';
import { abreValendo, fimDe } from './valendo.js';
import * as An from './analise/analise.js';
import { comenta, pintaPainel } from './analise/tela.js';
import { boot, hud, openLab, resetClock, steps, tick } from './ui.js';

// ===== Interface do jogo =====
const TEAM_NAME = { w: 'Amarelo', b: 'Vermelho' };
const TEAM_COL = { w: '#F2C230', b: '#D3132B' };
const NOME_CURTO = { k: 'Rei', q: 'Rainha', r: 'Torre', b: 'Bispo', n: 'Cavalo', p: 'Peão' };
// quem está do outro lado: [nome, "de quem", começo de frase]
const modo = () => R ? R.p.modo : G.mode; // revendo, vale o tipo da partida que está sendo revista
const vale = () => !R && G.mode === 'online' && G.sala?.valendo ? G.sala : null; // partida valendo ranking
const rival = () => R?.d ? ['Adversário', 'do adversário', 'O adversário'] : vale() ? [vale().adversario.apelido, 'de ' + vale().adversario.apelido, vale().adversario.apelido] : R?.p.vale ? [R.p.adv, 'de ' + R.p.adv, R.p.adv] : modo() === 'cpu' ? ['Computador', 'do computador', 'O computador'] : ['Seu amigo', 'do seu amigo', 'Seu amigo'];
// 'dupla' = os dois no mesmo aparelho: joga quem está na vez, e G.human é quem está embaixo na tela
const nomeDe = c => modo() === 'dupla' ? TEAM_NAME[c] : c === G.human ? vale() ? conta.perfil?.apelido || 'Você' : 'Você' : rival()[0] + (vale() ? ' (' + vale().adversario.nota.toLocaleString('pt-BR') + ')' : '');
const rosto = c => vale() ? (c === G.human ? conta.perfil?.peca : vale().adversario.peca) || 'k' : 'k';
let avisoFim = 0, R = null; // R = partida sendo revista; com R.d, é um desafio (uma posição para resolver)
function aviso(t, botao, faz) {
  const a = $('aviso'); a.textContent = t; if (botao) { const b = a.appendChild(document.createElement('button')); b.className = 'btn amar'; b.textContent = botao; b.onclick = () => { a.hidden = true; faz(); }; }
  a.hidden = false; clearTimeout(avisoFim); avisoFim = setTimeout(() => { a.hidden = true; }, botao ? 12000 : 5000);
}
// o que o time já capturou e quantos pontos está na frente
function capturadas(c) {
  const ordem = 'qrbnp', V = { q: 9, r: 5, b: 3, n: 3, p: 1 }, vale = t => cur().bd.reduce((s, p) => s + (p && p[0] === t && V[p[1]] || 0), 0);
  return { caps: G.moves.filter(m => m.cap && m.piece[0] === c).map(m => m.cap).sort((a, b) => ordem.indexOf(a[1]) - ordem.indexOf(b[1])), frente: vale(c) - vale(opp(c)) };
}
const useSvg = (code, cls = '') => `<img src="${mesa.portrait(code)}" alt="${NOME_CURTO[code[1]]} ${TEAM_NAME[code[0]]}" class="${cls}">`;

// ---------- tabuleiro: 3D ou 2D, cada jogador vê do seu lado ----------
const drawCoords = ja => { if (!arruma()) mesa.setSide(G.flipped, ja); };
async function trocaVisao(v) {
  if (v === '3d' && Clay.visao === '2d' && !mesa.T3) $('visao3').textContent = 'Abrindo…';
  let ok = false; try { ok = await mesa.usa(v, $('stage')); } catch (e) { console.warn('3D indisponível', e); aviso('Este aparelho não abriu o 3D. O 2D continua valendo.'); }
  $('visao3').textContent = '3D'; if (!ok) return false; S.pauseUntil = Math.min(S.pauseUntil, performance.now());
  guardaAjustes(); mostraVisao(); return true;
}
function mostraVisao() {
  document.body.classList.toggle('em2d', Clay.visao === '2d'); $('visao2').setAttribute('aria-pressed', Clay.visao === '2d'); $('visao3').setAttribute('aria-pressed', Clay.visao === '3d');
  drawCoords(true); render();
}
function render(anim, solto) { mesa.render(anim, null, solto); renderSide(); }
function renderHL() { mesa.renderHL(); }

function renderSide() {
  const st = cur();
  hud(); pintaPontas();
  $('turnTok').style.background = G.over ? (G.over.win ? TEAM_COL[G.over.win] : '#C2643A') : TEAM_COL[st.turn];
  let txt, sub;
  if (G.over) { txt = G.over.title; sub = G.over.sub; }
  else {
    txt = G.mode === 'dupla' ? 'Vez do ' + TEAM_NAME[st.turn] : st.turn === G.human ? 'Sua vez' : 'Vez ' + rival()[1];
    sub = G.mode === 'online' && G.sala?.situacao() !== 'junto' ? textoSala() : inCheck(st) ? 'Xeque! Proteja o rei arara.' : G.mode === 'dupla' ? (G.moves.length ? 'Lance ' + st.full : 'O Amarelo começa') : (G.moves.length ? 'Lance ' + st.full + '. Você é o ' + TEAM_NAME[G.human] : 'O Amarelo começa. Você é o ' + TEAM_NAME[G.human]);
  }
  if (R?.d) [txt, sub] = falaDesafio(); else if (R) { txt = R.i ? G.sans.at(-1) + ' do ' + TEAM_NAME[opp(st.turn)] : 'Começo da partida'; sub = 'Lance ' + R.i + ' de ' + R.moves.length + (R.i === R.moves.length ? '. ' + R.fim : ''); const c = comenta(R, sanMelhor); if (c?.texto) sub = c.texto; pintaNota(c?.nota); pintaRevisor(); pintaAnalise(); } else pintaNota();
  if (R?.d) pintaNota({ melhor: 'melhor', serve: 'serve', nao: 'erro', mesmo: 'erro' }[R.fase]);
  $('statusTxt').textContent = txt; $('statusSub').textContent = sub;
  $('thinking').classList.toggle('on', G.thinking);
  document.body.classList.toggle('valendo', !!vale()); if (vale()) { $('valeDesiste').disabled = !!G.over; $('valeEmpate').disabled = !!G.over || !G.moves.length || G.sala.g.empate === G.human; $('valeEmpate').querySelector('span').textContent = G.sala.g.empate === G.human ? 'Oferecido' : 'Empate'; }
  $('undoBtn').disabled = Clay.mode==='competitive' || !G.moves.length || G.thinking || G.mode === 'online';
  const rb = $('roomBox');
  $('newBtn').disabled = G.mode === 'online'; rb.textContent = '';
  if (G.mode === 'online' && G.room && !vale() && !['junto', 'cheia'].includes(G.sala?.situacao())) {
    rb.innerHTML = '<button class="btn" id="roomCopy">Mandar convite</button>';
    $('roomCopy').onclick = e => convida(e.target);
  }

  // lances
  let h = '';
  for (let i = 0; i < G.sans.length; i += 2) {
    const cl = k => (k === G.sans.length - 1 ? 'cur ' : '') + (R?.j?.[k] ? 'n-' + R.j[k].nota : '');
    h += `<div class="n">${i / 2 + 1}.</div><div class="${cl(i)}">${G.sans[i]}</div><div class="${cl(i + 1)}">${G.sans[i + 1] || ''}</div>`;
  }
  const mv = $('moves'); mv.innerHTML = h; mv.scrollTop = mv.scrollHeight; mv.scrollLeft = mv.scrollWidth;
}

// ---------- jogadas ----------
function canHumanMove() {
  if (Clay.lab || G.over || G.thinking || R && R.fase !== 'joga') return false;
  if (G.mode === 'online' && (!G.sala?.amigo || G.sala.cheia)) return false; // com o amigo fora, o lance fica guardado e segue quando ele voltar
  return G.mode === 'dupla' || cur().turn === G.human;
}

function doMove(m, solto) {
  tick(); if(G.over || Clay.lab)return; S.bank.push({...S.clock});
  const st = cur(), legal = legalMoves(st);
  const san = toSAN(st, m, legal);
  const n = applyMove(st, m);
  G.states.push(n); G.moves.push(m); G.sans.push(san); G.keys.push(posKey(n));
  G.sel = -1;
  const anim = [[m.from, m.to]];
  if (m.castle === 'K') anim.push([m.to + 1, m.to - 1]);
  if (m.castle === 'Q') anim.push([m.to - 2, m.to + 1]);
  checkEnd(); if (G.over && !R) anota();
  sfx(G.over ? 'end' : inCheck(n) ? 'check' : m.cap ? 'cap' : 'move');
  if(Clay.haptic)navigator.vibrate?.(20);render(anim, solto); S.pauseUntil=performance.now()+mesa.duration;
  if (R) return confere(m);
  save();
  if (G.mode === 'online') { guardaSala(); G.sala?.manda(); }
  if (G.over) setTimeout(showEnd, mesa.duration + (G.over.win && !Clay.reduce ? 2300 : 50)); // dá tempo de ver a coroa rolar
  else { maybeCpu(); passaVez(); }
}

// dois no mesmo aparelho: quando a cena acaba, o tabuleiro vira para quem vai jogar
let viraJa = 0;
function passaVez(ja) {
  clearTimeout(viraJa); if (G.mode !== 'dupla' || Clay.dupla !== 'vira' || G.over) return;
  const vez = cur().turn, vira = () => {
    if (G.mode !== 'dupla' || G.over || cur().turn !== vez || G.human === vez) return;
    if (!ja && (mesa.animando() || G.sel >= 0 || Clay.lab || $('startModal').classList.contains('on'))) { viraJa = setTimeout(vira, 150); return; } // espera a cena, e não vira com peça na mão
    G.human = vez; G.flipped = vez === 'b'; G.foco = -1; drawCoords(ja); renderHL(); renderSide(); save();
  };
  if (ja) vira(); else viraJa = setTimeout(vira, mesa.duration + 350);
}

function checkEnd() {
  const st = cur(), legal = legalMoves(st);
  G.over = null;
  if (!legal.length) {
    if (inCheck(st)) {
      const w = opp(st.turn);
      G.over = { title: 'Xeque-mate! ' + TEAM_NAME[w] + ' venceu', sub: 'O rei arara do ' + TEAM_NAME[st.turn] + ' não tem para onde fugir.', win: w };
    } else G.over = { title: 'Empate por afogamento', sub: 'O ' + TEAM_NAME[st.turn] + ' não está em xeque, mas não tem lance.' };
  } else if (st.half >= 100) G.over = { title: 'Empate', sub: '50 lances sem captura nem movimento de peão.' };
  else if (G.keys.filter(k => k === G.keys[G.keys.length - 1]).length >= 3) G.over = { title: 'Empate', sub: 'A mesma posição se repetiu 3 vezes.' };
  else if (insufficient(st.bd)) G.over = { title: 'Empate', sub: 'Não sobrou material para dar xeque-mate.' };
}

function showEnd() {
  const o = G.over; if (!o || R) return; G.fimVisto = true; anota(); if (naMesa()) { pintaPontas(); return; } // na mesa, o resultado aparece no painel de cada um
  const dupla = G.mode === 'dupla', ganhei = dupla ? !!o.win : o.win === G.human, tempo = o.sub.startsWith('Tempo');
  $('endTitle').textContent = !o.win ? o.title === 'Partida anulada' ? 'Partida anulada' : 'Empate!' : dupla ? 'O ' + TEAM_NAME[o.win] + ' venceu!' : ganhei ? 'Você venceu!' : rival()[2] + ' venceu';
  $('endSub').textContent = !o.win ? (['Empate', 'Partida anulada'].includes(o.title) ? '' : o.title + '. ') + o.sub : o.sub.endsWith('desistiu.') ? (ganhei ? rival()[2] + ' desistiu.' : 'Você desistiu.') : tempo ? (dupla ? 'Acabou o tempo do ' + TEAM_NAME[opp(o.win)] + '.' : ganhei ? 'Acabou o tempo ' + rival()[1] + '.' : 'Seu tempo acabou.') : 'Xeque-mate no lance ' + Math.ceil(G.moves.length / 2) + '. ' + (ganhei ? 'O rei adversário não tinha para onde ir.' : 'Seu rei ficou sem saída.');
  // na foto do fim: quem venceu, com o personagem do adversário se foi ele
  $('endArt').innerHTML = !o.win ? useSvg('wk') + useSvg('bk') : ganhei ? ['n', 'k', 'q'].map(k => useSvg(o.win + k)).join('') : useSvg(o.win + 'k');
  $('endRever').hidden = G.mode === 'online' && !vale(); $('endNew').textContent = vale() ? 'Procurar outra partida' : 'Jogar de novo'; pintaPontos(); $('endModal').classList.add('on');
}

// guarda a partida terminada neste aparelho
function anota() {
  if (!G.moves.length) return; const v = vale();
  if (v && v.g.estado !== 'fim') return; // valendo, só o servidor diz que acabou
  const p = { id: v ? v.g.id : G.mode === 'online' ? G.room + '-' + G.partida : G.id, dt: Date.now(), modo: G.mode, lado: G.human, nivel: G.level, win: G.over.win || null, fim: G.over.title, ajuda: G.ajuda, n: G.moves.length, mv: aperta(lista()), ...(v ? { vale: true, adv: v.adversario.apelido } : {}) };
  registra(p); guardaPartida(p);
}

// ---------- rever uma partida guardada, lance a lance ----------
function podeRever() {
  if (G.mode === 'online' && G.sala && !G.over) { aviso('Termine a partida online antes.'); return false; }
  if (R) An.para(); clearTimeout(R?.t); save(); saiSala(); S.cpuToken++; clearTimeout(viraJa); G.thinking = false; G.dica = null; return true;
}
function revisa(p) {
  if (!podeRever()) return;
  R = { p, i: 0, fim: p.fim }; G.mode = 'rever'; G.human = p.modo === 'dupla' ? 'w' : p.lado; G.flipped = G.human === 'b'; G.foco = -1; resetClock(); S.clock = { w: 0, b: 0 };
  refaz(abre(p.mv)); Object.assign(R, { states: G.states, moves: G.moves, sans: G.sans, keys: G.keys, over: G.over || { title: p.fim, sub: '', win: p.win } });
  const a = An.guardada(p.mv); if (a) { R.a = a; R.j = An.julga(a, abre(p.mv)); }
  document.body.classList.add('revendo'); $('endModal').classList.remove('on'); fechaMenu(); vaiPara(0);
}
function vaiPara(i, anima) {
  if (!R || i < 0 || i > R.moves.length) return; R.i = i; G.dica = i && ['feio', 'erro', 'vacilo'].includes(R.j?.[i - 1].nota) ? R.a.melhor[i - 1] : null;
  Object.assign(G, { states: R.states.slice(0, i + 1), moves: R.moves.slice(0, i), sans: R.sans.slice(0, i), keys: R.keys.slice(0, i + 1), over: i === R.moves.length ? R.over : null, sel: -1 });
  render(anima ? steps(G.moves.at(-1)) : undefined);
}
function toca(sim) {
  clearTimeout(R?.t); if (!R) return; R.toca = sim; pintaRevisor(); if (!sim) return;
  if (R.i === R.moves.length) vaiPara(0);
  const passo = () => { if (!R?.toca) return; if (R.i >= R.moves.length) return toca(false); vaiPara(R.i + 1, true); R.t = setTimeout(passo, mesa.duration + 450); }; R.t = setTimeout(passo, 300);
}
function pintaRevisor() {
  $('rvTras').disabled = $('rvInicio').disabled = !R.i; $('rvFrente').disabled = $('rvFim').disabled = R.i === R.moves.length;
  $('rvToca').querySelector('use').setAttribute('href', R.toca ? '#i-pausa' : '#i-toca'); $('rvToca').querySelector('span').textContent = R.toca ? 'Pausar' : 'Tocar';
}
// volta à partida que estava em andamento
function saiRevisao() {
  if (!R) return; clearTimeout(R.t); An.para(); R = null; G.dica = null; G.thinking = false; document.body.classList.remove('revendo', 'desafiando'); $('promoModal').classList.remove('on');
  Object.assign(G, { mode: 'cpu', states: [initialState()], moves: [], sans: [], over: null, sel: -1 }); load(); drawCoords(true); render();
}
$('rvInicio').onclick = () => { toca(false); vaiPara(0); }; $('rvFim').onclick = () => { toca(false); vaiPara(R.moves.length); };
$('rvTras').onclick = () => { toca(false); vaiPara(R.i - 1); }; $('rvFrente').onclick = () => { toca(false); vaiPara(R.i + 1, true); };
$('rvToca').onclick = () => toca(!R.toca); $('rvSai').onclick = () => showStart('startHist');
// ---------- análise: onde cada um errou (contas em analise/analise.js, painel em analise/tela.js) ----------
const LANCE = ([f, t, p]) => x => x.from === f && x.to === t && (x.promo || '') === (p || '');
const sanDe = (st, l) => { const legal = legalMoves(st), m = legal.find(LANCE(l)); return m ? toSAN(st, m, legal) : ''; };
const sanMelhor = i => sanDe(R.states[i], R.a.melhor[i]);
const ladosDaqui = p => p.modo === 'dupla' ? ['w', 'b'] : [p.lado]; // de quem são os erros que interessam
function pintaNota(n) { const e = $('nota'); e.hidden = !An.NOME[n]; e.className = n || ''; e.textContent = An.NOME[n] || ''; }
function pintaAnalise() {
  const l = ladosDaqui(R.p), c = l[0];
  pintaPainel(R, { lados: l, nomes: [nomeDe(c), nomeDe(opp(c))], analisar, ir: i => { toca(false); vaiPara(i, i === R.i + 1); } });
}
async function analisar() {
  const r = R; if (!r || r.a || r.an >= 0) return; r.an = 0; r.falha = false; pintaAnalise();
  try {
    const mv = abre(r.p.mv), a = await An.analisa(mv, { empate: !r.p.win, aoAndar: p => { r.an = p; if (R === r) pintaAnalise(); } });
    An.guarda(r.p.mv, a); const novos = An.criaDesafios(r.p.mv, a, ladosDaqui(r.p));
    if (R !== r) return; r.a = a; r.j = An.julga(a, mv); toca(false); vaiPara(r.i);
    if (novos) aviso(novos === 1 ? 'Um erro seu virou desafio.' : novos + ' erros seus viraram desafios.', 'Resolver', () => desafia());
  } catch (e) { r.an = -1; r.falha = true; if (R === r) { console.warn('análise', e); pintaAnalise(); } }
}

// ---------- desafios: a posição antes do erro, para achar o lance certo ----------
function desafia(d = An.proximo()) {
  if (!d) return showStart('startDesafio'); if (!podeRever()) return;
  R = { d, p: { modo: 'desafio', lado: d.lado }, fase: 'joga', errou: false }; G.mode = 'rever'; G.human = d.lado; G.flipped = d.lado === 'b'; G.foco = -1; resetClock(); S.clock = { w: 0, b: 0 };
  document.body.classList.remove('revendo'); document.body.classList.add('desafiando'); $('endModal').classList.remove('on'); $('aviso').hidden = true; montaDesafio(); fechaMenu(); render();
}
function montaDesafio() { refaz(abre(R.d.mv)); G.over = null; }
async function confere(m) {
  const r = R, mostra = mesa.duration; r.fase = 'pensa'; r.san = G.sans.at(-1); G.thinking = true; renderSide(); let v;
  try { v = await An.resolve(r.d, m); } catch (e) { if (R !== r) return; console.warn('desafio', e); v = 'nao'; } // sem motor, só o melhor lance vale
  if (R !== r) return; G.thinking = false; r.fase = v; const ok = v === 'melhor' || v === 'serve';
  if (ok) { An.marca(r.d, !r.errou); r.feito = true; sfx('end'); } else r.errou = true;
  renderSide(); if (!ok) r.t = setTimeout(() => { if (R !== r || r.fase !== v) return; r.fase = 'joga'; montaDesafio(); render(); }, Math.max(1500, mostra + 900));
}
function falaDesafio() {
  const d = R.d, bom = () => sanDe(R.fase === 'resposta' ? cur() : G.states.at(-2), d.melhor), time = 'Você é o ' + TEAM_NAME[d.lado] + '. ';
  $('dfResposta').disabled = !!R.feito || R.fase !== 'joga'; $('dfProximo').disabled = R.fase === 'pensa'; $('dfProximo').classList.toggle('pronto', !!R.feito || R.fase === 'resposta');
  return { joga: ['Ache o melhor lance', R.errou ? 'Tente outro lance.' : time + 'Na partida foi ' + sanDe(cur(), d.feito) + '.'], pensa: ['Conferindo ' + R.san, ''], melhor: ['Isso, ' + R.san + '!', R.errou ? 'Este desafio volta depois, para fixar.' : 'Desafio resolvido.'],
    serve: [R.san + ' também resolve!', 'O melhor era ' + bom() + '.'], nao: [R.san + ' não é o melhor', 'Tem coisa melhor aqui.'], mesmo: [R.san + ' foi o erro da partida', 'Procure outro.'], resposta: ['O melhor era ' + bom(), 'Este desafio volta depois, para fixar.'] }[R.fase];
}
$('dfResposta').onclick = () => { if (R?.fase !== 'joga') return; R.fase = 'resposta'; R.errou = true; G.sel = -1; An.marca(R.d, false); G.dica = R.d.melhor; render(); };
$('dfProximo').onclick = () => { if (!R?.d) return; if (!R.feito && R.fase !== 'resposta') An.marca(R.d, false); desafia(); };
$('dfSai').onclick = () => showStart('startDesafio'); $('goDesafio').onclick = () => showStart('startDesafio'); $('dfComeca').onclick = () => An.proximo() ? desafia() : showStart('startHist');
function pintaDesafios() {
  const l = An.desafios(), falta = l.filter(d => !d.ok).length;
  $('dfConta').innerHTML = !l.length ? '<p class="vazio">Em Minhas partidas, abra uma partida e toque em Ver onde errei. Cada erro seu vira um desafio aqui.</p>' : `<div><b>${falta}</b><small>para resolver</small></div><div><b>${l.length - falta}</b><small>${l.length - falta === 1 ? 'resolvido' : 'resolvidos'}</small></div>`;
  $('dfComeca').textContent = falta ? 'Começar' : 'Ver minhas partidas';
}
$('goHist').onclick = () => showStart('startHist');
$('endRever').onclick = () => { const p = { modo: G.mode, lado: G.human, win: G.over.win || null, fim: G.over.title, mv: aperta(lista()) }; revisa(p); };
let certeza = 0;
$('histLimpa').onclick = e => { const b = e.currentTarget; if (Date.now() - certeza < 4000) { limpa(); An.esquece(); esquecePartidas(); certeza = 0; pintaHist(); } else { certeza = Date.now(); b.textContent = 'Tocar de novo para apagar tudo'; setTimeout(() => { b.textContent = 'Apagar histórico'; }, 4000); } };
function pintaHist() { desenha($('placar'), $('histLista'), imagem, revisa); $('histLimpa').textContent = 'Apagar histórico'; $('histLimpa').hidden = $('placar').hidden; }

function tryMove(from, to) {
  const ms = legalMoves(cur()).filter(m => m.from === from && m.to === to);
  if (!ms.length) return false;
  if (ms.length > 1 && ms[0].promo) { askPromo(ms); return true; }
  doMove(ms[0]);
  return true;
}

function askPromo(ms) {
  const col = cur().turn; viraJanela(col);
  $('promoGrid').innerHTML = ['q', 'r', 'b', 'n'].map(k => `<button data-k="${k}">${useSvg(col + k)}<span>${NOME_CURTO[k]}</span></button>`).join('');
  $('promoModal').classList.add('on');
  $('promoGrid').onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    $('promoModal').classList.remove('on');
    doMove(ms.find(m => m.promo === b.dataset.k));
  };
}

// ---------- computador (Web Worker, com plano B síncrono) ----------
let worker = null;
try {
  worker = new Worker(new URL('./engine.worker.js', import.meta.url), { type: 'module' });
} catch (e) { worker = null; }

function maybeCpu() {
  if (G.mode !== 'cpu' || G.over || cur().turn === G.human) return;
  G.thinking = true; renderSide();
  const token = ++S.cpuToken, st = cur(), t0 = performance.now();
  const finish = m => {
    if (token !== S.cpuToken) return;
    const joga = () => {
      if (token !== S.cpuToken) return;
      // espera a cena acabar; se o jogador pulou a cena, joga logo
      if (!mesa.pronta || performance.now() < Math.max(S.pauseUntil + 100, t0 + 450)) { setTimeout(joga, 50); return; }
      G.thinking = false;
      const real = legalMoves(cur()).find(x => x.from === m.from && x.to === m.to && (x.promo || null) === (m.promo || null));
      if (real) doMove(real); else renderSide();
    };
    joga();
  };
  if (worker) { worker.onmessage = e => finish(e.data); worker.onerror = () => { worker = null; finish(bestMove(st, G.level)); }; worker.postMessage({ st, level: G.level }); }
  else setTimeout(() => finish(bestMove(st, G.level)), 30);
}

// ---------- toque e arrasto no tabuleiro ----------
mesa.onSquare = sq => {
  if (!canHumanMove()) return;
  const p = cur().bd[sq];
  if (G.sel >= 0 && G.sel !== sq && !(p && p[0] === cur().turn)) {
    if (tryMove(G.sel, sq)) return;
    G.sel = -1; renderHL(); return;
  }
  if (p && p[0] === cur().turn) { G.sel = G.sel === sq ? -1 : sq;
    if(G.sel>=0)tone(({n:[820,1090],p:[514,349],b:[587],q:[98],r:[755],k:[984,790]})[p[1]],.055,'sine'); renderHL(); }
  else { G.sel = -1; renderHL(); }
};

mesa.podePegar = sq => sq >= 0 && canHumanMove() && cur().bd[sq]?.[0] === cur().turn;
mesa.pegou = sq => { G.sel = sq; renderHL(); };
// devolve true se virou lance; a promoção volta a peça para a casa e pergunta antes
mesa.soltou = (de, para) => {
  const ms = canHumanMove() ? legalMoves(cur()).filter(m => m.from === de && m.to === para) : [];
  if (!ms.length) return false;
  if (ms[0].promo) { askPromo(ms); return false; }
  doMove(ms[0], mesa.solta(para)); return true;
};

// tocar no tabuleiro durante uma cena pula a cena
mesa.onSkip = () => { S.pauseUntil = Math.min(S.pauseUntil, performance.now()); };

// ---------- controles ----------
function newGame() {
  resetClock(); G.id = Date.now(); G.ajuda = false;
  S.cpuToken++; G.thinking = false;
  G.states = [initialState()]; G.moves = []; G.sans = []; G.keys = [posKey(G.states[0])];
  G.sel = G.foco = -1; G.over = null; G.fimVisto = false;
  $('endModal').classList.remove('on'); $('promoModal').classList.remove('on');
  clearTimeout(viraJa); if (G.mode === 'dupla') G.human = 'w'; if (G.mode !== 'online') G.flipped = G.human === 'b';
  drawCoords(); render(); save();
  if (G.mode !== 'online' && Clay.visao === '3d' && mesa.T3 && !naMesa()) S.pauseUntil = performance.now() + mesa.T3.abertura();
  maybeCpu();
}
function undo() {
  if (!G.moves.length || R || G.mode==='online' || Clay.mode==='competitive' || Clay.lab || $('promoModal').classList.contains('on')) return;
  S.cpuToken++; G.thinking = false; if (G.over) tira(G.id); if (G.mode === 'cpu') G.ajuda = true;
  let n = 1;
  if (G.mode === 'cpu') { n = cur().turn === G.human ? 2 : 1; if (G.moves.length < n) n = G.moves.length; }
  for (let i = 0; i < n; i++) { S.clock=S.bank.pop()||S.clock; G.states.pop(); G.moves.pop(); G.sans.pop(); G.keys.pop(); }
  G.sel = -1; G.over = null; G.fimVisto = false; $('endModal').classList.remove('on');
  render(); passaVez(true); save(); maybeCpu();
}
$('newBtn').onclick = () => showStart(G.mode === 'dupla' ? 'startDupla' : 'startSolo'); // escolhe de novo; a partida atual só some ao tocar em Começar
$('endMenu').onclick = () => { $('endModal').classList.remove('on'); showStart('startHome'); };
$('endNew').onclick = () => {
  if (vale()) { $('endModal').classList.remove('on'); showStart('startRank'); procura(); return; }
  if (G.mode !== 'online') return newGame();
  if (!G.over) return $('endModal').classList.remove('on'); // o amigo já começou a próxima
  G.partida++; newGame(); guardaSala(); G.sala?.manda();
};
$('endClose').onclick = () => $('endModal').classList.remove('on');
$('undoBtn').onclick = undo;
$('flipBtn').onclick = () => { G.flipped = !G.flipped; drawCoords(); renderHL(); save(); };
$('giraE').onclick = () => mesa.T3.gira(-1); $('giraD').onclick = () => mesa.T3.gira(1); $('centra').onclick = () => { mesa.T3.resetView(); drawCoords(); };
$('visao2').onclick = () => trocaVisao('2d'); $('visao3').onclick = () => trocaVisao('3d');
$('sndBtn').onclick = $('som').onchange = () => { G.sound = !G.sound; pintaSom(); guardaAjustes(); };
$('goSolo').onclick = () => showStart('startSolo');
$('goMulti').onclick = () => showStart('startMulti');
document.querySelectorAll('[data-back]').forEach(b => b.onclick = () => showStart(b.dataset.back || 'startHome'));
$('goDupla').onclick = () => showStart('startDupla');
$('duplaGo').onclick = () => { saiSala(); G.mode = 'dupla'; Clay.dupla = $('dupla').value; Clay.assento = $('assento').value; guardaAjustes(); sentaram(); fechaMenu(); newGame(); };
$('dupla').onchange = () => { $('ondeSenta').hidden = $('dupla').value !== 'mesa'; };
$('soloGo').onclick = () => {
  saiSala();
  G.mode = 'cpu'; G.human = $('sideSel').value; G.level = +$('lvlSel').value; G.flipped = G.human === 'b';
  fechaMenu(); newGame();
};
$('mp1Go').onclick = () => hostGame();
$('mp2Go').onclick = () => joinGame(parseCode($('mp2Code').value));
ligaTeclas(); ligaPontas(() => newGame());
function pintaSom() { $('som').checked = G.sound; $('sndBtn').querySelector('use').setAttribute('href', G.sound ? '#i-som' : '#i-mudo'); $('sndBtn').querySelector('span').textContent = G.sound ? 'Som' : 'Sem som'; }
function syncControls() {
  if (G.mode === 'cpu') $('sideSel').value = G.human; $('dupla').value = Clay.dupla; $('assento').value = Clay.assento; $('dupla').onchange(); $('lvlSel').value = G.level; pintaSom();
  document.querySelectorAll('[data-para]').forEach(g => g.pinta());
}

// ---------- salvar / continuar ----------
function save() {
  try {
    if (G.mode === 'online' || R) return; localStorage.setItem('xadrezClay', JSON.stringify({
      clock:S.clock,bank:S.bank,limit:$('limit').value,mv: G.moves.map(m => [m.from, m.to, m.promo || '']), mode: G.mode, human: G.human, level: G.level, flipped: G.flipped, id: G.id, ajuda: G.ajuda
    }));
  } catch (e) { }
}
function load() {
  G.keys = [posKey(G.states[0])];
  try {
    const d = JSON.parse(localStorage.getItem('xadrezClay') || localStorage.getItem('xadrezBR') || 'null'); if (!d || !['cpu', 'dupla'].includes(d.mode)) return;
    if(d.clock){S.clock=d.clock;S.bank=d.bank||[];$('limit').value=d.limit;}
    Object.assign(G, { mode: d.mode, human: d.human, level: d.level, flipped: d.flipped, id: d.id || Date.now(), ajuda: !!d.ajuda });
    for (const [f, t, pr] of d.mv) {
      const st = cur(), legal = legalMoves(st);
      const m = legal.find(x => x.from === f && x.to === t && (x.promo || '') === pr); if (!m) break;
      const n = applyMove(st, m);
      G.sans.push(toSAN(st, m, legal)); G.states.push(n); G.moves.push(m); G.keys.push(posKey(n));
    }
    checkEnd();
  } catch (e) { }
}

// ---------- legenda ----------
function legend() {
  const info = [['p', 'Caramelo', 'É o peão. Anda uma casa para a frente, ou duas na saída, e captura na diagonal.'], ['n', 'Motoboy', 'É o cavalo. Anda em L e é o único que passa por cima dos outros.'],
    ['b', 'Espada-de-são-jorge', 'É o bispo. Anda na diagonal, quantas casas quiser.'], ['r', 'Filtro de barro', 'É a torre. Anda em linha reta, quantas casas quiser.'],
    ['q', 'Onça-pintada', 'É a rainha. Anda para qualquer lado, quantas casas quiser.'], ['k', 'Arara-azul', 'É o rei. Anda uma casa para qualquer lado. Quem deixa o rei sem saída perde.']];
  $('legend').innerHTML = info.map(([k, a, b]) => `<figure><img src="${imagem('w' + k)}" alt=""><b>${a}</b><small>${b}</small></figure>`).join('');
  // figurinhas dos menus; "p", "n" e "q" são os adversários
  document.querySelectorAll('[data-peca]').forEach(i => { const p = i.dataset.peca; i.src = imagem(p.length > 1 ? p : 'b' + p); });
  // as peças na capa, pousadas em zigue-zague em cima do nome
  $('time').innerHTML = [['wp', 9, 66], ['wn', 25, 36], ['wk', 42, 62], ['bq', 59, 34], ['br', 75, 62], ['bb', 91, 36]].map(([c, x, y], i) => `<img src="${imagem(c)}" alt="" style="left:${x}%;top:${y}%;animation-delay:${i * 70}ms">`).join('');
}


// ---------- entrada: em que aparelho a pessoa vai jogar ----------
const NOME_AP = { celular: 'celular', tablet: 'tablet', pc: 'computador' };
function aparelhos(seu) {
  const pinta = () => {
    document.querySelectorAll('.aparelho').forEach(b => { b.classList.toggle('certo', b.dataset.ap === Clay.aparelho); b.querySelector('em').hidden = b.dataset.ap !== seu; });
    $('trocaAp').innerHTML = `<span>Jogando no ${NOME_AP[Clay.aparelho]}. <u>Trocar</u></span>`;
    $('goSolo').classList.toggle('terra', Clay.aparelho !== 'tablet'); // no tablet o principal é jogar em dois na mesa
  };
  $('escolheAp').onclick = e => { const b = e.target.closest('.aparelho'); if (!b) return; usaAparelho(b.dataset.ap, true); pinta(); showStart('startHome'); };
  $('trocaAp').onclick = () => showStart('startAparelho'); pinta();
}

// ---------- lugares (temas) ----------
function lugares() {
  document.querySelectorAll('[data-logo]').forEach(e => { e.innerHTML = e.dataset.logo === 'letreiro' ? letreiro : logo; });
  $('lugares').innerHTML = Object.entries(TEMAS).map(([id, t]) => `<button type="button" role="radio" class="lugar" data-tema="${id}"><img src="${import.meta.env.BASE_URL + t.foto}" alt="" loading="lazy"><i>${simbolo(t.marca)}</i><span><b>${t.nome}</b><small>${t.diz}</small></span></button>`).join('');
  const pinta = () => { const t = tema(); document.querySelectorAll('.lugar').forEach(b => b.setAttribute('aria-checked', TEMAS[b.dataset.tema] === t)); $('goLugar').innerHTML = `<img src="${import.meta.env.BASE_URL + t.foto}" alt=""><span><small>Onde vai ser hoje?</small>${t.nome}</span><em>Trocar</em>`; };
  $('lugares').onclick = e => { const b = e.target.closest('.lugar'); if (!b) return; trocaTema(b.dataset.tema); pinta(); $('ondeJogar').close(); };
  $('goLugar').hidden = $('ajLugar').hidden = Object.keys(TEMAS).length < 2; // com um lugar só, não há o que escolher
  $('goLugar').onclick = $('ajLugar').onclick = () => { $('settings').close(); $('ondeJogar').showModal(); }; pinta();
}

// ---------- menu inicial ----------
function showStart(view) {
  if (Clay.lab) return; saiRevisao(); viraJanela(); $('aviso').hidden = true; if (view === 'startHist') pintaHist(); if (view === 'startDesafio') pintaDesafios(); $('startModal').classList.add('on'); $('loading').hidden = true; if (mesa.T3) mesa.T3.coberta = true; voltaBotao(); syncControls(); $('startModal').scrollTop = 0;
  for (const id of ['startAparelho', 'startHome', 'startSolo', 'startMulti', 'startDupla', 'startHist', 'startDesafio', 'startRank', 'startConta']) $(id).style.display = id === view ? '' : 'none';
  abreTela(view); if (!['startRank', 'startConta'].includes(view)) paraDeProcurar();
}

// sai do menu para o tabuleiro; se as peças ainda estão chegando, mostra quanto falta
function fechaMenu() { $('startModal').classList.remove('on'); if (mesa.T3) mesa.T3.coberta = false; $('loading').hidden = mesa.pronta; drawCoords(true); }

// ---------- multiplayer por link (online.js cuida da conexão) ----------
// VITE_PEER e VITE_RELES trocam os servidores públicos por próprios (JSON)
const env = import.meta.env;
const PEER_OPTS = env.VITE_PEER ? JSON.parse(env.VITE_PEER) : { config: { iceServers: [{ urls: ['stun:stun.l.google.com:19302', 'stun:stun.cloudflare.com:3478'] }] } };
const RELES = env.VITE_RELES ? JSON.parse(env.VITE_RELES) : ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt'];
const LETRAS = 'abcdefghjkmnpqrstuvwxyz23456789'; // sem 0/o, 1/l/i
const sorteia = n => [...crypto.getRandomValues(new Uint8Array(n))].map(x => LETRAS[x % LETRAS.length]).join('');
const linkFor = code => location.href.split(/[?#]/)[0] + '?sala=' + code;
function parseCode(t) {
  t = (t || '').trim();
  const m = t.match(/sala=([a-z0-9]+)/i);
  return (m ? m[1] : t.replace(/[^a-z0-9]/gi, '')).toLowerCase();
}
const lista = () => G.moves.map(m => [m.from, m.to, m.promo || '']);
// manda o convite: no tablet e no celular abre a lista de apps (WhatsApp e outros); no PC copia
async function convida(btn, url = linkFor(G.room)) {
  const diz = t => { const a = btn.textContent; btn.textContent = t; setTimeout(() => { if (btn.isConnected) btn.textContent = a; }, 1800); };
  if (app) { app.manda('Bora jogar um xadrezinho? ' + url); return; }
  if (navigator.share && matchMedia('(pointer: coarse)').matches) { try { await navigator.share({ title: 'Xadrezim', text: 'Bora jogar um xadrezinho?', url }); return; } catch (e) { if (e.name === 'AbortError') return; } }
  try { await navigator.clipboard.writeText(url); diz('Copiado!'); } catch (e) { prompt('Copie o link da sala:', url); }
}
function salaSalva() {
  try { const d = JSON.parse(localStorage.getItem('xadrezSala')); return d && Date.now() - d.dt < 3 * 864e5 ? d : null; } catch (e) { return null; }
}
function guardaSala() {
  if (G.mode !== 'online' || !G.sala || G.sala.segunda || G.sala.valendo) return;
  try { localStorage.setItem('xadrezSala', JSON.stringify({ codigo: G.room, papel: G.human, eu: G.sala.eu, amigo: G.sala.amigo, j: G.partida, mv: lista(), fim: !!G.over, dt: Date.now() })); } catch (e) { }
}
function saiSala() { G.sala?.fecha(); G.sala?.solta?.(); G.sala = null; G.room = null; }
// papel 'w' cria, 'b' entra; de = sala guardada neste aparelho, para voltar à partida
function entraSala(codigo, papel, de = null, segunda = false) {
  saiSala();
  G.mode = 'online'; G.human = papel; G.flipped = papel === 'b'; G.room = codigo; G.partida = de ? de.j : papel === 'w' ? 1 : 0;
  newGame();
  if (de?.mv.length) refaz(de.mv);
  const eu = de?.eu || sorteia(10);
  G.sala = abreSala({
    codigo, papel, eu, amigo: de?.amigo || null, Peer, peerOpts: PEER_OPTS, reles: RELES,
    partida: () => ({ j: G.partida, mv: lista() }), aoReceber: applyRemote, aoMudar: mudaSala
  });
  G.sala.eu = eu; G.sala.segunda = segunda; // segunda aba do mesmo navegador: não mexe na partida guardada pela primeira
  const esta = G.sala;
  if (!segunda) navigator.locks?.request('xadrezim-' + codigo, { ifAvailable: true }, l => l && G.sala === esta && new Promise(ok => { esta.solta = ok; }));
  drawCoords(); render(); mudaSala();
}
const SITUACAO = {
  ligando: 'Ligando a sala…', semrede: 'Sem conexão com a internet. Continuo tentando.', cheia: 'Esta sala já tem dois jogadores.',
  junto: 'Seu amigo está na sala.', ausente: 'Seu amigo saiu ou caiu. A partida está guardada e continua quando ele voltar.'
};
const textoSala = () => { const s = G.sala?.situacao(); return SITUACAO[s] || (G.human === 'w' ? 'Aguardando seu amigo entrar…' : 'Procurando a sala. Seu amigo precisa estar com o jogo aberto.'); };
function mudaSala() {
  if (!G.sala || G.sala.valendo) return;
  guardaSala();
  const s = G.sala.situacao(), box = $(G.human === 'w' ? 'mp1Box' : 'mp2Box');
  if (G.sala.amigo && s !== 'cheia') { if (!G.sala.entrou) { G.sala.entrou = true; fechaMenu(); box.textContent = ''; } }
  else if (G.human === 'w') {
    if (!$('mp1Link')) {
      box.innerHTML = 'Mande este link para o seu amigo:<br><input readonly id="mp1Link" style="width:100%;margin:6px 0"><div class="row"><button class="btn amar" id="mp1Copy">Mandar convite</button><span id="mp1Diz"></span></div>';
      $('mp1Copy').onclick = e => convida(e.target);
    }
    $('mp1Link').value = linkFor(G.room); $('mp1Diz').textContent = textoSala();
  } else box.textContent = textoSala();
  renderSide();
}
// monta a partida a partir da lista de lances; devolve false se algum lance não vale
function refaz(list) {
  const N = { states: [initialState()], moves: [], sans: [], keys: [] }; N.keys.push(posKey(N.states[0]));
  for (const [f, t, pr] of list) {
    const st = N.states.at(-1), legal = legalMoves(st);
    const m = legal.find(x => x.from === f && x.to === t && (x.promo || '') === pr); if (!m) return false;
    const n = applyMove(st, m);
    N.sans.push(toSAN(st, m, legal)); N.states.push(n); N.moves.push(m); N.keys.push(posKey(n));
  }
  Object.assign(G, N); G.sel = -1; checkEnd(); if (vale()) G.over = fimDe(G.sala.g, TEAM_NAME) || G.over; return true;
}
function applyRemote({ j, mv }) {
  if (G.mode !== 'online') return;
  const nova = j !== G.partida, um = mv.length === G.moves.length + 1;
  if (!refaz(mv)) return;
  G.partida = j; S.cpuToken++; G.thinking = false;
  $('endModal').classList.remove('on'); $('promoModal').classList.remove('on');
  guardaSala();
  render(!nova && um ? steps(G.moves.at(-1)) : undefined);
  if (um && !nova) sfx(G.over ? 'end' : inCheck(cur()) ? 'check' : G.moves.at(-1).cap ? 'cap' : 'move');
  if (G.over) { anota(); const p = G.partida; setTimeout(() => { if (G.mode === 'online' && G.partida === p) showEnd(); }, um ? mesa.duration + (G.over.win && !Clay.reduce ? 2300 : 50) : 50); } // dá tempo de ver a coroa rolar
}
// ---------- partida valendo ranking (valendo.js fala com o servidor) ----------
function jogaValendo({ nuvem, eu, adversario, resposta }) {
  saiSala(); semVolta(); let oferta = null, feito = false; const g = resposta.partida;
  G.mode = 'online'; G.human = g.brancas === eu ? 'w' : 'b'; G.flipped = G.human === 'b'; G.room = g.id; G.partida = 1;
  G.sala = abreValendo({
    nuvem, eu, adversario, resposta, locais: lista, aoReceber: mv => applyRemote({ j: G.partida, mv }),
    aoMudar() {
      const v = vale(); if (!v) return; const f = fimDe(v.g, TEAM_NAME);
      if (v.g.empate && v.g.empate !== G.human && oferta !== v.g.n) { oferta = v.g.n; aviso(adversario.apelido + ' ofereceu empate.', 'Aceitar', () => vale()?.empate()); }
      if (f && !feito && G.moves.length === v.g.n) { feito = true; const ja = !!G.over; G.over = f; $('promoModal').classList.remove('on'); render(); anota(); if (!ja) { sfx('end'); showEnd(); } pintaPontos(); acabou(); }
      else renderSide();
    }
  });
  const v = G.sala; newGame(); if (g.n) refaz(abre(g.lances)); fechaMenu(); drawCoords(true); render(); aviso('Valendo contra ' + adversario.apelido + '. Você é o ' + TEAM_NAME[G.human] + '.'); return v;
}
// no fim da partida valendo: quantos pontos ganhou ou perdeu
function pintaPontos() {
  const v = vale(), g = v?.g, d = g && (G.human === 'w' ? g.muda_w : g.muda_b), e = $('endPontos'); e.hidden = !v || g.estado !== 'fim' || g.motivo === 'anulada'; if (e.hidden) return;
  e.className = !g.vale ? '' : d > 0 ? 'subiu' : d < 0 ? 'desceu' : ''; e.textContent = !g.vale ? 'Vocês já jogaram 3 vezes valendo hoje. Esta não mudou o ranking.' : (d > 0 ? '+' : d < 0 ? '−' : '') + Math.abs(d) + (Math.abs(d) === 1 ? ' ponto no ranking' : ' pontos no ranking');
}
let querSair = 0;
$('valeDesiste').onclick = () => { if (Date.now() - querSair < 4000) { querSair = 0; $('aviso').hidden = true; vale()?.desiste(); } else { querSair = Date.now(); aviso('Desistir conta como derrota. Toque de novo em Desistir para confirmar.'); } };
$('valeEmpate').onclick = () => { const v = vale(); if (!v) return; aviso(v.g.empate && v.g.empate !== G.human ? 'Empate aceito.' : 'Empate oferecido. ' + v.adversario.apelido + ' decide.'); v.empate(); };
$('voltaVale').onclick = () => voltaValendo();

function voltaBotao() {
  $('resume').hidden = G.mode !== 'online' ? !G.moves.length || !!G.over || G.mode === 'dupla' && Clay.aparelho !== 'tablet' : !G.sala?.amigo || vale()?.g.estado === 'fim';
  $('resume').textContent = vale() ? 'Voltar à partida valendo' : G.mode === 'dupla' ? 'Continuar a partida de dois' : G.mode === 'cpu' ? 'Continuar contra ' + rival()[2].replace(/^./, l => l.toLowerCase()) : 'Voltar à sala';
  const d = salaSalva(), b = $('voltaSala'); b.hidden = !d || d.fim || !d.amigo || (G.mode === 'online' && G.sala);
  if (!b.hidden) b.textContent = 'Voltar à partida online (' + d.mv.length + (d.mv.length === 1 ? ' lance)' : ' lances)');
}
$('voltaSala').onclick = () => { const d = salaSalva(); if (d) { showStart('startMulti'); entraSala(d.codigo, d.papel, d); } };
const hostGame = () => entraSala(sorteia(6), 'w');
async function joinGame(code) {
  if (!code) { $('mp2Box').textContent = 'Cole o link ou o código da sala.'; return; }
  const d = salaSalva();
  // sala já aberta em outra aba deste navegador: esta aba é o outro jogador (bom para testar sozinho)
  if (d?.codigo === code && navigator.locks && (await navigator.locks.query()).held.some(l => l.name === 'xadrezim-' + code)) return entraSala(code, d.papel === 'w' ? 'b' : 'w', null, true);
  entraSala(code, d?.codigo === code ? d.papel : 'b', d?.codigo === code ? d : null); // abriu de novo o próprio link: volta com o mesmo time
}
const acorda = () => { if (document.visibilityState === 'visible') G.sala?.acorda(); };
document.addEventListener('visibilitychange', acorda);
window.addEventListener('online', acorda);
window.addEventListener('pagehide', () => { guardaSala(); G.sala?.tchau(); });

// botão voltar do Android: fecha o que estiver aberto, depois vai ao menu; devolve false quando já está no menu
window.voltar = () => {
  const aberta = document.querySelector('dialog[open]'); if (aberta) aberta.close(); else if (Clay.lab) $('exit').click();
  else if ($('promoModal').classList.contains('on')) $('promoModal').classList.remove('on'); else if ($('endModal').classList.contains('on')) $('endModal').classList.remove('on');
  else if (!$('startModal').classList.contains('on') || $('startHome').style.display === 'none' && $('startAparelho').style.display === 'none') showStart('startHome'); else return false;
  return true;
};

// ---------- início ----------
async function start() {
  pintaTela(); lugares(); boot(); load(); legend(); syncControls(); ligaApp();
  const codigo = new URLSearchParams(location.search).get('sala');
  // o menu aparece na hora; o tabuleiro vai chegando por trás. Em aparelho que não abre o 3D, o 2D entra sozinho
  const abriu = () => { document.body.classList.add('pronta'); if (mesa.T3) { mesa.T3.coberta = $('startModal').classList.contains('on'); mesa.T3.lenta = sugere2d; } $('loading').hidden = true; mostraVisao(); };
  $('ja2d').onclick = async () => { await mesa.usa('2d', $('stage')); abriu(); };
  const seu = detecta(); usaAparelho(Clay.aparelho || seu); aparelhos(seu);
  if (codigo) { usaAparelho(seu); showStart('startMulti'); $('mp2Code').value = codigo; joinGame(parseCode(codigo)); } else showStart('startAparelho');
  ligaConta({ joga: jogaValendo, convida: (url, b) => convida(b, url), aviso, tela: showStart, aoMudar: voltaBotao });
  const foi = await mesa.usa(Clay.visao, $('stage'), p => { $('loadBar').style.width = Math.round(p * 100) + '%'; }).catch(e => { console.warn('3D indisponível', e); return false; });
  if (!foi && !mesa.pronta) await mesa.usa('2d', $('stage'));
  abriu();
  if (location.hash === '#dev' && !codigo) openLab();
}
let sugeriu = false;
function sugere2d() { if (sugeriu || Clay.visao === '2d') return; sugeriu = true; aviso('O 3D está pesado neste aparelho.', 'Jogar no 2D', () => trocaVisao('2d')); }
start();
if (import.meta.env.DEV) window.jogo = { mesa, showEnd, askPromo, get T3() { return mesa.T3; }, G, Clay, cur, legalMoves }; // só para os testes

export { rosto, toca, NOME_CURTO, capturadas, drawCoords, fechaMenu, nomeDe, undo, trocaVisao, TEAM_NAME, useSvg, canHumanMove, maybeCpu, render, renderHL, renderSide, save, showEnd, showStart };
