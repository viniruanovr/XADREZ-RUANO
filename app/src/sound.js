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

export function wakeAudio(){
 if(G.sound)try{S.AC ||= new (window.AudioContext||window.webkitAudioContext)();S.AC.resume()}catch{}
}
