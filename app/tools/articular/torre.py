"""Filtro de barro (torre): base | camara de baixo com agua | camara de cima com agua | tampa | torneira e registro.
O corpo e de revolucao: refeito no torno com o perfil medido na peca final, para as faixas ficarem limpas e as camaras abrirem.
uso: python torre.py TORRE_final.glb TORRE_final_basecolor.png pasta_saida"""
import sys, numpy as np, manifold3d as mf, trimesh
from comum import *
glb, jpg, saida = sys.argv[1:4]
m = trimesh.load(glb, force='mesh', process=False); V = np.asarray(m.vertices, float); V -= [(V[:, 0].min() + V[:, 0].max()) / 2, V[:, 1].min(), (V[:, 2].min() + V[:, 2].max()) / 2]; esc = V[:, 1].max(); V /= esc
b = V[V[:, 1] < .06]; V -= [(b[:, 0].min() + b[:, 0].max()) / 2, 0, (b[:, 2].min() + b[:, 2].max()) / 2]
S = trimesh.Trimesh(V, m.faces, process=False); S.merge_vertices(merge_tex=True, merge_norm=True)
DZ = -.006                                                                      # o corpo fica um pouco atras do centro da base

# ---- torno ----
def torno_y(perfil, n=56, onda=0):
    M = mf.CrossSection([np.array(perfil, float)]).revolve(n).rotate([-90, 0, 0]).translate([0, 0, DZ])
    if not onda: return M
    # leve irregularidade de barro feito a mao
    return M.warp_batch(lambda p: p * np.c_[(q := 1 + onda * (np.sin(np.arctan2(p[:, 2], p[:, 0]) * 3 + p[:, 1] * 19) + np.sin(np.arctan2(p[:, 2], p[:, 0]) * 2 - p[:, 1] * 11 + 1)) * (np.hypot(p[:, 0], p[:, 2]) > .05)), np.ones(len(p)), q])
def faixa(r, y0, y1, k=.0055, n=5):                                              # anel vermelho saltado
    return [(r + k * np.sin(np.pi * (i + .5) / n) ** .6, y0 + (y1 - y0) * (i + .5) / n) for i in range(n)]
baixo = [(0, .172), (.150, .172)] + faixa(.153, .173, .187, .005, 4) + [(.149, .193), (.148, .200), (.143, .210), (.132, .220), (.121, .230), (.114, .240), (.108, .250), (.104, .262), (.110, .272), (.124, .281), (.135, .290), (.143, .300), (.149, .312), (.153, .326), (.1545, .345), (.1535, .40), (.1545, .466)] \
    + faixa(.1555, .469, .503) + [(.1545, .506), (.154, .56), (.1555, .600)] + faixa(.1565, .604, .630, .0055) + [(.150, .634), (.143, .634), (.140, .628), (.138, .600), (0, .600)]
cima = [(0, .616), (.132, .616), (.137, .628), (.137, .636), (.1555, .637)] + faixa(.1565, .638, .656) + [(.1555, .661), (.1545, .70), (.1535, .77), (.1525, .846)] + faixa(.1520, .852, .882, .0050) + [(.1500, .885), (.1465, .892), (.1405, .902), (.1320, .913), (.1210, .922), (.1130, .927), (.1050, .929), (.1000, .926), (.0960, .915), (.0940, .890), (0, .890)]
tampa = [(0, .922), (.090, .922), (.093, .930), (.1065, .931), (.1090, .935), (.1070, .941), (.0960, .947), (.0750, .953), (.0500, .957), (.0360, .960), (.0355, .964), (.0395, .971), (.0405, .978), (.0385, .986), (.0320, .9935), (.0200, .9985), (0, 1.0)]
agua1, agua2 = [(0, .600), (.1375, .600), (.1375, .609), (0, .609)], [(0, .889), (.0935, .889), (.0935, .899), (0, .899)]
tri = lambda M: (lambda q: trimesh.Trimesh(np.asarray(q.vert_properties)[:, :3], np.asarray(q.tri_verts).astype(np.int64), process=True))(M.to_mesh())
base = [(0, 0), (.236, 0), (.246, .004), (.2515, .012), (.2535, .024), (.2540, .060), (.2540, .100), (.2540, .140), (.2525, .152), (.2480, .162), (.2400, .1695), (.2280, .1735), (0, .1735)]
tronco = tri(mf.CrossSection([np.array(base, float)]).revolve(56).rotate([-90, 0, 0]))
corpo = {'baixo': tri(torno_y(baixo, onda=.0035)), 'cima': tri(torno_y(cima, onda=.0035)), 'tampa': tri(torno_y(tampa, 40)), 'agua1': tri(torno_y(agua1, 40)), 'agua2': tri(torno_y(agua2, 36))}
# torneira e registro: as pecas originais, ja separadas
soltas = [q for q in S.split(only_watertight=False) if len(q.faces) > 100 and q.bounds[1][2] > .20 and q.bounds[1][1] < .52 and q.bounds[0][1] > .30]
for q in soltas: print('torneira', len(q.faces), q.bounds.round(3).tolist())
sobe = lambda q: q.bounds[0][1] > .40
def junta(l, alvo):
    M = mf.Manifold()
    for q in l: M += mf.Manifold(mf.Mesh(np.asarray(q.vertices, np.float32), np.asarray(q.faces, np.uint32)))
    return M
tor, reg = junta([q for q in soltas if not sobe(q)], 0), junta([q for q in soltas if sobe(q)], 0)
# cano ligando a torneira ao corpo, escondido na escultura
tor = tor + tubo([(0, .398, .130), (0, .400, .200)], .024)
corpo['torneira'] = malha(tor, 620); corpo['registro'] = malha(reg, 300)
partes = [('tronco', tronco)] + list(corpo.items())
for n, q in partes: print(n, len(q.faces), 'fechada', q.is_watertight)

# ---- pintura: cores da peca final, com sombra nas juntas ----
TERRA, VERM, BASE, OURO, AGUA = map(np.array, ([209, 113, 57.], [184, 34, 36.], [202, 78, 40.], [240, 176, 16.], [70, 186, 214.]))
faixas = [(.172, .1875), (.4685, .5035), (.6035, .6305), (.637, .6565), (.8515, .8825)]
def cor(p, X, c, longe, n):
    y, r = X[:, 1], np.hypot(X[:, 0], X[:, 2] - DZ); k = np.ones(len(X))
    if p == 'tronco':
        r = np.hypot(X[:, 0], X[:, 2]); o = np.where((((y > .062) & (y < .094)) & (r > .245))[:, None], OURO, BASE); k -= .34 * np.exp(-np.maximum(0, r - .152) / .016) * (y > .165)
    elif p in ('torneira', 'registro'): o = np.tile(VERM * 1.05, (len(X), 1))
    elif p[:4] == 'agua': o = np.tile(AGUA, (len(X), 1)); k += .25 * np.clip(r / .13, 0, 1) ** 3
    else:
        o = np.tile(TERRA, (len(X), 1)); fora = r > (.128 if p != 'tampa' else 9)
        for a, b in faixas: o[(y > a) & (y < b) & fora] = VERM
        for j in [.1875, .2650, .4685, .5035, .6035, .6345, .6565, .8515, .8825]: k -= .20 * np.exp(-abs(y - j) / .0035) * fora
        if p == 'tampa': k -= .25 * np.exp(-np.maximum(0, .9315 - y) / .002) + .22 * np.exp(-abs(y - .961) / .004) * (r < .055)
        k -= .30 * np.exp(-np.hypot(X[:, 0], y - .398) / .030) * (X[:, 2] > .12) * (p == 'baixo'); k -= .25 * (~fora & (p != 'tampa'))
        k += .05 * np.clip((y - .3) / .6, 0, 1)
    return np.clip(o * k[:, None], 0, 255)
def verde(p, X, c): return ((X[:, 1] > .062) & (X[:, 1] < .094) & (np.hypot(X[:, 0], X[:, 2]) > .245)).astype(float) if p == 'tronco' else c[:, 0] * 0
# a nuvem vem das proprias pecas: o relevo do torno e o que vale
P, N = [], []
for _, q in partes: p, f = trimesh.sample.sample_surface(q, 60000, seed=1); P.append(p); N.append(q.face_normals[f])
P, N = np.concatenate(P).astype(np.float32), np.concatenate(N).astype(np.float32)
# normais suaves com quinas marcadas
def quinas(q, ang=38):
    q = q.copy(); q.unmerge_vertices(); fn = q.face_normals; o = trimesh.Trimesh(q.vertices, q.faces, process=False); o.merge_vertices(); t = cKDTree(q.vertices); a = np.repeat(q.area_faces, 3); f = np.repeat(np.arange(len(q.faces)), 3); vn = np.zeros((len(q.vertices), 3)); cs = np.cos(np.radians(ang))
    for i, l in enumerate(t.query_ball_point(q.vertices, 1e-6)): l = np.array(l); g = fn[f[l]] @ fn[f[i]] > cs; vn[i] = (fn[f[l[g]]] * a[l[g]][:, None]).sum(0)
    vn /= np.linalg.norm(vn, axis=1, keepdims=True); k, inv = np.unique(np.round(np.c_[q.vertices, vn], 5), axis=0, return_inverse=True); inv = inv.ravel(); u = np.zeros(len(k), int); u[inv] = np.arange(len(inv))
    return trimesh.Trimesh(q.vertices[u], inv[q.faces], vertex_normals=vn[u], process=False)
partes = [(n, quinas(q)) for n, q in partes]
r = assar(partes, (P, N, np.full((len(P), 3), 128, np.uint8)), saida, 'torre', cor, verde, relevo=False)

# ---- ossos ----
OSSOS = [('baixo', None, (0, .173, DZ)), ('cima', 'baixo', (0, .637, DZ)), ('tampa', 'cima', (0, .929, DZ)), ('torneira', 'baixo', (0, .398, .150)), ('registro', 'torneira', (0, .428, .196))]
dono = {'baixo': 'baixo', 'agua1': 'baixo', 'cima': 'cima', 'agua2': 'cima', 'tampa': 'tampa', 'torneira': 'torneira', 'registro': 'registro'}
g, _, _ = rigido(saida, 'torre', 'filtro', OSSOS, r, [n for n, _ in partes], dono)
g.grava(f'{saida}/torre.glb'); print('triangulos', sum(len(q[1]) for q in r), 'bytes', len(g.b))
