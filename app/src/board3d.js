// ===== Tabuleiro 3D, câmera e animações das jogadas (Three.js) =====
import * as THREE from 'three';
import { legalMoves, inCheck } from './engine.js';
import { G, Clay, cur, guardaAjustes } from './state.js';
import { COL, TEAM3, M, G1, mesh, ball as S, C, Tor, BUILD } from './models.js';
import { skinPiece, skinCorrida } from './skin.js';
import { tone, som } from './sound.js';
import { rosto } from './rosto.js';
import { clone as clonaBoneco } from 'three/examples/jsm/utils/SkeletonUtils.js';
import { Boneco, ensaiaCoroa } from './boneco.js';
import { ONCA, SENTADA, paradaOnca } from './onca.js';
import { cenaOnca } from './onca-cena.js';
import { porte } from './quatro-patas-cena.js';
import { CARAMELO, SENTADO, paradaCaramelo } from './caramelo.js';
import { cenaCaramelo } from './caramelo-cena.js';
import { CORRIDA, CACHORRO } from './quadrupede.js';
import { MOTOBOY, PARADO, paradaMotoboy } from './motoboy.js';
import { cenaMotoboy } from './motoboy-cena.js';
import { estrada, celular, farol, petisco, castanha } from './motoboy-enfeites.js';
import { FILTRO, EM_PE, paradaFiltro } from './filtro.js';
import { cenaFiltro } from './filtro-cena.js';
import { PLANTA, DE_PE, paradaPlanta } from './planta.js';
import { cenaPlanta } from './planta-cena.js';
import { ARARA, POUSADA, paradaArara } from './arara.js';
import { cenaArara } from './arara-cena.js';
import { espera, foge, vasoRola, filtroGira, restos } from './saidas.js';
import { DUPLAS, prepara, partesDaDupla, graveto, poeMoto } from './duplas.js';
import { reage, sustoDoRei, encara, onda, medalha, promove, DURA } from './reacoes.js';
import { particulas, acaso, TODAS } from './particulas.js';
import { ligaDedo } from './mesa.js';
import { tema, aoTrocarTema } from './temas.js';
import { montaCenario } from './cenario.js';
import { criaMotor, semGpu, anotaSemGpu } from './motor.js';

// peças com ossos: molde da escultura, corpo de corrida, o que faz parada e as cenas de movimento
const FICHAS = {
  onca: { molde: ONCA, corrida: CORRIDA, sentada: SENTADA, parada: paradaOnca, cena: cenaOnca },
  caramelo: { molde: CARAMELO, corrida: CACHORRO, sentada: SENTADO, parada: paradaCaramelo, cena: cenaCaramelo },
  motoboy: { molde: MOTOBOY, sentada: PARADO, parada: paradaMotoboy, cena: cenaMotoboy, anda: 'moto' },
  filtro: { molde: FILTRO, sentada: EM_PE, parada: paradaFiltro, cena: cenaFiltro },
  planta: { molde: PLANTA, sentada: DE_PE, parada: paradaPlanta, cena: cenaPlanta },
  arara: { molde: ARARA, sentada: POUSADA, parada: paradaArara, cena: cenaArara, arvore: true, eixo: [0, .992, -.129] }
};

export const T3 = { duration: 0, congela: null }; // congela: 0 a 1 para a cena num ponto (testes)
const SCALE = 1.14;
const PHI = .74; // inclinação padrão da câmera: baixa o bastante para ver o rosto das peças

// ---------- peças ----------
const proto = {};
function makePiece(code) {
  if (!proto[code]) {
    let g; const model = skinPiece(code);
    if (model) { g = new THREE.Group(); model.scale.divideScalar(SCALE); g.add(model); }
    else {
      g = BUILD[code[1]](TEAM3[code[0]]); g.userData.parts = true;
      g.traverse(o => { if (o.material && o.material.roughness > .4) { o.material.bumpMap = T3.grain; o.material.bumpScale = .006; } });
    }
    g.scale.setScalar(SCALE);
    const wrap = new THREE.Group(); wrap.add(g);
    const boneco = model && model.userData.boneco;
    // disco na cor do time: identifica o lado mesmo com a câmera de cima
    if (model) { const disc = C(.44, .45, .035, TEAM3[code[0]].c, 0, .0175, 0); disc.name = 'time'; if (boneco) montaBoneco(g, model, disc, skinCorrida(code)); else wrap.add(disc); } wrap.userData.code = code; wrap.userData.boneco = boneco;
    // como num tabuleiro de verdade: cada time de frente para o adversário
    wrap.userData.yaw = code[0] === 'w' ? Math.PI : 0;
    proto[code] = wrap;
  }
  const o = proto[code].userData.boneco ? clonaBoneco(proto[code]) : proto[code].clone();
  // o giro entra depois do clone: copiar meia-volta pelo quaternion troca y por x e z
  o.children[0].rotation.set(0, o.userData.yaw, 0, 'YXZ');
  if (o.userData.boneco) {
    const corpo = o.getObjectByName('corpo'), escultura = corpo.getObjectByName('escultura'), f = FICHAS[o.userData.boneco], b = new Boneco(escultura, f.molde), corre = corpo.getObjectByName('corredora');
    atores.set(o, { f, b, corpo, escultura, corre, c: corre && new Boneco(corre, f.corrida), rosto: rosto(o.userData.boneco, b.osso, code[0]), ped: o.getObjectByName('pedestal'), alt: corpo.scale.y, mem: {} });
    // o toque usa um cilindro simples: a malha com ossos é cara de testar e muda de lugar
    o.traverse(m => { if (m.isMesh && m.name !== 'alvo') m.raycast = () => {}; });
    b.aplica(f.sentada); atores.get(o).rosto?.();
  }
  return o;
}
// peças com ossos: o corpo (com a coroa) anda sozinho e o pedestal (tronco e disco do time) sai de uma casa e brota na outra
const atores = new WeakMap();
// devolve à placa de vídeo a textura de ossos das peças que saem de cena
const solta = raiz => { raiz.traverse(m => { if (m.isSkinnedMesh) m.skeleton.dispose(); }); for (const o of raiz === pieceLayer ? raiz.children : [raiz]) saiu.add(o); };
// o que saiu da cena libera a memória de vídeo só depois do quadro seguinte: o que entrou no lugar já aproveitou os programas prontos
const saiu = new Set();
let saindo = [];
function varre() { for (const o of saindo) o.traverse(m => { if (m.isMesh) m.dispose(); }); for (const o of fxVistos) if (!o.parent) { saiu.add(o); fxVistos.delete(o); } saindo = [...saiu]; saiu.clear(); }
const fxVistos = new Set(), anota = e => fxVistos.add(e.child);
function montaBoneco(g, model, disc, corre) {
  const corpo = new THREE.Group(), escultura = new THREE.Group(), ped = new THREE.Group(), tronco = model.getObjectByName('tronco'), e = model.scale.x;
  corpo.name = 'corpo'; escultura.name = 'escultura'; ped.name = 'pedestal'; corpo.scale.setScalar(e);
  const raiz = tronco.parent; for (const c of [...raiz.children]) if (c !== tronco) escultura.add(c);
  corpo.add(escultura); if (corre) { corre.visible = false; corpo.add(corre); }
  tronco.scale.setScalar(e); ped.add(tronco); disc.scale.divideScalar(SCALE); disc.position.divideScalar(SCALE); ped.add(disc);
  const alvo = C(.24, .3, 1.2, '#fff', 0, .6, 0); alvo.name = 'alvo'; alvo.visible = false; ped.add(alvo);
  g.remove(model); g.add(corpo, ped); g.parent.userData.boneco = model.userData.boneco;
}

// retratos das 12 peças para os painéis, tirados dos próprios modelos
const portraits = {};
T3.portrait = code => portraits[code];
function makePortraits() {
  const r = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  r.setSize(160, 160, false); r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.15;
  const s = new THREE.Scene(), box = new THREE.Box3(), c = new THREE.Vector3(), z = new THREE.Vector3();
  s.add(new THREE.HemisphereLight('#FFF6E3', '#A0704A', 1.5));
  const sun = new THREE.DirectionalLight('#FFF1D6', 2.2); sun.position.set(2, 4, 5); s.add(sun);
  const k = new THREE.PerspectiveCamera(24, 1, .1, 30);
  for (const code of ['w', 'b'].flatMap(t => [...'pnbrqk'].map(p => t + p))) {
    const o = makePiece(code); o.getObjectByName('time').removeFromParent(); for (const n of ['alvo', 'corredora']) o.getObjectByName(n)?.removeFromParent(); o.children[0].rotation.y = code[1] === 'n' ? .75 : 0;
    s.add(o); o.updateMatrixWorld(true); box.setFromObject(o); box.getCenter(c); box.getSize(z);
    const d = Math.max(z.x, z.y) * 2.75; k.position.set(c.x + d * .12, c.y + d * .16, c.z + d); k.lookAt(c);
    r.render(s, k); portraits[code] = r.domElement.toDataURL('image/png'); s.remove(o);
  }
  r.dispose(); r.forceContextLoss();
}

// ---------- textura do ladrilho, nas cores do tema ----------
function tileTexture(cor) {
  const cv = document.createElement('canvas'); cv.width = cv.height = 2048;
  const x = cv.getContext('2d'), Q = 40, k = 2048 / 320;
  x.scale(k, k);
  for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
    const X = c * Q, Y = r * Q;
    if ((r + c) % 2) {
      x.fillStyle = cor.escura; x.fillRect(X, Y, Q, Q);
      x.fillStyle = cor.flor;
      for (const [dx, dy, a] of [[0, 0, 0], [Q, 0, 90], [Q, Q, 180], [0, Q, 270]]) {
        x.save(); x.translate(X + dx, Y + dy); x.rotate(a * Math.PI / 180); x.fill(new Path2D('M0 0h10a10 10 0 0 1-10 10z')); x.restore();
      }
      x.fill(new Path2D(`M${X + 20} ${Y + 8}Q${X + 26} ${Y + 14} ${X + 20} ${Y + 20}Q${X + 14} ${Y + 14} ${X + 20} ${Y + 8}ZM${X + 20} ${Y + 32}Q${X + 26} ${Y + 26} ${X + 20} ${Y + 20}Q${X + 14} ${Y + 26} ${X + 20} ${Y + 32}ZM${X + 8} ${Y + 20}Q${X + 14} ${Y + 14} ${X + 20} ${Y + 20}Q${X + 14} ${Y + 26} ${X + 8} ${Y + 20}ZM${X + 32} ${Y + 20}Q${X + 26} ${Y + 14} ${X + 20} ${Y + 20}Q${X + 26} ${Y + 26} ${X + 32} ${Y + 20}Z`));
      x.fillStyle = cor.miolo; x.beginPath(); x.arc(X + 20, Y + 20, 2.2, 0, 7); x.fill();
    } else { x.fillStyle = cor.clara; x.fillRect(X, Y, Q, Q); }
    x.strokeStyle = 'rgba(42,26,16,.22)'; x.lineWidth = .8; x.strokeRect(X + .4, Y + .4, Q - .8, Q - .8);
  }
  const tx = new THREE.CanvasTexture(cv);
  tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8;
  return tx;
}
function labelTex(txt, cor) {
  const cv = document.createElement('canvas'); cv.width = cv.height = 128;
  const x = cv.getContext('2d');
  x.fillStyle = cor; x.font = '78px "Titan One", Rubik, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.fillText(txt, 64, 70);
  const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; return tx;
}

// ---------- cena ----------
let motor, renderer, sol, scene, camera, pieceLayer, hlLayer, boardPlane, host, ceuAlto, contra, moldura, azulejos, lugar = null, reflexo = null, ceuFoto = null, tabuleiro, pedidoLugar = 0;
const cam = { theta: 0, phi: PHI, radius: 14, tTheta: 0 };
const tweens = [];
let pieceObjs = new Map();

T3.init = async function (el) {
  host = el; motor = await criaMotor(querMotor(), caiuGpu); renderer = motor.renderer;
  el.appendChild(renderer.domElement);
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(38, 1, .2, 220);

  scene.add(ceuAlto = new THREE.HemisphereLight('#FFF6E3', '#8A5A3A', 1.1));
  const sun = sol = new THREE.DirectionalLight('#FFF1D6', 2.1);
  sun.castShadow = true; sun.shadow.bias = -0.0005; sun.shadow.radius = 4;
  scene.add(sun);
  contra = new THREE.DirectionalLight('#FFD9B0', .5); contra.position.set(-6, 5, -4); scene.add(contra);

  T3.grain = granulado(); scene.add(fx); fx.addEventListener('childadded', anota);
  boardPlane = new THREE.Mesh(new THREE.BoxGeometry(8, .06, 8)); boardPlane.position.y = -.01; boardPlane.visible = false; scene.add(boardPlane); // só para o toque achar a casa
  makePortraits();
  pieceLayer = new THREE.Group(); scene.add(pieceLayer);
  hlLayer = new THREE.Group(); scene.add(hlLayer); hlLayer.addEventListener('childadded', anota);

  montaTabuleiro(); aoTrocarTema(() => T3.lugar());
  new ResizeObserver(resize).observe(el); T3.qualidade();
  ligaPonteiro();
  if (!T3.passo) requestAnimationFrame(loop);
};

// ---------- o lugar: tabuleiro e cenário do tema em uso ----------
function granulado() {
  const cv = document.createElement('canvas'); cv.width = cv.height = 256; const ctx = cv.getContext('2d');
  for (let i = 0; i < 256; i++) for (let j = 0; j < 256; j++) { const a = 115 + Math.random() * 28 + 14 * Math.sin(i * .51 + Math.sin(j * .06) + Math.sin(i * .1)); ctx.fillStyle = 'rgb(' + a + ',' + a + ',' + a + ')'; ctx.fillRect(i, j, 1, 1); }
  const g = new THREE.CanvasTexture(cv); g.wrapS = g.wrapT = THREE.RepeatWrapping; return g;
}
// o tabuleiro é uma peça solta em cima da mesa: moldura, friso, casas e letras
function montaTabuleiro() {
  const c = tema().tabuleiro, g = new THREE.Group();
  if (tabuleiro) { tabuleiro.removeFromParent(); tabuleiro.traverse(o => { if (!o.isMesh) return; o.geometry.dispose(); for (const m of [].concat(o.material)) if (m.map) { m.map.dispose(); m.dispose(); } }); }
  moldura = new THREE.Mesh(new THREE.BoxGeometry(9.3, .4, 9.3), M(c.moldura, .72)); moldura.position.y = -.21; moldura.castShadow = moldura.receiveShadow = true; g.add(moldura);
  const lip = new THREE.Mesh(new THREE.BoxGeometry(8.16, .02, 8.16), M(c.friso || COL.ink)); lip.position.y = -.005; g.add(lip);
  const tiles = tileTexture(c), top = new THREE.MeshStandardMaterial({ map: tiles, bumpMap: tiles, bumpScale: .025, roughness: c.brilho || .6 }), beira = M(c.moldura);
  const board = new THREE.Mesh(new THREE.BoxGeometry(8, .06, 8), [beira, beira, top, beira, beira, beira]); board.position.y = -.01; board.receiveShadow = true; g.add(board);
  const lab = (txt, x, z, gira) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(.42, .42), new THREE.MeshBasicMaterial({ map: labelTex(txt, c.letra), transparent: true })); m.rotation.x = -Math.PI / 2; m.position.set(x, .002, z); if (gira) m.rotation.z = Math.PI; g.add(m); };
  for (let i = 0; i < 8; i++) { lab('abcdefgh'[i], i - 3.5, 4.35); lab('abcdefgh'[i], i - 3.5, -4.35, true); lab(String(8 - i), -4.35, i - 3.5); lab(String(8 - i), 4.35, i - 3.5, true); }
  motor.azulejo(azulejos = board, 2); scene.add(tabuleiro = g);
}
// carrega o cenário e só então troca, para nunca aparecer um lugar pela metade; se faltar arquivo, vale a varanda, que não baixa nada
T3.lugar = async () => {
  const vez = ++pedidoLugar, t = tema(); let novo;
  try { novo = await montaCenario(t, T3.grain); } catch (e) { console.warn('cenário não carregou', e); novo = await montaCenario({ cenario: 'varanda' }, T3.grain); }
  if (vez !== pedidoLugar) { novo.solta(); return; }
  if (lugar) { lugar.grupo.removeFromParent(); lugar.solta(); } reflexo?.dispose(); reflexo = null;
  lugar = novo; ceuFoto = lugar.ceu.isMesh ? lugar.ceu.material : null; if (ceuFoto) motor.ceu(lugar.ceu); montaTabuleiro(); vasos.splice(0, vasos.length, ...lugar.vasos);
  const l = lugar.luz; ceuAlto.color.set(l.alto); ceuAlto.groundColor.set(l.baixo); sol.color.set(l.sol); sol.intensity = l.forca; sol.position.set(...l.de); contra.intensity = l.lado; renderer.toneMappingExposure = l.exposicao;
  const dist = sol.position.length(); Object.assign(sol.shadow.camera, { left: -l.alcance, right: l.alcance, top: l.alcance, bottom: -l.alcance, near: Math.max(1, dist - 30), far: dist + 14 }); sol.shadow.camera.updateProjectionMatrix(); sol.shadow.normalBias = l.alcance > 8 ? .03 : 0;
  scene.fog = lugar.nevoa; scene.background = lugar.ceu.isColor ? lugar.ceu : null; scene.add(lugar.grupo); T3.time(); T3.qualidade();
};
// a mesa veste a cor de quem joga neste aparelho; com os dois no mesmo aparelho fica a do Amarelo
T3.time = () => lugar?.lado(G.mode === 'dupla' ? 'w' : G.human);
// o próprio lugar ilumina e reflete nas peças; só na qualidade alta e na média
function reflete(n) {
  const forca = lugar?.luz.reflexo;
  if (n && forca && !reflexo) { const p = motor.pmrem(), s = new THREE.Scene(), m = lugar.ceu.clone(); m.material = ceuFoto.clone(); m.material.color.setScalar(forca); s.add(m); const antesDe = renderer.toneMapping; renderer.toneMapping = THREE.NoToneMapping; reflexo = p.fromScene(s, 0, .1, 200); renderer.toneMapping = antesDe; m.material.dispose(); p.dispose(); }
  scene.environment = n && reflexo ? reflexo.texture : null; if (lugar) ceuAlto.intensity = lugar.luz.claro * (scene.environment ? .35 : 1);
}

function resize() {
  const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return;
  renderer.setSize(w, h, false);
  camera.aspect = w / h; camera.updateProjectionMatrix();
  cam.minR = 16.58;
  if (cam.radius < cam.minR) cam.radius = cam.minR;
}

// ---------- qualidade: 2 alta, 1 média, 0 leve ----------
const medidas = [];
T3.qualidade = () => {
  const n = nivelAgora(), lado = n === 2 ? 2048 : 1024;
  renderer.setPixelRatio(Math.min(devicePixelRatio, [1, 1.5, 2][n])); interval = n ? 0 : 30;
  sol.castShadow = n > 0; if (sol.shadow.mapSize.x !== lado) { sol.shadow.mapSize.set(lado, lado); sol.shadow.map?.dispose(); sol.shadow.map = null; }
  motor.ajusta(comEfeitos(), sol); reflete(n); medidas.length = 0; resize(); acertaMotor();
};
// ---------- motor: WebGPU onde houver (média e alta), WebGL no resto. Ver src/motor.js ----------
let pedidoMotor = 0, soGl = false, pronto = null;
const nivelAgora = () => Clay.qualidade === 'auto' ? Clay.nivel : { alta: 2, media: 1, leve: 0 }[Clay.qualidade];
// reflexo, sombra de contato e fundo desfocado; no celular só entram para quem escolhe a qualidade Alta
const comEfeitos = () => Clay.efeitos && nivelAgora() === 2 && (Clay.qualidade === 'alta' || Clay.aparelho === 'pc');
// o WebGPU do Three custa ao processador umas três vezes o WebGL, e no celular e no tablet isso trava: no automático ele fica só no computador
const podeGpu = () => Clay.grafico === 'sim' || (Clay.grafico === 'auto' && Clay.aparelho === 'pc' && !Clay.gpuLento);
const querMotor = () => !soGl && podeGpu() && nivelAgora() > 0 && !semGpu() ? 'gpu' : 'gl';
const caiuGpu = () => { anotaSemGpu(); acertaMotor(); };
// o WebGPU alarga os índices dos ossos para 32 bits dentro da própria malha; o WebGL só os entende em 16
function ossosEm16() { for (const raiz of [scene, ...Object.values(proto)]) raiz.traverse(o => { const a = o.isSkinnedMesh && o.geometry.attributes.skinIndex; if (a && a.array.constructor !== Uint16Array) { a.array = new Uint16Array(a.array); a.needsUpdate = true; } }); }
async function acertaMotor() {
  const quer = querMotor(), vez = ++pedidoMotor; if (!motor || motor.tipo === quer) return;
  const novo = await criaMotor(quer, caiuGpu);
  if (vez !== pedidoMotor || novo.tipo === motor.tipo) { novo.solta(); return; }
  const velho = motor, tela = novo.renderer.domElement; reflexo?.dispose(); reflexo = null; scene.environment = null; sol.shadow.map?.dispose(); sol.shadow.map = null;
  motor = novo; renderer = novo.renderer; velho.renderer.domElement.replaceWith(tela); mao = null; ligaPonteiro(); renderer.toneMappingExposure = lugar?.luz.exposicao ?? 1.05;
  if (motor.tipo === 'gl') { ossosEm16(); for (const c of [camera, sol.shadow.camera]) { c.coordinateSystem = THREE.WebGLCoordinateSystem; c.updateProjectionMatrix(); } } // cada motor mede a profundidade de um jeito
  sol.shadow.map = null; montaTabuleiro(); if (ceuFoto) { if (lugar.ceu.material !== ceuFoto) lugar.ceu.material.dispose(); lugar.ceu.material = ceuFoto; motor.ceu(lugar.ceu); }
  velho.solta(); sol.shadow.map = null; T3.qualidade();
}
// quem só funciona no WebGL (realidade aumentada) pede 'gl' ao entrar e chama sem nada ao sair
// uma de cada peça, de corpo parado e correndo, e uma de cada partícula: a placa prepara tudo atrás do menu e o primeiro lance não engasga. Ficam guardadas para os programas prontos não serem jogados fora
let mornos = null;
function aquece() {
  pronto = motor; if (mornos) saiu.add(mornos); mornos = new THREE.Group();
  for (const c of ['w', 'b'].flatMap(t => [...'pnbrqk'].map(p => t + p))) { const o = makePiece(c), corre = o.getObjectByName('corredora'); if (corre) corre.visible = true; mornos.add(o); }
  for (const t of ['w', 'b']) mornos.add(particulas(TODAS.map((tipo, i) => ({ tipo, t: -.2, vida: 1, p: [i * .1, .5, 0], r: .03 })), new THREE.Vector3(), 0, t).grupo);
  mornos.position.y = .02; scene.add(mornos); motor.desenha(scene, camera, 0); if (comEfeitos()) motor.desenha(scene, camera, 5); mornos.removeFromParent();
}
// no automático, se um quadro do WebGPU custa demais ao processador ou à placa, volta logo para o WebGL e não insiste neste aparelho
const contas = []; let placa = 0;
async function vigia(ms) {
  if (Clay.grafico !== 'auto' || Clay.gpuLento || contas.push(ms) < 45) return; const m = contas.splice(0).slice(10).sort((a, b) => a - b)[17], eu = motor, t = performance.now();
  await eu.renderer.backend.device.queue.onSubmittedWorkDone(); if (motor !== eu || document.hidden || performance.now() - t > 500) return; placa = placa ? Math.min(placa, performance.now() - t) : performance.now() - t;
  if (m > 9 || (++vezes >= 3 && placa > 15)) { Clay.gpuLento = true; guardaAjustes(); acertaMotor(); } if (vezes >= 3) { vezes = 0; placa = 0; }
}
let vezes = 0;
T3.usaMotor = async qual => { soGl = qual === 'gl'; await acertaMotor(); return renderer; };
// no automático, mede os quadros durante o jogo e desce um degrau se o aparelho não acompanha
// só na versão de teste (VITE_TESTE=1 no build): motor em uso e velocidade, no canto da tela
let placar = null, custo = 0; const ritmo = [];
// quanto a placa de vídeo leva num quadro, mesmo quando a tela limita a velocidade
async function cronometra() {
  const t = performance.now(), gl = motor.tipo === 'gl' && renderer.getContext();
  if (gl) gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4)); else await renderer.backend.device.queue.onSubmittedWorkDone(); custo = performance.now() - t;
}
function mostra(ms) {
  if (ms > 1000 || ritmo.push(ms) < 60) return; const m = ritmo.splice(0).sort((a, b) => a - b), s = T3.stats();
  if (!placar) { placar = document.body.appendChild(document.createElement('div')); placar.id = 'velocidade'; placar.style.cssText = 'position:fixed;left:8px;bottom:8px;z-index:99;padding:4px 8px;border-radius:6px;background:#000b;color:#fff;font:12px Rubik,sans-serif;pointer-events:none'; }
  placar.textContent = `${s.motor === 'gpu' ? 'WebGPU' : 'WebGL'} · ${Math.round(6e4 / m.reduce((a, b) => a + b))} quadros/s · pior ${Math.round(m[57])} ms · placa ${custo.toFixed(1)} ms · ${['leve', 'média', 'alta'][s.nivel]}${s.efeitos ? ' com efeitos' : ''}`;
}
function mede(ms) {
  if (import.meta.env?.VITE_TESTE) mostra(ms);
  if (Clay.qualidade !== 'auto' || Clay.lab || ms > 700 || medidas.push(ms) < 110) return;
  const m = medidas.splice(0).slice(20).sort((a, b) => a - b), media = m.reduce((a, b) => a + b) / m.length; // os 20 primeiros são a placa de vídeo se preparando
  const limitado = m[4] > 31 && m[85] < 36; // tela presa em 30 quadros para poupar bateria: não é lentidão
  if (Clay.nivel && media > 24 && !limitado) { /* no WebGPU, os efeitos pesados saem antes da nitidez */ if (motor.tipo === 'gpu' && comEfeitos()) Clay.efeitos = false; else Clay.nivel--; guardaAjustes(); T3.qualidade(); }
  else if (!Clay.nivel && media > 60) T3.lenta?.();
}

// tablet deitado na mesa: câmera bem em cima do meio, igual para os dois. cam.tTheta diz de que lado da tela senta o Amarelo
const FOV = 38, MESA_FOV = 42, MESA_MEIO = 4.95;
let deCima = 0; // 0 = câmera normal; senão, quanto do lado menor da tela o tabuleiro ocupa
T3.assenta = (assento, parte) => {
  const era = !!deCima; deCima = assento === null ? 0 : parte;
  if (deCima) { cam.tTheta = cam.theta = -assento * Math.PI / 2; T3.time(); }
  else if (era) { camera.up.set(0, 1, 0); T3.resetView(); }
  const fov = deCima ? MESA_FOV : FOV; if (camera.fov !== fov) { camera.fov = fov; camera.updateProjectionMatrix(); }
};
function olhaDeCima() {
  camera.position.set(0, MESA_MEIO / deCima / (Math.tan(MESA_FOV * Math.PI / 360) * Math.min(1, camera.aspect)), 0); mira.set(0, 0, 0); camera.up.set(-Math.sin(cam.theta), 0, -Math.cos(cam.theta));
}
// de cima só se veria o topo da cabeça: cada peça se inclina para o dono, com a base parada na casa. Quem está numa cena endireita
const INCLINA = .46, corte = new THREE.Matrix4();
function inclina() {
  for (const o of pieceLayer.children) {
    const u = o.userData, quer = deCima && !u.anim && !u.riding ? INCLINA : 0; u.inclina = Math.abs(quer - (u.inclina || 0)) < .004 ? quer : (u.inclina || 0) + (quer - (u.inclina || 0)) * .16;
    if (!u.inclina) { o.matrixAutoUpdate = true; continue; }
    corte.identity(); corte.elements[6] = u.code[0] === 'w' ? u.inclina : -u.inclina; // z cresce com a altura
    o.matrixAutoUpdate = false; o.updateMatrix(); o.matrix.premultiply(corte); o.matrixWorldNeedsUpdate = true;
  }
}
const sqPos = i => new THREE.Vector3((i & 7) - 3.5, .02, (i >> 3) - 3.5);

if (import.meta.env?.DEV) { T3.quadro = t => { lastFrame = -1e9; loop(t); }; T3.motorAtual = () => motor; } // T3.passo: só desenha quando mandam (tests/so3d.html)
function loop(t) {
  if (!T3.passo) requestAnimationFrame(loop);
  // no WebGPU, um quadro escondido atrás do menu já prepara os programas da placa: a partida não abre travando
  const prepara = T3.coberta && !T3.parada && motor.tipo === 'gpu' && motor !== pronto && pieceLayer.children.length > 0;
  if (document.hidden || T3.parada || (T3.coberta && !prepara)) { medidas.length = 0; return; } if (t - lastFrame < interval) return; mede(t - lastFrame); lastFrame = t;
  const comeco = performance.now(), intervalo = t - antes;
  // câmera
  cam.theta += (cam.tTheta - cam.theta) * (1 - Math.exp(-Math.min(.1, (t - antes) / 1000) * 7.5));
  lugar?.anda(t, Clay.reduce || !Clay.fx || interval > 0, camera.position);
  const ab = abertura(t), th = cam.theta + ab * .55, ph = cam.phi + ab * .56;
  const r = (cam.radius - zoom) * (1 + .27 * Math.abs(Math.sin(2 * cam.theta))) * Math.max(1, 1 / camera.aspect) * 1.035 * (1 + ab * .3); // de quina o tabuleiro é mais largo: afasta para caber
  balanca();
  camera.position.set(Math.sin(th) * Math.sin(ph) * r, Math.cos(ph) * r, Math.cos(th) * Math.sin(ph) * r);
  mira.set(Math.sin(cam.theta) * -.12, -.1, Math.cos(cam.theta) * -.12);
  if (lado && lado.peso > 0) { camera.position.lerp(lado.pos, lado.peso); mira.lerp(lado.olha, lado.peso); }
  if(import.meta.env?.DEV&&T3.vigia){const [d,c]=T3.vigia;mira.copy(sqPos(c)).setY(.7);camera.position.copy(mira).add(new THREE.Vector3(...d))}
  if (deCima) olhaDeCima();
  camera.lookAt(mira);
  // a planta que ficaria entre a câmera e o jogo some (câmera de lado e tabuleiro girado)
  for (const s of vasos) s.visible = s.userData.em.distanceTo(camera.position) > camera.position.distanceTo(mira);
  // animações
  for (let i = tweens.length - 1; i >= 0; i--) {
    const tw = tweens[i], k = T3.congela ?? Math.min(1, (t - (tw.t0 ??= t)) / tw.dur);
    tw.fn(k < 1 ? k : 1);
    if (k >= 1) { tweens.splice(i, 1); tw.done && tw.done(); }
  }
  // orientação fixa: cada peça fica virada como foi posta no tabuleiro, sem seguir a câmera
  pieceLayer.children.forEach(o => { const f = o.children[0]; if (f && !o.userData.riding) f.rotation.y = o.userData.yaw; });
  idle(t, Math.min(.1, (t - antes) / 1000)); antes = t; inclina();
  motor.desenha(scene, camera, lado && lado.peso > .5 ? camera.position.distanceTo(mira) : 0); if (prepara) aquece(); else if (motor.tipo === 'gpu' && intervalo < 700) vigia(performance.now() - comeco); // acima disso é o navegador segurando uma aba escondida varre(); if (import.meta.env?.VITE_TESTE && ritmo.length === 30) cronometra();
}

// Dentro de T3. Passos visuais independentes do estado da partida.
let lado=null,antes=0;const vasos=[];const mira=new THREE.Vector3();
let zoom=0,lastFrame=0,interval=0,fx=new THREE.Group();
const sat=x=>Math.min(1,Math.max(0,x)),wave=x=>Math.sin(Math.PI*sat(x));
const ease=x=>x*x*(3-2*x);
const unit=(color,x,y,z,w,h,d)=>mesh(G1('cube',()=>new THREE.BoxGeometry()),color,x,y,z,w,h,d);
// começo da partida: a câmera chega de longe, mostrando o lugar, e pousa no tabuleiro. Vai de 1 a 0
let chega=null;const CHEGADA=1900;
T3.abertura=()=>{if(Clay.reduce||Clay.mode==='competitive'||T3.parada)return 0;chega={k:0,t:0};return CHEGADA};
function abertura(t){if(!chega)return 0;chega.k+=chega.t?Math.min(50,t-chega.t)/CHEGADA:0;chega.t=t;if(chega.k>=1){chega=null;return 0}return 1-ease(sat(chega.k))} // quadro lento não faz pular o começo
function idle(t,dt){
if(T3.checkMat)T3.checkMat.opacity=Clay.reduce?1:.82+.17*Math.sin(t/155);
pieceObjs.forEach((o,i)=>{
  if(o.userData.anim)return;
  const ator=atores.get(o);
  if(ator){
    if(Clay.reduce)return;
    const sel=!Clay.lab&&i===G.sel,cor=o.userData.code[0],rei=ator.f.arvore&&!Clay.lab,est=G.over?.win&&!Clay.lab&&!tweens.length?(G.over.win===cor?'venceu':'perdeu'):rei&&G.over&&!G.over.win?'empate':sel?'escolhida':rei&&cor===emXeque?'xeque':'calma';
    // escolhida, olha para o jogador e depois volta; no lance dos outros, acompanha com a cabeça
    if(sel)ator.mem.desde??=t;else ator.mem.desde=null;
    let olhar=null;const quem=sel&&t-ator.mem.desde<1500?camera.position:foco;
    if(quem){const y=Math.atan2(quem.x-o.position.x,quem.z-o.position.z)-o.userData.yaw;olhar=Math.max(-68,Math.min(68,Math.atan2(Math.sin(y),Math.cos(y))*180/Math.PI))}
    let pose=ator.f.parada(ator.mem,t,dt,i,olhar,est==='calma'&&latem&&foco&&foco.distanceTo(o.position)<PERTO?'late':est);
    // vizinhas a até duas casas reagem a quem passa e voltam à parada quando ele se afasta
    const d=foco&&passa?Math.hypot(foco.x-o.position.x,foco.z-o.position.z):9,mem=ator.mem;if(d>1.9&&d<9)mem.longe=true;mem.perto=(mem.perto||0)+((d<9?1-ease(sat((d-.75)/1.25)):0)-(mem.perto||0))*(1-Math.exp(-dt*9));
    if(passa&&mem.perto>.01&&(mem.longe||o.userData.code[1]!=='k')){if(foco)mem.de=Math.atan2(foco.x-o.position.x,foco.z-o.position.z)-o.userData.yaw;const k=o.userData.code[1],amigo=o.userData.code===passa,s=t/1000;pose=(mem.soma||=new Float32Array(pose.length)).fill(0).map((_,j)=>pose[j]);ator.corpo.position.y=reage(pose,k,passa[1],mem.perto,mem.de||0,s,amigo);mem.fora=true;
      if(mem.perto>.62&&!reclamou&&(k==='k'&&passa[1]==='q'||k==='p'&&amigo)){reclamou=true;som(k==='k'?'grito':'late')}}
    else if(mem.fora){mem.fora=false;ator.corpo.position.y=0}
    ator.b.aplica(pose);ator.rosto?.(ator.mem);if(rei&&est==='perdeu')coroaRola(o,ator,t);return;
  }
  const g=o.children[0],k=o.userData.code[1],sel=!Clay.lab&&i===G.sel;
  const a=Clay.reduce?0:Math.sin(t/460+i*3), phase=(Math.floor(t/3500)+i)%4;
  g.rotation.z=a*(sel?.09:phase===1?.024:.006);
  g.rotation.x=sel?-.08:phase===2?.024*a:0;
  g.rotation.y+=phase===3?.08*a:0;
  g.scale.y=SCALE+(sel?.06:phase===0?.02:0)*a;
  if(g.userData.parts){
  if(k==='p')g.children[5].rotation.y=a*.7;
  if(k==='b')for(const l of g.children.slice(9))l.rotation.x=a*.05+(sel?.16:0);
  if(k==='r')g.children[10].position.y=.61+(sel?.035:.008)*(a+1);
  if(k==='k')for(const j of [12,16])g.children[j].rotation.z=(j===12?-1:1)*(.12+(sel?.65:.06)*(1+a));
  if(k==='n'&&sel)g.getObjectByName('celular').rotation.z=.12*Math.sin(t/55);
  }
  if(G.over?.win&&!Clay.lab)g.rotation.x=o.userData.code[0]===G.over.win?-.08:.32;
});
}
function road(path){
const group=new THREE.Group();fx.add(group);
let parts=[];
for(let j=0;j<36;j++){
  const a=path.getPointAt(j/36),b=path.getPointAt((j+1)/36),p=new THREE.Group();
  p.position.lerpVectors(a,b,.5);p.position.y=.062;p.rotation.y=Math.atan2(b.x-a.x,b.z-a.z);
  p.add(unit('#494040',0,0,0,.55,.036,.098),unit('#ffc928',0,.021,0,.025,.007,.095));
  if(j%4<2)for(const x of [-.215,.215])p.add(unit('#fff5dc',x,.022,0,.027,.008,.094));
  if(j===19||j===24)p.add(mesh(G1('cone2',()=>new THREE.ConeGeometry(.055,.14,10)),COL.red,.31,.08,0));
  group.add(p);parts.push(p);
}
return t=>parts.forEach((p,j)=>p.scale.setScalar(Math.max(.0001,Math.min(sat((t-.16)*190-j),sat((1-t)*320-35+j)))));
}
function moveActor(o,from,to,m,v,ms,done){
const key=o.userData.code[1],a=sqPos(from),b=sqPos(to),d=a.distanceTo(b),bike=key==='n',rich=Clay.fx&&!Clay.reduce&&Clay.mode!=='competitive';
const dir=b.clone().sub(a).normalize(),corner=Math.abs(dir.x)>Math.abs(dir.z)?new THREE.Vector3(b.x,.02,a.z):new THREE.Vector3(a.x,.02,b.z);
const path=new THREE.CurvePath();
if(bike&&a.distanceTo(corner)>.4&&corner.distanceTo(b)>.4){
  let u=corner.clone().lerp(a,.25/a.distanceTo(corner)),w=corner.clone().lerp(b,.25/b.distanceTo(corner));
  path.add(new THREE.LineCurve3(a,u));path.add(new THREE.QuadraticBezierCurve3(u,corner,w));path.add(new THREE.LineCurve3(w,b));
}else path.add(new THREE.LineCurve3(a,b));
const build=bike&&rich?road(path):null,trail=[];
if(rich&&'rbq'.includes(key))for(let j=0;j<d*5;j++){
  const p=a.clone().lerp(b,j/(d*5)),water=key==='r';
  let f=S(.12,water?'#44bcd8':j%2?COL.greenD:COL.greenL,p.x+.08*Math.sin(j),.061,p.z+.07*Math.cos(j),water?1.5:.64,.22,1.45);
  f.rotation.y=Math.atan2(dir.x,dir.z)+(j%2?1:-1)*.47;fx.add(f);trail.push(f)
}
const target=m.cap?.[1],prop=new THREE.Group();fx.add(prop);
if(bike&&target==='p'&&v===0){
  prop.add(unit('#ffbe74',0,0,0,.23,.07,.07));
  for(let x of [-.12,.12])for(let y of [-.035,.035])prop.add(S(.044,'#ffbe74',x,y,0))
}else if(target==='q'||target==='b')prop.add(unit('#d9924f',0,0,0,.46,.38,.4),unit('#ffe195',0,0,0,.09,.39,.41));
else if(target==='r')prop.add(mesh(G1('cup',()=>new THREE.CylinderGeometry(.12,.09,.22,18)), '#fff5df'),S(.1,'#49c8ea',0,.11,0,1,.13,1));
else prop.add(S(.093,target==='n'?COL.red:v===1?'#8fcb3c':COL.yellow,0,0,0));
o.position.copy(a);o.userData.anim=true;
let engine=false,horn=false;
if(bike&&rich)tone([784,1175],.084,'sine');
tweens.push({dur:ms,fn(t){
  const e=ease(sat(rich?(t-(bike?.34:.1))/(bike?.34:.64):t)),jump=wave(e),arr=wave((t-.68)/.32);
  o.position.copy(path.getPointAt(e));
  if(build)build(t);
  const g=o.children[0];
  if(rich){
    if(bike){
      let h=path.getTangentAt(e);
      o.userData.riding=true;
      let neutral=o.userData.yaw;
      let diff=Math.atan2(h.x,h.z)-neutral;
      g.rotation.y=neutral+Math.atan2(Math.sin(diff),Math.cos(diff))*ease(sat(t/.25))*ease(sat((1-t)/.2));
      o.rotation.z=.34*wave((e-.48)/.32);
      g.rotation.x=.21*wave(t/.15)-.32*jump+.09*arr;
      const cel=g.getObjectByName('celular');if(cel)cel.scale.y=.14+.06*wave(t/.19);
      o.position.y+=1.49*Math.min(1,jump*1.52);
      if(target) o.position.addScaledVector(h,-.32*wave((t-.48)/.38));
      if(!engine&&t>=.3){engine=true;tone([75,109,155],.075,'sawtooth')}
      if(!horn&&t>=.675){horn=true;tone([424,424],.13,'square')}
    }else{
      const jumps=key==='p'?Math.round(d):key==='q'?Math.ceil(d/2):1;
      o.position.y+=Math.abs(Math.sin(Math.PI*e*jumps))*({k:m.castle?1.5:.84,q:.51,p:.31,r:.025,b:.04}[key])*(.9+.1*v);
      g.rotation.z=(v-1)*jump*.18+arr*.09;
      if(key==='k'&&g.userData.parts)for(const j of [12,16])g.children[j].rotation.z=(j===12?-1:1)*(.12+jump*1.26);
    }
    trail.forEach((f,j)=>f.visible=j/trail.length<=e&&j/trail.length>e-.55&&t<.91);
    prop.visible=!!target&&arr>.01||key==='p'&&!target&&jump>.01;
    prop.position.lerpVectors(a,b,target?1:Math.min(1,e+.18));
    prop.position.y=target?.38+arr*(.34+.14*v):.13+.32*Math.abs(Math.sin(Math.PI*e*Math.round(d)));
    prop.position.x+=(target?.32:.21)*(v===2?-1:1);
    prop.scale.setScalar(target?arr:jump);
    if(bike&&target==='r'){prop.rotation.z=-.86*arr;prop.position.y=.42+.39*arr}
    if(bike&&target==='b')prop.position.lerp(g.localToWorld(new THREE.Vector3(0,.67,-.29)),sat((t-.72)*4));
    if(bike&&target==='p')prop.position.x+=sat((t-.68)*4)*(v===1?-1:1)*.54;
    if(bike&&target==='q')prop.rotation.y=arr*1.6;
    if(bike&&target==='n')prop.visible=false;
    g.scale.y=SCALE*(1+arr*[.08,-.08,.04][v]);
  }else prop.visible=false;
  if(m.promo)o.scale.setScalar(Math.max(.01,Math.abs(t*2-1)));
},done(){o.position.copy(b);o.rotation.set(0,0,0);o.scale.setScalar(1);o.userData.anim=false;o.userData.riding=false;done()}});
}
// o que toda cena de peça com ossos usa: sons, poeira e a câmera de lado
function palco(o,A,B,L,u,coadjuvante){
const sopro=[],aqui=new THREE.Vector3();
const poeira=(p,n=5,f=1)=>{if(!Clay.fx)return;for(let j=0;j<n;j++){const s=S(.085*f,'#ecd9ad',p.x,.05,p.z,1.15,.6,1.15);s.material=HM('#f3e4c0',.42);s.userData.r=s.scale.clone();s.castShadow=false;fx.add(s);const w=j*2.4+p.x*9;sopro.push({s,x:p.x,z:p.z,a:w,t:-1})}};
if(coadjuvante);else if(Clay.lab?Clay.lado:Clay.mode==='cinematic'&&Clay.cine){
  // câmera de lado: do lado do caminho que já está mais perto de quem olha
  const meio=A.clone().lerp(B,.5),n=new THREE.Vector3(-u.z,0,u.x);if(n.dot(camera.position.clone().sub(meio))<0)n.negate();
  const r=(3.1+L*.22)*Math.max(1,1/camera.aspect);
  lado={peso:0,pos:new THREE.Vector3(),olha:meio.clone(),meio,n,r,de:emenda()};
}
const eu=lado;
// peças no meio do caminho entre a câmera e a cena: sobe para olhar por cima delas
const altoCamera=()=>{
  const w=new THREE.Vector3(),{n,r}=eu;let tapa=0;
  for(const e of [0,.5,1])for(const c of pieceLayer.children){if(c===o)continue;w.copy(c.position).sub(A).addScaledVector(u,-L*e);const d=w.dot(n);if(d>.45&&d<r&&Math.abs(w.dot(u))<.55)tapa++}
  return .46+Math.min(.5,tapa*.13)
};
return {aqui,poeira,fim(){if(coadjuvante)return;if(lado===eu&&!resta)lado=null;foco=null;latem=false},segue(s,t){
  if(!coadjuvante)foco=aqui;
  for(const p of sopro){if(p.t<0)p.t=s;const e=Math.min(1,(s-p.t)/.32);p.s.position.set(p.x+Math.sin(p.a)*.3*e,.05+.13*e,p.z+Math.cos(p.a)*.3*e);p.s.scale.copy(p.s.userData.r).multiplyScalar(Math.max(.001,Math.sin(Math.PI*Math.min(1,.25+e*.75))))}
  if(import.meta.env?.DEV&&T3.perto&&eu){eu.peso=1;eu.olha.copy(aqui).setY(.5+.7*aqui.y);eu.pos.copy(aqui).add(Array.isArray(T3.perto)?new THREE.Vector3(...T3.perto):new THREE.Vector3(Math.abs(u.z)>.5?3.6:1.2,1.3,Math.abs(u.z)>.5?.6:3.4));return}
  if(eu){if(t>0)eu.sobe??=altoCamera();eu.peso=(eu.de?1:ease(sat(t/.16)))*(resta?1:ease(sat((1-t)/.14)));eu.olha.copy(eu.meio).lerp(aqui,.7).setY(.5+.4*Math.max(0,aqui.y-.1));eu.pos.copy(eu.olha).addScaledVector(eu.n,eu.r).setY(.9+eu.r*(eu.sobe??.46));parteDe(eu,t)}
}};
}
// cenas seguidas (lance, promoção, xeque): a câmera vai direto de uma para a outra em vez de voltar ao tabuleiro
let resta=0;
const emenda=()=>lado?.peso>.5?{pos:lado.pos.clone(),olha:lado.olha.clone()}:null;
function parteDe(eu,t){if(!eu.de)return;const k=1-ease(sat(t/.24));eu.pos.lerp(eu.de.pos,k);eu.olha.lerp(eu.de.olha,k)}
// câmera de cinema parada num ponto, vista do lado de quem olha; fora do cinema não faz nada
function plano(alvo,r,alto){
  if(Clay.mode!=='cinematic'||!Clay.cine||Clay.lab)return()=>{};
  const d=camera.position.clone().sub(alvo).setY(0).normalize(),longe=r*Math.max(1,1/camera.aspect),eu=lado={peso:0,pos:new THREE.Vector3(),olha:new THREE.Vector3(),de:emenda()};
  return t=>{if(t>=1){if(lado===eu&&!resta)lado=null;return}eu.peso=(eu.de?1:ease(sat(t/.2)))*(resta?1:ease(sat((1-t)/.16)));eu.olha.copy(alvo).setY(alto);eu.pos.copy(alvo).addScaledVector(d,longe).setY(alto+longe*.48);parteDe(eu,t)};
}
const EIXOY=new THREE.Vector3(0,1,0);
// ---------- cena de uma peça com ossos ----------
// bote: vai até a casa vizinha, dá o golpe no ar e volta pelo mesmo caminho para a própria base
function cenaBoneco(o,from,to,m,v,done,bote){
const {f,b,corpo,ped,alt,c,corre,escultura}=atores.get(o),g=o.children[0],yaw=o.userData.yaw,A=sqPos(from),B=sqPos(to),L=A.distanceTo(B);
const casas=Math.max(Math.abs((from&7)-(to&7)),Math.abs((from>>3)-(to>>3))),u=B.clone().sub(A).normalize(),rumo=Math.atan2(u.x,u.z);
const {aqui,poeira,fim,segue}=palco(o,A,B,L,u,!!m.castle&&o.userData.code[1]!=='k');
const volta=Math.atan2(Math.sin(rumo-yaw),Math.cos(rumo-yaw)),altura=alt*SCALE,cena=f.cena(L,casas,v,m.cap?.[1],volta,m.castle&&(m.castle==='K'?'curto':'longo'));let ev=0;
const vaiAte=cena.hit+.08,dur=bote?vaiAte*1.9:cena.dur,ms=duracao(dur),tempo=t=>bote?(t*dur<vaiAte?t*dur:vaiAte-(t*dur-vaiAte)/.9):t*dur;
const coroa=b.coroa,noAlto=coroa&&{cabeca:coroa.parent,base:b.coroaBase},correndo=coroa&&c&&{cabeca:c.osso.cabeca,base:b.coroaBase.clone().add(new THREE.Vector3(0,-.0835,.010))};
const local=(x,z,out)=>{const c=Math.cos(yaw),s=Math.sin(yaw);return out.set((x*c-z*s)/SCALE,0,(x*s+z*c)/SCALE)};
o.position.copy(B);o.userData.anim=true;atores.get(o).rosto?.();
const velho=ped.clone();g.add(velho);const brota=e=>e<=0?0:e>=1?1:1+2.2*(e-1)**3+1.2*(e-1)**2;
// a árvore da arara é alta: brota e murcha em vez de afundar
const pe=(p,e)=>{p.visible=e>.01;if(f.arvore){p.scale.set(.35+.65*Math.min(1,e*1.5),Math.max(.01,e),.35+.65*Math.min(1,e*1.5));return}p.position.y=-(1-e)*.36/SCALE;p.scale.y=.6+.4*Math.min(1.1,e)};
const poe=t=>{
  const q=cena.quadro(t),d=q.x-L;aqui.set(B.x+u.x*d,.02+q.y*altura,B.z+u.z*d);
  const la=q.lado||0;local(u.x*d-u.z*la,u.z*d+u.x*la,corpo.position);corpo.position.y=q.y*alt;corpo.rotation.set(0,(q.rumo??volta*q.vira)+q.giro*Math.PI/180,0);
  const a=q.esc,l=1/Math.sqrt(a);corpo.scale.set(alt*l,alt*a,alt*l);
  if(cena.junto){
    velho.visible=false;ped.visible=true;
    // a peça inteira tomba na quina da base
    const i=q.incLado||0,j=q.incFrente||0;if(i||j){corpo.quaternion.premultiply(QI.setFromEuler(EI.set(j*Math.PI/180,volta*q.vira,i*Math.PI/180,'YXZ')).multiply(QJ.setFromAxisAngle(EIXOY,-volta*q.vira)));corpo.position.y+=.25*alt*(Math.abs(Math.sin(i*Math.PI/180))+Math.abs(Math.sin(j*Math.PI/180)));ped.quaternion.copy(corpo.quaternion)}else ped.quaternion.copy(corpo.quaternion);
    ped.position.copy(corpo.position);ped.scale.set(l,a,l)}
  else{local(-u.x*L,-u.z*L,velho.position);pe(velho,bote?1:q.sai);pe(ped,bote?0:brota(q.entra))}
  if(corre){escultura.visible=!q.corre;corre.visible=q.corre}(q.corre?c:b).aplica(q.pose);if(!coroa)return;const onde=q.corre?correndo:noAlto;if(coroa.parent!==onde.cabeca)onde.cabeca.add(coroa);return onde;
};
const solta=coroa&&ensaiaCoroa(coroa,poe,bote?vaiAte:cena.dur,altura,f.eixo);
const chuva=!bote&&cena.particulas?.length&&Clay.fx?particulas(cena.particulas,A,rumo,o.userData.code[0]):null;if(chuva)fx.add(chuva.grupo);
const bola=cena.objeto&&Clay.fx?S(.095,COL.yellow,0,0,0):null;if(bola){bola.add(Tor(.93,.2,COL.red,0,0,0));fx.add(bola)}
return {ms,dur,rumo:u,hit:cena.hit/dur,poe:t=>{
  const s=Math.max(0,tempo(t));const onde=poe(s);chuva?.anda(s);if(coroa)solta(s,onde.base);
  if(bola){const p=cena.objeto(s),d=p.x*altura-L;bola.visible=!p.some;bola.position.set(B.x+u.x*d,p.y*altura+.035,B.z+u.z*d);bola.rotation.set(p.gira*u.z,0,-p.gira*u.x);bola.scale.setScalar(Math.max(.001,p.tam)*.095)}
  while(ev<cena.eventos.length&&s>=cena.eventos[ev][0]){const [q,k]=cena.eventos[ev++];if(t>=1)continue;som(k);if(k==='pousa'&&coroa)setTimeout(()=>som('coroa'),70);if(k==='poeira'||k==='pousa'&&!cena.junto)poeira(aqui,k==='pousa'?6:4)}
  segue(s,t);
},fim(){
  chuva?.fim();velho.removeFromParent();saiu.add(velho);corpo.position.set(0,0,0);corpo.rotation.set(0,0,0);corpo.scale.setScalar(alt);ped.position.set(0,0,0);ped.rotation.set(0,0,0);ped.scale.setScalar(1);ped.visible=true;
  escultura.visible=true;if(corre)corre.visible=false;if(coroa){noAlto.cabeca.add(coroa);coroa.position.copy(b.coroaBase);coroa.rotation.set(0,0,0)}b.aplica(f.sentada);atores.get(o).mem.v=null;o.userData.anim=false;if(bote)o.position.copy(A);fim();done()
}};
}
// segundos da cena no ritmo de cada modo
const duracao=s=>s*1000*(Clay.mode==='cinematic'?1.3:Math.max(.74,Math.min(.86,2.35/s)));
// ---------- cena do motoboy ----------
const QI=new THREE.Quaternion(),QJ=new THREE.Quaternion(),EI=new THREE.Euler(),EUL=new THREE.Euler(0,0,0,'YXZ');
// caramelo capturado pelo motoboy: ganha um petisco no ar e pula para o lado atrás dele
function ganhaPetisco(o,p,lado,de,osso=petisco()){
  const {f,b,c,corpo,escultura,corre,ped,alt}=atores.get(o),yaw=o.userData.yaw,rumo=Math.atan2(lado.x,lado.z),volta=Math.atan2(Math.sin(rumo-yaw),Math.cos(rumo-yaw)),cena=f.cena(.8,1,2,null,volta),pulo=cena.eventos.find(e=>e[1]==='pulo'&&e[0]>.3)?.[0]??.5,a=new THREE.Vector3(),z=new THREE.Vector3();fx.add(osso);
  const alvo=p.clone().addScaledVector(lado,.52).setY(1.12);let lancou=false;
  return w=>{
    // w = segundos contados de quando ele abocanha
    const s=Math.max(0,Math.min(cena.dur,w+pulo+.16)),q=cena.quadro(s),some=ease(sat((w-.14)/.22));
    corpo.position.set(lado.x*q.x,0,lado.z*q.x).divideScalar(SCALE).applyAxisAngle(EIXOY,-yaw);corpo.position.y=q.y*alt+.1*Math.max(0,Math.sin(Math.PI*sat((w+.12)/.4)));corpo.rotation.y=volta*q.vira;
    const e=Math.max(.001,1-some);corpo.scale.set(alt*e/Math.sqrt(q.esc),alt*e*q.esc,alt*e/Math.sqrt(q.esc));ped.scale.setScalar(Math.max(.001,1-ease(sat((w+.06)/.2))));
    escultura.visible=!q.corre;corre.visible=q.corre;(q.corre?c:b).aplica(q.pose);
    const voa=sat((w+.42)/.42);osso.visible=w>-.42&&some<1;if(voa>0&&!lancou){lancou=true;a.copy(de());a.y=Math.max(a.y+.9,1)}
    if(w<0)osso.position.lerpVectors(a,alvo,voa).setY(a.y+(alvo.y-a.y)*voa+1.5*voa*(1-voa));
    else{const h=(q.corre?c:b).osso.cabeca;h.updateWorldMatrix(true,false);osso.position.copy(z.set(0,.03,.17).applyMatrix4(h.matrixWorld))}
    osso.rotation.set(w<0?w*14:0,rumo+Math.PI/2*(w<0?0:1),w<0?w*9:0);osso.scale.setScalar(1.15*e);
  };
}
// moto espantada pelo caramelo: balança, tomba para o lado e some
function perdeEquilibrio(o,p,lado){
  const {b,corpo,ped,alt}=atores.get(o),yaw=o.userData.yaw,frente=new THREE.Vector3(Math.sin(yaw),0,Math.cos(yaw)),dir=new THREE.Vector3(frente.z,0,-frente.x),s=dir.dot(lado)>0?1:-1,pneu=new THREE.Vector3(),pose=new Float32Array(PARADO.length),I=MOTOBOY.i;
  return w=>{
    // w = segundos contados de quando ela cai
    const treme=sat((w+.55)/.5),q=sat(w/.30),quica=w>.30?9*Math.abs(Math.sin((w-.30)*17))*Math.exp(-(w-.30)*9):0,tomba=-s*(w<0?-15*treme*Math.sin(w*17):84*q*q-quica),sai=ease(sat((w-.46)/.2)),e=Math.max(.001,1-sai);
    pose.set(PARADO);const susto=ease(sat((w+1.05)/.22)),inc=w<0?-15*susto+6*treme*Math.sin(w*23):-15+41*q;for(const n of ['moto','rodaT','rodaF','coxaE','coxaD'])pose[I[n]]=inc;pose[I.torso]=inc*.6;pose[I.mochila]=inc*.5;pose[I.torso+2]=-tomba*(w<0?.5:.1);pose[I.cabeca]=w<0?6*treme:inc*.3;pose[I.cabeca+1]=w<0?20*treme*Math.sin(w*9):0;pose[I.cabeca+2]=-tomba*(w<0?.7:.15);
    b.aplica(pose);pneu.copy(p).addScaledVector(frente,-.108*alt*SCALE-.17*susto).addScaledVector(dir,s*(.30*q+.12*sat((w-.2)/.3)));pneu.y=p.y+.173*(1-q*q)+.12*q*q+.16*Math.sin(Math.PI*q);
    corpo.scale.setScalar(alt*e);poeMoto(corpo,alt*e,p,yaw,pneu,yaw,tomba,SCALE);ped.scale.setScalar(Math.max(.001,1-ease(sat((w-.02)/.2))));
  };
}
// corredor: as peças ao lado da linha se inclinam e dão passagem enquanto a moto passa entre elas
function abreAlas(A,u,L,distancia,dur){
  const n=new THREE.Vector3(-u.z,0,u.x),w=new THREE.Vector3(),lista=[];
  for(const o of pieceObjs.values()){const e=w.copy(o.position).sub(A).dot(u),d=w.dot(n);if(e>.3&&e<L-.3&&Math.abs(d)<.6&&Math.abs(d)>.1)lista.push({o,p:o.position.clone(),e,s:Math.sign(d),y:0})}
  return s=>{for(const q of lista){
    if(s<0||s>=dur){q.o.position.copy(q.p);q.o.rotation.set(0,0,0);continue}
    const x=distancia(s),abre=ease(sat((x-q.e+1.0)/.34))*(1-ease(sat((x-q.e-.36)/.36))),pulo=Math.sin(Math.PI*abre);
    q.o.position.copy(q.p).addScaledVector(n,q.s*.15*abre).setY(q.p.y+.05*pulo);const i=q.s*.13*abre;q.o.rotation.set(n.z*i,0,-n.x*i);
  }};
}
function cenaMoto(o,from,to,m,v,done,bd){
const {f,b,corpo,ped,alt}=atores.get(o),g=o.children[0],yaw=o.userData.yaw,A=sqPos(from),B=sqPos(to),L=A.distanceTo(B),u=B.clone().sub(A).normalize();
// escolhe o L que está livre; na captura prefere chegar pela perna comprida, para ter onde frear
const x0=from&7,y0=from>>3,x1=to&7,y1=to>>3,vazio=(x,y)=>!bd[y*8+x]||y*8+x===from,passa=(xa,ya,xb,yb)=>{const n=Math.max(Math.abs(xb-xa),Math.abs(yb-ya));for(let k=1;k<=n;k++){const x=xa+(xb-xa)/n*k,y=ya+(yb-ya)/n*k;if((x!==x1||y!==y1)&&!vazio(x,y))return false}return true};
const comprida=Math.abs(x1-x0)===2?{x:x1,y:y0}:{x:x0,y:y1},curta=Math.abs(x1-x0)===2?{x:x0,y:y1}:{x:x1,y:y0};
const livre=import.meta.env?.DEV&&T3.salta?null:(m.cap?[curta]:v===2?[curta,comprida]:[comprida,curta]).find(q=>passa(x0,y0,q.x,q.y)&&passa(q.x,q.y,x1,y1)),dentro=livre&&(livre===comprida?{x:x0+Math.sign(x1-x0)*(Math.abs(x1-x0)===2?1:1),y:y0+Math.sign(y1-y0)}:{x:x0+Math.sign(x1-x0),y:y0+Math.sign(y1-y0)});
const cena=f.cena({A,B,yaw,quina:livre?sqPos(livre.y*8+livre.x):null,cap:m.cap?.[1]||null,v,folga:!livre||vazio(dentro.x,dentro.y)}),ms=duracao(cena.dur);
const {aqui,poeira,fim,segue}=palco(o,A,B,L,u),rico=Clay.fx,rua=rico&&estrada(cena),cel=rico&&celular(),luz=rico&&farol();let ev=0,latiu=false;
if(rico){fx.add(rua.grupo,cel.grupo);b.raiz.add(luz)}
const vizinhas=cena.passagem?abreAlas(A,u,L,cena.distancia,cena.dur):null;
o.position.copy(B);o.userData.anim=true;atores.get(o).rosto?.();
const velho=ped.clone();g.add(velho);const pe=(p,e)=>{p.visible=e>.01;p.position.y=-(1-e)*.36/SCALE;p.scale.y=.6+.4*Math.min(1.1,e)},brota=e=>e<=0?0:e>=1?1:1+2.2*(e-1)**3+1.2*(e-1)**2;
const poe=s=>{
  const q=cena.quadro(s);aqui.set(q.x,B.y+q.y,q.z);
  poeMoto(corpo,alt,B,yaw,aqui,q.rumo+q.giro*Math.PI/180,q.tomba,SCALE);b.aplica(q.pose);
  velho.position.copy(A).sub(B).divideScalar(SCALE).applyAxisAngle(EIXOY,-yaw);pe(velho,q.sai);pe(ped,brota(q.entra));
  if(rico){
    rua.anda(cena.distancia(s),sat((s-cena.aceita+.1)/.5),sat((s-cena.pousou-.05)/.3));cel.anda(s,cena.toca,cena.aceita);cel.grupo.position.set(aqui.x+Math.sin(q.rumo)*.58,B.y+1.36,aqui.z+Math.cos(q.rumo)*.58);cel.grupo.rotation.set(-.1,Math.atan2(cel.grupo.position.x-camera.position.x,cel.grupo.position.z-camera.position.z),cel.grupo.rotation.z,'YXZ');luz.material.opacity=.26*q.farol;luz.visible=q.farol>.01;
  }
  return q;
};
return {ms,dur:cena.dur,rumo:u,hit:cena.hit/cena.dur,poe:t=>{
  const s=t*cena.dur,q=poe(s);vizinhas?.(s);latem=s>cena.sai&&s<cena.pousou+.3;
  while(ev<cena.eventos.length&&s>=cena.eventos[ev][0]){const [,k]=cena.eventos[ev++];if(t>=1)continue;som(k);if(k==='poeira'||k==='pousa'||k==='freia')poeira(aqui,k==='pousa'?7:5);if(k==='pulo')poeira(aqui,4,.8);if(k==='corta'||k==='acelera')poeira(aqui.clone().addScaledVector(u,-.24),3,.7)
    if(k==='pulo'&&!latiu&&pertoDeCao(A,B)){latiu=true;setTimeout(()=>som('late'),260);setTimeout(()=>som('late'),470)}}
  segue(s,t);
},fim(){
  vizinhas?.(-1);velho.removeFromParent();saiu.add(velho);if(rico){rua.fim();luz.removeFromParent();luz.material.dispose()}corpo.position.set(0,0,0);corpo.rotation.set(0,0,0);ped.position.set(0,0,0);ped.scale.setScalar(1);ped.visible=true;b.aplica(f.sentada);atores.get(o).mem.v=null;o.userData.anim=false;fim();done()
}};
}
const PERTO=2.3,pertoDeCao=(A,B)=>[...pieceObjs.values()].some(o=>!o.userData.anim&&o.userData.boneco==='caramelo'&&Math.min(o.position.distanceTo(A),o.position.distanceTo(B))<PERTO);
let foco=null,latem=false,emXeque=null,passa=null,reclamou=false;
// rainha capturada: a coroa salta, quica no tabuleiro e some
function coroaCai(c,dona,p,lado,ms,hit){
  // fica na cabeça até o golpe; só então se solta
  let a,e;const chao=.05,fim=Math.min(1,hit+.42);
  tweens.push({dur:ms,fn:t=>{
    if(t<hit-.01)return;if(!a){dona.updateMatrixWorld(true);fx.attach(c);a=c.position.clone();e=c.scale.x}
    const u=sat((t-hit)/(fim-hit)),q=u<.5?u/.5:u<.8?(u-.5)/.3:(u-.8)/.2,y=u<.5?a.y+(chao-a.y)*q*q+.35*4*q*(1-q):chao+(u<.8?.28:.09)*4*q*(1-q);
    c.position.set(a.x+lado*.42*u,y,a.z+.18*u);c.rotation.set(u*9*(1-u*.3),0,-lado*u*7);c.scale.setScalar(e*(1-ease(sat((u-.86)/.14)))+1e-4);
  },done:()=>c.removeFromParent()});
}
// xeque-mate: a coroa escorrega da cabeça da arara, quica e rola até parar ao lado da base
function coroaRola(o,ator,t){
  const c=ator.b.coroa,g=o.children[0],q=ator.mem.queda??={t};if(t-q.t<700)return;
  if(!q.a){o.updateMatrixWorld(true);g.attach(c);q.a=c.position.clone();q.giro=c.quaternion.clone();q.f=g.worldToLocal(camera.position.clone()).z<0?-1:1;som('coroa')}
  const s=(t-q.t-700)/1000,lado=o.userData.code[0]==='w'?1:-1,k=[[0,.42,0],[.42,.30,.22],[.72,.16,.07]];let y=.045,ar=false;
  for(const [a,d,h] of k){const u=(s-a)/d;if(u>=0&&u<1){const de=a?.045:q.a.y;y=de+(.045-de)*u*u+h*4*u*(1-u);ar=true;break}}
  const quica=k.filter(([a,d])=>s>=a+d).length;if(quica>(q.n||0)){q.n=quica;som('coroa')}
  const u=1-Math.exp(-s*2.1),x=Math.min(1,s/.42);c.position.set(q.a.x*(1-x)+lado*(.20*x+.17*u),y,q.a.z*(1-x)+q.f*(.20*x+.08*u));
  // cai de lado e assenta com um último balanço
  c.quaternion.copy(q.giro).premultiply(QI.setFromEuler(EI.set(0,0,-lado*(1.78*Math.min(1,s/.42)+(ar?0:.16*Math.sin(s*15)*Math.exp(-(s-.8)*5))),'YXZ'))).premultiply(QJ.setFromAxisAngle(EIXOY,-lado*2.6*u));
}
// promoção: medalha no peito, rodopio e a peça escolhida
function promocao(cao,nova,fim){
  const p=nova.position,y=p.y,m=medalha(),lista=Array.from({length:34},(_,i)=>{const a=i*2.4;return{tipo:i%3?'fagulha':'poeira',t:.60+.006*i,vida:.55,p:[0,.45,0],v:[(1.1+acaso(i))*Math.cos(a),1.5+1.6*acaso(i+9),(1.1+acaso(i+4))*Math.sin(a)],g:5,r:.03+.03*acaso(i+2)}}),chuva=particulas(lista,p,0);
  fx.add(m,chuva.grupo);m.scale.setScalar(.001);const sons=[[0,'late'],[.24,'coroa'],[.40,'medalha'],[1.06,'pousa']];let n=0;cao.userData.anim=true;const filma=plano(p.clone(),3.0,.85);
  tweens.push({dur:DURA*1000,fn:t=>{const s=t*DURA;filma(t);promove(cao,nova,m,nova.userData.yaw,y,t<1?s:DURA);chuva.anda(s);while(n<sons.length&&s>=sons[n][0]){const q=sons[n++][1];if(t<1)som(q)}},done(){chuva.fim();solta(cao);cao.removeFromParent();nova.visible=true;nova.position.y=y;nova.userData.anim=false;fx.clear();fim()}});
}
// xeque: quem ameaça mostra a que veio e a arara se assusta. A onça ruge de longe; colada no rei, dá o bote e ele escapa voando
const SONS_XEQUE={p:[[.18,'late'],[.36,'late']],n:[[.16,'bi'],[.34,'bi']],b:[[.2,'corte']],r:[[.2,'jato']],q:[[.16,'ruge']],k:[]};
function ameaca(o,de,rei){
  const r=pieceObjs.get(rei),k=o.userData.code[1],a=atores.get(o),ar=atores.get(r),A=sqPos(de),B=sqPos(rei),perto=k==='q'&&a&&Math.max(Math.abs((de&7)-(rei&7)),Math.abs((de>>3)-(rei>>3)))===1,giro=Math.atan2(B.x-A.x,B.z-A.z)-o.userData.yaw,vira=Math.atan2(Math.sin(giro),Math.cos(giro)),dur=k==='q'?1.05:.80;
  if(!a||!ar)return{ms:0,anda:fim=>fim()};
  const susto=(ms,voo,fim)=>{r.userData.anim=true;const estava=ar.mem.v&&new Float32Array(ar.mem.v);const penas=particulas(Array.from({length:voo?7:3},(_,i)=>({tipo:'pena',t:.30*ms/1000+.04*i,vida:1,p:[0,1.15,0],v:[1.4*(acaso(i)-.5),.7,1.4*(acaso(i+5)-.5)],g:3,ar:2.4,r:.08,gira:4})),B,0,r.userData.code[0]);fx.add(penas.grupo);let g=false;tweens.push({dur:ms,fn:t=>{if(!r.userData.anim)r.userData.anim=true;sustoDoRei(ar,t,ms/1000,voo,estava);penas.anda(t*ms/1000);if(!g&&t>.26){g=true;if(t<1)som(voo?'asa':'grito')}},done(){penas.fim();r.userData.anim=false;fim()}})};
  if(perto){
    const L=A.distanceTo(B),ms=duracao(a.f.cena(L,1,0,'k',vira).hit*1.9+.152);
    return{ms,anda:fim=>{let n=2;const junta=()=>{if(!--n){fx.clear();fim()}},c=cenaBoneco(o,de,rei,{cap:'wk'},0,junta,true);som('ruge');c.poe(0);tweens.push({dur:c.ms,fn:c.poe,done:c.fim});susto(c.ms,true,junta)}};
  }
  const ms=dur*1000;
  return{ms,anda:fim=>{
    const aneis=k==='q'?[0,1,2].map(onda):[],u=B.clone().sub(A).normalize(),sons=SONS_XEQUE[k];let n=0,m=2;const junta=()=>{if(!--m){fx.clear();fim()}};fx.add(...aneis);if(k==='q')o.userData.anim=true;foco=B.clone().setY(.6);const eu=foco,filma=plano(A.clone().lerp(B,.6),2.8+A.distanceTo(B)*.42,.7);
    tweens.push({dur:ms,fn:t=>{
      const s=t*dur;filma(t);if(k==='q')encara(a,t,vira);
      else{const h=Math.abs(Math.sin(Math.PI*2*sat((t-.16)/.5)));o.position.copy(A).setY(A.y+.09*h);const i=.10*wave((t-.05)/.8);o.rotation.set(u.z*i,0,-u.x*i)}
      aneis.forEach((x,j)=>{const w=(s-.16-j*.12)/.42;x.visible=w>0&&w<1;if(!x.visible)return;x.position.lerpVectors(A,B,.12+.8*w).setY(.95+.12*w);x.rotation.y=Math.atan2(u.x,u.z);x.scale.setScalar(.10+.32*w);x.material.opacity=.85*(1-w)});
      while(n<sons.length&&s>=sons[n][0]){const q=sons[n++][1];if(t<1)som(q)}
    },done(){o.position.copy(A);o.rotation.set(0,0,0);if(k==='q'){a.mem.v=null;o.userData.anim=false}if(foco===eu)foco=null;junta()}});
    susto(ms,false,junta);
  }};
}
// a mesma partida dá sempre a mesma variação, nos dois aparelhos, e nunca repete a anterior do mesmo tipo
function variacao(moves,i){
const tipo=m=>{const q='pqrbk'.includes(m.piece[1])&&proto[m.piece]?.userData.boneco;return m.piece+(q?porte(Math.max(Math.abs((m.from&7)-(m.to&7)),Math.abs((m.from>>3)-(m.to>>3)))):m.cap?.[1]||'-')};
const eu=tipo(moves[i]);let n=0;for(let j=0;j<i;j++)if(tipo(moves[j])===eu)n++;
const inicio=moves[0].from+moves[0].to,m=moves[i];
// captura: o encontro próprio da dupla vem primeiro; a saída comum aparece uma vez a cada três
if(m.cap&&DUPLAS[eu[1]+m.cap[1]]){let j=0;for(let k=0;k<i;k++)if(moves[k].piece===m.piece&&moves[k].cap===m.cap)j++;return j%3===1?1:eu[1]!=='q'&&(n+inicio)%2?2:0}
return eu[1]==='q'?n%2:(n+inicio)%3
}
T3.animando=()=>tweens.length>0||!!chega;
// termina na hora a cena que estiver passando
T3.pula=()=>{chega=null;for(let n=0;tweens.length&&n<9;n++)for(const tw of tweens.splice(0)){tw.fn(1);tw.done?.()}};
T3.render=function(anim,preview,solto){
mao=null;tweens.length=0;fx.clear();zoom=0;lado=null;resta=0;foco=null;latem=false;passa=null;reclamou=false;solta(pieceLayer);pieceLayer.clear();pieceObjs.clear();
const st=preview||cur(),m=anim&&(preview?.move||G.moves.at(-1));
const v=!m?0:preview?Clay.variant:variacao(G.moves,G.moves.length-1);
// encontro próprio desta dupla; na variação do meio fica a saída comum da peça
const encontro=m?.cap&&v!==1&&Clay.fx&&!Clay.reduce&&Clay.mode!=='competitive'?DUPLAS[m.piece[1]+m.cap[1]]:null;
let ms=T3.duration=!m?0:Clay.reduce?125:({competitive:240,casual:m.cap?1120:850,cinematic:m.cap?2850:2150}[Clay.mode])/(preview?Clay.speed:1);
passa=m?m.piece:null;
let hit=.46,some=.28,golpe=null,seg=1,dois=0,faltam=anim?.length||1;
// cenas curtas depois do lance: promoção e xeque, uma de cada vez
const depois=[],continua=()=>{const f=depois.shift();resta=depois.length;f?.(continua)},limpa=()=>{if(!--faltam){fx.clear();continua()}},rica=m&&Clay.fx&&!Clay.reduce&&Clay.mode!=='competitive';
st.bd.forEach((p,i)=>{
  if(!p)return;
  const o=makePiece(p);o.userData.sq=i;
  o.position.copy(sqPos(i));pieceLayer.add(o);pieceObjs.set(i,o);
  const step=anim?.find(pair=>pair[1]===i);
  if(step){
    // peça solta pela mão do jogador: no lance simples ela já chegou, falta assentar; com captura, a cena parte de onde a mão largou
    const naMao=solto&&i===m.to,leva=naMao&&rica&&solto.clone().sub(sqPos(step[0]));
    if(naMao&&!m.promo&&(!m.cap||!rica)){ms=POUSO;T3.duration=m.castle&&dois++?Math.max(T3.duration,ms):ms;hit=.3;const c=assenta(o,solto,i,limpa);c.fn(0);tweens.push({dur:ms,...c});return}
    if(m.promo&&rica&&proto[m.piece]?.userData.boneco){
      // quem anda é o caramelo; a peça nova só aparece na última casa
      const cao=makePiece(m.piece);pieceLayer.add(cao);o.visible=false;o.userData.anim=true;cao.userData.sq=i;
      const c=cenaBoneco(cao,step[0],i,m,encontro?.ataque??v,limpa);T3.duration=ms=c.ms;if(m.cap){hit=c.hit;golpe=c.rumo;seg=c.dur}c.poe(0);tweens.push({dur:ms,fn:c.poe,done:c.fim});depois.push(fim=>promocao(cao,o,fim));T3.duration+=DURA*1000;return;
    }
    if(m.promo){const dog=makePiece(m.piece);dog.getObjectByName('time').removeFromParent();o.add(dog);o.children[0].visible=false;tweens.push({dur:ms,fn:k=>{dog.visible=k<.5;o.children[0].visible=k>=.5},done:()=>o.remove(dog)})}
    // peças com ossos têm cena própria; no competitivo e com movimento reduzido só deslizam
    if(atores.get(o)&&!m.promo&&!Clay.reduce&&Clay.mode!=='competitive'){
      const moto=atores.get(o).f.anda,c=(moto?cenaMoto:cenaBoneco)(o,step[0],i,m,encontro?.ataque??v,limpa,moto&&st.bd);ms=c.ms/(preview?Clay.speed:1);T3.duration=m.castle&&dois++?Math.max(T3.duration,ms):ms;if(m.cap){hit=c.hit;some=.22/c.dur;golpe=c.rumo;seg=c.dur}
      const casa=sqPos(i),poe=leva?t=>{c.poe(t);o.position.copy(casa).addScaledVector(leva,1-ease(sat(t*ms/210)))}:c.poe;poe(0);tweens.push({dur:ms,fn:poe,done(){o.position.copy(casa);c.fim()}});
    }else moveActor(o,step[0],i,m,v,ms,limpa);
  }
});
if(m){
  if(import.meta.env?.DEV)T3.info={hit,seg};
  if(Clay.mode==='cinematic'&&Clay.cine&&!Clay.reduce)tweens.push({dur:ms,fn:t=>zoom=lado?0:.64*wave(t),done:()=>zoom=0});
  if(m.cap){
    const victim=makePiece(m.cap),p=sqPos(m.ep?m.to+(m.piece[0]==='w'?8:-8):m.to);
    pieceLayer.add(victim);victim.position.copy(p);victim.userData.anim=true;
    // duplas com cena própria: a peça capturada sai para o lado de quem chegou
    // sai para um lado; se nele há outra peça e o oposto está livre, sai pelo oposto
    const ocupada=e=>{const x=Math.round(p.x-golpe.z*e+3.5),y=Math.round(p.z+golpe.x*e+3.5);return x>=0&&x<8&&y>=0&&y<8&&!!st.bd[y*8+x]},quer=v===(encontro?2:1)?-1:1,sinal=golpe&&ocupada(quer)&&!ocupada(-quer)?-quer:quer,lateral=golpe&&new THREE.Vector3(-golpe.z*sinal,0,golpe.x*sinal),de=m.piece[1],k=m.cap[1],dupla=de+k;
    // cada peça capturada sai do seu jeito, para o lado de quem chegou; algumas duplas têm cena só delas
    if(golpe&&atores.get(victim)&&Clay.fx){
      const a=atores.get(victim),y=victim.userData.yaw,quem=()=>foco||p,presente=encontro?.petisco?.()||(encontro?.castanha?castanha():dupla==='np'?petisco():null);
      const ctx=encontro?.cena&&prepara({a,time:m.piece[0],yaw:y,S:SCALE,p,golpe,lado:lateral,quem,i:m.to,poe:x=>{x.traverse(q=>{q.raycast=()=>{}});fx.add(x);return x}}),proprio=ctx&&encontro.cena(ctx);
      const sai=proprio||(presente?ganhaPetisco(victim,p,lateral,quem,presente):k==='n'?perdeEquilibrio(victim,p,lateral):k==='b'?vasoRola(a,y,SCALE,lateral,golpe):k==='r'?filtroGira(a,y,SCALE,lateral,golpe):foge(a,y,SCALE,lateral));
      const antes=proprio||presente||k==='n'?null:espera(a,y,m.to,p,quem),adianta=presente?.28:0,lista=proprio?partesDaDupla(encontro,hit*seg,acaso,sinal):presente?[]:restos(k,hit*seg,acaso,sinal),chuva=lista.length?particulas(lista,p,Math.atan2(golpe.x,golpe.z),m.piece[0]):null;if(chuva)fx.add(chuva.grupo);
      const sons=(encontro?.sons||[[0,{p:'late',n:'tomba',b:'terra',r:'agua',q:'pulo'}[k]],...(k==='r'?[[0,'tampa']]:[])]).slice().sort((a,b)=>a[0]-b[0]);let n=0;
      tweens.push({dur:ms,fn:t=>{const w=(t-hit)*seg;if(antes&&w<-.03)antes(w);else sai(w+adianta);chuva?.anda(t*seg);while(n<sons.length&&w>=sons[n][0]){const q=sons[n++][1];if(t<1)som(q)}},done:()=>{chuva?.fim();solta(victim);pieceLayer.remove(victim)}});
    }
    else tweens.push({dur:ms,fn:t=>{
      const e=ease(sat((t-(Clay.reduce?.08:hit))/(Clay.reduce?.34:some))),k=m.cap[1],sign=v===1?-1:1;
      victim.position.x=p.x+sign*e*({p:.75,n:.91,b:.24,q:.62,r:.15}[k]);
      if(golpe){victim.position.set(p.x+golpe.x*.5*e-golpe.z*.55*sign*e,0,p.z+golpe.z*.5*e+golpe.x*.55*sign*e)}
      victim.position.y=p.y+wave(e)*({p:.25,n:.1,b:.34,q:.57,r:.08}[k]);
      victim.rotation.y=e*(k==='b'?6:2)*sign;victim.scale.setScalar(Math.max(.001,1-e));
    },done:()=>{solta(victim);pieceLayer.remove(victim)}});
    if(atores.get(victim)?.b.coroa&&!Clay.reduce&&Clay.fx)coroaCai(atores.get(victim).b.coroa,victim,p,v===1?-1:1,ms,hit);
  }
  const xeque=rica&&inCheck(st)&&legalMoves(st).length&&st.bd.indexOf(st.turn+'k');
  if(xeque>=0&&xeque!==false&&pieceObjs.get(m.to)){const c=ameaca(pieceObjs.get(m.to),m.to,xeque);depois.push(c.anda);T3.duration+=c.ms}
  resta=depois.length;
  if(!Clay.reduce&&m.piece[1]!=='n'&&!proto[m.piece]?.userData.boneco)tone(({p:[610,430],k:[870,1140],q:[99,62],b:[523,659],r:[700,940]})[m.piece[1]],.065,'triangle')
}
if(preview)hlLayer.clear();else T3.renderHL()
};
T3.stats=()=>({motor:motor.tipo,efeitos:motor.tipo==='gpu'&&comEfeitos(),nivel:nivelAgora(),pieces:pieceLayer.children.length,effects:fx.children.length,tracks:tweens.length,draws:renderer.info.render.calls,memory:renderer.info.memory});


// destaques
const hlMat = {};
const HM = (c, o) => hlMat[c + o] || (hlMat[c + o] = new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: o, depthWrite: false }));
let checkTex;
T3.renderHL = function () {
  const st = cur(); hlLayer.clear(); emXeque = inCheck(st) ? st.turn : null;
  const sq = (i, c, o, y = .032) => { const m = new THREE.Mesh(G1('pl', () => new THREE.PlaneGeometry(1, 1)), HM(c, o)); m.rotation.x = -Math.PI / 2; const p = sqPos(i); m.position.set(p.x, y, p.z); hlLayer.add(m); };
  const lm = G.moves[G.moves.length - 1];
  if (G.foco >= 0) { sq(G.foco, '#FF5470', .7, .034); }
  if (lm) { sq(lm.from, '#FFC928', .42); sq(lm.to, '#FFC928', .5); }
  if (inCheck(st)) {
    if (!checkTex) {
      const cv = document.createElement('canvas'); cv.width = cv.height = 128; const x = cv.getContext('2d');
      const gr = x.createRadialGradient(64, 64, 4, 64, 64, 64); gr.addColorStop(0, 'rgba(215,50,42,.95)'); gr.addColorStop(.5, 'rgba(215,50,42,.55)'); gr.addColorStop(1, 'rgba(215,50,42,0)');
      x.fillStyle = gr; x.fillRect(0, 0, 128, 128); checkTex = new THREE.CanvasTexture(cv);
    }
    const m = new THREE.Mesh(G1('pl', () => new THREE.PlaneGeometry(1, 1)), (T3.checkMat ||= new THREE.MeshBasicMaterial({map:checkTex,transparent:true,depthWrite:false})));
    m.rotation.x = -Math.PI / 2; const p = sqPos(st.bd.indexOf(st.turn + 'k')); m.position.set(p.x, .037, p.z); m.scale.setScalar(1.25); hlLayer.add(m);
  }
  if (G.sel >= 0) {
    sq(G.sel, '#FFC928', .75, .034);
    const seen = new Set();
    for (const mv of legalMoves(st)) if (mv.from === G.sel && !seen.has(mv.to)) {
      seen.add(mv.to);
      const p = sqPos(mv.to);
      const geo = mv.cap ? G1('ring', () => new THREE.RingGeometry(.38, .47, 40)) : G1('dot', () => new THREE.CircleGeometry(.15, 28));
      const luz = new THREE.Mesh(mv.cap ? G1('ringL', () => new THREE.RingGeometry(.345, .505, 40)) : G1('dotL', () => new THREE.CircleGeometry(.27, 28)), HM('#FFF7F4', .93)); luz.rotation.x = -Math.PI / 2; luz.position.set(p.x, .04, p.z); hlLayer.add(luz);
      const m = new THREE.Mesh(geo, HM('#25122F', .85)); m.rotation.x = -Math.PI / 2; m.position.set(p.x, .041, p.z); hlLayer.add(m);
    }
  }
};

T3.setSide = function (black, ja) {
  const target = black ? Math.PI : 0;
  // menor caminho
  let d = target - (cam.tTheta % (Math.PI * 2));
  if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2;
  cam.tTheta += d; if (ja) cam.theta = cam.tTheta; T3.time();
};
T3.rumo = (h, c) => { const a = Math.round(cam.tTheta / (Math.PI / 2)) * Math.PI / 2, s = Math.round(Math.sin(a)), k = Math.round(Math.cos(a)); return [h * k - c * s, -h * s - c * k]; };
T3.gira = n => { cam.tTheta += n * Math.PI / 4; };
T3.cam = cam;
T3.PHI = PHI;
if (import.meta.env?.DEV) T3.atorEm = i => { const o = pieceObjs.get(i), a = o && atores.get(o), p = sqPos(i); return !!a && o.position.distanceTo(p) < 1e-3 && a.corpo.position.length() < 1e-3 && a.ped.visible && a.ped.position.length() < 1e-3 && o.children[0].children.length === 2 && (!a.b.coroa || a.b.coroa.position.distanceTo(a.b.coroaBase) < 1e-3); };
if (import.meta.env?.DEV) T3.yawOf = i => +pieceObjs.get(i).children[0].rotation.y.toFixed(3);
T3.screenOf = (i, h = 0) => { camera.updateMatrixWorld(); const p = sqPos(i); p.y += h; p.project(camera); const rc = renderer.domElement.getBoundingClientRect(); return [rc.left + (p.x + 1) / 2 * rc.width, rc.top + (1 - p.y) / 2 * rc.height]; };

// ---------- ponteiro: toque escolhe, arrastar leva a peça ----------
function pick(e) {
  const rc = renderer.domElement.getBoundingClientRect();
  const v = new THREE.Vector2((e.clientX - rc.left) / rc.width * 2 - 1, -((e.clientY - rc.top) / rc.height) * 2 + 1);
  camera.updateMatrixWorld(); pieceLayer.updateMatrixWorld(true);
  const ray = new THREE.Raycaster(); ray.setFromCamera(v, camera);
  const hit = ray.intersectObjects(pieceLayer.children, true)[0];
  const ground = ray.intersectObject(boardPlane)[0];
  // peça própria na frente de uma casa livre: o toque bem no centro da casa vale como lance
  if (hit && ground && G.sel >= 0) {
    const c = Math.floor(ground.point.x + 4), r = Math.floor(ground.point.z + 4), to = r * 8 + c;
    if (Math.hypot(ground.point.x - c + 3.5, ground.point.z - r + 3.5) < (deCima ? .42 : .25) && !cur().bd[to]) {
      let o = hit.object; while (o && o.userData.sq === undefined) o = o.parent;
      const mv = t => legalMoves(cur()).some(m => m.from === G.sel && m.to === t);
      if (o && !mv(o.userData.sq) && mv(to)) return to;
    }
  }
  if (hit) { let o = hit.object; while (o && o.userData.sq === undefined) o = o.parent; if (o) return o.userData.sq; }
  const h2 = ground;
  if (h2) {
    const c = Math.floor(h2.point.x + 4), r = Math.floor(h2.point.z + 4);
    if (c >= 0 && c < 8 && r >= 0 && r < 8) return r * 8 + c;
  }
  return -1;
}
T3.pick = pick;
// peça na mão: anda no plano da altura em que foi pega, para ficar debaixo do dedo sem dar salto
let mao = null; const noAr = new THREE.Vector3(), raio = new THREE.Raycaster(), plano0 = new THREE.Plane(new THREE.Vector3(0, 1, 0));
function emPlano(e, y) {
  const rc = renderer.domElement.getBoundingClientRect(); camera.updateMatrixWorld();
  raio.setFromCamera(new THREE.Vector2((e.clientX - rc.left) / rc.width * 2 - 1, 1 - (e.clientY - rc.top) / rc.height * 2), camera); plano0.constant = -y;
  return raio.ray.intersectPlane(plano0, noAr);
}
const casaDe = p => { const c = Math.floor(p.x + 4), r = Math.floor(p.z + 4); return c >= 0 && c < 8 && r >= 0 && r < 8 ? r * 8 + c : -1; };
const vista = {
  animando: () => tweens.length > 0 || !!chega, pula: () => T3.pula(), casa: pick,
  levanta(i, e) {
    const o = pieceObjs.get(i), chao = emPlano(e, 0)?.clone(), corpo = raio.intersectObject(o, true)[0]?.point, y = corpo ? corpo.y : 0, p = corpo || chao || o.position;
    const alvo = new THREE.Mesh(G1('aro', () => new THREE.RingGeometry(.40, .49, 4, 1, Math.PI / 4).scale(1.41, 1.41, 1)), HM('#FFF6E3', .95)); alvo.rotation.x = -Math.PI / 2; hlLayer.add(alvo);
    mao = { o, y, dx: o.position.x - p.x, dz: o.position.z - p.z, em: o.position.clone(), alvo, i, vai: new Set(legalMoves(cur()).filter(m => m.from === i).map(m => m.to)) };
  },
  leva(e) {
    if (!mao) return -1; const chao = emPlano(e, 0), dedo = chao ? casaDe(chao) : -1, q = emPlano(e, mao.y); if (!q) return -1;
    mao.em.set(Math.max(-5, Math.min(5, q.x + mao.dx)), .42, Math.max(-5, Math.min(5, q.z + mao.dz)));
    // vale a casa embaixo da peça; se ela não serve e a que está sob o dedo serve, vale a do dedo
    let i = casaDe(mao.em); if (!mao.vai.has(i) && mao.vai.has(dedo)) i = dedo;
    mao.alvo.visible = i >= 0; if (i >= 0) { const p = sqPos(i); mao.alvo.position.set(p.x, .045, p.z); mao.alvo.material = HM(mao.vai.has(i) ? '#16845B' : '#FFF6E3', .95); } return i;
  },
  devolve() {
    if (!mao) return; const { o, alvo, i } = mao, de = o.position.clone(), ate = sqPos(i); mao = null; alvo.removeFromParent();
    tweens.push({ dur: 190, fn: t => { const e = ease(t); o.position.lerpVectors(de, ate, e); o.rotation.x *= 1 - e; o.rotation.z *= 1 - e; }, done() { o.position.copy(ate); o.rotation.set(0, 0, 0); } });
  },
  gira(dx, dy, d) { if (deCima) return; d.th ??= cam.tTheta; d.ph ??= cam.phi; cam.tTheta = cam.theta = d.th - dx * .008; cam.phi = Math.min(1.25, Math.max(.2, d.ph - dy * .006)); },
  aproxima(r) { cam.radius = Math.min(22, Math.max(cam.minR * .7, cam.radius * r)); }
};
// a peça na mão segue o dedo com um tiquinho de atraso e pende para trás
function balanca() {
  if (!mao) return; const { o, em } = mao, x = o.position.x, z = o.position.z; o.position.lerp(em, .45); const f = Clay.reduce ? 0 : 1.1;
  o.rotation.x += (Math.max(-.35, Math.min(.35, (o.position.z - z) * -f)) - o.rotation.x) * .3; o.rotation.z += (Math.max(-.35, Math.min(.35, (o.position.x - x) * f)) - o.rotation.z) * .3;
}
T3.solta = () => mao && mao.o.position.clone();
// lance arrastado sem cena: a peça só assenta na casa, com um quique curto
const POUSO = 230;
function assenta(o, de, i, fim) {
  const b = sqPos(i); o.position.copy(de); o.userData.anim = !!atores.get(o); let bateu = false;
  return { fn(t) {
    const c = sat(t / .42), q = sat((t - .42) / .58); o.position.lerpVectors(de, b, ease(c)); o.position.y = b.y + (de.y - b.y) * (1 - c * c) + (Clay.reduce ? 0 : .05 * wave(q)); const am = Clay.reduce ? 0 : .10 * wave(sat(q * 1.7)); o.scale.set(1 + am * .6, 1 - am, 1 + am * .6);
    if (!bateu && t >= .42) { bateu = true; if (Clay.mode !== 'competitive') som('pousa'); }
  }, done() { o.position.copy(b); o.scale.setScalar(1); o.rotation.set(0, 0, 0); o.userData.anim = false; fim(); } };
}
function ligaPonteiro() {
  const el = renderer.domElement; ligaDedo(el, vista);
  el.addEventListener('wheel', e => { e.preventDefault(); if (Clay.livre || Clay.lab) vista.aproxima(1 + Math.sign(e.deltaY) * .08); }, { passive: false });
}
T3.resetView = () => { cam.phi = PHI; cam.radius = cam.minR || 14; };
