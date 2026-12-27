// Entra na página antes do jogo e faz o papel de src/nuvem.js, falando com tests/mini-servidor.mjs
(() => {
  const chama = async (faz, v) => { const d = await (await fetch('http://localhost:8120', { method: 'POST', body: JSON.stringify({ u: localStorage.getItem('uidTeste'), faz, v }) })).json(); if ('erro' in d) throw Object.assign(new Error(d.erro), { doServidor: d.doServidor }); return d.r; };
  window.nuvemDeTeste = {
    sessao: async () => localStorage.getItem('uidTeste'), entra: async () => { localStorage.setItem('uidTeste', await chama('novo')); location.reload(); }, sai: async () => localStorage.removeItem('uidTeste'),
    rpc: (nome, valores) => chama('rpc', { nome, valores }), jogo: p => chama('jogo', p), perfil: id => chama('perfil', id), ranking: () => chama('ranking'), lugar: async id => (await chama('ranking')).find(p => p.id === id)?.lugar || 0,
    partida: id => chama('partida', id), guardadas: () => chama('guardadas'), guarda: l => chama('guarda', l), esquece: () => chama('esquece'),
    escuta(id, recebe) { let n = ''; const t = setInterval(async () => { const p = await chama('partida', id).catch(() => null), k = p && [p.n, p.estado, p.empate].join(); if (p && k !== n) { n = k; recebe(p); } }, 250); return () => clearInterval(t); }
  };
})();
