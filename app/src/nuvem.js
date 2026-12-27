// A conversa com o servidor (Supabase): conta, ranking e partidas valendo. Só é baixado por quem usa a conta.
import { createClient } from '@supabase/supabase-js';

const env = import.meta.env, VOLTA_APP = 'br.com.xadrezim.jogo://entrou';
const banco = createClient(env.VITE_SUPA_URL, env.VITE_SUPA_KEY, { auth: { flowType: 'pkce', storageKey: 'xadrezConta' } });
const certo = ({ data, error }) => { if (error) throw Object.assign(new Error(error.message), { doServidor: error.code === 'P0001' }); return data; };

export const nuvem = {
  async sessao() { return (await banco.auth.getSession()).data.session?.user.id || null; },
  // no app a página do Google abre no navegador do aparelho e volta por um endereço próprio (window.entrou)
  async entra(app) {
    const { data, error } = await banco.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: app ? VOLTA_APP : location.href.split(/[?#]/)[0], skipBrowserRedirect: !!app, queryParams: { prompt: 'select_account' } } });
    if (error) throw error; if (app) app.entra(data.url);
  },
  async entrou(code) { certo(await banco.auth.exchangeCodeForSession(code)); },
  async sai() { await banco.auth.signOut({ scope: 'local' }); },
  async rpc(nome, valores) { return certo(await banco.rpc(nome, valores)); },
  // pedido para a função "jogo"; erro com doServidor = o servidor respondeu e recusou
  async jogo(pedido) {
    const { data, error } = await banco.functions.invoke('jogo', { body: pedido }); if (!error) return data;
    let erro = ''; try { erro = (await error.context.json()).erro; } catch { } throw Object.assign(new Error(erro || 'rede'), { doServidor: !!erro && erro !== 'servidor' });
  },
  async perfil(id) { return certo(await banco.from('perfis').select('id,apelido,peca,nota,partidas,vitorias,empates,derrotas').eq('id', id).maybeSingle()); },
  async ranking() { return certo(await banco.from('ranking').select('*').order('lugar').order('apelido').limit(100)); },
  async lugar(id) { return certo(await banco.from('ranking').select('lugar').eq('id', id).maybeSingle())?.lugar || 0; },
  async partida(id) { return certo(await banco.from('partidas').select('*').eq('id', id).maybeSingle()); },
  escuta(id, recebe) {
    const canal = banco.channel('partida-' + id).on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'partidas', filter: 'id=eq.' + id }, m => recebe(m.new)).subscribe();
    return () => banco.removeChannel(canal);
  },
  async guardadas() { return certo(await banco.from('guardadas').select('id,dados')); },
  async guarda(lista) { certo(await banco.from('guardadas').upsert(lista.map(p => ({ id: String(p.id), dados: p, dt: new Date(p.dt).toISOString() })))); },
  async esquece() { const id = await this.sessao(); if (id) certo(await banco.from('guardadas').delete().eq('dono', id)); }
};
