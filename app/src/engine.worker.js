import { bestMove } from './engine.js';
onmessage = e => postMessage(bestMove(e.data.st, e.data.level));
