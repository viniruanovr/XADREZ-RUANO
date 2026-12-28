// Quem desenha o 3D. Dois motores com a mesma cara para board3d.js:
//   'gl'  = WebGL, o de sempre: roda em qualquer aparelho.
//   'gpu' = WebGPU (motor-gpu.js, baixado só quando o aparelho tem): sombra que amacia com a distância, sombra de contato, reflexo no azulejo e brilho.
// Os dois usam a mesma cena, as mesmas peças e as mesmas animações; dá para trocar um pelo outro no meio da partida.
import * as THREE from 'three';

// se o WebGPU falhar neste aparelho, só volta a tentar quando sair uma versão nova do jogo
const MARCA = 'xadrezSemGpu', VERSAO = typeof __VERSAO__ === 'undefined' ? '' : __VERSAO__;
let nada = !('gpu' in navigator);
export const semGpu = () => { try { return nada || localStorage.getItem(MARCA) === VERSAO; } catch (_) { return nada; } };
export const anotaSemGpu = () => { nada = true; try { localStorage.setItem(MARCA, VERSAO); } catch (_) { } };

function motorGl() {
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; renderer.toneMapping = THREE.ACESFilmicToneMapping;
  return {
    tipo: 'gl', renderer, desenha: (cena, camera) => renderer.render(cena, camera),
    ajusta() { }, azulejo() { }, ceu() { },
    pmrem: () => new THREE.PMREMGenerator(renderer),
    solta() { renderer.dispose(); renderer.forceContextLoss(); }
  };
}
// caiu: chamado uma vez se a placa de vídeo largar o jogo no meio
export async function criaMotor(tipo, caiu) {
  if (tipo === 'gpu' && !semGpu()) {
    try { const m = await (await import('./motor-gpu.js')).motorGpu(caiu); if (m) return m; nada = true; } catch (e) { console.warn('WebGPU não abriu, seguindo no WebGL', e); anotaSemGpu(); }
  }
  return motorGl();
}
