// WebXR de mentira para testar a realidade aumentada no navegador do computador: um chão a 1,2 m abaixo dos olhos e um aparelho
// que fica onde o teste mandar (__xr.olho = [x, y, z], __xr.mira = para onde aponta). Ponha na página antes do jogo.
(() => {
  const sub = (a, b) => a.map((v, i) => v - b[i]), cruz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], um = a => { const l = Math.hypot(...a); return a.map(v => v / l); };
  const X = window.__xr = { olho: [0, 0, 0], mira: [0, -1.2, -.6], chao: -1.2, ancora: [0, 0, 0], ancoras: 0, sessao: null, recusa: null };
  class Rigida {
    constructor(p = {}, o = {}) { this.position = { x: p.x || 0, y: p.y || 0, z: p.z || 0, w: 1 }; this.orientation = { x: o.x || 0, y: o.y || 0, z: o.z || 0, w: o.w ?? 1 }; const { x, y, z, w } = this.orientation, q = this.position; this.matrix = new Float32Array([1 - 2 * (y * y + z * z), 2 * (x * y + z * w), 2 * (x * z - y * w), 0, 2 * (x * y - z * w), 1 - 2 * (x * x + z * z), 2 * (y * z + x * w), 0, 2 * (x * z + y * w), 2 * (y * z - x * w), 1 - 2 * (x * x + y * y), 0, q.x, q.y, q.z, 1]); }
  }
  function doOlho() {
    const z = um(sub(X.olho, X.mira)), x = um(cruz([0, 1, 0], z)), y = cruz(z, x), t = x[0] + y[1] + z[2]; let o;
    if (t > 0) { const s = Math.sqrt(t + 1) * 2; o = { w: s / 4, x: (y[2] - z[1]) / s, y: (z[0] - x[2]) / s, z: (x[1] - y[0]) / s }; }
    else if (x[0] > y[1] && x[0] > z[2]) { const s = Math.sqrt(1 + x[0] - y[1] - z[2]) * 2; o = { w: (y[2] - z[1]) / s, x: s / 4, y: (y[0] + x[1]) / s, z: (z[0] + x[2]) / s }; }
    else if (y[1] > z[2]) { const s = Math.sqrt(1 + y[1] - x[0] - z[2]) * 2; o = { w: (z[0] - x[2]) / s, x: (y[0] + x[1]) / s, y: s / 4, z: (z[1] + y[2]) / s }; }
    else { const s = Math.sqrt(1 + z[2] - x[0] - y[1]) * 2; o = { w: (x[1] - y[0]) / s, x: (z[0] + x[2]) / s, y: (z[1] + y[2]) / s, z: s / 4 }; }
    return new Rigida({ x: X.olho[0], y: X.olho[1], z: X.olho[2] }, o);
  }
  class Camada { constructor() { this.framebuffer = null; this.framebufferWidth = innerWidth; this.framebufferHeight = innerHeight; } getViewport() { return { x: 0, y: 0, width: this.framebufferWidth, height: this.framebufferHeight }; } }
  class Sessao extends EventTarget {
    constructor() { super(); this.renderState = {}; this.inputSources = []; this.environmentBlendMode = 'alpha-blend'; this.enabledFeatures = ['hit-test', 'dom-overlay', 'anchors']; this.vivo = true; }
    updateRenderState(r) { Object.assign(this.renderState, r); }
    async requestReferenceSpace(tipo) { return { tipo }; } async requestHitTestSource() { return { cancel() { } }; }
    requestAnimationFrame(f) { return requestAnimationFrame(t => { if (this.vivo) f(t, quadro(this)); }); } cancelAnimationFrame(i) { cancelAnimationFrame(i); }
    async end() { if (!this.vivo) throw new Error('já acabou'); this.vivo = false; X.sessao = null; this.dispatchEvent(new Event('end')); }
  }
  const quadro = session => ({
    session,
    getViewerPose() { const transform = doOlho(), f = 1 / Math.tan(.55), a = innerWidth / innerHeight, { depthNear: n = .1, depthFar: d = 100 } = session.renderState; return { transform, views: [{ eye: 'none', transform, projectionMatrix: new Float32Array([f / a, 0, 0, 0, 0, f, 0, 0, 0, 0, (d + n) / (n - d), -1, 0, 0, 2 * d * n / (n - d), 0]) }] }; },
    getHitTestResults() { const d = sub(X.mira, X.olho); if (X.chao === null || d[1] >= 0) return []; const k = (X.chao - X.olho[1]) / d[1]; return [{ getPose: () => ({ transform: new Rigida({ x: X.olho[0] + d[0] * k, y: X.chao, z: X.olho[2] + d[2] * k }) }) }]; },
    async createAnchor(p) { X.ancoras++; const anchorSpace = { p }; return { anchorSpace, delete() { X.ancoras--; } }; },
    getPose(e) { return e.p && { transform: new Rigida({ x: e.p.position.x + X.ancora[0], y: e.p.position.y + X.ancora[1], z: e.p.position.z + X.ancora[2] }) }; }
  });
  window.XRRigidTransform = Rigida; window.XRWebGLLayer = Camada;
  Object.defineProperty(navigator, 'xr', { configurable: true, value: Object.assign(new EventTarget(), { isSessionSupported: async m => m === 'immersive-ar', async requestSession(m, o) { X.opcoes = o; if (X.recusa) throw new DOMException('não', X.recusa); return X.sessao = new Sessao(); } }) });
  // só no teste: o quadro transparente deixa ver o "mundo" por trás
  const pega = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t, o) { return pega.call(this, t, /webgl/.test(t) ? { ...o, alpha: true, preserveDrawingBuffer: true } : o); };
  for (const p of ['WebGLRenderingContext', 'WebGL2RenderingContext']) window[p].prototype.makeXRCompatible = async () => { };
})();
