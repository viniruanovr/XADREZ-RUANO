// Conta, ranking e procura de adversário. Sem servidor configurado (VITE_SUPA_URL e VITE_SUPA_KEY), nada disso aparece.
import { $ } from './state.js';
import { imagem } from './arte2d.js';
import { app } from './aparelho.js';
import { junta, lista } from './historico.js';

const env = import.meta.env;
export const temConta = !!env.VITE_SUPA_URL || env.DEV && !!window.nuvemDeTeste; // o de teste é o banco dos testes, e não existe no jogo pronto
let nuvem = null, eu = null, perfil = null, lugar = 0, H = null, espera = null, editando = false;
export const conta = { get perfil() { return perfil; }, get id() { return eu; } };
async function liga() { return nuvem ||= env.DEV && window.nuvemDeTeste || (await import('./nuvem.js')).nuvem; }

const ERROS = {
  apelido_formato: 'Use de 3 a 16 letras ou números, sem espaço.', apelido_barrado: 'Esse apelido não pode. Escolha outro.', apelido_em_uso: 'Alguém já usa esse apelido.', apelido_cedo: 'O apelido só pode mudar uma vez a cada 7 dias.',
  convite_nao_existe: 'Esse convite não vale mais. Peça outro ao seu amigo.', convite_cheio: 'Esse convite já foi usado.', ja_jogando: 'Você tem uma partida valendo em andamento. Termine ela antes.', sem_conta: 'Entre na sua conta de novo.'
};
const SEM_LOGIN = 'O login não foi concluído. Toque em Entrar para tentar de novo.';
const explica = e => ERROS[e.message] || 'Não deu para falar com o servidor. Confira a internet e tente de novo.';
const limpo = t => { const d = document.createElement('i'); d.textContent = t; return d.innerHTML; };
const mil = n => n.toLocaleString('pt-BR');
const LETRAS = 'abcdefghjkmnpqrstuvwxyz23456789', sorteia = n => [...crypto.getRandomValues(new Uint8Array(n))].map(x => LETRAS[x % LETRAS.length]).join('');

async function carrega() {
  await liga(); eu = await nuvem.sessao(); perfil = eu ? await nuvem.perfil(eu) : null; lugar = perfil?.partidas >= 5 ? await nuvem.lugar(eu) : 0;
}
// o ranking só aparece com o login Google ligado no servidor; depois de visto uma vez, continua aparecendo sem internet
async function aberto() {
  if (!env.VITE_SUPA_URL || env.DEV && window.nuvemDeTeste) return true;
  try { if (localStorage.getItem('xadrezRanking')) return true; } catch { }
  try {
    const r = await fetch(env.VITE_SUPA_URL + '/auth/v1/settings', { headers: { apikey: env.VITE_SUPA_KEY } }), sim = (await r.json()).external.google === true;
    if (sim) localStorage.setItem('xadrezRanking', '1'); return sim;
  } catch { return false; }
}
// H = o que app.js empresta: joga(resposta, adversario), convida(url, botão), aviso, tela(nome), aoMudar
export async function ligaConta(ajuda) {
  H = ajuda; if (!temConta || !await aberto()) return; $('goRank').hidden = $('goVale').hidden = false;
  $('goRank').onclick = $('goVale').onclick = () => H.tela('startRank');
  $('rankEu').addEventListener('click', toque); $('contaCaixa').addEventListener('click', toque);
  // o app do Android chama na volta do login; sem código = a pessoa desistiu no meio
  window.entrou = async code => { H.tela('startRank'); if (!code) return H.aviso(SEM_LOGIN); try { await liga(); await nuvem.entrou(code); await chegou(); } catch (e) { H.aviso(explica(e)); } };
  const q = new URLSearchParams(location.search), duelo = q.get('duelo');
  if (duelo) try { localStorage.setItem('xadrezDuelo', JSON.stringify({ codigo: duelo, dt: Date.now() })); } catch { }
  const voltou = q.has('code') || q.has('error'), sabida = voltou || env.DEV && window.nuvemDeTeste || localStorage.getItem('xadrezConta');
  if (voltou || duelo) H.tela('startRank');
  if (q.has('error')) H.aviso(SEM_LOGIN);
  if (!sabida) return; // quem nunca entrou não baixa nada
  try { await chegou(); } catch { } if (voltou) history.replaceState(null, '', location.pathname);
}
// acabou de entrar ou abriu o jogo já com a conta
async function chegou() {
  await carrega(); pinta(); H.aoMudar(); if (!perfil) return;
  sincroniza().catch(() => { });
  const d = convite(); if (d) return entraDuelo(d);
  const r = await nuvem.jogo({ acao: 'atual' }); if (r.partida?.estado === 'jogando') { espera = null; volta = r; $('voltaVale').hidden = false; }
}
let volta = null;
export async function voltaValendo() { const r = await nuvem.jogo({ acao: 'atual' }).catch(() => volta); $('voltaVale').hidden = true; volta = null; if (r?.partida?.estado === 'jogando') comeca(r); else H.aviso('Essa partida já acabou.'); }
export const semVolta = () => { $('voltaVale').hidden = true; };

function convite() { try { const d = JSON.parse(localStorage.getItem('xadrezDuelo')); return d && Date.now() - d.dt < 36e5 ? d.codigo : null; } catch { return null; } }
async function entraDuelo(codigo) {
  localStorage.removeItem('xadrezDuelo');
  try { const r = await nuvem.jogo({ acao: 'entra', codigo }); if (r.partida.estado === 'jogando') comeca(r); else { espera = { r, codigo }; vigia(); } } catch (e) { H.aviso(explica(e)); }
}

// histórico do aparelho e da conta ficam iguais
async function sincroniza() {
  const la = (await nuvem.guardadas()).map(x => x.dados), tem = new Set(la.map(p => String(p.id))), falta = lista().filter(p => !tem.has(String(p.id)));
  if (falta.length) await nuvem.guarda(falta); junta(la);
}
export const guardaPartida = p => { if (perfil) nuvem.guarda([p]).catch(() => { }); };
export const esquecePartidas = () => { if (perfil) nuvem.esquece().catch(() => { }); };

// ---------- procurar adversário ou esperar o amigo do convite ----------
let passo = 0;
function vigia() {
  clearTimeout(passo); pinta(); if (!espera) return;
  passo = setTimeout(async () => {
    const e = espera; if (!e) return;
    try {
      const r = e.codigo ? await nuvem.partida(e.r.partida.id).then(p => p?.estado === 'jogando' ? nuvem.jogo({ acao: 'le', id: p.id }) : p ? { partida: p } : null) : await nuvem.jogo({ acao: 'procura' });
      if (espera !== e) return; if (!r) { espera = null; return pinta(); } if (r.partida.estado === 'jogando') return comeca(r); e.erro = false;
    } catch (x) { if (x.doServidor) { espera = null; H.aviso(explica(x)); return pinta(); } e.erro = true; }
    vigia();
  }, espera.codigo ? 2500 : 4000);
}
export async function procura() {
  if (espera) return; const e = espera = { r: null }; pinta();
  try { const r = await nuvem.jogo({ acao: 'procura' }); if (espera !== e) return; if (r.partida.estado === 'jogando') return comeca(r); e.r = r; vigia(); } catch (x) { espera = null; pinta(); H.aviso(explica(x)); }
}
async function desafia() {
  if (espera) return; const codigo = sorteia(8), e = espera = { codigo }; pinta();
  try { e.r = await nuvem.jogo({ acao: 'convida', codigo }); if (espera === e) vigia(); } catch (x) { espera = null; pinta(); H.aviso(explica(x)); }
}
export function paraDeProcurar() { if (!espera) return; espera = null; clearTimeout(passo); nuvem.jogo({ acao: 'cancela' }).catch(() => { }); pinta(); }
async function comeca(r) {
  espera = null; clearTimeout(passo); pinta(); const g = r.partida, outro = g.brancas === eu ? g.pretas : g.brancas;
  const adversario = await nuvem.perfil(outro).catch(() => null) || { id: outro, apelido: 'Adversário', peca: 'p', nota: 1000 };
  H.joga({ nuvem, eu, adversario, resposta: r });
}
export async function acabou() { try { await carrega(); pinta(); } catch { } }

// ---------- telas ----------
const GOOGLE = '<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.700 1.200 9.200 3.600l6.900-6.900C35.900 2.400 30.500 0 24 0 14.600 0 6.500 5.400 2.600 13.200l8 6.200C12.400 13.700 17.700 9.500 24 9.500z"/><path fill="#4285F4" d="M47 24.500c0-1.600-.2-3.100-.4-4.500H24v9h12.900c-.6 3-2.300 5.500-4.800 7.200l7.700 6C44.400 38 47 31.800 47 24.500z"/><path fill="#FBBC05" d="M10.500 28.600a14.500 14.500 0 0 1 0-9.200l-8-6.200a24 24 0 0 0 0 21.600l8-6.200z"/><path fill="#34A853" d="M24 48c6.500 0 11.900-2.100 15.900-5.800l-7.700-6c-2.200 1.500-4.900 2.300-8.200 2.300-6.300 0-11.600-4.200-13.500-9.900l-8 6.200C6.500 42.600 14.600 48 24 48z"/></svg>';
const NOMES = { p: 'Caramelo', n: 'Motoboy', b: 'Planta', r: 'Filtro', q: 'Onça', k: 'Arara' };
const formulario = p => `<label class="campo">Seu apelido<input id="apelido" maxlength="16" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="De 3 a 16 letras ou números" value="${p ? limpo(p.apelido) : ''}"></label><p class="miudo">É só isso que os outros veem. Não use o seu nome completo.</p>
 <div class="rostos" role="radiogroup" aria-label="Sua peça">${Object.entries(NOMES).map(([k, n]) => `<button type="button" role="radio" data-rosto="${k}" aria-checked="${k === (p?.peca || 'p')}" aria-label="${n}"><img src="${imagem('w' + k)}" alt=""></button>`).join('')}</div><p class="erro" id="contaErro" hidden></p>`;
function pinta() {
  if (!temConta) return; const c = $('rankEu');
  if (!eu) c.innerHTML = `<p>Entre para jogar valendo pontos e aparecer no ranking. Seu nome, sua foto e seu e-mail não aparecem para ninguém.</p><label class="chave"><span>Tenho 13 anos ou mais</span><input type="checkbox" id="tenho13"><i></i></label><button class="google" data-faz="entra">${GOOGLE}<span>Entrar com o Google</span></button>`;
  else if (!perfil) c.innerHTML = '<h3>Como quer ser chamado?</h3>' + formulario(null) + '<button class="grande terra" data-faz="salva"><span>Pronto</span></button>';
  else c.innerHTML = `<button class="cracha" data-faz="conta"><img src="${imagem('w' + perfil.peca)}" alt=""><span><b>${limpo(perfil.apelido)}</b><small>${lugar ? lugar + 'º lugar' : perfil.partidas >= 5 ? 'No ranking' : 5 - perfil.partidas === 1 ? 'Falta 1 partida para entrar no ranking' : 'Faltam ' + (5 - perfil.partidas) + ' partidas para entrar no ranking'}</small></span><em>${mil(perfil.nota)}<small>pontos</small></em></button>` + (espera
    ? `<div class="procurando"><b>${espera.codigo ? 'Esperando seu amigo entrar' : 'Procurando adversário'}<i class="thinking on"><i></i><i></i><i></i></i></b><small>${espera.erro ? 'Sem conexão com a internet. Continuo tentando.' : espera.codigo ? 'Mande o convite e deixe esta tela aberta.' : 'Deixe esta tela aberta. A partida começa sozinha.'}</small><div class="row">${espera.codigo && espera.r ? '<button class="btn amar" data-faz="convite">Mandar convite</button>' : ''}<button class="btn" data-faz="para">Cancelar</button></div></div>`
    : '<button class="grande terra" data-faz="procura"><span>Procurar adversário<small>10 minutos para cada um, mais 5 segundos por lance</small></span></button><button class="btn" data-faz="desafia">Desafiar um amigo valendo</button>');
  if (!$('contaCaixa').contains(document.activeElement)) $('contaCaixa').innerHTML = perfil ? formulario(perfil) + '<button class="btn terra" data-faz="salva">Salvar</button><button class="btn" data-faz="sai">Sair desta conta</button><button class="apaga" data-faz="apaga">Apagar minha conta</button>' : '';
}
async function pintaLista() {
  const l = $('rankLista'); if (!l.children.length) l.innerHTML = '<p class="vazio">Carregando…</p>';
  try {
    await liga(); const r = await nuvem.ranking();
    l.innerHTML = r.length ? r.map(p => `<div class="posto${p.id === eu ? ' eu' : ''}"><b>${p.lugar}º</b><img src="${imagem('w' + p.peca)}" alt=""><span><b>${limpo(p.apelido)}</b><small>${p.vitorias} ${p.vitorias === 1 ? 'vitória' : 'vitórias'} em ${p.partidas} partidas</small></span><em>${mil(p.nota)}</em></div>`).join('') : '<p class="vazio">Ninguém completou 5 partidas valendo ainda. Dá para ser a primeira pessoa da lista.</p>';
  } catch { l.innerHTML = '<p class="vazio">Sem conexão com o servidor. O resto do jogo funciona normalmente.</p>'; }
}
export function abreTela(nome) { editando = nome === 'startConta'; if (temConta && ['startRank', 'startConta'].includes(nome)) { pinta(); if (nome === 'startRank') pintaLista(); } }

let certeza = 0;
async function toque(e) {
  const b = e.target.closest('button'); if (!b) return; const caixa = e.currentTarget;
  if (b.dataset.rosto) { for (const o of b.parentNode.children) o.setAttribute('aria-checked', o === b); return; }
  const faz = b.dataset.faz, diz = t => { const x = caixa.querySelector('#contaErro'); if (x) { x.textContent = t; x.hidden = false; } else H.aviso(t); };
  try {
    if (faz === 'entra') {
      if (!$('tenho13').checked) return H.aviso('Marque que você tem 13 anos ou mais.'); if (app && !app.entra) return H.aviso('Este app é de antes do login. Baixe o app novo no site do jogo.');
      b.disabled = true; await liga(); await nuvem.entra(app); setTimeout(() => { b.disabled = false; }, 4000);
    } else if (faz === 'salva') {
      b.disabled = true; await nuvem.rpc('salva_perfil', { p_apelido: caixa.querySelector('#apelido').value.trim(), p_peca: caixa.querySelector('[data-rosto][aria-checked=true]').dataset.rosto });
      const novo = !perfil; document.activeElement?.blur(); if (novo) await chegou(); else { await carrega(); pinta(); } if (editando) H.tela('startRank'); else pintaLista(); H.aoMudar();
    } else if (faz === 'conta') H.tela('startConta'); else if (faz === 'procura') procura(); else if (faz === 'desafia') desafia(); else if (faz === 'para') paraDeProcurar();
    else if (faz === 'convite') H.convida(location.href.split(/[?#]/)[0] + '?duelo=' + espera.codigo, b);
    else if (faz === 'sai') { paraDeProcurar(); await nuvem.sai(); eu = perfil = null; pinta(); H.aoMudar(); H.tela('startRank'); }
    else if (faz === 'apaga') {
      if (Date.now() - certeza > 6000) { certeza = Date.now(); b.textContent = 'Toque de novo: apaga apelido, pontos e histórico da conta, e não tem volta'; setTimeout(() => { if (b.isConnected) b.textContent = 'Apagar minha conta'; }, 6000); return; }
      certeza = 0; b.disabled = true; espera = null; await nuvem.rpc('apaga_conta'); await nuvem.sai(); eu = perfil = null; pinta(); H.aoMudar(); H.tela('startRank'); H.aviso('Conta apagada.');
    }
  } catch (x) { b.disabled = false; diz(explica(x)); }
}
