import { Peer } from 'peerjs';
import { abreSala } from './online.js';
import { ligaApp, app } from './aparelho.js';
import { initialState, legalMoves, applyMove, inCheck, posKey, toSAN, insufficient, bestMove, opp } from './engine.js';
import { $, G, Clay, S, cur, guardaAjustes } from './state.js';
import { mesa } from './mesa.js';
import { sfx, tone } from './sound.js';
import { boot, hud, openLab, resetClock, steps, tick } from './ui.js';

// ===== Interface do jogo =====
const TEAM_NAME = { w: 'Amarelo', b: 'Verde' };
const TEAM_COL = { w: '#F2C230', b: '#12994A' };
const NOME_CURTO = { k: 'Rei', q: 'Rainha', r: 'Torre', b: 'Bispo', n: 'Cavalo', p: 'Peão' };
const useSvg = (code, cls = '') => `<img src="${mesa.portrait(code)}" alt="${NOME_CURTO[code[1]]} ${TEAM_NAME[code[0]]}" class="${cls}">`;

// ---------- tabuleiro: 3D ou 2D, cada jogador vê do seu lado ----------
const drawCoords = ja => mesa.setSide(G.flipped, ja);
async function trocaVisao(v) {
  if (v === '3d' && Clay.visao === '2d' && !mesa.T3) $('visao3').textContent = 'Abrindo…';
  let ok = false; try { ok = await mesa.usa(v, $('stage')); } catch (e) { console.warn('3D indisponível', e); $('statusSub').textContent = 'Este aparelho não abriu o 3D. O 2D continua valendo.'; }
  $('visao3').textContent = '3D'; if (!ok) return false; S.pauseUntil = Math.min(S.pauseUntil, performance.now());
  guardaAjustes(); mostraVisao(); return true;
}
function mostraVisao() {
  document.body.classList.toggle('em2d', Clay.visao === '2d'); $('visao2').setAttribute('aria-pressed', Clay.visao === '2d'); $('visao3').setAttribute('aria-pressed', Clay.visao === '3d');
  legend(); drawCoords(true); render();
}
function render(anim, solto) { mesa.render(anim, null, solto); renderSide(); }
function renderHL() { mesa.renderHL(); }

function renderSide() {
  const st = cur();
  hud();
  $('turnTok').style.background = G.over ? (G.over.win ? TEAM_COL[G.over.win] : '#C2643A') : TEAM_COL[st.turn];
  let txt, sub;
  if (G.over) { txt = G.over.title; sub = G.over.sub; }
  else {
    txt = 'Vez do ' + TEAM_NAME[st.turn];
    if (G.mode === 'online') txt = st.turn === G.human ? 'Sua vez (' + TEAM_NAME[st.turn] + ')' : 'Vez do amigo (' + TEAM_NAME[st.turn] + ')';
    if (G.mode === 'cpu') txt = st.turn === G.human ? 'Sua vez (' + TEAM_NAME[st.turn] + ')' : 'Vez do computador (' + TEAM_NAME[st.turn] + ')';
    sub = G.mode === 'online' && G.sala?.situacao() !== 'junto' ? textoSala() : inCheck(st) ? 'Xeque! Proteja o rei arara.' : (G.moves.length ? 'Lance ' + st.full : 'Partida nova: o Amarelo começa');
  }
  $('statusTxt').textContent = txt; $('statusSub').textContent = sub;
  $('thinking').classList.toggle('on', G.thinking);
  $('undoBtn').disabled = Clay.mode==='competitive' || !G.moves.length || G.thinking || G.mode === 'online';
  $('newBtn').style.display = G.mode === 'online' ? 'none' : '';
  const rb = $('roomBox');
  rb.style.display = G.mode === 'online' && G.room ? '' : 'none';
  if (G.mode === 'online' && G.room) {
    rb.innerHTML = 'Sala <b>' + G.room + '</b>. ' + (G.human === 'w' ? 'Você é o jogador 1 (Amarelo).' : 'Você é o jogador 2 (Verde).') + '<br>' + textoSala() + '<div class="row" style="margin-top:6px"><button class="btn" id="roomCopy">Mandar convite</button></div>';
    $('roomCopy').onclick = e => convida(e.target);
  }

  // lances
  let h = '';
  for (let i = 0; i < G.sans.length; i += 2) {
    h += `<div class="n">${i / 2 + 1}.</div><div class="${i === G.sans.length - 1 ? 'cur' : ''}">${G.sans[i]}</div><div class="${i + 1 === G.sans.length - 1 ? 'cur' : ''}">${G.sans[i + 1] || ''}</div>`;
  }
  const mv = $('moves'); mv.innerHTML = h; mv.scrollTop = mv.scrollHeight;

  // capturas
  const caps = { w: [], b: [] };
  G.moves.forEach(m => { if (m.cap) caps[m.piece[0]].push(m.cap); });
  const order = 'qrbnp', V = { q: 9, r: 5, b: 3, n: 3, p: 1 };
  const mat = c => st.bd.reduce((s, p) => s + (p && p[0] === c && V[p[1]] ? V[p[1]] : 0), 0);
  const diff = mat('w') - mat('b');
  for (const c of ['w', 'b']) {
    const arr = caps[c].sort((a, b) => order.indexOf(a[1]) - order.indexOf(b[1]));
    const adv = c === 'w' ? diff : -diff;
    $(c === 'w' ? 'capW' : 'capB').innerHTML = arr.map(p => useSvg(p)).join('') + (adv > 0 ? `<span class="adv">+${adv}</span>` : '') || '<span style="opacity:.5;font-size:13px">nada ainda</span>';
  }
}

// ---------- jogadas ----------
function canHumanMove() {
  if (Clay.lab || G.over || G.thinking) return false;
  if (G.mode === 'online' && (!G.sala?.amigo || G.sala.cheia)) return false; // com o amigo fora, o lance fica guardado e segue quando ele voltar
  return cur().turn === G.human;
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
  checkEnd();
  sfx(G.over ? 'end' : inCheck(n) ? 'check' : m.cap ? 'cap' : 'move');
  if(Clay.haptic)navigator.vibrate?.(20);render(anim, solto); S.pauseUntil=performance.now()+mesa.duration;
  save();
  if (G.mode === 'online') { guardaSala(); G.sala?.manda(); }
  if (G.over) setTimeout(showEnd, mesa.duration + (G.over.win && !Clay.reduce ? 2300 : 50)); // dá tempo de ver a coroa rolar
  else maybeCpu();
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
  const o = G.over; if (!o) return;
  $('endTitle').textContent = o.title; $('endSub').textContent = o.sub;
  $('endArt').innerHTML = o.win ? useSvg(o.win + 'k') + useSvg(o.win + 'q') : useSvg('wk') + useSvg('bk');
  $('endModal').classList.add('on');
}

function tryMove(from, to) {
  const ms = legalMoves(cur()).filter(m => m.from === from && m.to === to);
  if (!ms.length) return false;
  if (ms.length > 1 && ms[0].promo) { askPromo(ms); return true; }
  doMove(ms[0]);
  return true;
}

function askPromo(ms) {
  const col = cur().turn;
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
      if (performance.now() < Math.max(S.pauseUntil + 100, t0 + 450)) { setTimeout(joga, 50); return; }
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
  resetClock();
  S.cpuToken++; G.thinking = false;
  G.states = [initialState()]; G.moves = []; G.sans = []; G.keys = [posKey(G.states[0])];
  G.sel = -1; G.over = null;
  $('endModal').classList.remove('on'); $('promoModal').classList.remove('on');
  if (G.mode === 'cpu') G.flipped = G.human === 'b';
  drawCoords(); render(); save(); maybeCpu();
}
function undo() {
  if (!G.moves.length || G.mode==='online' || Clay.mode==='competitive' || Clay.lab || $('promoModal').classList.contains('on')) return;
  S.cpuToken++; G.thinking = false;
  let n = 1;
  if (G.mode === 'cpu') { n = cur().turn === G.human ? 2 : 1; if (G.moves.length < n) n = G.moves.length; }
  for (let i = 0; i < n; i++) { S.clock=S.bank.pop()||S.clock; G.states.pop(); G.moves.pop(); G.sans.pop(); G.keys.pop(); }
  G.sel = -1; G.over = null; $('endModal').classList.remove('on');
  render(); save(); maybeCpu();
}
$('newBtn').onclick = newGame;
$('endNew').onclick = () => {
  if (G.mode !== 'online') return newGame();
  if (!G.over) return $('endModal').classList.remove('on'); // o amigo já começou a próxima
  G.partida++; newGame(); guardaSala(); G.sala?.manda();
};
$('endClose').onclick = () => $('endModal').classList.remove('on');
$('undoBtn').onclick = undo;
$('flipBtn').onclick = () => { G.flipped = !G.flipped; drawCoords(); renderHL(); save(); };
$('giraE').onclick = () => mesa.T3.gira(-1); $('giraD').onclick = () => mesa.T3.gira(1); $('centra').onclick = () => { mesa.T3.resetView(); drawCoords(); };
$('visao2').onclick = () => trocaVisao('2d'); $('visao3').onclick = () => trocaVisao('3d');
$('sndBtn').onclick = () => { G.sound = !G.sound; $('sndBtn').textContent = G.sound ? 'Som ligado' : 'Sem som'; guardaAjustes(); };
$('menuBtn').onclick = () => showStart('startHome');
$('goSolo').onclick = () => showStart('startSolo');
$('goMulti').onclick = () => showStart('startMulti');
document.querySelectorAll('[data-back]').forEach(b => b.onclick = () => showStart('startHome'));
$('soloGo').onclick = () => {
  saiSala();
  G.mode = 'cpu'; G.human = $('sideSel').value; G.level = +$('lvlSel').value; G.flipped = G.human === 'b';
  $('startModal').classList.remove('on'); newGame();
};
$('mp1Go').onclick = () => hostGame();
$('mp2Go').onclick = () => joinGame(parseCode($('mp2Code').value));
document.addEventListener('keydown', e => {
  if (Clay.lab || e.target?.matches?.('input,select')) return;
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); undo(); }
  else if (e.key.toLowerCase() === 'f' && !e.ctrlKey) $('flipBtn').click();
  else if (e.key === 'Escape') { G.sel = -1; renderHL(); $('endModal').classList.remove('on'); }
});
function syncControls() {
  $('sideSel').value = G.human; $('lvlSel').value = G.level;
  $('sndBtn').textContent = G.sound ? 'Som ligado' : 'Sem som';
}

// ---------- salvar / continuar ----------
function save() {
  try {
    if(G.mode!=='cpu')return; localStorage.setItem('xadrezClay', JSON.stringify({
      clock:S.clock,bank:S.bank,limit:$('limit').value,mv: G.moves.map(m => [m.from, m.to, m.promo || '']), mode: G.mode, human: G.human, level: G.level, flipped: G.flipped
    }));
  } catch (e) { }
}
function load() {
  G.keys = [posKey(G.states[0])];
  try {
    const d = JSON.parse(localStorage.getItem('xadrezClay') || localStorage.getItem('xadrezBR') || 'null'); if (!d || d.mode !== 'cpu') return;
    if(d.clock){S.clock=d.clock;S.bank=d.bank||[];$('limit').value=d.limit;}
    Object.assign(G, { mode: d.mode, human: d.human, level: d.level, flipped: d.flipped });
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
  const info = [['k', 'Rei', 'Arara-azul'], ['q', 'Rainha', 'Onça-pintada'], ['b', 'Bispo', 'Espada-de-são-jorge'],
    ['n', 'Cavalo', 'Motoboy'], ['r', 'Torre', 'Filtro de barro'], ['p', 'Peão', 'Caramelo']];
  $('legend').innerHTML = info.map(([k, a, b]) => `<figure>${useSvg('w' + k)}<b>${a}</b>${b}</figure>`).join('');
}


// ---------- menu inicial ----------
function showStart(view) {
  $('startModal').classList.add('on'); voltaBotao();
  for (const id of ['startHome', 'startSolo', 'startMulti']) $(id).style.display = id === view ? '' : 'none';
}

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
async function convida(btn) {
  const url = linkFor(G.room), diz = t => { const a = btn.textContent; btn.textContent = t; setTimeout(() => { if (btn.isConnected) btn.textContent = a; }, 1800); };
  if (app) { app.manda('Bora jogar um Xadrezim? ' + url); return; }
  if (navigator.share && matchMedia('(pointer: coarse)').matches) { try { await navigator.share({ title: 'Xadrezim', text: 'Bora jogar um Xadrezim?', url }); return; } catch (e) { if (e.name === 'AbortError') return; } }
  try { await navigator.clipboard.writeText(url); diz('Copiado!'); } catch (e) { prompt('Copie o link da sala:', url); }
}
function salaSalva() {
  try { const d = JSON.parse(localStorage.getItem('xadrezSala')); return d && Date.now() - d.dt < 3 * 864e5 ? d : null; } catch (e) { return null; }
}
function guardaSala() {
  if (G.mode !== 'online' || !G.sala || G.sala.segunda) return;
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
  if (!G.sala) return;
  guardaSala();
  const s = G.sala.situacao(), box = $(G.human === 'w' ? 'mp1Box' : 'mp2Box');
  if (G.sala.amigo && s !== 'cheia') { if (!G.sala.entrou) { G.sala.entrou = true; $('startModal').classList.remove('on'); box.textContent = ''; } }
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
  Object.assign(G, N); G.sel = -1; checkEnd(); return true;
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
  if (G.over) { const p = G.partida; setTimeout(() => { if (G.mode === 'online' && G.partida === p) showEnd(); }, um ? mesa.duration + (G.over.win && !Clay.reduce ? 2300 : 50) : 50); } // dá tempo de ver a coroa rolar
}
function voltaBotao() {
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
  if ($('settings').open) $('settings').close(); else if (Clay.lab) $('exit').click();
  else if ($('promoModal').classList.contains('on')) $('promoModal').classList.remove('on'); else if ($('endModal').classList.contains('on')) $('endModal').classList.remove('on');
  else if (!$('startModal').classList.contains('on') || $('startHome').style.display === 'none') showStart('startHome'); else return false;
  return true;
};

// ---------- início ----------
async function start() {
  boot(); load(); syncControls();
  // em internet lenta dá para começar no 2D sem esperar as peças 3D; em aparelho que não abre o 3D, o 2D entra sozinho
  const ja2d = new Promise(ok => { $('ja2d').onclick = () => { Clay.visao = '2d'; ok(false); }; setTimeout(() => { if ($('ja2d')) $('ja2d').hidden = false; }, 1200); });
  const abre = mesa.usa(Clay.visao, $('stage'), p => { $('loadBar').style.width = Math.round(p * 100) + '%'; }).catch(e => { console.warn('3D indisponível', e); return false; });
  if (!await Promise.race([abre, ja2d])) await mesa.usa('2d', $('stage'));
  mostraVisao(); $('loading').remove();
  const sala = new URLSearchParams(location.search).get('sala');
  ligaApp(); voltaBotao();
  if (sala) { showStart('startMulti'); $('mp2Code').value = sala; joinGame(parseCode(sala)); }
  else if (G.mode === 'cpu' && G.moves.length && !G.over) { $('startModal').classList.remove('on'); maybeCpu(); }
  else showStart('startHome');
  if (location.hash === '#dev' && !sala) openLab();
}
start();
if (import.meta.env.DEV) window.jogo = { mesa, get T3() { return mesa.T3; }, G, Clay, cur, legalMoves }; // só para os testes

export { trocaVisao, TEAM_NAME, useSvg, canHumanMove, maybeCpu, render, renderHL, renderSide, save, showEnd, showStart };
