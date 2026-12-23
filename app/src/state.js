// Estado compartilhado entre regras, tela e cena 3D.
import { initialState } from './engine.js';

export const $ = id => document.getElementById(id);

// partida atual
export const G = {
  states: [initialState()], moves: [], sans: [], keys: [],
  mode: 'cpu', human: 'w', level: 2, flipped: false,
  sel: -1, over: null, thinking: false, sound: true, viewEnd: false, sala: null, room: null, partida: 0
};
export const cur = () => G.states[G.states.length - 1];

// ajustes de animação, som e estúdio
export const Clay = {
  mode: 'casual', variant: 0, speed: 1, lab: false, fx: true, audio: true, cine: true, top: false, lado: false,
  reduce: matchMedia('(prefers-reduced-motion: reduce)').matches, haptic: false
};

// relógio, temporizadores e áudio
export const S = { clock: { w: 0, b: 0 }, bank: [], pauseUntil: 0, stamp: performance.now(), timer: 0, prior: false, cpuToken: 0, AC: null };
