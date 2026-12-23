"""Espada-de-sao-jorge (bispo): base | vaso com terra | 6 folhas, cada uma com 3 ossos, presas numa copa que gira.
uso: python bispo.py BISPO_final.glb BISPO_final_basecolor.png pasta_saida"""
import sys, numpy as np, trimesh, json
from comum import *
glb, png, saida = sys.argv[1:4]
m = trimesh.load(glb, force='mesh', process=False); V = np.asarray(m.vertices, float); V -= [(V[:, 0].min() + V[:, 0].max()) / 2, V[:, 1].min(), (V[:, 2].min() + V[:, 2].max()) / 2]; V /= V[:, 1].max()
b = V[V[:, 1] < .06]; V -= [(b[:, 0].min() + b[:, 0].max()) / 2, 0, (b[:, 2].min() + b[:, 2].max()) / 2]
F, UV, N0 = np.asarray(m.faces), np.asarray(m.visual.uv), np.asarray(m.vertex_normals)
# nuvem com cor e normal da peca final
tex = np.asarray(Image.open(png).convert('RGB')); H, W = tex.shape[:2]; a, bb, c = V[F[:, 0]], V[F[:, 1]], V[F[:, 2]]; ar = np.linalg.norm(np.cross(bb - a, c - a), axis=1); ar /= ar.sum()
rng = np.random.default_rng(1); n = 1_800_000; fi = rng.choice(len(F), n, p=ar); u, v = rng.random(n), rng.random(n); k = u + v > 1; u[k] = 1 - u[k]; v[k] = 1 - v[k]
mix = lambda A: A[F[fi, 0]] * (1 - u - v)[:, None] + A[F[fi, 1]] * u[:, None] + A[F[fi, 2]] * v[:, None]; P, N, uv = mix(V).astype(np.float32), mix(N0).astype(np.float32), mix(UV)
C = tex[np.clip(((1 - uv[:, 1]) * H).astype(int), 0, H - 1), np.clip((uv[:, 0] * W).astype(int), 0, W - 1)]
S = trimesh.Trimesh(V, F, process=False); S.merge_vertices(merge_tex=True, merge_norm=True); comp = sorted(S.split(only_watertight=False), key=lambda q: q.bounds[0][1])
folhas = [q for q in comp if q.bounds[1][1] > .6]; folhas.sort(key=lambda q: -q.bounds[1][1]); base = next(q for q in comp if q.bounds[1][1] < .2); vaso = [q for q in comp if q is not base and q.bounds[1][1] < .6]
def junta(l):
    o = trimesh.util.concatenate(l); return o
partes = [('tronco', reduz(base, 700)), ('vaso', trimesh.util.concatenate([reduz(q, 1500 if len(q.faces) > 1000 else 180) for q in vaso]))] + [(f'folha{i + 1}', reduz(q, 760)) for i, q in enumerate(folhas)]
OSSOS = [('vaso', None, (0, .168, 0)), ('copa', 'vaso', (0, .465, 0))]; pesosf, dados = {}, []
for i, q in enumerate(folhas):
    p = np.asarray(q.vertices); y0, y1 = p[:, 1].min() + .006, p[:, 1].max(); h = [y0, y0 + (y1 - y0) * .34, y0 + (y1 - y0) * .67]
    c = [p[abs(p[:, 1] - y) < .02].mean(0) for y in h]; ponta = p[p[:, 1] > y1 - .01].mean(0); d = p.mean(0) - c[0]; az = float(np.degrees(np.arctan2(d[0], d[2])))
    # normal da lamina: menor direcao de espessura no meio da folha
    w = p[abs(p[:, 1] - h[1]) < .05][:, [0, 2]]; e, vv = np.linalg.eigh(np.cov((w - w.mean(0)).T)); nn = vv[:, 0]
    for k, L in enumerate('abc'): OSSOS.append((f'f{i + 1}{L}', 'copa' if k == 0 else f'f{i + 1}{"abc"[k - 1]}', (float(c[k][0]), h[k], float(c[k][2]))))
    dados.append(dict(raiz=[round(float(x), 3) for x in c[0]], ponta=[round(float(x), 3) for x in ponta], azimute=round(az), lamina=round(float(np.degrees(np.arctan2(nn[0], nn[1]))))))
nomes = [o[0] for o in OSSOS]
for i, (n_, q) in enumerate(partes[2:]):
    y = np.asarray(q.vertices)[:, 1]; h = [o[2][1] for o in OSSOS if o[0].startswith(f'f{i + 1}')]; w = np.zeros((len(y), len(nomes))); s = (y - h[0]) / (h[1] - h[0]); st = lambda x: np.clip(x, 0, 1) ** 2 * (3 - 2 * np.clip(x, 0, 1))
    b1, b2 = st((s - .6) / .8), st((s - 1.6) / .8); j = nomes.index(f'f{i + 1}a'); w[:, j] = 1 - b1; w[:, j + 1] = b1 - b2; w[:, j + 2] = b2; pesosf[n_] = w
for n_, q in partes: print(n_, len(q.faces), 'fechada', q.is_watertight)
print(json.dumps(dados))
def cor(p, X, c, longe, nn):
    if p == 'tronco': r = np.hypot(X[:, 0], X[:, 2]); return np.where(((X[:, 1] > .155) & (r < .16))[:, None], np.array([202, 78, 40.]) * (1 - .22 * np.clip((.155 - r) / .03, 0, 1))[:, None], c)
    return c
def verde(p, X, c):
    r, g, b = c.T; return np.clip((g / np.maximum(r, 1) - .55) / .06, 0, 1) * np.clip((.45 - b / np.maximum(r, 1)) / .12, 0, 1) * (r > 90) if p == 'tronco' else c[:, 0] * 0
r = assar(partes, (P, N, C), saida, 'bispo', cor, verde)
g, _, _ = rigido(saida, 'bispo', 'espada', OSSOS, r, [n_ for n_, _ in partes], {'vaso': 'vaso'}, pesosf)
g.grava(f'{saida}/bispo.glb'); print('triangulos', sum(len(q[1]) for q in r), 'bytes', len(g.b))
