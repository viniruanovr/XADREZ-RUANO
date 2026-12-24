// ===== Motor de xadrez: regras completas + IA alfa-beta =====
// Tabuleiro: array de 64, índice = linha*8 + coluna, linha 0 = 8ª fileira.
// Peça: 'w'|'b' + 'p','n','b','r','q','k'  (w = time Amarelo, b = time Vermelho)
const FILES = 'abcdefgh';
const sqName = i => FILES[i & 7] + (8 - (i >> 3));
const N_OFF = [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]];
const K_OFF = [[-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 0], [1, 1]];
const B_DIR = [[-1, -1], [-1, 1], [1, -1], [1, 1]];
const R_DIR = [[-1, 0], [1, 0], [0, -1], [0, 1]];

function initialState() {
  const back = ['r', 'n', 'b', 'q', 'k', 'b', 'n', 'r'];
  const bd = new Array(64).fill(null);
  for (let c = 0; c < 8; c++) {
    bd[c] = 'b' + back[c]; bd[8 + c] = 'bp';
    bd[48 + c] = 'wp'; bd[56 + c] = 'w' + back[c];
  }
  return { bd, turn: 'w', castle: { wK: true, wQ: true, bK: true, bQ: true }, ep: -1, half: 0, full: 1 };
}

const opp = c => (c === 'w' ? 'b' : 'w');
const onB = (r, c) => r >= 0 && r < 8 && c >= 0 && c < 8;

function attacked(bd, sq, by) {
  const r = sq >> 3, c = sq & 7;
  const pr = by === 'w' ? r + 1 : r - 1; // peão atacante fica "atrás"
  for (const dc of [-1, 1]) if (onB(pr, c + dc) && bd[pr * 8 + c + dc] === by + 'p') return true;
  for (const [dr, dc] of N_OFF) if (onB(r + dr, c + dc) && bd[(r + dr) * 8 + c + dc] === by + 'n') return true;
  for (const [dr, dc] of K_OFF) if (onB(r + dr, c + dc) && bd[(r + dr) * 8 + c + dc] === by + 'k') return true;
  for (const [dr, dc] of B_DIR) {
    let rr = r + dr, cc = c + dc;
    while (onB(rr, cc)) { const p = bd[rr * 8 + cc]; if (p) { if (p[0] === by && (p[1] === 'b' || p[1] === 'q')) return true; break; } rr += dr; cc += dc; }
  }
  for (const [dr, dc] of R_DIR) {
    let rr = r + dr, cc = c + dc;
    while (onB(rr, cc)) { const p = bd[rr * 8 + cc]; if (p) { if (p[0] === by && (p[1] === 'r' || p[1] === 'q')) return true; break; } rr += dr; cc += dc; }
  }
  return false;
}

const kingSq = (bd, col) => bd.indexOf(col + 'k');
const inCheck = (st, col = st.turn) => attacked(st.bd, kingSq(st.bd, col), opp(col));

function pseudoMoves(st, onlyCaptures = false) {
  const { bd, turn } = st, mv = [], them = opp(turn);
  const add = (f, t, extra = {}) => mv.push({ from: f, to: t, piece: bd[f], cap: bd[t], ...extra });
  for (let f = 0; f < 64; f++) {
    const p = bd[f]; if (!p || p[0] !== turn) continue;
    const r = f >> 3, c = f & 7, k = p[1];
    if (k === 'p') {
      const dir = turn === 'w' ? -1 : 1, start = turn === 'w' ? 6 : 1, last = turn === 'w' ? 0 : 7;
      const r1 = r + dir;
      const push = (t, extra) => {
        if ((t >> 3) === last) for (const pr of 'qrbn') add(f, t, { ...extra, promo: pr });
        else add(f, t, extra);
      };
      if (!onlyCaptures && onB(r1, c) && !bd[r1 * 8 + c]) {
        push(r1 * 8 + c);
        const r2 = r + 2 * dir;
        if (r === start && !bd[r2 * 8 + c]) add(f, r2 * 8 + c, { dbl: true });
      } else if (onlyCaptures && onB(r1, c) && !bd[r1 * 8 + c] && r1 === last) push(r1 * 8 + c);
      for (const dc of [-1, 1]) {
        if (!onB(r1, c + dc)) continue;
        const t = r1 * 8 + c + dc;
        if (bd[t] && bd[t][0] === them) push(t);
        else if (t === st.ep) add(f, t, { ep: true, cap: them + 'p' });
      }
    } else if (k === 'n' || k === 'k') {
      for (const [dr, dc] of (k === 'n' ? N_OFF : K_OFF)) {
        if (!onB(r + dr, c + dc)) continue;
        const t = (r + dr) * 8 + c + dc;
        if (!bd[t]) { if (!onlyCaptures) add(f, t); } else if (bd[t][0] === them) add(f, t);
      }
      if (k === 'k' && !onlyCaptures) {
        const home = turn === 'w' ? 60 : 4;
        if (f === home && !attacked(bd, f, them)) {
          if (st.castle[turn + 'K'] && !bd[f + 1] && !bd[f + 2] && bd[f + 3] === turn + 'r' && !attacked(bd, f + 1, them) && !attacked(bd, f + 2, them))
            add(f, f + 2, { castle: 'K' });
          if (st.castle[turn + 'Q'] && !bd[f - 1] && !bd[f - 2] && !bd[f - 3] && bd[f - 4] === turn + 'r' && !attacked(bd, f - 1, them) && !attacked(bd, f - 2, them))
            add(f, f - 2, { castle: 'Q' });
        }
      }
    } else {
      const dirs = k === 'b' ? B_DIR : k === 'r' ? R_DIR : B_DIR.concat(R_DIR);
      for (const [dr, dc] of dirs) {
        let rr = r + dr, cc = c + dc;
        while (onB(rr, cc)) {
          const t = rr * 8 + cc;
          if (!bd[t]) { if (!onlyCaptures) add(f, t); }
          else { if (bd[t][0] === them) add(f, t); break; }
          rr += dr; cc += dc;
        }
      }
    }
  }
  return mv;
}

function applyMove(st, m) {
  const bd = st.bd.slice(), col = st.turn;
  const castle = { ...st.castle };
  bd[m.to] = m.promo ? col + m.promo : bd[m.from];
  bd[m.from] = null;
  if (m.ep) bd[m.to + (col === 'w' ? 8 : -8)] = null;
  if (m.castle === 'K') { bd[m.to - 1] = bd[m.to + 1]; bd[m.to + 1] = null; }
  if (m.castle === 'Q') { bd[m.to + 1] = bd[m.to - 2]; bd[m.to - 2] = null; }
  if (m.piece[1] === 'k') { castle[col + 'K'] = false; castle[col + 'Q'] = false; }
  for (const [sq, key] of [[63, 'wK'], [56, 'wQ'], [7, 'bK'], [0, 'bQ']]) if (m.from === sq || m.to === sq) castle[key] = false;
  return {
    bd, turn: opp(col), castle,
    ep: m.dbl ? (m.from + m.to) / 2 : -1,
    half: (m.piece[1] === 'p' || m.cap) ? 0 : st.half + 1,
    full: st.full + (col === 'b' ? 1 : 0)
  };
}

function legalMoves(st, onlyCaptures = false) {
  return pseudoMoves(st, onlyCaptures).filter(m => {
    const n = applyMove(st, m);
    return m.cap?.[1]!=="k" && !attacked(n.bd, kingSq(n.bd, st.turn), n.turn);
  });
}

function posKey(st) {
  return st.bd.map(p => p || '.').join('') + st.turn + Object.values(st.castle).map(Number).join('') + (st.ep>=0 && legalMoves(st).some(m=>m.ep)?st.ep:-1);
}

function insufficient(bd) {
  const ps = bd.filter(Boolean).filter(p => p[1] !== 'k');
  if (ps.length === 0) return true;
  if (ps.length === 1 && (ps[0][1] === 'b' || ps[0][1] === 'n')) return true;
  if (ps.every(p => p[1] === 'b')) { // só bispos da mesma cor de casa
    const colors = new Set(); bd.forEach((p, i) => { if (p && p[1] === 'b') colors.add(((i >> 3) + (i & 7)) % 2); });
    return colors.size === 1;
  }
  return false;
}

// Notação em português: R rei, D dama/rainha, T torre, B bispo, C cavalo
const PT = { k: 'R', q: 'D', r: 'T', b: 'B', n: 'C', p: '' };
function toSAN(st, m, legal) {
  let s;
  if (m.castle) s = m.castle === 'K' ? 'O-O' : 'O-O-O';
  else {
    const k = m.piece[1];
    s = PT[k];
    if (k === 'p') { if (m.cap) s += FILES[m.from & 7]; }
    else {
      const others = legal.filter(o => o !== m && o.to === m.to && o.piece === m.piece && o.from !== m.from);
      if (others.length) {
        const sameFile = others.some(o => (o.from & 7) === (m.from & 7));
        const sameRank = others.some(o => (o.from >> 3) === (m.from >> 3));
        if (!sameFile) s += FILES[m.from & 7];
        else if (!sameRank) s += 8 - (m.from >> 3);
        else s += sqName(m.from);
      }
    }
    if (m.cap) s += 'x';
    s += sqName(m.to);
    if (m.promo) s += '=' + PT[m.promo];
  }
  const n = applyMove(st, m);
  if (inCheck(n)) s += legalMoves(n).length ? '+' : '#';
  return s;
}

// ---------- IA ----------
const VAL = { p: 100, n: 320, b: 330, r: 500, q: 900, k: 0 };
// Tabelas de posição (visão do time que joga "subindo", linha 0 = 8ª fileira)
const PST = {
  p: [0,0,0,0,0,0,0,0, 50,50,50,50,50,50,50,50, 10,10,20,30,30,20,10,10, 5,5,10,25,25,10,5,5, 0,0,0,20,20,0,0,0, 5,-5,-10,0,0,-10,-5,5, 5,10,10,-20,-20,10,10,5, 0,0,0,0,0,0,0,0],
  n: [-50,-40,-30,-30,-30,-30,-40,-50, -40,-20,0,0,0,0,-20,-40, -30,0,10,15,15,10,0,-30, -30,5,15,20,20,15,5,-30, -30,0,15,20,20,15,0,-30, -30,5,10,15,15,10,5,-30, -40,-20,0,5,5,0,-20,-40, -50,-40,-30,-30,-30,-30,-40,-50],
  b: [-20,-10,-10,-10,-10,-10,-10,-20, -10,0,0,0,0,0,0,-10, -10,0,5,10,10,5,0,-10, -10,5,5,10,10,5,5,-10, -10,0,10,10,10,10,0,-10, -10,10,10,10,10,10,10,-10, -10,5,0,0,0,0,5,-10, -20,-10,-10,-10,-10,-10,-10,-20],
  r: [0,0,0,0,0,0,0,0, 5,10,10,10,10,10,10,5, -5,0,0,0,0,0,0,-5, -5,0,0,0,0,0,0,-5, -5,0,0,0,0,0,0,-5, -5,0,0,0,0,0,0,-5, -5,0,0,0,0,0,0,-5, 0,0,0,5,5,0,0,0],
  q: [-20,-10,-10,-5,-5,-10,-10,-20, -10,0,0,0,0,0,0,-10, -10,0,5,5,5,5,0,-10, -5,0,5,5,5,5,0,-5, 0,0,5,5,5,5,0,-5, -10,5,5,5,5,5,0,-10, -10,0,5,0,0,0,0,-10, -20,-10,-10,-5,-5,-10,-10,-20],
  k: [-30,-40,-40,-50,-50,-40,-40,-30, -30,-40,-40,-50,-50,-40,-40,-30, -30,-40,-40,-50,-50,-40,-40,-30, -30,-40,-40,-50,-50,-40,-40,-30, -20,-30,-30,-40,-40,-30,-30,-20, -10,-20,-20,-20,-20,-20,-20,-10, 20,20,0,0,0,0,20,20, 20,30,10,0,0,10,30,20],
  kEnd: [-50,-40,-30,-20,-20,-30,-40,-50, -30,-20,-10,0,0,-10,-20,-30, -30,-10,20,30,30,20,-10,-30, -30,-10,30,40,40,30,-10,-30, -30,-10,30,40,40,30,-10,-30, -30,-10,20,30,30,20,-10,-30, -30,-30,0,0,0,0,-30,-30, -50,-30,-30,-30,-30,-30,-30,-50]
};

function evaluate(st) {
  const bd = st.bd;
  let mat = 0; for (const p of bd) if (p && p[1] !== 'p' && p[1] !== 'k') mat += VAL[p[1]];
  const endgame = mat <= 2600;
  let s = 0;
  for (let i = 0; i < 64; i++) {
    const p = bd[i]; if (!p) continue;
    const idx = p[0] === 'w' ? i : (7 - (i >> 3)) * 8 + (i & 7);
    const tbl = p[1] === 'k' && endgame ? PST.kEnd : PST[p[1]];
    const v = VAL[p[1]] + tbl[idx];
    s += p[0] === 'w' ? v : -v;
  }
  return st.turn === 'w' ? s : -s;
}

const orderMoves = mv => mv.sort((a, b) =>
  ((b.cap ? 10 * VAL[b.cap[1]] - VAL[b.piece[1]] : 0) + (b.promo ? 800 : 0)) -
  ((a.cap ? 10 * VAL[a.cap[1]] - VAL[a.piece[1]] : 0) + (a.promo ? 800 : 0)));

let NODES = 0;
function quiesce(st, alpha, beta, depth) {
  NODES++;
  const stand = evaluate(st);
  if (stand >= beta) return beta;
  if (alpha < stand) alpha = stand;
  if (depth <= 0) return alpha;
  for (const m of orderMoves(legalMoves(st, true))) {
    const sc = -quiesce(applyMove(st, m), -beta, -alpha, depth - 1);
    if (sc >= beta) return beta;
    if (sc > alpha) alpha = sc;
  }
  return alpha;
}

function negamax(st, depth, alpha, beta, ply) {
  NODES++;
  const mv = legalMoves(st);
  if (!mv.length) return inCheck(st) ? -100000 + ply : 0;
  if (st.half >= 100) return 0;
  if (depth === 0) return quiesce(st, alpha, beta, 4);
  for (const m of orderMoves(mv)) {
    const sc = -negamax(applyMove(st, m), depth - 1, -beta, -alpha, ply + 1);
    if (sc >= beta) return beta;
    if (sc > alpha) alpha = sc;
  }
  return alpha;
}

// nível: 1 fácil, 2 médio, 3 difícil
function bestMove(st, level) {
  const depth = level === 1 ? 1 : level === 2 ? 2 : 4;
  const mv = orderMoves(legalMoves(st));
  if (!mv.length) return null;
  NODES = 0;
  if (level === 3) {
    let best = mv[0], alpha = -Infinity;
    for (const m of mv) {
      const sc = -negamax(applyMove(st, m), depth - 1, -Infinity, -alpha, 1);
      if (sc > alpha) { alpha = sc; best = m; }
    }
    return best;
  }
  // fácil/médio: avaliação completa de cada lance e sorteio entre os bons
  const scored = mv.map(m => [-negamax(applyMove(st, m), depth - 1, -Infinity, Infinity, 1), m]);
  scored.sort((a, b) => b[0] - a[0]);
  const margin = level === 1 ? 150 : 20;
  const pool = scored.filter(([s]) => s >= scored[0][0] - margin);
  return pool[Math.floor(Math.random() * pool.length)][1];
}


export { FILES, sqName, N_OFF, K_OFF, B_DIR, R_DIR, initialState, opp, onB, attacked, kingSq, inCheck, pseudoMoves, applyMove, legalMoves, posKey, insufficient, PT, toSAN, VAL, PST, evaluate, orderMoves, bestMove };
