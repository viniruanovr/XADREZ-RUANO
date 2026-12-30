"""Caramelo (peao): base | cachorro com ossos. uso: python caramelo.py alta.glb basecolor.jpg pasta_saida
Vira-lata (peao do Vermelho): os mesmos ossos na peca do kit. uso: python caramelo.py peao_vermelho.glb cores.json pasta_saida"""
import sys, numpy as np, manifold3d as mf
from comum import *
glb, jpg, saida = sys.argv[1:4]
VIRA = jpg.endswith('.json'); NOME = 'vira-lata' if VIRA else 'peao'
S, P, N, C = (carregar_kit if VIRA else carregar)(glb, jpg)

# ---- cortes: o topo da base e levemente abaulado ----
DOMO = [(0, .2335), (.14, .2325), (.17, .2250), (.20, .2178), (.225, .2128), (.245, .2060), (.30, .19)]
abaixo = lambda d: torno([(0, -.05), (.30, -.05)] + [(r, h + d) for r, h in DOMO[::-1]], [0, 0, 0], [0, 1, 0])
tronco = base_redonda(P, .20, [.004, .012, .025, .05, .105, .15, .18, .195], DOMO[:-1])
cima = maior(S - abaixo(.0065))
# o rabo da escultura e colado no corpo: sai inteiro, a garupa fecha por tras e entra um rabo igual, solto
linha = curva([(.022, .335, -.165), (.012, .310, -.186), (-.012, .285, -.194), (-.050, .273, -.184), (-.092, .269, -.152), (-.124, .268, -.108), (-.139, .267, -.070)], 60)
raio = np.interp(np.linspace(0, 1, 60), [0, .12, .4, .85, 1], [.020, .030, .034, .032, .028])
fora = np.stack([linha[:, 0], linha[:, 1] * 0, linha[:, 2]], 1); fora /= np.linalg.norm(fora, axis=1, keepdims=True)
rabo = tubo(linha, raio)
garupa = mf.Manifold.sphere(1., 64).scale([.166, .135, .149]).translate([.008, .318, -.050]) - abaixo(.0065)
corpo = alisa(maior(cima - tubo(linha + fora * .018 - [0, .006, 0], raio + .019) + garupa), lambda X: np.clip((.092 - cKDTree(linha).query(X)[0]) / .03, 0, 1) * np.clip((X[:, 1] - .2425) / .004, 0, 1) * np.clip((-.02 - X[:, 2]) / .03, 0, 1))
print('volumes', {k: round(v.volume(), 5) for k, v in dict(base=tronco, rabo=rabo, tudo=S).items()})
partes = [('tronco', malha(tronco, 1100)), ('corpo', reduz(corpo, 9500 if VIRA else 4600)), ('rabo', malha(rabo, 500))]
for n, m in partes: print(n, len(m.faces), 'fechada', m.is_watertight)

# ---- ossos: nome, pai, pivo ----
OSSOS = [('quadril', None, (0, .34, -.09)), ('peito', 'quadril', (0, .48, -.02)), ('cabeca', 'peito', (0, .70, .02)),
 ('orelhaE', 'cabeca', (.062, .965, .03)), ('orelhaD', 'cabeca', (-.118, .905, .02)),
 ('bracoE', 'peito', (.050, .48, .06)), ('maoE', 'bracoE', (.042, .31, .085)), ('bracoD', 'peito', (-.052, .48, .05)), ('maoD', 'bracoD', (-.050, .31, .075)),
 ('coxaE', 'quadril', (.12, .37, -.04)), ('peE', 'coxaE', (.13, .27, .02)), ('coxaD', 'quadril', (-.11, .37, -.05)), ('peD', 'coxaD', (-.12, .27, .01)),
 ('rabo1', 'quadril', linha[4]), ('rabo2', 'rabo1', linha[19]), ('rabo3', 'rabo2', linha[33]), ('rabo4', 'rabo3', linha[47])]
OSSOS = [(n, p, tuple(float(q) for q in v)) for n, p, v in OSSOS]; nomes = [o[0] for o in OSSOS]
meio = lambda x: x > -.004
frente = lambda x, z: z > .062 + np.maximum(0, abs(x) - .06) * .6
sem = [('quadril', lambda x, y, z: (abs(x) < .09) & (y > .28) & (y < .44) & (z < -.09)), ('peito', lambda x, y, z: (y > .53) & (y < .66)),
 ('cabeca', lambda x, y, z: (y > .75) & (np.hypot(x, z - .06) < .125) | (z > .15) & (y > .72)),
 ('orelhaE', lambda x, y, z: (x > .105) & (y > .865) & (z < .13)), ('orelhaD', lambda x, y, z: (x < -.142) & (y > .75)),
 ('bracoE', lambda x, y, z: meio(x) & (y < .46) & (y > .40) & (z > .08)), ('maoE', lambda x, y, z: meio(x) & (y < .31) & frente(x, z)),
 ('bracoD', lambda x, y, z: ~meio(x) & (y < .46) & (y > .40) & (z > .07)), ('maoD', lambda x, y, z: ~meio(x) & (y < .31) & frente(x, z)),
 ('coxaE', lambda x, y, z: (x > .13) & (y > .28) & (y < .45)), ('peE', lambda x, y, z: (x > .09) & (y < .27) & (z > .04) & ~frente(x, z)),
 ('coxaD', lambda x, y, z: (x < -.125) & (y > .30) & (y < .45)), ('peD', lambda x, y, z: (x < -.095) & (y < .27) & (z > .02) & ~frente(x, z))]
corpoM, raboM = partes[1][1], partes[2][1]
W = np.zeros((len(corpoM.vertices), len(OSSOS))); W[:, [nomes.index(n) for n, _ in sem]] = pesos(corpoM, sem)
i = cKDTree(linha).query(np.asarray(raboM.vertices))[1]; R = np.exp(-((i[:, None] / 59 - np.array([.12, .38, .64, .88])) / .11) ** 2); R /= R.sum(1, keepdims=True)
WR = np.zeros((len(raboM.vertices), len(OSSOS))); WR[:, [nomes.index(f'rabo{k}') for k in (1, 2, 3, 4)]] = R

# ---- pintura: so o que ficava escondido no encontro das partes ----
PELO, BASE = np.array([222, 101, 54.]), np.array([236, 96, 60.])
if VIRA: BASE = np.array([192, 98, 45.])
COSTAS = np.median(C[(P[:, 2] < -.12) & (P[:, 1] > .36) & (P[:, 1] < .46)], 0).astype(float)
def cor(p, X, c, longe, n):
    y = X[:, 1]
    if VIRA: return np.where(((y > .19) & (n[:, 1] > .4) & (np.hypot(X[:, 0], X[:, 2]) < .225))[:, None], BASE, c) if p == 'tronco' else np.broadcast_to(COSTAS, c.shape) if p == 'rabo' else np.where((longe | (c[:, 0] > 185) & (c[:, 1] > 60) & (c[:, 2] < 60) | (cKDTree(linha).query(X)[0] < .07) & (X[:, 2] < -.04))[:, None], COSTAS, c)
    if p == 'tronco': return np.where(((y > .19) & (n[:, 1] > .4) & (np.hypot(X[:, 0], X[:, 2]) < .225))[:, None], BASE * (.80 + .20 * np.clip((np.hypot(X[:, 0], X[:, 2]) - .10) / .07, 0, 1))[:, None], c)
    if p == 'rabo': return np.broadcast_to(COSTAS, c.shape) * (.86 + .14 * np.clip(n[:, 1:2] * 1.5 + .6, 0, 1))
    # garupa refeita: a cor media das costas, entrando aos poucos na pintura da escultura
    k = np.maximum(np.clip((.088 - cKDTree(linha).query(X)[0]) / .022, 0, 1) * np.clip((-.03 - X[:, 2]) / .03, 0, 1), longe)[:, None]; k = k * k * (3 - 2 * k)
    return c * (1 - k) + COSTAS * (.74 + .26 * np.clip((y - .24) / .10, 0, 1))[:, None] * k
def verde(p, X, c):
    r, g, b = c.T; f = np.clip((g / np.maximum(r, 1) - .56) / .06, 0, 1) * np.clip((.45 - b / np.maximum(r, 1)) / .12, 0, 1) * (r > 90); y = X[:, 1]
    return f * ((y < .17) if p == 'tronco' else (y > .63) & (y < .75) if p == 'corpo' else 0)
q = ~((cKDTree(linha).query(P, workers=-1)[0] < .072) & (P[:, 2] < -.04) & (P[:, 1] > .23)) & ~((P[:, 1] > .195) & (P[:, 1] < .243) & (np.hypot(P[:, 0], P[:, 2]) < .225))      # sem o rabo colado, a garupa fica lisa
r = assar(partes, (P[q], N[q], C[q]), saida, NOME, cor, verde)

# ---- grava ----
g = Glb(); base = {n: np.array(p) for n, _, p in OSSOS}; ids = {}
raiz = g.no(name=NOME, children=[]); g.j['scenes'][0]['nodes'] = [raiz]; filhos = g.j['nodes'][raiz]['children']
V, F, NN, UV, _ = r[0]; filhos.append(g.no(name='tronco', mesh=g.mesh(V, F, NN, UV)))
for n, pai, p in OSSOS:
    ids[n] = g.no(name=n, translation=(base[n] - (base[pai] if pai else 0)).tolist())
    if pai: g.j['nodes'][ids[pai]].setdefault('children', []).append(ids[n])
filhos.append(ids['quadril'])
A, B = r[1], r[2]; w = np.r_[W[A[4]], WR[B[4]]]; j = np.argsort(-w, 1)[:, :4]; ww = np.take_along_axis(w, j, 1); ww /= ww.sum(1, keepdims=True)
ibm = np.tile(np.eye(4, dtype=np.float32), (len(OSSOS), 1, 1)); ibm[:, 3, :3] = [-base[n] for n in nomes]
g.j['skins'] = [dict(joints=[ids[n] for n in nomes], skeleton=ids['quadril'], inverseBindMatrices=g.acc(ibm.reshape(-1, 16), 'MAT4', 5126))]
filhos.append(g.no(name='caramelo', skin=0, mesh=g.mesh(np.r_[A[0], B[0]], np.r_[A[1], B[1] + len(A[0])], np.r_[A[2], B[2]], np.r_[A[3], B[3]], j, ww)))
g.grava(f'{saida}/{NOME}.glb'); print('triangulos', sum(len(q[1]) for q in r), 'bytes', len(g.b)); print('ponta', (linha[-1] - linha[47]).round(3).tolist())
