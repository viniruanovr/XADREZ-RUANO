// ===== Interface do jogo =====
const $ = id => document.getElementById(id);
const TEAM_NAME = { w: 'Amarelo', b: 'Verde' };
const TEAM_COL = { w: '#F2C230', b: '#12994A' };
const NOME_CURTO = { k: 'Rei', q: 'Rainha', r: 'Torre', b: 'Bispo', n: 'Cavalo', p: 'Peão' };
const useSvg = (code, cls = '') => `<svg viewBox="0 0 100 100" class="${cls}"><use href="#P${code}"/></svg>`;

let G = {
  states: [initialState()], moves: [], sans: [], keys: [],
  mode: 'cpu', human: 'w', level: 2, flipped: false,
  sel: -1, over: null, thinking: false, sound: true, viewEnd: false, conn: null, room: null
};

// ---------- tabuleiro 3D ----------
const cur = () => G.states[G.states.length - 1];
function drawTiles() { T3.init($('stage')); }
function drawCoords() { T3.setSide(G.flipped); }
// ---------- render ----------
function render(anim) { T3.render(anim); renderSide(); }
function renderHL() { T3.renderHL(); }

function renderSide() {
  const st = cur();
  $('turnTok').style.background = G.over ? (G.over.win ? TEAM_COL[G.over.win] : '#C2643A') : TEAM_COL[st.turn];
  let txt, sub;
  if (G.over) { txt = G.over.title; sub = G.over.sub; }
  else {
    txt = 'Vez do ' + TEAM_NAME[st.turn];
    if (G.mode === 'online') txt = st.turn === G.human ? 'Sua vez (' + TEAM_NAME[st.turn] + ')' : 'Vez do amigo (' + TEAM_NAME[st.turn] + ')';
    if (G.mode === 'cpu') txt = st.turn === G.human ? 'Sua vez (' + TEAM_NAME[st.turn] + ')' : 'Vez do computador (' + TEAM_NAME[st.turn] + ')';
    sub = !G.conn && G.mode === 'online' ? (G.human === 'w' ? 'Aguardando seu amigo entrar…' : 'Sem conexão com a sala.') : inCheck(st) ? 'Xeque! Proteja o rei arara.' : (G.moves.length ? 'Lance ' + st.full : 'Partida nova: o Amarelo começa');
  }
  $('statusTxt').textContent = txt; $('statusSub').textContent = sub;
  $('thinking').classList.toggle('on', G.thinking);
  $('undoBtn').disabled = !G.moves.length || G.thinking || G.mode === 'online';
  $('newBtn').style.display = G.mode === 'online' ? 'none' : '';
  const rb = $('roomBox');
  rb.style.display = G.mode === 'online' && G.room ? '' : 'none';
  if (G.mode === 'online' && G.room) {
    rb.innerHTML = 'Sala ' + G.room + '. ' + (G.human === 'w' ? 'Você é o jogador 1 (Amarelo).' : 'Você é o jogador 2 (Verde).') + '<div class="row" style="margin-top:6px"><button class="btn" id="roomCopy">Copiar link</button></div>';
    $('roomCopy').onclick = () => copyLink(G.room);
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
  if (G.over || G.thinking) return false;
  if (G.mode === 'online' && !G.conn) return false;
  return cur().turn === G.human;
}

function doMove(m, fromCpu) {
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
  render(anim);
  save();
  if (G.mode === 'online') sendState();
  if (G.over) setTimeout(showEnd, 450);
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
  const src = $('engineSrc').textContent + '\nonmessage=e=>postMessage(bestMove(e.data.st,e.data.level));';
  worker = new Worker(URL.createObjectURL(new Blob([src], { type: 'text/javascript' })));
} catch (e) { worker = null; }
let cpuToken = 0;

function maybeCpu() {
  if (G.mode !== 'cpu' || G.over || cur().turn === G.human) return;
  G.thinking = true; renderSide();
  const token = ++cpuToken, st = cur(), t0 = performance.now();
  const finish = m => {
    if (token !== cpuToken) return;
    const wait = Math.max(0, 450 - (performance.now() - t0));
    setTimeout(() => {
      if (token !== cpuToken) return;
      G.thinking = false;
      const real = legalMoves(cur()).find(x => x.from === m.from && x.to === m.to && (x.promo || null) === (m.promo || null));
      if (real) doMove(real, true); else renderSide();
    }, wait);
  };
  if (worker) { worker.onmessage = e => finish(e.data); worker.onerror = () => { worker = null; finish(bestMove(st, G.level)); }; worker.postMessage({ st, level: G.level }); }
  else setTimeout(() => finish(bestMove(st, G.level)), 30);
}

// ---------- clique no tabuleiro 3D ----------
T3.onSquare = sq => {
  if (!canHumanMove()) return;
  const p = cur().bd[sq];
  if (G.sel >= 0 && G.sel !== sq && !(p && p[0] === cur().turn)) {
    if (tryMove(G.sel, sq)) return;
    G.sel = -1; renderHL(); return;
  }
  if (p && p[0] === cur().turn) { G.sel = G.sel === sq ? -1 : sq; renderHL(); }
  else { G.sel = -1; renderHL(); }
};

// ---------- controles ----------
function newGame() {
  cpuToken++; G.thinking = false;
  G.states = [initialState()]; G.moves = []; G.sans = []; G.keys = [posKey(G.states[0])];
  G.sel = -1; G.over = null;
  $('endModal').classList.remove('on'); $('promoModal').classList.remove('on');
  if (G.mode === 'cpu') G.flipped = G.human === 'b';
  drawCoords(); render(); save(); maybeCpu();
}
function undo() {
  if (!G.moves.length) return;
  cpuToken++; G.thinking = false;
  let n = 1;
  if (G.mode === 'cpu') { n = cur().turn === G.human ? 2 : 1; if (G.moves.length < n) n = G.moves.length; }
  for (let i = 0; i < n; i++) { G.states.pop(); G.moves.pop(); G.sans.pop(); G.keys.pop(); }
  G.sel = -1; G.over = null; $('endModal').classList.remove('on');
  render(); save(); maybeCpu();
}
$('newBtn').onclick = newGame;
$('endNew').onclick = newGame;
$('endClose').onclick = () => $('endModal').classList.remove('on');
$('undoBtn').onclick = undo;
$('flipBtn').onclick = () => { G.flipped = !G.flipped; T3.spin(); save(); };
$('sndBtn').onclick = () => { G.sound = !G.sound; $('sndBtn').textContent = G.sound ? '🔊' : '🔇'; save(); };
$('menuBtn').onclick = () => showStart('startHome');
$('goSolo').onclick = () => showStart('startSolo');
$('goMulti').onclick = () => showStart('startMulti');
document.querySelectorAll('[data-back]').forEach(b => b.onclick = () => showStart('startHome'));
$('soloGo').onclick = () => {
  destroyPeer();
  G.mode = 'cpu'; G.human = $('sideSel').value; G.level = +$('lvlSel').value; G.flipped = G.human === 'b';
  $('startModal').classList.remove('on'); newGame();
};
$('mp1Go').onclick = () => hostGame();
$('mp2Go').onclick = () => joinGame(parseCode($('mp2Code').value));
document.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); undo(); }
  else if (e.key.toLowerCase() === 'f' && !e.ctrlKey) $('flipBtn').click();
  else if (e.key === 'Escape') { G.sel = -1; renderHL(); $('endModal').classList.remove('on'); }
});
function syncControls() {
  $('sideSel').value = G.human; $('lvlSel').value = G.level;
  $('sndBtn').textContent = G.sound ? '🔊' : '🔇';
}

// ---------- som de barro (Web Audio, sem arquivos) ----------
let AC = null;
function sfx(kind) {
  if (!G.sound) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    const t = AC.currentTime;
    const knock = (freq, dur, vol, delay = 0) => {
      const o = AC.createOscillator(), g = AC.createGain();
      o.type = 'triangle'; o.frequency.setValueAtTime(freq, t + delay); o.frequency.exponentialRampToValueAtTime(freq * .55, t + delay + dur);
      g.gain.setValueAtTime(0, t + delay); g.gain.linearRampToValueAtTime(vol, t + delay + .005); g.gain.exponentialRampToValueAtTime(.001, t + delay + dur);
      o.connect(g).connect(AC.destination); o.start(t + delay); o.stop(t + delay + dur + .02);
      const len = AC.sampleRate * .03, buf = AC.createBuffer(1, len, AC.sampleRate), d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
      const ns = AC.createBufferSource(), f = AC.createBiquadFilter(), ng = AC.createGain();
      f.type = 'bandpass'; f.frequency.value = freq * 3; ng.gain.value = vol * .6;
      ns.buffer = buf; ns.connect(f).connect(ng).connect(AC.destination); ns.start(t + delay);
    };
    if (kind === 'move') knock(320, .09, .35);
    else if (kind === 'cap') { knock(260, .12, .45); knock(420, .08, .3, .05); }
    else if (kind === 'check') { knock(520, .1, .35); knock(660, .12, .3, .09); }
    else { knock(392, .15, .35); knock(494, .15, .3, .12); knock(588, .3, .3, .24); }
  } catch (e) { }
}

// ---------- salvar / continuar ----------
function save() {
  try {
    localStorage.setItem('xadrezBR', JSON.stringify({
      mv: G.moves.map(m => [m.from, m.to, m.promo || '']), mode: G.mode, human: G.human, level: G.level, flipped: G.flipped, sound: G.sound
    }));
  } catch (e) { }
}
function load() {
  G.keys = [posKey(G.states[0])];
  try {
    const d = JSON.parse(localStorage.getItem('xadrezBR') || 'null'); if (!d || d.mode !== 'cpu') return;
    Object.assign(G, { mode: d.mode, human: d.human, level: d.level, flipped: d.flipped, sound: d.sound !== false });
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
  $('startModal').classList.add('on');
  for (const id of ['startHome', 'startSolo', 'startMulti']) $(id).style.display = id === view ? '' : 'none';
}

// ---------- multiplayer por link (PeerJS / WebRTC) ----------
let peer = null;
const ROOM_PREFIX = 'xadrez-br-';
const linkFor = code => location.href.split('?')[0] + '?sala=' + code;
function parseCode(t) {
  t = (t || '').trim();
  const m = t.match(/sala=([a-z0-9]+)/i);
  return (m ? m[1] : t.replace(/[^a-z0-9]/gi, '')).toLowerCase();
}
function copyLink(code) {
  try { navigator.clipboard.writeText(linkFor(code)); } catch (e) { }
}
function destroyPeer() {
  try { if (G.conn) G.conn.close(); } catch (e) { }
  try { if (peer) peer.destroy(); } catch (e) { }
  G.conn = null; G.room = null; peer = null;
}
function sendState() {
  if (G.conn && G.conn.open) G.conn.send({ t: 'full', mv: G.moves.map(m => [m.from, m.to, m.promo || '']) });
}
function applyRemote(list) {
  cpuToken++; G.thinking = false;
  G.states = [initialState()]; G.moves = []; G.sans = []; G.keys = [posKey(G.states[0])]; G.sel = -1; G.over = null;
  for (const [f, t, pr] of list) {
    const st = cur(), legal = legalMoves(st);
    const m = legal.find(x => x.from === f && x.to === t && (x.promo || '') === pr); if (!m) break;
    const n = applyMove(st, m);
    G.sans.push(toSAN(st, m, legal)); G.states.push(n); G.moves.push(m); G.keys.push(posKey(n));
  }
  checkEnd();
  $('endModal').classList.remove('on');
  render();
  if (G.moves.length) {
    const last = G.moves[G.moves.length - 1];
    sfx(G.over ? 'end' : inCheck(cur()) ? 'check' : last.cap ? 'cap' : 'move');
  }
  if (G.over) setTimeout(showEnd, 450);
}
function wire(c) {
  c.on('data', d => { if (d && d.t === 'full') applyRemote(d.mv); });
  c.on('close', () => { G.conn = null; renderSide(); });
}
function hostGame(tries = 0) {
  if (typeof Peer === 'undefined') { $('mp1Box').textContent = 'O multiplayer precisa de internet. Confira a conexão e recarregue a página.'; return; }
  destroyPeer();
  const code = Math.random().toString(36).slice(2, 8);
  G.mode = 'online'; G.human = 'w'; G.flipped = false; G.room = code;
  newGame();
  $('mp1Box').textContent = 'Criando sala…';
  let opened = false;
  const me = peer = new Peer(ROOM_PREFIX + code);
  peer.on('open', () => {
    opened = true;
    $('mp1Box').innerHTML = 'Mande este link para o seu amigo:<br><input readonly id="mp1Link" value="' + linkFor(code) + '" style="width:100%;margin:6px 0;border:2px solid #2A1A10;border-radius:8px;padding:5px;font:inherit"><div class="row"><button class="btn amar" id="mp1Copy">Copiar link</button><span>Aguardando seu amigo…</span></div>';
    $('mp1Copy').onclick = () => { copyLink(code); $('mp1Copy').textContent = 'Copiado!'; };
    renderSide();
  });
  peer.on('connection', c => {
    if (G.conn) { c.close(); return; }
    G.conn = c; wire(c);
    c.on('open', () => {
      sendState();
      $('startModal').classList.remove('on');
      renderSide();
    });
  });
  peer.on('disconnected', () => { try { if (peer === me && !me.destroyed) me.reconnect(); } catch (e) { } });
  peer.on('error', err => {
    if (peer !== me) return;
    if (err.type === 'peer-unavailable') return; // erro de outro par, não da sala
    if (!opened && tries < 3) { setTimeout(() => hostGame(tries + 1), 600); return; }
    if (opened) return; // sala já criada: o que acontecer depois é tratado pela conexão
    $('mp1Box').textContent = 'Não foi possível criar a sala (' + err.type + '). Tente de novo.';
  });
}
function joinGame(code) {
  if (!code) { $('mp2Box').textContent = 'Cole o link ou o código da sala.'; return; }
  if (typeof Peer === 'undefined') { $('mp2Box').textContent = 'O multiplayer precisa de internet. Confira a conexão e recarregue a página.'; return; }
  destroyPeer();
  G.mode = 'online'; G.human = 'b'; G.flipped = true; G.room = code;
  newGame();
  $('mp2Box').textContent = 'Entrando na sala…';
  peer = new Peer();
  peer.on('open', () => {
    const c = peer.connect(ROOM_PREFIX + code, { reliable: true });
    G.conn = c; wire(c);
    c.on('open', () => { $('startModal').classList.remove('on'); renderSide(); });
  });
  peer.on('error', err => {
    G.conn = null; $('mp2Box').textContent = 'Não encontrei essa sala (' + err.type + '). Confira o link com seu amigo.'; renderSide();
  });
}

// ---------- início ----------
document.body.insertAdjacentHTML('afterbegin', buildPieceDefs());
drawTiles(); legend(); load(); syncControls(); drawCoords(); render();
const salaQS = new URLSearchParams(location.search).get('sala');
if (salaQS) { showStart('startMulti'); $('mp2Code').value = salaQS; joinGame(parseCode(salaQS)); }
else if (G.mode === 'cpu' && G.moves.length && !G.over) { $('startModal').classList.remove('on'); maybeCpu(); }
else showStart('startHome');
