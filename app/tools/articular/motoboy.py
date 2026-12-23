"""Motoboy (cavalo): base | moto e piloto com ossos | duas rodas soltas. uso: python motoboy.py alta.glb basecolor.jpg pasta_saida"""
import sys, numpy as np, manifold3d as mf
from comum import *
glb, jpg, saida = sys.argv[1:4]
S, P, N, C = carregar(glb, jpg)
EF, ET = np.array([0, .540, .312]), np.array([0, .315, -.108])                      # eixos das rodas da frente e de tras
X1 = [1, 0, 0]
roda = lambda per, e: torno([(0, -per[-1][0])] + [(r, -x) for x, r in per[::-1] if x] + [(r, x) for x, r in per] + [(0, per[-1][0])], e, X1)

# ---- cortes ----
TOPO = [(0, .2005), (.225, .2005), (.250, .1985), (.268, .1925), (.279, .183)]
tronco = base_redonda(P, .18, [.003, .010, .022, .045, .090, .098, .115, .132, .140, .165], TOPO)
frente = maior(S ^ roda([(0, .1495), (.0535, .1495)], EF))
tras = roda([(0, .1635), (.024, .1620), (.040, .1575), (.052, .1495), (.062, .1385), (.070, .1245), (.0750, .108), (.0765, .094), (.0765, .0905), (.0830, .0885), (.0875, .083), (.0885, .075), (.0885, .042), (.0935, .040), (.0965, .034), (.0970, .025)], ET)
resto = S - mf.Manifold.cube([2, .2035 + .1, 2]).translate([-1, -.1, -1]) - roda([(0, .1540), (.0560, .1540)], EF) - roda([(0, .1675), (.0795, .1675)], ET) - (roda([(0, .182), (.0795, .182)], ET) ^ caixa(-1, 1, 0, 1, -1, -.115)) - roda([(0, .092), (.0985, .092)], ET)
pecas = [q for q in resto.decompose() if q.volume() > 1e-5]; print('pedacos', [round(q.volume(), 6) for q in resto.decompose()][:12])
corpo = max(pecas, key=lambda q: q.volume())
partes = [('tronco', malha(tronco, 900)), ('corpo', malha(corpo, 7600)), ('rodaF', malha(frente, 1100)), ('rodaT', malha(tras, 900))]
for n, m in partes: print(n, len(m.faces), 'fechada', m.is_watertight)

# ---- ossos ----
OSSOS = [('moto', None, ET), ('rodaT', 'moto', ET), ('rodaF', 'moto', EF), ('torso', 'moto', (0, .56, -.09)), ('cabeca', 'torso', (0, .81, -.075)), ('mochila', 'torso', (0, .62, -.165)),
 ('coxaE', 'moto', (.075, .56, -.09)), ('coxaD', 'moto', (-.075, .56, -.09))]
OSSOS = [(n, p, tuple(float(q) for q in v)) for n, p, v in OSSOS]; nomes = [o[0] for o in OSSOS]
sem = [('moto', lambda x, y, z: (y < .47) | (z > .085) | (abs(x) < .07) & (y < .69) & (z > .03) | (y < .555) & (z < -.13)),
 ('torso', lambda x, y, z: (abs(x) > .09) & (y > .71) & (y < .80) & (z > -.12) & (z < -.02) | (abs(x) < .09) & (y > .66) & (y < .75) & (z < 0) & (z > -.13)),
 ('cabeca', lambda x, y, z: (y > .845) & (np.hypot(y - .885, z + .06) < .145)),
 ('mochila', lambda x, y, z: (z < -.185) & (y > .60)),
 ('coxaE', lambda x, y, z: (x > .12) & (y > .53) & (y < .63) & (z > -.07) & (z < .05)), ('coxaD', lambda x, y, z: (x < -.12) & (y > .53) & (y < .63) & (z > -.07) & (z < .05))]
corpoM = partes[1][1]; W = np.zeros((len(corpoM.vertices), len(OSSOS))); W[:, [nomes.index(n) for n, _ in sem]] = pesos(corpoM, sem, exp=4)
def so(n, m): w = np.zeros((len(m.vertices), len(OSSOS))); w[:, nomes.index(n)] = 1; return w
WS = [W, so('rodaF', partes[2][1]), so('rodaT', partes[3][1])]

# ---- pintura do que ficava escondido e da roda de tras refeita ----
PNEU, AMARELO, BASE = np.array([56, 46, 43.]), np.array([233, 150, 3.]), np.array([238, 74, 38.])
def cor(p, X, c, longe, n):
    if p == 'tronco':
        r = np.hypot(X[:, 0], X[:, 2]); return np.where(((X[:, 1] > .19) & (r < .262))[:, None], BASE, c)
    if p == 'rodaT':
        r = np.hypot(X[:, 1] - ET[1], X[:, 2] - ET[2]); return np.where((r < .0925)[:, None], AMARELO * (.80 + .20 * np.clip(abs(r - .041) / .006, 0, 1))[:, None], PNEU)
    if p == 'rodaF':
        r = np.hypot(X[:, 1] - EF[1], X[:, 2] - EF[2]); return np.where((r < .0790)[:, None], AMARELO, np.where(longe[:, None], PNEU, c))
    return np.where(longe[:, None], PNEU * .8, c)
def verde(p, X, c):
    r, g, b = c.T; y = X[:, 1]
    return np.clip((g / np.maximum(r, 1) - .52) / .06, 0, 1) * np.clip((.45 - b / np.maximum(r, 1)) / .12, 0, 1) * (r > 90) * (y < .17) if p == 'tronco' else c[:, 0] * 0
r = assar(partes, (P, N, C), saida, 'cavalo', cor, verde)

# ---- grava ----
g = Glb(); base = {n: np.array(p) for n, _, p in OSSOS}; ids = {}
raiz = g.no(name='cavalo', children=[]); g.j['scenes'][0]['nodes'] = [raiz]; filhos = g.j['nodes'][raiz]['children']
V, F, NN, UV, _ = r[0]; filhos.append(g.no(name='tronco', mesh=g.mesh(V, F, NN, UV)))
for n, pai, p in OSSOS:
    ids[n] = g.no(name=n, translation=(base[n] - (base[pai] if pai else 0)).tolist())
    if pai: g.j['nodes'][ids[pai]].setdefault('children', []).append(ids[n])
filhos.append(ids['moto'])
w = np.concatenate([WS[k][r[k + 1][4]] for k in range(3)]); j = np.argsort(-w, 1)[:, :4]; ww = np.take_along_axis(w, j, 1); ww /= ww.sum(1, keepdims=True)
off = np.cumsum([0] + [len(q[0]) for q in r[1:]]); junta = lambda k: np.concatenate([q[k] for q in r[1:]])
ibm = np.tile(np.eye(4, dtype=np.float32), (len(OSSOS), 1, 1)); ibm[:, 3, :3] = [-base[n] for n in nomes]
g.j['skins'] = [dict(joints=[ids[n] for n in nomes], skeleton=ids['moto'], inverseBindMatrices=g.acc(ibm.reshape(-1, 16), 'MAT4', 5126))]
filhos.append(g.no(name='motoboy', skin=0, mesh=g.mesh(junta(0), np.concatenate([q[1] + off[k] for k, q in enumerate(r[1:])]), junta(2), junta(3), j, ww)))
g.grava(f'{saida}/cavalo.glb'); print('triangulos', sum(len(q[1]) for q in r), 'bytes', len(g.b))
