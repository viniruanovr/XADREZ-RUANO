// Os lugares do jogo. Um tema novo (Golden City, parceiros) entra só por aqui: as cores do tabuleiro, o cenário e as peças que usa.
// pecas = pasta em public/skins; cenario = função em src/cenario.js; fundo = cor da tela da partida (texto claro tem de ler bem em cima).
// miolo e lados: o que o X da marca mostra no meio e nas quatro casas vazias (src/marca.js).
import { Clay, guardaAjustes } from './state.js';

const azulejo = { escura: '#1C4E93', clara: '#F3E8D0', flor: '#F3E8D0', miolo: '#1C4E93', moldura: '#5A3623', friso: '#F1B92B', letra: '#F1B92B', rejunte: '#A59C8D', insinua: ['#2A5DA5', '#EADDBF'] };
const praca = {
  nome: 'Praça do Caramelo', diz: 'Mesa de granilite, no fim da tarde', pecas: 'brazilian-core', foto: 'cenarios/praca-foto.webp',
  cenario: 'praca', mesa: { arquivo: 'praca', time: { w: '#F1B92B', b: '#C2182B' } }, tabuleiro: azulejo,
  tela: { fundo: '#1C4E93', faixa: '#1A498A', escuro: '#12335F' }, marca: { x: '#F6C445', fundo: '#1C4E93', miolo: 'flor', lados: 'folha', detalhe: '#FFFFFF' }
};
export const TEMAS = { praca };
// Guardados para outra ocasião (24/12: o tema Brasil com S fica só na praça). Para voltar, é só pôr o item em TEMAS.
export const GUARDADOS = {
  bar: { ...praca, nome: 'Mesa de bar', diz: 'Na mesma praça, com a mesa de lata do time', foto: 'cenarios/bar-foto.webp', mesa: { arquivo: 'bar', time: { w: '#0C4DA2', b: '#A30F18' }, arte: { w: 'bar-b', b: 'bar-w' } } },
  varanda: {
    nome: 'Varanda', diz: 'Madeira, vasos e lajota verde', pecas: 'brazilian-core', foto: 'cenarios/varanda-foto.webp', cenario: 'varanda',
    tabuleiro: { escura: '#456B36', clara: '#F4E2BE', flor: '#E9D9B0', miolo: '#456B36', moldura: '#C5653D', friso: null, letra: '#FFF6E3', insinua: ['#527A42', '#EBD7AC'], brilho: .84, chapado: { escura: '#DDA377', clara: '#F8EACB', insinua: ['#E6B48D', '#F2DFB6'], moldura: '#B8562F' } },
    tela: { fundo: '#17543A', faixa: '#1B5E41', escuro: '#0E3A27' }, marca: { x: '#F4E2BE', fundo: '#17543A', miolo: 'peao', lados: 'folha', detalhe: '#E0814F' }
  }
};
// cores do tabuleiro visto de cima (2D): as mesmas do 3D, a não ser que o tema tenha uma versão chapada
export const chapado = () => tema().tabuleiro.chapado || tema().tabuleiro;
export const tema = () => TEMAS[Clay.tema] || TEMAS.praca;

const ouvintes = [];
export const aoTrocarTema = f => ouvintes.push(f);
export function pintaTela() {
  const { fundo, faixa, escuro } = tema().tela, r = document.documentElement.style;
  r.setProperty('--moldura', chapado().moldura); r.setProperty('--campo', fundo); r.setProperty('--campo2', faixa); r.setProperty('--fundo', escuro);
}
export function trocaTema(id) {
  if (!TEMAS[id] || id === Clay.tema) return; const antes = tema().pecas; Clay.tema = id; guardaAjustes();
  if (tema().pecas !== antes) { location.reload(); return; } // outra coleção de peças: abre de novo, a partida fica salva
  pintaTela(); ouvintes.forEach(f => f(id));
}
