// Porta de entrada do servidor do Xadrezim: descobre quem está pedindo e entrega para regras.js.
import { createClient } from 'npm:@supabase/supabase-js@2.121.0';
import { Erro, trata } from './regras.js';

const CORS = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type', 'Access-Control-Allow-Methods': 'POST, OPTIONS' };
const responde = (corpo: unknown, status = 200) => new Response(JSON.stringify(corpo), { status, headers: { ...CORS, 'Content-Type': 'application/json' } });
// a chave secreta só existe aqui no servidor, posta pelo próprio Supabase
const banco = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, { auth: { persistSession: false, autoRefreshToken: false } });
const db = {
  async rpc(nome: string, valores: Record<string, unknown>) {
    const { data, error } = await banco.rpc(nome, valores);
    if (error) throw error.code === 'P0001' ? new Erro(error.message) : error;
    return data;
  },
  async partida(id: string) {
    const { data, error } = await banco.from('partidas').select('*').eq('id', id).maybeSingle();
    if (error) throw error;
    return data;
  }
};

Deno.serve(async req => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS });
  if (req.method !== 'POST') return responde({ erro: 'pedido' }, 405);
  try {
    const { data: { user } } = await banco.auth.getUser((req.headers.get('Authorization') || '').replace(/^Bearer /, ''));
    if (!user) return responde({ erro: 'sem_conta' }, 401);
    const texto = await req.text(); if (texto.length > 500) return responde({ erro: 'pedido' }, 413);
    return responde(await trata(JSON.parse(texto), user.id, db));
  } catch (e) {
    if (e instanceof Erro) return responde({ erro: e.message }, 400);
    if (e instanceof SyntaxError) return responde({ erro: 'pedido' }, 400);
    console.error(e); return responde({ erro: 'servidor' }, 500);
  }
});
