// Estado compartilhado entre regras, tela e cena 3D.
import { initialState } from './engine.js';

export const $ = id => document.getElementById(id);

// partida atual
export const G = {
  states: [initialState()], moves: [], sans: [], keys: [],
  mode: 'cpu', human: 'w', level: 2, flipped: false,
  sel: -1, foco: -1, over: null, thinking: false, sound: true, fimVisto: false, id: 0, ajuda: false, sala: null, room: null, partida: 0
};
export const cur = () => G.states[G.states.length - 1];

// ajustes de animação, som e estúdio
export const Clay = {
  mode: 'casual', variant: 0, speed: 1, lab: false, fx: true, audio: true, cine: true, lado: false, visao: '3d', livre: false, qualidade: 'auto', nivel: 2, grafico: 'auto', gpuLento: false, efeitos: true, aparelho: '', dupla: 'mesa', assento: 'pontas', tema: 'praca',
  reduce: matchMedia('(prefers-reduced-motion: reduce)').matches, haptic: false
};

// o que o jogador escolheu fica guardado neste aparelho
const GUARDA = ['mode', 'fx', 'audio', 'cine', 'visao', 'livre', 'reduce', 'haptic', 'qualidade', 'nivel', 'grafico', 'gpuLento', 'efeitos', 'aparelho', 'dupla', 'assento', 'tema'];
try { const d = JSON.parse(localStorage.getItem('xadrezAjustes') || '{}'); for (const k of GUARDA) if (typeof d[k] === typeof Clay[k]) Clay[k] = d[k]; if (d.sound === false) G.sound = false; } catch (e) { }
// só anota "reduzir movimentos" quando a pessoa mexe nele: sem isso vale o ajuste do aparelho
export function guardaAjustes(mexeu) {
  try { const d = JSON.parse(localStorage.getItem('xadrezAjustes') || '{}'); for (const k of GUARDA) if (k !== 'reduce' || k === mexeu) d[k] = Clay[k]; d.sound = G.sound; localStorage.setItem('xadrezAjustes', JSON.stringify(d)); } catch (e) { }
}

// relógio, temporizadores e áudio
export const S = { clock: { w: 0, b: 0 }, bank: [], pauseUntil: 0, stamp: performance.now(), timer: 0, prior: false, cpuToken: 0, AC: null };
