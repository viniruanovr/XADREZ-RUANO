// Painéis, relógio, ajustes e estúdio de animação.
import { initialState, applyMove, pseudoMoves, bestMove, opp, sqName } from './engine.js';
import { $, G, Clay, S, cur, guardaAjustes } from './state.js';
import { mesa } from './mesa.js';
import { imagem } from './arte2d.js';
import { wakeAudio } from './sound.js';
import { rosto, capturadas, drawCoords, fechaMenu, nomeDe, trocaVisao, TEAM_NAME, canHumanMove, maybeCpu, render, renderHL, renderSide, save, showEnd, showStart } from './app.js';

export const steps=m=>!m?null:[[m.from,m.to],...(m.castle==='K'?[[m.to+1,m.to-1]]:m.castle==='Q'?[[m.to-2,m.to+1]]:[])];
export function resetClock(){
 const n=G.mode!=='online'?+$('limit').value:0;
 S.bank=[];S.clock={w:n,b:n};S.stamp=performance.now();S.pauseUntil=0
}
export function tick(){
 const now=performance.now(),dt=Math.max(0,now-Math.max(S.stamp,S.pauseUntil))/1000;S.stamp=now;
 if(G.mode==='online'&&G.sala?.valendo&&!$('startModal').classList.contains('on'))return clocks();
 if(G.mode==='online'||G.mode==='rever'||G.over||Clay.lab||$('startModal').classList.contains('on')||!mesa.pronta||!S.clock.w&&!S.clock.b)return;
 const c=cur().turn;
 S.clock[c]=Math.max(0,S.clock[c]-dt);
 if(!S.clock[c]){
   ++S.cpuToken;G.thinking=false;
   const win=opp(c),bare=!cur().bd.some(p=>p&&p[0]===win&&p[1]!=='k');
   G.over=bare?{title:'Empate',sub:'Tempo esgotado e rei adversário sozinho.'}:{title:TEAM_NAME[win]+' venceu',sub:'Tempo esgotado',win};
   $('promoModal').classList.remove('on');renderSide();showEnd();save()
 }
 clocks()
}
function clocks(){
 for(const c of ['w','b']){
  const vale=G.mode==='online'&&G.sala?.valendo,v=Math.ceil(vale?G.sala.relogio(c):S.clock[c]);
  for(const el of document.querySelectorAll('[data-relogio='+c+']'))el.textContent=!vale&&(G.mode==='online'||!S.clock.w&&!S.clock.b)?'':Math.floor(v/60)+':'+String(v%60).padStart(2,'0')
 }
}
export function hud(){
 for(const id of ['upper','lower']){
  const c=id==='upper'?opp(G.human):G.human;
  const {caps:lista,frente}=capturadas(c),caps=lista.map(p=>'<img src="'+imagem(p)+'" alt="">').join('');
  $(id).innerHTML='<img src="'+imagem(c+rosto(c))+'" alt="'+TEAM_NAME[c]+'"><div><strong>'+nomeDe(c)+'</strong><section>'+caps+(frente>0?'<b>+'+frente+'</b>':'')+'</section></div><b data-relogio="'+c+'"></b>';
  $(id).classList.toggle('active',cur().turn===c&&!G.over)
 }
 clocks();$('tip').disabled=Clay.mode==='competitive'||G.mode!=='cpu'||!canHumanMove();
 $('labOpen').disabled=Clay.lab||G.thinking||G.mode==='online'||G.mode==='rever';
 $('again').disabled=$('replay').disabled=Clay.lab||!G.moves.length||G.thinking||G.mode==='online'||Clay.mode==='competitive';
}
const names={n:'Motoboy',p:'Caramelo',b:'Planta',r:'Filtro',q:'Onça',k:'Arara'};
const examples={n:'b1c3',p:'e2e4',b:'c1g5',r:'a1a6',q:'d1h5',k:'e1e2',K:'e1g1',Q:'e1c1',ep:'e5d6',promo:'e7e8'};
const square=s=>/^[a-h][1-8]$/.test(s)?(8-Number(s[1]))*8+'abcdefgh'.indexOf(s[0]):-1;
let voltaPara='3d';
export async function openLab(){
 if(G.mode==='online'||G.mode==='rever'||G.thinking||Clay.lab)return;
 // o estúdio é da cena 3D; quem estava no 2D volta para ele ao sair
 voltaPara=Clay.visao;if(voltaPara==='2d'&&!await trocaVisao('3d'))return;
 S.prior=$('startModal').classList.contains('on');
 fechaMenu();$('settings').close();
 Clay.lab=true;drawCoords(true);hud();document.body.classList.add('lab');$('studio').hidden=false;preview()
}
function preview(){
 clearTimeout(S.timer);
 const type=$('special').value,from=square($('origin').value),to=square($('dest').value),p=$('actor').value,c=$('victim').value;
 const s=initialState();s.bd.fill(null);
 if(from<0||to<0||from===to){$('note').textContent='Confira as casas.';return}
 s.bd[from]='w'+p;if(c)s.bd[to]='b'+c;
 if(type==='K'||type==='Q')s.bd[type==='K'?63:56]='wr';
 if(type==='ep'){s.ep=to;s.bd[to+8]='bp'}
 const m=pseudoMoves(s).find(m=>m.from===from&&m.to===to&&(!m.promo||m.promo===$('promote').value));
 if(!m||type==='ep'&&!m.ep||type==='promo'&&!m.promo||['K','Q'].includes(type)&&m.castle!==type){$('note').textContent='Movimento incompatível. Ajuste as casas ou o alvo.';return}
 const n=applyMove(s,m);n.move=m;
 Clay.variant=+$('variant').value;Clay.speed=+$('speed').value;
 mesa.render(steps(m),n);
 $('note').textContent=names[p]+' · '+sqName(from)+' → '+sqName(to)+' · '+mesa.duration.toFixed(0)+' ms';
 if($('repeat').checked)S.timer=setTimeout(preview,mesa.duration+420)
}
export function boot(){
 const opts=Object.entries(names).map(([v,n])=>'<option value="'+v+'">'+n+'</option>');
 $('actor').innerHTML=opts.join('');$('victim').innerHTML='<option value="">Casa vazia</option>'+opts.slice(0,-1).join('');
 $('config').onclick=()=>$('settings').showModal();
 $('back').onclick=()=>showStart('startHome');$('goAjustes').onclick=()=>$('settings').showModal();$('goQuem').onclick=()=>$('quem').showModal();
 $('resume').onclick=()=>{fechaMenu();S.stamp=performance.now();if(!G.thinking)maybeCpu()};
 $('labOpen').onclick=openLab;$('labSound').onclick=()=>$('settings').showModal();$('play').onclick=preview;
 $('exit').onclick=()=>{clearTimeout(S.timer);Clay.lab=false;drawCoords(true);document.body.classList.remove('lab');$('studio').hidden=true;mesa.T3.resetView();render();if(voltaPara==='2d')trocaVisao('2d');if(S.prior)showStart('startHome');S.stamp=performance.now()};
 $('actor').onchange=()=>{$('special').value='';example()};
 $('special').onchange=()=>{
  const t=$('special').value;if(t)$('actor').value=['K','Q'].includes(t)?'k':'p';example()
 };
 function example(){
  const s=examples[$('special').value||$('actor').value];$('origin').value=s.slice(0,2);$('dest').value=s.slice(2);$('victim').value=''
 }
 $('dist').onchange=()=>{if($('dist').value&&$('actor').value==='q'){$('special').value='';$('origin').value='d1';$('dest').value=$('dist').value;preview()}};
 $('victim').onchange=()=>{if($('actor').value==='p'&&!$('special').value)$('dest').value=$('victim').value?'d3':'e4'};
 $('tip').onclick=()=>{
  if(!canHumanMove()||G.mode!=='cpu'||Clay.mode==='competitive')return;
  const m=bestMove(cur(),2);if(!m)return;
  G.ajuda=true;G.sel=m.from;renderHL();$('statusSub').textContent='Dica: '+names[cur().bd[m.from][1]]+' de '+sqName(m.from)+' para '+sqName(m.to)
 };
 $('replay').onclick=$('again').onclick=()=>{$('settings').close();mesa.render(steps(G.moves.at(-1)));S.pauseUntil=performance.now()+mesa.duration};
 for(const id of ['mode','qualidade','reduce','cine','fx','audio','haptic','livre','grafico']){
  const el=$(id);const lista=el.tagName==='SELECT';if(lista)el.value=Clay[id];else el.checked=Clay[id];
  el.onchange=()=>{Clay[id]=lista?el.value:el.checked;if(id==='qualidade'||id==='grafico'){Clay.nivel=2;Clay.efeitos=true;Clay.gpuLento=false;mesa.T3?.qualidade()}guardaAjustes(id);hud();renderSide();if(id==='livre'||Clay.mode==='competitive'){mesa.T3?.resetView();mesa.setSide(G.flipped)}}
 }
 // grupos de botões e cartões: cada um comanda a lista escondida de mesmo valor
 for(const g of document.querySelectorAll('[data-para]')){
  const el=$(g.dataset.para),bs=[...g.children];
  g.pinta=()=>bs.forEach(b=>{const s=b.dataset.v===el.value;b.setAttribute('aria-checked',s);b.tabIndex=s?0:-1});
  g.onclick=e=>{const b=e.target.closest('button');if(!b)return;el.value=b.dataset.v;el.dispatchEvent(new Event('change'));g.pinta()};
  g.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(!d)return;e.preventDefault();e.stopPropagation();const b=bs[(bs.indexOf(document.activeElement)+d+bs.length)%bs.length];b.focus();b.click()};
  g.pinta()
 }
 document.querySelectorAll('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d)d.close()}));
 $('view').onchange=()=>{Clay.lado=$('view').value==='lado';mesa.T3.resetView();if(!Clay.lado)mesa.T3.cam.phi=+$('view').value};
 $('studio').onchange=e=>{if(!['origin','dest','dist'].includes(e.target.id))preview()};
 document.addEventListener('pointerdown',wakeAudio);
 setInterval(tick,100);window.addEventListener('pagehide',save)
}
