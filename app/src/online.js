// Sala online. Mantém dois jogadores com a mesma partida por vários caminhos ao mesmo tempo:
//   direto  PeerJS/WebRTC, de aparelho para aparelho (o mais rápido)
//   reserva dois servidores públicos de recado (rele.js), cifrados com uma chave tirada do código da sala
// O recado é sempre a partida inteira ({ j: número da partida, mv: lances }), então receber repetido,
// fora de ordem ou por dois caminhos não atrapalha, e quem caiu se acerta sozinho quando volta.
import { abreRele } from './rele.js';

const enc = new TextEncoder(), dec = new TextDecoder();
export async function chaves(codigo) {
  const base = await crypto.subtle.importKey('raw', enc.encode(codigo), 'PBKDF2', false, ['deriveBits']);
  const b = new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode('xadrezim-sala-1'), iterations: 100000 }, base, 384));
  return {
    topico: 'xadrezim/' + [...b.subarray(0, 16)].map(x => x.toString(16).padStart(2, '0')).join(''),
    chave: await crypto.subtle.importKey('raw', b.subarray(16, 48), 'AES-GCM', false, ['encrypt', 'decrypt'])
  };
}
export async function cifra(chave, obj) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const c = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, chave, enc.encode(JSON.stringify(obj))));
  const o = new Uint8Array(12 + c.length); o.set(iv); o.set(c, 12); return o;
}
export async function decifra(chave, bytes) {
  return JSON.parse(dec.decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: bytes.subarray(0, 12) }, chave, bytes.subarray(12))));
}
// o que fazer com a partida que chegou: 'aplica' (a dele está na frente), 'manda' (a minha está) ou nada
export function compara(minha, dele) {
  if (dele.j !== minha.j) return dele.j > minha.j ? 'aplica' : 'manda';
  if (dele.mv.length === minha.mv.length) return '';
  const [a, b] = dele.mv.length > minha.mv.length ? [minha.mv, dele.mv] : [dele.mv, minha.mv];
  if (a.some((m, i) => m.join() !== b[i].join())) return ''; // partidas diferentes: não mexe
  return b === dele.mv ? 'aplica' : 'manda';
}
export const valida = d => Array.isArray(d.mv) && d.mv.length < 1200 && d.mv.every(m => Array.isArray(m) && m.length === 3 && [m[0], m[1]].every(n => Number.isInteger(n) && n >= 0 && n < 64) && typeof m[2] === 'string' && m[2].length < 2);

const PULSO = 4000, SUMIU = 14000, VAGO = 60000;
// papel 'w' cria a sala; 'b' entra. eu = identidade deste aparelho nesta sala.
// partida() devolve { j, mv }; aoReceber(partida) aplica; aoMudar() redesenha a situação.
export function abreSala({ codigo, papel, eu, Peer, peerOpts = {}, reles = [], prefixo = 'xadrez-br-', amigo = null, partida, aoReceber, aoMudar }) {
  const s = { codigo, papel, amigo, visto: 0, cheia: false, direto: false, reserva: false, situacao };
  let fim = false, peer = null, con = null, pend = null, falhas = 0, tentaPeer = 0, linhas = [], ch = null, pronto = false, ultimoFull = 0, antes = '';
  const avisa = () => { if (fim) return; s.direto = !!con?.open; s.reserva = linhas.some(l => l.aberto); const a = situacao() + s.direto; if (a !== antes) { antes = a; aoMudar(); } };
  function situacao() {
    if (s.cheia) return 'cheia';
    if (s.amigo && Date.now() - s.visto < SUMIU) return 'junto';
    if (!s.direto && !s.reserva && !peer?.open) return pronto ? 'semrede' : 'ligando';
    return s.amigo ? 'ausente' : 'esperando';
  }
  // am = quem ocupa a cadeira do jogador 2: um terceiro aparelho descobre por aí que a sala está cheia
  const assina = o => ({ ...o, de: eu, p: papel, ...(papel === 'w' && s.amigo ? { am: s.amigo } : {}) });
  function envia(o) {
    if (fim) return; o = assina(o);
    if (con?.open) try { con.send(o); } catch { }
    if (ch && linhas.some(l => l.aberto)) cifra(ch.chave, o).then(b => { for (const l of linhas) l.envia(b); }).catch(() => { });
  }
  let ultimoOi = 0;
  const oi = () => { ultimoOi = Date.now(); const m = partida(); envia({ t: 'oi', j: m.j, n: m.mv.length }); };
  const manda = () => { ultimoFull = Date.now(); envia({ t: 'full', ...partida() }); };
  function recebe(d, via) {
    if (fim || !d || typeof d !== 'object' || d.de === eu) return;
    if (d.p === papel) return;                       // outro aparelho do mesmo lado
    const de = d.de || 'antigo';                     // versão anterior do jogo não manda identidade
    if (papel === 'b' && d.am && d.am !== eu && d.am !== 'antigo') { s.cheia = true; if (Date.now() - ultimoOi > 2000) oi(); avisa(); return; }
    if (papel === 'w' && s.amigo && s.amigo !== de && Date.now() - s.visto < VAGO) { // cadeira ocupada; vaga se o outro sumir por 1 minuto
      if (via) { const m = partida(); try { via.send(assina({ t: 'oi', j: m.j, n: m.mv.length })); } catch { } setTimeout(() => { if (via !== con) try { via.close(); } catch { } }, 800); } else oi();
      return;
    }
    if (via && via !== con) { try { con?.close(); } catch { } con = via; }
    s.amigo = de; s.cheia = false;
    if (d.t === 'tchau') { s.visto = 0; avisa(); return; }
    const novo = Date.now() - s.visto >= SUMIU; s.visto = Date.now();
    if (novo) oi();
    if (d.t === 'oi') {
      const m = partida();
      if ((m.j > d.j || m.j === d.j && m.mv.length > d.n) && Date.now() - ultimoFull > 900) manda();
    } else if (d.t === 'full' && valida(d)) {
      const dele = { j: Number.isInteger(d.j) ? d.j : partida().j, mv: d.mv }, q = compara(partida(), dele);
      if (q === 'aplica') aoReceber(dele); else if (q === 'manda' && Date.now() - ultimoFull > 900) manda();
    }
    avisa();
  }
  // ---- caminho direto
  function ligaCon(c) {
    c.on('open', () => { if (fim) return c.close(); if (papel === 'b') { con = c; falhas = 0; }
      try { const m = partida(); c.send(assina({ t: 'oi', j: m.j, n: m.mv.length })); c.send(assina({ t: 'full', ...m })); } catch { }
      if (papel === 'w') setTimeout(() => { const m = partida(); if (!s.amigo && c.open) recebe({ t: 'oi', p: 'b', j: m.j, n: m.mv.length }, c); }, 2500); // versão antiga do jogo entra calada
      avisa(); });
    c.on('data', d => recebe(d, c));
    c.on('close', () => { if (con === c) { con = null; if (!s.reserva) s.visto = Math.min(s.visto, Date.now() - SUMIU + 3000); avisa(); procura(3000); } });
    c.on('error', () => { });
  }
  function procura(ms) { clearTimeout(tentaPeer); if (!fim) tentaPeer = setTimeout(ligaPeer, ms); }
  function ligaPeer() {
    clearTimeout(tentaPeer); if (fim || con?.open) return;
    if (peer && !peer.destroyed && peer.open) { if (papel === 'b') { try { pend?.close(); } catch { } const c = pend = peer.connect(prefixo + codigo, { reliable: true }); if (c) ligaCon(c); procura(++falhas > 4 ? 60000 : 12000); } return; }
    try { peer?.destroy(); } catch { }
    const p = peer = papel === 'w' ? new Peer(prefixo + codigo, peerOpts) : new Peer(peerOpts);
    p.on('open', () => { if (peer !== p) return; avisa(); if (papel === 'b') ligaPeer(); });
    p.on('connection', c => { if (papel === 'w') ligaCon(c); else c.close(); });
    p.on('disconnected', () => { if (peer === p && !fim) { avisa(); setTimeout(() => { try { if (peer === p && !p.destroyed && p.disconnected) p.reconnect(); } catch { } }, 2000); } });
    p.on('error', e => {
      if (peer !== p || fim) return;
      if (e.type === 'peer-unavailable') return procura(6000);   // o amigo ainda não abriu a sala
      if (!p.open && !con?.open) { try { p.destroy(); } catch { } procura(e.type === 'unavailable-id' ? 8000 : 5000); }
      avisa();
    });
  }
  // ---- caminho de reserva
  async function ligaReserva() {
    if (!reles.length || !globalThis.crypto?.subtle) return;
    ch = await chaves(codigo); if (fim) return;
    linhas = reles.map(u => abreRele(u, ch.topico, {
      aoReceber: b => decifra(ch.chave, b).then(d => recebe(d, null)).catch(() => { }),
      aoMudar: () => { avisa(); if (linhas.some(l => l.aberto)) oi(); }
    }));
  }
  let voltas = 0;
  const pulso = setInterval(() => {
    voltas++;
    // ligado direto, a reserva fica só de prontidão
    if (con?.open) { try { const m = partida(); con.send(assina({ t: 'oi', j: m.j, n: m.mv.length })); } catch { } if (voltas % 5 === 0) oi(); }
    else oi();
    avisa();
  }, PULSO);
  setTimeout(() => { pronto = true; avisa(); }, 9000);
  ligaReserva().catch(() => { }); ligaPeer();
  return Object.assign(s, {
    manda,
    acorda() { for (const l of linhas) l.acorda(); try { if (peer?.disconnected && !peer.destroyed) peer.reconnect(); } catch { } if (!con?.open) procura(200); oi(); avisa(); },
    tchau() { envia({ t: 'tchau' }); },
    fecha() { if (fim) return; envia({ t: 'tchau' }); fim = true; clearInterval(pulso); clearTimeout(tentaPeer); setTimeout(() => { for (const l of linhas) l.fecha(); try { con?.close(); } catch { } try { peer?.destroy(); } catch { } }, 250); }
  });
}
