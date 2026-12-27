// Partida valendo ranking. Faz o papel da sala (online.js) para app.js, mas quem manda é o servidor:
// ele confere cada lance, conta o tempo e diz quem venceu. Aqui o lance aparece na hora e é acertado depois.
import { abre, aperta } from './historico.js';

const PULSO = 5000;
// locais() devolve os lances que estão na tela; aoReceber(mv) troca pelos do servidor; aoMudar() redesenha
export function abreValendo({ nuvem, eu, adversario, resposta, locais, aoReceber, aoMudar }) {
  let g = resposta.partida, erroRelogio = Date.now() - Date.parse(resposta.agora), fim = false, mandando = false, visto = Date.now(), caiu = false, pediu = 0;
  const lado = g.brancas === eu ? 'w' : 'b';
  const s = { valendo: true, cheia: false, lado, amigo: adversario.id, adversario, get g() { return g; }, situacao: () => caiu ? 'semrede' : 'junto', relogio, manda, desiste: () => pede('desiste'), empate: () => pede('empate'), acorda: le, tchau() { }, fecha };
  function recebe(n, agora, forca) {
    if (fim || !n) return; if (agora) erroRelogio = Date.now() - Date.parse(agora); visto = Date.now(); caiu = false;
    if (n.n < g.n || g.estado === 'fim') return aoMudar(); // chegou atrasado
    const tela = locais().length; g = n; if (g.n > tela || forca && g.n !== tela) aoReceber(abre(g.lances)); aoMudar();
  }
  async function pede(acao, mais) {
    try { const r = await nuvem.jogo({ acao, id: g.id, ...mais }); recebe(r.partida, r.agora, acao === 'lance' || r.partida.estado === 'fim'); return true; } // empate e tempo não desfazem um lance que está indo
    catch (e) { if (e.doServidor) { await le(true); return true; } caiu = true; if (!fim) aoMudar(); return false; }
  }
  async function le(forca) { try { recebe(await nuvem.partida(g.id), null, forca === true && !mandando); } catch { caiu = true; if (!fim) aoMudar(); } }
  // manda o lance que está na tela e o servidor ainda não tem; sem internet, tenta de novo até conseguir
  async function manda() {
    if (mandando) return; mandando = true;
    for (let i = 0; !fim && g.estado === 'jogando' && locais().length === g.n + 1; i++) {
      if (i) await new Promise(ok => setTimeout(ok, Math.min(1000 * i, 5000)));
      await pede('lance', { n: g.n, lance: aperta(locais().slice(g.n, g.n + 1)) });
    }
    mandando = false;
  }
  // segundos que sobram para cada lado, pelo relógio do servidor. Os dois primeiros lances têm 1 minuto cada
  function relogio(c) {
    const vez = g.n % 2 ? 'b' : 'w'; let t = c === 'w' ? g.tempo_w : g.tempo_b;
    if (g.estado === 'jogando' && c === vez) { if (g.n < 2) t = 60000; if (!mandando) t -= Math.max(0, Date.now() - erroRelogio - Date.parse(g.desde)); }
    return Math.max(0, t / 1000);
  }
  const solta = nuvem.escuta(g.id, n => recebe(n));
  const pulso = setInterval(() => {
    if (g.estado !== 'jogando') return;
    if (Date.now() - visto > PULSO && !mandando) le();
    if (!relogio(g.n % 2 ? 'b' : 'w') && Date.now() - pediu > 3000) { pediu = Date.now(); setTimeout(() => { if (!fim && g.estado === 'jogando') pede('tempo'); }, 700); }
  }, 1000);
  function fecha() { fim = true; clearInterval(pulso); solta(); }
  return s;
}

// como a partida acabou, no formato de G.over; null enquanto está jogando
export function fimDe(g, NOME) {
  if (g.estado !== 'fim') return null; const v = g.vencedor, p = v === 'w' ? 'b' : 'w';
  if (g.motivo === 'anulada') return { title: 'Partida anulada', sub: 'Acabou antes de os dois jogarem. Não conta para ninguém.' };
  if (v) return { win: v, title: g.motivo === 'mate' ? 'Xeque-mate! ' + NOME[v] + ' venceu' : NOME[v] + ' venceu', sub: { mate: 'O rei arara do ' + NOME[p] + ' não tem para onde fugir.', tempo: 'Tempo esgotado', desistencia: 'O ' + NOME[p] + ' desistiu.' }[g.motivo] };
  return { title: g.motivo === 'afogado' ? 'Empate por afogamento' : 'Empate', sub: { acordo: 'Os dois combinaram.', tempo: 'Tempo esgotado e rei adversário sozinho.', repeticao: 'A mesma posição se repetiu 3 vezes.', '50lances': '50 lances sem captura nem movimento de peão.', material: 'Não sobrou material para dar xeque-mate.', afogado: 'Quem estava na vez não tinha lance.' }[g.motivo] || '' };
}
