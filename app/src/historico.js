// Partidas terminadas neste aparelho: guarda, soma os pontos de treino e desenha a lista. Quem mostra o replay é app.js.
const CHAVE = 'xadrezHistorico', MAXIMO = 200, L64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
export const NIVEL = { 1: 'Fácil', 2: 'Médio', 3: 'Difícil' }, VALE = { 1: 10, 2: 25, 3: 60 };

// lances em 3 letras cada um: casa de saída, casa de chegada e promoção ("." = nenhuma)
export const aperta = mv => mv.map(([f, t, p]) => L64[f] + L64[t] + (p || '.')).join('');
export const abre = s => (s.match(/.{3}/g) || []).map(x => [L64.indexOf(x[0]), L64.indexOf(x[1]), x[2] === '.' ? '' : x[2]]);

export function lista() { try { const d = JSON.parse(localStorage.getItem(CHAVE)); return Array.isArray(d) ? d : []; } catch (e) { return []; } }
const grava = l => { try { localStorage.setItem(CHAVE, JSON.stringify(l.slice(0, MAXIMO))); } catch (e) { } };
// a mesma partida nunca entra duas vezes: quem desfaz depois do fim e termina de novo troca o registro
export function registra(p) { const l = lista(), i = l.findIndex(x => x.id === p.id); if (i >= 0) l.splice(i, 1, { ...p, dt: l[i].dt }); else l.unshift(p); grava(l); }
// junta o que veio da conta com o que está no aparelho, da mais nova para a mais antiga
export function junta(outras) { const l = lista(), tem = new Set(l.map(p => String(p.id))); grava([...l, ...outras.filter(p => p && !tem.has(String(p.id)))].sort((a, b) => b.dt - a.dt)); }
export const tira = id => grava(lista().filter(x => x.id !== id));
export const limpa = () => grava([]);

// v = venceu, d = perdeu, e = empate; dois no mesmo aparelho não é vitória de ninguém em especial
export const resultado = p => p.modo === 'dupla' ? '' : !p.win ? 'e' : p.win === p.lado ? 'v' : 'd';
export function pontos(p) {
  if (p.modo !== 'cpu') return 0; const r = resultado(p), v = VALE[p.nivel] || 0;
  return Math.round((r === 'v' ? v : r === 'e' ? v / 3 : 0) * (p.ajuda ? .5 : 1));
}
export function soma(l) {
  const s = { pontos: 0, v: 0, d: 0, e: 0, seguidas: 0 }; let vale = true;
  for (const p of l) { const r = resultado(p); if (!r) continue; s[r]++; s.pontos += pontos(p); if (r !== 'v') vale = false; if (vale) s.seguidas++; }
  return s;
}
const dia = dt => { const d = new Date(dt), n = new Date(), h = d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }); return d.toDateString() === n.toDateString() ? 'hoje, ' + h : d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }) + ', ' + h; };
const TIME = { w: 'Amarelo', b: 'Vermelho' };
export function titulo(p) {
  if (p.modo === 'dupla') return p.win ? 'O ' + TIME[p.win] + ' venceu' : 'Empate';
  return { v: 'Você venceu', d: 'Você perdeu', e: 'Empate' }[resultado(p)];
}
export const detalhe = p => (p.modo === 'cpu' ? 'Computador, ' + NIVEL[p.nivel].toLowerCase() : p.modo === 'online' ? (p.vale ? 'Valendo, contra ' + p.adv : 'Partida online') : 'Dois no tablet') + ' · ' + Math.ceil(p.n / 2) + (p.n > 2 ? ' lances' : ' lance') + ' · ' + dia(p.dt);

export function desenha(placar, lugar, imagem, rever) {
  const l = lista(), s = soma(l), n = (v, t) => `<div><b>${v}</b><small>${t}</small></div>`;
  placar.innerHTML = `<div class="total"><b>${s.pontos.toLocaleString('pt-BR')}</b><small>pontos de treino</small></div>` + n(s.v, 'vitórias') + n(s.e, 'empates') + n(s.d, 'derrotas') + (s.seguidas > 1 ? `<p>${s.seguidas} vitórias seguidas</p>` : '');
  placar.hidden = !l.length; lugar.textContent = '';
  if (!l.length) { lugar.innerHTML = '<p class="vazio">Termine uma partida e ela aparece aqui, com todos os lances para rever.</p>'; return; }
  for (const p of l) {
    const b = document.createElement('button'), g = pontos(p); b.className = 'partida-feita ' + (resultado(p) || 'x');
    b.innerHTML = `<img src="${imagem((p.modo === 'dupla' ? p.win || 'w' : p.lado) + 'k')}" alt=""><span><b>${titulo(p)}</b><small></small></span>${g ? `<em>+${g}</em>` : ''}<svg class="ic" aria-hidden="true"><use href="#i-rever"/></svg>`;
    b.querySelector('small').textContent = detalhe(p); b.setAttribute('aria-label', titulo(p) + '. ' + detalhe(p) + '. Rever'); b.onclick = () => rever(p); lugar.appendChild(b);
  }
}
