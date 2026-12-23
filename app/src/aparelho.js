// O jogo como app instalado: atualização sozinha, botão de instalar e tela acesa durante a partida.
import { registerSW } from 'virtual:pwa-register';
import { $, G, Clay } from './state.js';

const noMenu = () => $('startModal').classList.contains('on');
const instalado = () => matchMedia('(display-mode: standalone),(display-mode: fullscreen)').matches || navigator.standalone === true;
let reg = null, nova = false, convite = null, trava = null, procurando = 0;

export function ligaApp() {
  // ---- versão
  const versao = $('versao'), diz = t => { versao.textContent = 'Versão ' + __VERSAO__ + (t ? ' · ' + t : ''); };
  diz('');
  const aplica = registerSW({
    onRegisteredSW(_, r) { reg = r; },
    // a versão nova já foi baixada inteira: troca na hora se estiver no menu; no meio da partida, avisa e espera
    onNeedRefresh() { nova = true; diz('atualização pronta'); $('novaVersao').hidden = false; if (menuParado()) troca(); }
  });
  // no menu, sem sala aberta nem link colado: recarregar não atrapalha ninguém
  const menuParado = () => noMenu() && !(G.mode === 'online' && G.sala) && !Clay.lab && document.activeElement?.tagName !== 'INPUT';
  let indo = false;
  const troca = () => {
    if (indo) return; indo = true; diz('atualizando…');
    const recarrega = () => location.reload();
    navigator.serviceWorker.addEventListener('controllerchange', recarrega, { once: true });
    setTimeout(recarrega, 6000); // se o navegador não avisar da troca, recarrega assim mesmo
    aplica(true);
  };
  $('novaVersao').onclick = troca; // a partida fica guardada e volta depois de recarregar
  new MutationObserver(() => { if (nova && menuParado()) troca(); }).observe($('startModal'), { attributes: true, attributeFilter: ['class'] });
  const procura = async manual => {
    if (!reg || !navigator.onLine) { if (manual) diz(reg ? 'sem internet' : 'atualização indisponível neste navegador'); return; }
    if (!manual && Date.now() - procurando < 6e4) return; procurando = Date.now();
    if (manual) diz('procurando…');
    try { await reg.update(); if (manual && !nova) diz(reg.installing || reg.waiting ? 'baixando a nova…' : 'é a mais nova'); }
    catch (e) { if (manual) diz('não consegui procurar agora'); }
  };
  versao.onclick = () => nova ? troca() : procura(true);
  setInterval(procura, 15 * 6e4);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') { procura(); acende(); } });

  // ---- instalar
  const botao = $('instala'), dica = $('instalaDica'), android = /android/i.test(navigator.userAgent), apple = /iphone|ipad/i.test(navigator.userAgent) || navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
  const mostra = () => { botao.hidden = instalado() || !(convite || android || apple); };
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); convite = e; mostra(); });
  addEventListener('appinstalled', () => { convite = null; botao.hidden = true; dica.textContent = 'Instalado. Abra pelo ícone do caramelo.'; });
  botao.onclick = async () => {
    if (convite) { const c = convite; convite = null; c.prompt(); await c.userChoice; mostra(); return; }
    dica.textContent = apple ? 'No Safari: toque em Compartilhar e depois em Adicionar à Tela de Início.' : 'No Chrome: abra o menu de três pontos e toque em Adicionar à tela inicial ou Instalar app.';
  };
  mostra();

  // ---- tela acesa enquanto há partida na tela
  async function acende() {
    if (!navigator.wakeLock || document.visibilityState !== 'visible') return;
    const quer = !noMenu() && !G.over;
    try {
      if (quer && !trava) { trava = await navigator.wakeLock.request('screen'); trava.addEventListener('release', () => { trava = null; }); }
      else if (!quer && trava) { await trava.release(); }
    } catch (e) { trava = null; }
  }
  setInterval(acende, 5000);
}
