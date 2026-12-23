// Cenas da arara (rei): salta do galho, bate as asas e pousa; plana numa volta; anda no galho e leva a árvore junto;
// no roque voa por cima do filtro; na captura mergulha, sopra com as asas ou bica. x em casas; y em unidades do modelo.
import { rampa, fio, arco, tranco } from './boneco.js';
import { ARARA, POUSADA, asas, entreabre, inclina, cabeca, pes } from './arara.js';
import { espirro, acaso } from './particulas.js';

const { PI, sin, cos, max, min } = Math, I = ARARA.i;
const bump = (t, a, b, c, d) => rampa(t, a, b) * (1 - rampa(t, c, d));

/* L = distância em casas, casas = quantas casas anda, v = variação, cap = tipo da capturada, volta = giro até olhar para onde vai,
   roque = 'curto' (deixa uma pena na torre) ou 'longo' (plana sobre a correnteza) */
export function cenaArara(L, casas, v, cap, volta = PI, roque = null) {
  const ev = [], solo = [], q = { pose: new Float32Array(ARARA.n), corre: false, vira: 0, giro: 0, esc: 1, sai: 1, entra: 0, rumo: 0 }, D = L;
  const pena = (t, x, y, n = 3, o) => solo.push(...espirro('pena', t, [x, y, 0], n, { r: .085, sobe: .5, abre: .8, vida: 1.0, g: 3.2, ar: 2.4, gira: 4, ...o }));
  const fecha = o => { ev.sort((a, b) => a[0] - b[0]); while (ev.length && ev.at(-1)[0] >= o.dur) ev.pop(); return { hit: 0, junto: false, eventos: ev, particulas: solo, ...o }; };

  // ---- anda no galho até a ponta, a árvore inclina e a peça inteira troca de casa ----
  if (casas < 2 && !cap && v === 1) {
    const sx = sin(volta), sz = cos(volta), a = .46, b = .84, dur = 1.32, x = fio([[0, 0], [a, .02 * L], [a + .06, .10 * L, 1.6 * L], [b, L], [dur, L]]); ev.push([.10, 'passo'], [.26, 'passo'], [a - .02, 'asa'], [a, 'pulo'], [b, 'pousa'], [b, 'poeira'], [b + .02, 'folha']); pena(a + .12, .2 * L, 1.1, 2);
    return fecha({ dur, junto: true, quadro(t) {
      const p = q.pose; p.set(POUSADA); q.x = x(t); q.y = t < b ? arco(t, a, b, 0, 0, .17) : arco(t, b, b + .13, 0, 0, .025);
      const g = fio1(t, a, b, dur); q.incFrente = g * sz; q.incLado = -g * sx;
      // dois passinhos de lado, com a cabeça marcando o ritmo, e volta para o meio do galho depois do pouso
      const anda = rampa(t, .02, .14) * .5 + rampa(t, .20, .34) * .5 - rampa(t, b + .06, dur - .06), pisa = sin(PI * max(0, min(1, (t - .02) / .13))) + sin(PI * max(0, min(1, (t - .20) / .14))), volt = sin(PI * max(0, min(1, (t - b - .06) / .3)));
      p[0] += .038 * sx * anda; p[2] += .012 * sz * anda; p[1] += .020 * (pisa + volt); inclina(p, 6 * pisa * sz + g * sz * .3, -7 * pisa * sx - g * sx * .3); cabeca(p, -8 * pisa, max(-60, min(60, volta * 57)) * bump(t, .02, .2, b, dur - .1), 0);
      const o = bump(t, a - .06, a + .06, b + .02, b + .26), bate = sin((t - a) * 24); asas(p, o, 22 + 26 * bate, -34, -12 * cos((t - a) * 24)); q.esc = 1 + tranco(t, b, .06) - .04 * bump(t, a - .10, a - .02, a, a + .05); return q;
    } });
  }

  // ---- voo ----
  const t0 = .20, B = [], X = [[0, 0], [t0, 0]], Y = [[0, 0], [t0, 0]], P = [[0, 0], [t0 - .06, 15]], S = []; let t1, hit = 0, toca = null, giro = () => 0, alca = 0;
  const bate = (a, T, amp = 42, meio = 12) => { B.push([a, T, amp, meio]); ev.push([a + T * .08, 'asa']); };
  if (cap) {
    const perto = v === 1 ? D - .92 : v === 2 ? D - .60 : D - .80, chega = t0 + .40; bate(t0 - .02, .30, 46); bate(t0 + .28, .26, 40);
    if (v === 0) {
      // sobe, para no alto e mergulha com as garras para a frente
      const alto = chega + .10; hit = alto + .26; X.push([chega, perto * .8], [alto, perto], [hit, D - .16, 1.2], [hit + .24, D - .10]); Y.push([chega, .44], [alto, .60, .2], [hit, .20], [hit + .26, .46]); P.push([t0 + .16, 34], [alto - .02, 4], [alto + .12, 38], [hit - .03, -26], [hit + .22, 10]); bate(hit, .30, 48, 16); toca = [alto + .06, hit]; ev.push([alto - .04, 'grito'], [alto + .02, 'plana'], [hit, 'golpe']); pena(hit, D - .1, .8, 5, { frente: .5 }); t1 = hit + .62;
    } else if (v === 1) {
      // para na frente e sopra: três batidas de asa de frente, com vento e penas
      hit = chega + .44; X.push([chega, perto], [hit + .26, perto - .05], [hit + .34, perto]); Y.push([chega, .20], [hit, .24], [hit + .26, .28]); P.push([t0 + .18, 34], [chega, -20], [hit + .22, -22], [hit + .40, 24]); for (let i = 0; i < 3; i++) { const a = chega - .04 + i * .24; bate(a, .24, 46, 4); S.push(a); for (let k = 0; k < 9; k++) solo.push({ tipo: 'poeira', t: a + .06 + .008 * k, vida: .42, p: [perto + .30, .35 + .75 * acaso(k + i * 9), .7 * (acaso(k + 3 + i * 5) - .5)], v: [3.0 + acaso(k + 5), .1, .8 * (acaso(k + 8) - .5)], g: .3, r: .045 + .03 * acaso(k), gira: 3 }); } ev.push([chega, 'vento'], [chega + .26, 'vento'], [hit, 'golpe']); pena(hit, perto + .2, .8, 3, { frente: 1.6 }); t1 = hit + .82;
    } else {
      // paira colada e dá três bicadas
      hit = chega + .48; X.push([chega, perto], [hit + .10, perto + .02], [hit + .20, perto + .02]); Y.push([chega, .26], [hit, .20], [hit + .16, .28]); P.push([t0 + .18, 32], [chega, 2], [hit, 6], [hit + .2, 22]); for (let i = 0; i < 3; i++) { bate(chega - .04 + i * .20, .20, 30, 26); ev.push([chega + .12 + i * .18, 'bica']); solo.push(...espirro('fagulha', chega + .12 + i * .18, [D - .28, 1.15, 0], 3, { r: .022, sobe: 1.2, abre: .9, vida: .28 })); } ev.push([hit, 'golpe']); pena(hit, D - .3, .9, 3); t1 = hit + .66;
    }
    X.push([t1 - .10, D - .03], [t1, D]); Y.push([t1 - .28, .40], [t1, 0]); P.push([t1 - .22, -16], [t1 - .02, -20], [t1 + .22, 0]); bate(t1 - .30, .26, 40, 10);
  } else if (casas >= 2) {
    // roque: sobe por cima da torre e desce do outro lado
    const T = .92 + .10 * (casas - 2); t1 = t0 + T + .12; X.push([t0 + .22, D * .20], [t0 + T * .70, D * .82], [t1, D]); Y.push([t0 + .24, .46], [t0 + T * .55, .62], [t0 + T * .80, .36], [t1, 0]); P.push([t0 + .18, 40], [t0 + T * .60, 26], [t1 - .20, -18], [t1 - .02, -20], [t1 + .22, 0]);
    bate(t0 - .02, .30, 50); if (roque === 'longo') { bate(t1 - .32, .28, 40, 10); ev.push([t0 + .30, 'plana'], [t0 + .1, 'agua']); for (let k = 0; k < 34; k++) { const u = k / 34, w = t0 + .02 + .80 * u, x = D * (.05 + .95 * u); solo.push({ tipo: 'poca', fica: true, t: w, vida: .8, p: [x, .05, .22 * (acaso(k) - .5)], r: .20 + .10 * acaso(k + 4), g: 0 }); if (k % 2) solo.push(...espirro('espuma', w + .06, [x, .10, .3 * (acaso(k + 7) - .5)], 2, { r: .035, sobe: 1.3, abre: .5, frente: 1.2, vida: .4 })); solo.push(...espirro('agua', w + .04, [x, .08, 0], 1, { r: .04, sobe: 1.4, abre: .6, frente: 1.0, vida: .42 })); } }
    else { bate(t0 + .30, .26, 36); bate(t0 + .58, .24, 30); bate(t1 - .32, .28, 40, 10); solo.push({ tipo: 'pena', t: t0 + T * .42, vida: 1.7, p: [D * .5, 1.55, .06], v: [.05, -.42, 0], g: .1, r: .13, gira: 1.4, dança: .16 }); }
  } else if (v === 2) {
    // uma batida forte, asas abertas e uma volta inteira planando até o galho
    t1 = t0 + 1.02; X.push([t0 + .30, D * .20], [t1 - .16, D * .95], [t1, D]); Y.push([t0 + .26, .40, .5], [t0 + .46, .44], [t1 - .12, .07], [t1, 0]); P.push([t0 + .16, 30], [t0 + .40, 20], [t1 - .26, 14], [t1 - .04, -18], [t1 + .2, 0]); bate(t0 - .02, .34, 54); bate(t1 - .22, .22, 28, 12); ev.push([t0 + .30, 'plana']); giro = t => -360 * rampa(t, t0 + .14, t1 - .14); alca = 26; pena(t0 + .5, D * .4, 1.2, 2);
  } else {
    // salta, bate duas vezes e freia de asas abertas
    t1 = t0 + .84; X.push([t0 + .24, D * .22], [t1 - .16, D * .93], [t1, D]); Y.push([t0 + .24, .30, .5], [t0 + .46, .34], [t1 - .10, .05], [t1, 0]); P.push([t0 + .16, 34], [t0 + .44, 22], [t1 - .20, -18], [t1 - .02, -20], [t1 + .2, 0]); bate(t0 - .02, .32, 48); bate(t0 + .31, .28, 38); bate(t1 - .24, .24, 32, 12);
  }
  ev.push([t0, 'pulo'], [t1, 'pousa'], [t1 + .02, 'folha']);
  const dur = t1 + .46, x = fio(X), y = fio(Y), pi = fio(P), vaiAte = t0 + .24, vemDe = giro(t1) ? t1 - .30 : t1 - .34;
  return fecha({ dur, hit, quadro(t) {
    const p = q.pose; p.set(POUSADA); q.x = x(t); q.y = max(0, y(t)); q.giro = giro(t); q.esc = 1 - .06 * bump(t, .03, .13, t0 - .02, t0 + .06) + tranco(t, t1, .07);
    const voa = bump(t, t0, t0 + .16, t1 - .20, t1), aberta = bump(t, t0 - .12, t0 + .02, t1 + .02, t1 + .28), inc = pi(t); let sobe = 14, ponta = 3;
    for (const [a, T, amp, meio] of B) { const u = (t - a) / T; if (u > 0 && u < 1) { const e = min(1, 6 * u, 6 * (1 - u)), w = u < .45 ? u / .9 : .5 + (u - .45) / 1.1; sobe += (meio + amp * cos(2 * PI * w) - sobe) * e; ponta += (amp * .50 * sin(2 * PI * w) - ponta) * e; } }
    const gira = alca * voa * sin(PI * rampa(t, t0 + .1, t1 - .1)); inclina(p, inc, -gira, .12); cabeca(p, t < t0 ? 0 : -inc * .10, 0, gira * .6);
    // de frente para frear e para soprar; plana no resto do voo
    const frente = S.length ? bump(t, S[0] - .06, S[0] + .06, S.at(-1) + .22, S.at(-1) + .34) : 0, freia = bump(t, t1 - .26, t1 - .10, t1 + .05, t1 + .3);
    asas(p, aberta, sobe, inc * .55 - 58 * frente - 34 * freia - 20 * (1 - rampa(t, t0 - .05, t0 + .12)), ponta, 0);
    pes(p, 66 * voa * (1 - rampa(t, t1 - .24, t1 - .06)) - 30 * freia * rampa(t, 0, t1) * (1 - rampa(t, t1 - .04, t1 + .02))); if (toca) pes(p, -120 * bump(t, toca[0], toca[0] + .12, toca[1] + .02, toca[1] + .16));
    p[I['corpo@'] + 1] = 0; if (cap && v === 2) { let b = 0; for (let i = 0; i < 3; i++) b += bump(t, hit - .42 + i * .18, hit - .36 + i * .18, hit - .35 + i * .18, hit - .27 + i * .18); inclina(p, 20 * b, 0, 1.5); q.x += .07 * b; }
    if (t > t1) { entreabre(p, 9 * bump(t, t1 + .16, t1 + .26, t1 + .3, dur)); cabeca(p, 13 * bump(t, t1, t1 + .06, t1 + .08, dur - .1), 0, 0); }
    q.rumo = volta * rampa(t, .06, vaiAte) * (1 - rampa(t, vemDe, t1 - .02)); q.sai = 1 - rampa(t, t0 + .16, t0 + .40); q.entra = cap ? rampa(t, hit + .16, hit + .42) : rampa(t, t1 - .50, t1 - .22); return q;
  } });
}
// a árvore toma impulso para trás, tomba para a frente no pulo e balança depois do pouso
function fio1(t, a, b, dur) { return -7 * bump(t, .18, a - .10, a - .06, a + .04) + 13 * bump(t, a - .02, a + .12, b - .10, b) + 6 * sin((t - b) * 19) * Math.exp(-(t - b) * 6) * rampa(t, b, b + .04) * (1 - rampa(t, dur - .12, dur)); }
