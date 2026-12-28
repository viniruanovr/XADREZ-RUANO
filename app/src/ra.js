// Realidade aumentada: o tabuleiro em cima de uma mesa de verdade, visto pela câmera do aparelho (WebXR, no Chrome do Android).
// A cena do jogo não muda de lugar nem de tamanho. Quem muda é o "andaime": um grupo que leva os metros do mundo real para as
// casas do tabuleiro, com a câmera dentro. Assim as cenas, a sombra e o toque funcionam iguais, no tamanho que a pessoa quiser.
import * as THREE from 'three';

export const TAMANHO = { comeco: .35, menor: .15, maior: 3 }; // lado do tabuleiro em metros; 35 cm é o do tabuleiro impresso
const LADO = 9.3, FUNDO = .41; // lado da moldura e quanto ela desce, em casas
const Y = new THREE.Vector3(0, 1, 0);

export const temRA = async () => { try { return !!await navigator.xr?.isSessionSupported('immersive-ar'); } catch (e) { return false; } };

/* camera: a do jogo. Durante a RA ela só acompanha a do aparelho, para o toque e o olhar das peças saberem de onde a pessoa vê
   avisa(estado): 'procura' (atrás de uma mesa), 'achou' (tabuleiro na mira), 'fixo' (colocado) ou 'fim' */
export function montaRA({ scene, camera, avisa }) {
  const andaime = new THREE.Group(), olho = new THREE.PerspectiveCamera(50, 1, .02, 40); andaime.matrixAutoUpdate = false; andaime.add(olho);
  // recebe a sombra do tabuleiro em cima da mesa real
  const chao = new THREE.Mesh(new THREE.PlaneGeometry(18, 18), new THREE.ShadowMaterial({ opacity: .38 })); chao.rotation.x = -Math.PI / 2; chao.position.y = -FUNDO; chao.receiveShadow = true; chao.raycast = () => { };
  const pos = new THREE.Vector3(), alvo = new THREE.Vector3(), v = new THREE.Vector3(), q = new THREE.Quaternion(), m = new THREE.Matrix4(), um = new THREE.Vector3();
  let renderer = null, sessao = null, mira = null, ancora = null, pedeAncora = false, giroAncora = 0, estado = '', base = 0, giro = 0, giroQuer = 0, lado = TAMANHO.comeco, preto = false, antes = 0;

  const muda = e => { if (e !== estado) { estado = e; avisa(e); } };
  const soltaAncora = () => { try { ancora?.delete(); } catch (e) { } ancora = null; pedeAncora = false; };
  // para que lado a frente de uma pose aponta, visto de cima
  const rumo = o => { v.set(0, 0, 1).applyQuaternion(q.set(o.x, o.y, o.z, o.w)); return Math.atan2(v.x, v.z); };

  function fim() {
    soltaAncora(); mira = null; sessao = null; renderer.xr.enabled = false; andaime.removeFromParent(); chao.removeFromParent(); camera.scale.setScalar(1); muda('fim');
  }
  function acha(quadro, espaco, dt) {
    const eu = quadro.getViewerPose(espaco); if (!eu) return;
    for (const r of mira ? quadro.getHitTestResults(mira) : []) {
      const p = r.getPose(espaco); if (!p || p.transform.matrix[5] < .9) continue; // só serve superfície deitada
      const { x, y, z } = p.transform.position; alvo.set(x, y, z);
      if (estado === 'achou') pos.lerp(alvo, 1 - Math.exp(-dt * 12)); else pos.copy(alvo);
      muda('achou'); break;
    }
    if (estado !== 'achou') return;
    // o lado de quem joga fica virado para a pessoa; olhando bem de cima, vale o lado de baixo da tela
    const e = eu.transform.position; v.set(e.x - pos.x, 0, e.z - pos.z);
    if (v.length() < .12) { const o = eu.transform.orientation; v.set(0, -1, 0).applyQuaternion(q.set(o.x, o.y, o.z, o.w)); }
    base = Math.atan2(v.x, v.z) + (preto ? Math.PI : 0);
  }
  return {
    get ativo() { return !!sessao; }, get colocado() { return estado === 'fixo'; }, get estado() { return estado; }, get lado() { return lado; }, get giro() { return giroQuer; }, olho,
    // tem de ser chamado direto de um toque: o navegador só abre a câmera assim
    async entra(motor, vermelho) {
      const s = await navigator.xr.requestSession('immersive-ar', { requiredFeatures: ['hit-test', 'dom-overlay'], optionalFeatures: ['anchors'], domOverlay: { root: document.body } });
      renderer = motor; sessao = s; preto = vermelho; giro = giroQuer = 0; estado = ''; antes = 0; s.addEventListener('end', fim, { once: true });
      try {
        scene.add(andaime, chao); andaime.visible = true; renderer.xr.enabled = true; renderer.xr.setReferenceSpaceType('local');
        await renderer.xr.setSession(s); mira = await s.requestHitTestSource({ space: await s.requestReferenceSpace('viewer') }); muda('procura');
      } catch (e) { await s.end().catch(() => { }); throw e; }
    },
    sai() { return sessao?.end().catch(() => { }); },
    fixa() { if (estado !== 'achou') return; pedeAncora = true; muda('fixo'); },
    recoloca() { if (!sessao) return; soltaAncora(); base += giro; giro = giroQuer = 0; muda('procura'); },
    gira(n) { giroQuer += n; }, viraPara(a) { giroQuer = giro = a; },
    // razão menor que 1 = dedos se afastando
    aproxima(razao) { lado = Math.min(TAMANHO.maior, Math.max(TAMANHO.menor, lado / razao)); },

    // antes de desenhar: onde está o tabuleiro no mundo real. Devolve false enquanto não há o que mostrar
    antes(t, quadro) {
      const espaco = renderer.xr.getReferenceSpace(), dt = Math.min(.1, (t - antes) / 1000); antes = t; if (!quadro || !espaco) return false;
      if (estado === 'procura' || estado === 'achou') acha(quadro, espaco, dt);
      if (pedeAncora) {
        // âncora: o aparelho corrige a posição enquanto entende melhor o lugar, e o tabuleiro não escorrega
        pedeAncora = false; const alvoDela = sessao;
        try { quadro.createAnchor?.(new XRRigidTransform({ x: pos.x, y: pos.y, z: pos.z }), espaco)?.then(a => { if (sessao === alvoDela && estado === 'fixo' && !ancora) { ancora = a; giroAncora = 0; } else a.delete(); }, () => { }); } catch (e) { }
      }
      const p = ancora && quadro.getPose(ancora.anchorSpace, espaco);
      if (p) { const { x, y, z } = p.transform.position, g = rumo(p.transform.orientation); pos.set(x, y, z); base += g - giroAncora; giroAncora = g; }
      giro += (giroQuer - giro) * (1 - Math.exp(-dt * 9));
      const mostra = estado === 'achou' || estado === 'fixo', k = lado / LADO; if (!mostra) return false;
      m.compose(pos, q.setFromAxisAngle(Y, base + giro), um.setScalar(k)); m.multiply(andaime.matrix.makeTranslation(0, FUNDO, 0));
      andaime.matrix.copy(m).invert(); andaime.matrixWorldNeedsUpdate = true; return true;
    },
    // depois de desenhar: a câmera do jogo fica onde está o aparelho
    depois() {
      olho.matrixWorld.decompose(camera.position, camera.quaternion, camera.scale); camera.projectionMatrix.copy(olho.projectionMatrix); camera.projectionMatrixInverse.copy(olho.projectionMatrix).invert(); camera.updateMatrixWorld();
    }
  };
}
