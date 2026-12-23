// Sons sintetizados (Web Audio, sem arquivos).
import { G, Clay, S } from './state.js';

// ---------- som de barro (Web Audio, sem arquivos) ----------
export function sfx(kind) {
  if (!G.sound || !Clay.fx) return;
  try {
    S.AC = S.AC || new (window.AudioContext || window.webkitAudioContext)();
    const t = S.AC.currentTime;
    const knock = (freq, dur, vol, delay = 0) => {
      const o = S.AC.createOscillator(), g = S.AC.createGain();
      o.type = 'triangle'; o.frequency.setValueAtTime(freq, t + delay); o.frequency.exponentialRampToValueAtTime(freq * .55, t + delay + dur);
      g.gain.setValueAtTime(0, t + delay); g.gain.linearRampToValueAtTime(vol, t + delay + .005); g.gain.exponentialRampToValueAtTime(.001, t + delay + dur);
      o.connect(g).connect(S.AC.destination); o.start(t + delay); o.stop(t + delay + dur + .02);
      const len = S.AC.sampleRate * .03, buf = S.AC.createBuffer(1, len, S.AC.sampleRate), d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
      const ns = S.AC.createBufferSource(), f = S.AC.createBiquadFilter(), ng = S.AC.createGain();
      f.type = 'bandpass'; f.frequency.value = freq * 3; ng.gain.value = vol * .6;
      ns.buffer = buf; ns.connect(f).connect(ng).connect(S.AC.destination); ns.start(t + delay);
    };
    if (kind === 'move') knock(320, .09, .35);
    else if (kind === 'cap') { knock(260, .12, .45); knock(420, .08, .3, .05); }
    else if (kind === 'check') { knock(520, .1, .35); knock(660, .12, .3, .09); }
    else { knock(392, .15, .35); knock(494, .15, .3, .12); knock(588, .3, .3, .24); }
  } catch (e) { }
}

export function tone(notes,d,type){
 if(!G.sound||!Clay.audio||!notes)return;
 try{
  S.AC ||= new (window.AudioContext||window.webkitAudioContext)();
  notes.forEach((f,i)=>{
   const osc=S.AC.createOscillator(),amp=S.AC.createGain(),t=S.AC.currentTime+i*d;
   osc.type=type;osc.frequency.value=f*(.99+.02*Math.random());amp.gain.setValueAtTime(.001,t);
   amp.gain.linearRampToValueAtTime(.052,t+.008);amp.gain.exponentialRampToValueAtTime(.001,t+d*.94);
   osc.connect(amp).connect(S.AC.destination);osc.start(t);osc.stop(t+d)
  })
 }catch{}
}

// ---------- sons das cenas: feitos na hora com osciladores e ruído, todos próprios ----------
let chiado, reforco = 1;
// nota: frequência [de, para], duração, volume e filtro opcional { t: tipo, f: [de, para], q, treme: [Hz, quanto] }
function nota(t, tipo, f, d, vol, o = {}) {
  vol *= reforco;
  const A = S.AC, src = tipo === 'ruido' ? A.createBufferSource() : A.createOscillator(), g = A.createGain(), [a, b] = [].concat(f, f), fim = t + d; let n = src;
  if (tipo === 'ruido') {
    if (!chiado) { chiado = A.createBuffer(1, A.sampleRate, A.sampleRate); const c = chiado.getChannelData(0); for (let i = 0; i < c.length; i++) c[i] = Math.random() * 2 - 1; }
    src.buffer = chiado; src.loop = true;
  } else { src.type = tipo; src.frequency.setValueAtTime(a, t); src.frequency.exponentialRampToValueAtTime(b, fim); }
  if (o.f) { const q = A.createBiquadFilter(), [c, e] = [].concat(o.f, o.f); q.type = o.t || 'lowpass'; q.Q.value = o.q ?? 1; q.frequency.setValueAtTime(c, t); q.frequency.exponentialRampToValueAtTime(e, fim); n = n.connect(q); }
  g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(vol, t + Math.min(d * .4, o.sobe ?? .006)); if (o.segura) g.gain.setValueAtTime(vol, t + d * o.segura); g.gain.exponentialRampToValueAtTime(.0001, fim); n = n.connect(g);
  if (o.treme) { const l = A.createOscillator(), k = A.createGain(), m = A.createGain(); l.frequency.value = o.treme[0]; k.gain.value = o.treme[1]; m.gain.value = 1 - o.treme[1]; l.connect(k).connect(m.gain); l.start(t); l.stop(fim); n = n.connect(m); }
  n.connect(A.destination); src.start(t); src.stop(fim + .02);
}
const sino = (t, f, d, v) => { nota(t, 'sine', f, d, v); nota(t, 'sine', f * 2.76, d * .4, v * .28); nota(t, 'triangle', f, d * .25, v * .3); };
const motor = (t, de, para, d, v) => { nota(t, 'sawtooth', [de, para], d, v, { f: [420, 1500], q: 2, segura: .7, sobe: .03, treme: [27, .35] }); nota(t, 'square', [de / 2, para / 2], d, v * .7, { f: [300, 700], segura: .7, sobe: .03 }); };
const estalo = (t, v) => { nota(t, 'ruido', 1, .045, v, { f: [1800, 300], q: 1.5 }); nota(t, 'square', [120, 62], .05, v * .5, { f: 600 }); };
const buzina = (t, d, v = .06) => { for (const f of [415, 522]) nota(t, 'square', f, d, v, { t: 'bandpass', f: 1250, q: .9, segura: .85 }); };
const CENAS = {
  // pedido chegando: toque de três notas repetido, com o aparelho vibrando no fundo
  pedido(t) { [784, 1175, 988].forEach((f, i) => { sino(t + i * .075, f, .20, .11); }); sino(t + .27, 1175, .16, .09); sino(t + .33, 1568, .30, .11); for (const d of [0, .2]) nota(t + d, 'square', 158, .15, .05, { f: 420, segura: .8, treme: [31, .4] }); },
  aceita(t) { nota(t, 'ruido', 1, .02, .05, { t: 'highpass', f: 3000 }); sino(t + .01, 988, .12, .10); sino(t + .08, 1480, .32, .12); },
  acelera(t) { motor(t, 62, 175, .42, .11); motor(t + .40, 118, 150, .35, .05); },
  corta(t) { for (let i = 0; i < 4; i++) estalo(t + i * .042, .12 - i * .015); motor(t, 150, 130, .18, .06); },
  buzina: t => buzina(t, .12), bi: t => buzina(t, .065, .05),
  freia(t) { nota(t, 'ruido', 1, .30, .10, { t: 'bandpass', f: [2300, 1300], q: 7, segura: .5 }); nota(t, 'sawtooth', [1050, 820], .22, .018, { t: 'bandpass', f: 1800, q: 4 }); },
  tomba(t) { nota(t, 'ruido', 1, .16, .16, { f: [900, 180] }); sino(t + .03, 620, .12, .05); sino(t + .10, 430, .18, .05); nota(t + .18, 'triangle', [110, 60], .16, .14); },
  late(t) { nota(t, 'sawtooth', [430, 250], .10, .16, { t: 'bandpass', f: [900, 520], q: 1.6 }); nota(t, 'square', [215, 130], .09, .07, { f: 800 }); nota(t, 'ruido', 1, .05, .05, { t: 'bandpass', f: 1500, q: 1 }); },
  fareja(t) { for (const d of [0, .09]) nota(t + d, 'ruido', 1, .06, .05, { t: 'bandpass', f: [2600, 3400], q: 2, sobe: .03 }); },
  pulo(t) { nota(t, 'triangle', [150, 250], .09, .06); }, passo(t) { nota(t, 'triangle', [135, 80], .05, .055); nota(t, 'ruido', 1, .03, .02, { f: 700 }); },
  pousa(t) { nota(t, 'triangle', [120, 58], .13, .16); nota(t, 'ruido', 1, .06, .05, { f: [900, 200] }); }, golpe(t) { nota(t, 'square', [230, 90], .09, .06, { f: 900 }); nota(t, 'ruido', 1, .07, .10, { f: [2400, 400] }); },
  coroa(t) { sino(t, 1870, .16, .035); sino(t + .06, 2240, .20, .035); },
  ruge(t) { nota(t, 'sawtooth', [135, 74], .55, .20, { f: [900, 320], q: 1.5, treme: [31, .45], sobe: .07, segura: .5 }); nota(t, 'ruido', 1, .5, .07, { t: 'bandpass', f: [700, 350], q: 1, treme: [31, .4], sobe: .08 }); },
  // promoção: três notas subindo e uma que fica
  medalha(t) { [523, 659, 784].forEach((f, i) => nota(t + i * .09, 'triangle', [f, f], .11, .16)); nota(t + .27, 'triangle', [1046, 1046], .42, .18); nota(t + .27, 'sine', [1318, 1318], .42, .08); },
  // jogo de botão da visão 2D
  clac(t) { nota(t, 'triangle', [880, 420], .05, .13); nota(t, 'ruido', 1, .02, .07, { t: 'bandpass', f: 2600, q: 1.2 }); },
  estala(t) { nota(t, 'triangle', [1240, 520], .06, .17); nota(t, 'ruido', 1, .03, .12, { t: 'bandpass', f: 3100, q: 1 }); nota(t + .05, 'triangle', [640, 300], .06, .08); },
  // encontros das duplas
  rosna(t) { nota(t, 'sawtooth', [118, 96], .26, .12, { f: [700, 420], q: 2, treme: [38, .5], sobe: .04, segura: .6 }); },
  fino(t) { nota(t, 'sawtooth', [720, 470], .08, .11, { t: 'bandpass', f: [1700, 1000], q: 1.4 }); nota(t + .11, 'sawtooth', [760, 480], .08, .11, { t: 'bandpass', f: [1700, 1000], q: 1.4 }); },
  mia(t) { nota(t, 'sawtooth', [520, 880], .12, .08, { t: 'bandpass', f: [900, 2100], q: 2.2, sobe: .03 }); nota(t + .11, 'sawtooth', [880, 430], .26, .08, { t: 'bandpass', f: [2100, 800], q: 2.2, sobe: .01, segura: .3 }); },
  estica(t) { nota(t, 'triangle', [180, 720], .10, .10); nota(t + .10, 'triangle', [900, 240], .12, .07); },
  papelao(t) { nota(t, 'ruido', 1, .11, .16, { f: [1100, 260], q: 1.2 }); nota(t, 'triangle', [150, 90], .10, .12); nota(t + .07, 'ruido', 1, .06, .08, { f: [1500, 500] }); },
  amassa(t) { for (const d of [0, .05, .09, .15]) nota(t + d, 'ruido', 1, .045, .09, { t: 'bandpass', f: [3400, 2100], q: 1.1, sobe: .004 }); },
  fita(t) { nota(t, 'ruido', 1, .24, .10, { t: 'bandpass', f: [1400, 3600], q: 2.5, sobe: .02, segura: .8, treme: [55, .4] }); },
  abre(t) { nota(t, 'ruido', 1, .10, .20, { f: [420, 1500], q: 1, sobe: .01 }); nota(t + .06, 'triangle', [120, 70], .16, .14); },
  inspira(t) { nota(t, 'ruido', 1, .20, .07, { t: 'bandpass', f: [1500, 3200], q: 2, sobe: .16 }); },
  atchim(t) { nota(t, 'ruido', 1, .24, .24, { t: 'bandpass', f: [3200, 900], q: .9, sobe: .004 }); nota(t, 'sawtooth', [420, 190], .16, .09, { t: 'bandpass', f: [1500, 700], q: 1.3 }); },
  // filtro de barro
  pinga(t) { nota(t, 'sine', [620, 1500], .07, .09); nota(t + .07, 'sine', [900, 1900], .05, .03); }, bolha(t) { for (let i = 0; i < 4; i++) nota(t + i * .055, 'sine', [300 + 90 * (i % 3), 760 + 120 * (i % 2)], .06, .06); },
  agua(t) { nota(t, 'ruido', 1, .50, .11, { t: 'bandpass', f: [600, 1700], q: .8, sobe: .06, segura: .4 }); for (let i = 0; i < 6; i++) nota(t + .04 + i * .07, 'sine', [420 + 130 * (i * 2 % 5), 980 + 90 * (i % 3)], .05, .03); },
  jato(t) { nota(t, 'ruido', 1, .34, .13, { t: 'bandpass', f: [1900, 900], q: 1.1, sobe: .02, segura: .6 }); }, tampa(t) { nota(t, 'triangle', 1240, .06, .06); nota(t, 'sine', 2130, .10, .04); nota(t + .008, 'triangle', [420, 300], .07, .06); },
  // espada-de-são-jorge
  folha(t) { for (const d of [0, .06, .13]) nota(t + d, 'ruido', 1, .09, .06, { t: 'highpass', f: [2600, 4200], sobe: .03 }); }, corte(t) { nota(t, 'ruido', 1, .15, .11, { t: 'bandpass', f: [900, 4200], q: 2.2, sobe: .06 }); }, helice(t) { nota(t, 'ruido', 1, .5, .09, { t: 'bandpass', f: [500, 1100], q: 1.2, treme: [19, .5], sobe: .08, segura: .6 }); },
  terra(t) { nota(t, 'ruido', 1, .20, .13, { f: [520, 160], sobe: .02 }); nota(t, 'triangle', [95, 55], .14, .10); }, brota(t) { nota(t, 'sine', [260, 640], .10, .07); nota(t + .06, 'sine', [390, 880], .09, .05); },
  // arara
  asa(t) { nota(t, 'ruido', 1, .17, .15, { t: 'bandpass', f: [260, 620], q: .9, sobe: .07 }); }, plana(t) { nota(t, 'ruido', 1, .5, .05, { t: 'bandpass', f: [700, 1300], q: 1, sobe: .15 }); },
  vento(t) { nota(t, 'ruido', 1, .26, .16, { t: 'bandpass', f: [380, 1300], q: .8, sobe: .09 }); }, bica(t) { nota(t, 'triangle', [980, 520], .045, .14); nota(t, 'ruido', 1, .03, .08, { t: 'bandpass', f: 2600, q: 1.2 }); },
  grito(t) { for (const [d, f] of [[0, 1], [.17, .92]]) { nota(t + d, 'sawtooth', [760 * f, 560 * f], .15, .10, { t: 'bandpass', f: [2100, 1500], q: 1.4, treme: [74, .4] }); nota(t + d, 'ruido', 1, .13, .03, { t: 'bandpass', f: 2400, q: 1.5 }); } }
};
// volume medido som a som, para os de sopro (filtrados) não sumirem perto dos de batida
const REFORCO = { freia: 2.8, fareja: 2.6, corte: 3, helice: 3.2, asa: 3, plana: 2.6, vento: 2.8, agua: 2, jato: 1.7, folha: 1.8, grito: 2.6, golpe: 1.4, coroa: 1.4, bolha: 1.3, bica: .75 };
export function som(k) {
  if (!G.sound || !Clay.audio || !CENAS[k]) return;
  try { S.AC ||= new (window.AudioContext || window.webkitAudioContext)(); reforco = REFORCO[k] || 1; CENAS[k](S.AC.currentTime + .005); } catch { }
}

export function wakeAudio(){
 if(G.sound)try{S.AC ||= new (window.AudioContext||window.webkitAudioContext)();S.AC.resume()}catch{}
}
