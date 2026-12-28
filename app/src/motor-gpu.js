// O motor WebGPU: a mesma cena de board3d.js com luz e efeitos que o WebGL do jogo não faz. Só é baixado por quem tem WebGPU.
import { WebGPURenderer, RenderPipeline, PMREMGenerator, ACESFilmicToneMapping, PCFShadowMap, MeshBasicNodeMaterial, MeshStandardNodeMaterial, Object3D } from 'three/webgpu';
import { pass, mrt, output, normalView, positionView, positionWorld, texture, textureLoad, screenUV, screenCoordinate, uniform, vec2, vec3, vec4, ivec2, mat3, float, Fn, Loop, If, builtinAOContext, reflector, interleavedGradientNoise, vogelDiskSample, reference, smoothstep, mix, max } from 'three/tsl';
import { bloom } from 'three/addons/tsl/display/BloomNode.js';
import { ao } from 'three/addons/tsl/display/GTAONode.js';
import { dof } from 'three/addons/tsl/display/DepthOfFieldNode.js';

// ---------- sombra do sol: nítida onde a peça encosta, macia longe dela ----------
const SOL = .011; // tamanho aparente do sol, em fração do mapa de sombra por unidade de profundidade
const sombraMacia = Fn(({ depthTexture, shadowCoord, shadow }) => {
  const lado = reference('mapSize', 'vec2', shadow), giro = interleavedGradientNoise(screenCoordinate.xy).mul(6.2831853), z = shadowCoord.z, soma = float(0).toVar(), n = float(0).toVar();
  // quem está fazendo sombra aqui, e a que distância
  Loop(8, ({ i }) => {
    const d = textureLoad(depthTexture, ivec2(shadowCoord.xy.add(vogelDiskSample(i, 8, giro).mul(.007)).mul(lado))).r;
    If(d.lessThan(z.sub(.0012)), () => { soma.addAssign(d); n.addAssign(1); });
  });
  const luz = float(1).toVar();
  If(n.greaterThan(0), () => {
    const r = z.sub(soma.div(n)).mul(SOL * 8).clamp(.0007, .007), s = float(0).toVar();
    Loop(14, ({ i }) => { s.addAssign(texture(depthTexture, shadowCoord.xy.add(vogelDiskSample(i, 14, giro).mul(r))).compare(z)); });
    luz.assign(s.div(14));
  });
  return luz;
});

// ---------- o céu já vem pronto do Blender: desfaz a conta de tom, para sair na tela igual à foto ----------
const VOLTA = mat3(.59719, .35458, .04823, .076, .90834, .01566, .0284, .13383, .83777).inverse(), VOLTA2 = mat3(1.60475, -.53108, -.07367, -.10208, 1.10813, -.00605, -.00327, -.07276, 1.07602).inverse();
const semTom = (cor, exposicao) => {
  const y = VOLTA2.mul(cor.clamp(0, .97)).clamp(0, .985), a = float(1).sub(y.mul(.983729)), b = float(.0245786).sub(y.mul(.432951)), c = y.mul(.238081).add(.000090537);
  return VOLTA.mul(b.negate().add(b.mul(b).add(a.mul(c).mul(4)).sqrt()).div(a.mul(2))).mul(.6).div(exposicao).max(0);
};

export async function motorGpu(caiu) {
  const placa = await navigator.gpu.requestAdapter({ powerPreference: 'high-performance' });
  if (!placa || (placa.info?.isFallbackAdapter && !import.meta.env?.DEV)) return null; // sem placa de vídeo de verdade o WebGL é mais rápido
  const renderer = new WebGPURenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = PCFShadowMap; renderer.toneMapping = ACESFilmicToneMapping;
  await renderer.init();
  if (!renderer.backend.isWebGPUBackend) { renderer.dispose(); return null; }
  let vivo = true; const cai = e => { if (!vivo) return; vivo = false; console.warn('WebGPU caiu', e?.message || e); caiu(); };
  renderer.onDeviceLost = cai; renderer.backend.device.lost.then(cai); /* o Three não avisa quando o motivo é 'destroyed' */ renderer.backend.device.addEventListener('uncapturederror', e => cai(e.error));

  const exposicao = reference('toneMappingExposure', 'float', renderer), foco = uniform(6), pecas = new Set(); let completo = true, linhas = null, espelho = null;
  // a mesma cena passa por estes caminhos: simples (brilho), completo (mais sombra de contato) e cinema (mais fundo desfocado)
  function monta(cena, camera) {
    const imagem = pass(cena, camera), cor = imagem.getTextureNode(), todas = [imagem], solta = [];
    if (completo) {
      const antes = pass(cena, camera); antes.transparent = false; antes.setMRT(mrt({ output: normalView })); todas.push(antes);
      const contato = ao(antes.getTextureNode('depth'), antes.getTextureNode(), camera); contato.resolutionScale = .5; contato.radius.value = .55; contato.thickness.value = .6; solta.push(contato);
      // só na mesa e no que está nela: a praça em volta é foto e já tem a sombra dela
      const longe = max(smoothstep(-1.5, -4, positionWorld.y), smoothstep(17, 20, positionWorld.xz.length()));
      imagem.contextNode = builtinAOContext(mix(contato.getTextureNode().sample(screenUV).r.pow(1.5), 1, longe));
    }
    const brilho = c => { const b = bloom(c, .22, .55, 1.05); solta.push(b); return b; };
    // cantos um tiquinho mais escuros: o olho vai para o tabuleiro
    const canto = c => vec4(c.rgb.mul(smoothstep(1.05, .35, screenUV.sub(.5).length()).mul(.16).add(.84)), 1);
    const normal = new RenderPipeline(renderer, canto(cor.add(brilho(cor)))); let cinema = null;
    if (completo) { const d = dof(cor, imagem.getViewZNode(), foco, 3.2, 1.5); solta.push(d); cinema = new RenderPipeline(renderer, canto(d.add(brilho(d)))); }
    return { cena, camera, normal, cinema, fora() { normal.dispose(); cinema?.dispose(); for (const x of [...todas, ...solta]) x.dispose?.(); } };
  }

  return {
    tipo: 'gpu', renderer,
    // focar: distância do que a câmera de cinema acompanha (0 = tabuleiro inteiro, tudo nítido)
    desenha(cena, camera, focar) {
      if (!vivo) return; if (!linhas || linhas.cena !== cena || linhas.camera !== camera) { linhas?.fora(); linhas = monta(cena, camera); }
      if (focar && linhas.cinema) { foco.value = focar; linhas.cinema.render(); } else linhas.normal.render();
    },
    ajusta(tudo, sol) { if (sol) sol.shadow.filterNode = sombraMacia; if (tudo === completo) return; completo = tudo; linhas?.fora(); linhas = null; for (const f of pecas) f(); },
    // azulejo esmaltado: as peças aparecem refletidas nele
    azulejo(malha, lado) {
      const base = malha.material[lado], fosco = new MeshStandardNodeMaterial(), vidro = new MeshStandardNodeMaterial();
      for (const m of [fosco, vidro]) { m.map = base.map; m.bumpMap = base.bumpMap; m.bumpScale = base.bumpScale; m.roughness = base.roughness; }
      espelho?.dispose?.(); espelho = reflector({ resolutionScale: .5, bounces: false, generateMipmaps: true });
      espelho.target.rotation.x = -Math.PI / 2; espelho.target.position.y = .03; malha.add(espelho.target);
      const raso = positionView.normalize().dot(normalView).negate().clamp(0, 1), f = float(1).sub(raso).pow(3).mul(.6).add(.13);
      vidro.outputNode = vec4(mix(output.rgb, espelho.rgb, f), output.a);
      const poe = () => { malha.material[lado] = completo ? vidro : fosco; }; pecas.clear(); pecas.add(poe); poe();
    },
    ceu(malha) { const m = new MeshBasicNodeMaterial({ fog: false }); m.colorNode = vec4(semTom(texture(malha.material.map).rgb, exposicao), 1); m.map = malha.material.map; malha.material = m; },
    pmrem: () => new PMREMGenerator(renderer),
    // só larga a placa depois que ela termina o que já foi pedido. device.destroy() fica de fora: com um WebGL aberto na mesma página ele travou o Chrome nos testes; sem uso, o navegador recolhe sozinho
    async solta() { vivo = false; await Promise.race([renderer.backend.device.queue.onSubmittedWorkDone().catch(() => 0), new Promise(r => setTimeout(r, 1500))]); linhas?.fora(); espelho?.dispose?.(); renderer.backend.device.destroy = () => { }; renderer.dispose(); }
  };
}
