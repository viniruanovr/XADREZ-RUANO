"""Corpo de corrida do caramelo: cabeca, orelhas, lingua, coleira e cor sao da escultura; o resto e modelado em pe,
com as mesmas juntas da onca (corrida.py). uso: python caramelo_corrida.py alta.glb basecolor.jpg pasta_saida"""
import sys, numpy as np, trimesh
from skimage.measure import marching_cubes
from comum import *
glb, jpg, saida = sys.argv[1:4]
S, P, N, C = carregar(glb, jpg)
rng = np.random.default_rng(7)

# ---- juntas em pe (y = 0 e o chao, z = frente). E = lado +x ----
J = dict(quadril=(0, .315, -.19), ventre=(0, .325, -.03), peito=(0, .325, .12), pescoco=(0, .362, .145), cabeca=(0, 0, 0),
 bracoE=(.062, .285, .165), antebracoE=(.066, .165, .125), maoE=(.064, .050, .150), dedosE=(.064, .022, .185),
 coxaE=(.060, .305, -.195), canelaE=(.074, .185, -.125), peE=(.070, .095, -.245), dedoE=(.070, .024, -.205))
for k in list(J):
    if k.endswith('E'): J[k[:-1] + 'D'] = (-J[k][0],) + J[k][1:]
J = {k: np.array(v, float) for k, v in J.items()}
RABO = curva([(0, .350, -.255), (0, .372, -.305), (0, .415, -.350), (0, .470, -.380), (0, .530, -.388), (0, .585, -.375)], 60)

# ---- cabeca, coleira e pescoco. Na escultura ele olha torto (13,7 graus); em pe a cabeca nasce reta e a inclinacao vira pose ----
Rx = lambda a: np.array([[1, 0, 0], [0, np.cos(a), -np.sin(a)], [0, np.sin(a), np.cos(a)]]); Rz = lambda a: np.array([[np.cos(a), -np.sin(a), 0], [np.sin(a), np.cos(a), 0], [0, 0, 1]])
TOMBA, TORTO = np.radians(26), np.radians(13.7); EIXOP = np.array([0, np.cos(TOMBA), np.sin(TOMBA)])
COL0, COL = np.array([.003, .690, .025]), np.array([0, .428, .200]); PLANO = np.array([-.09, 1, .126]); PLANO /= np.linalg.norm(PLANO)      # plano da coleira
CEN0 = np.array([0, .84, .04]); CEN = COL + .160 * EIXOP; J['cabeca'] = CEN + np.array([0, -.062, -.02])
MC, MH = Rx(TOMBA + np.radians(3)) @ Rz(-np.radians(5)), Rz(-TORTO)
def solta(X): t = np.clip(((X - COL0) @ PLANO - .026 + 1.2 * np.maximum(0, X[:, 2] - .105)) / .05, 0, 1); return (t * t * (3 - 2 * t))[:, None]   # 0 na coleira, 1 na cabeca
def leva(X): w = solta(X); return (COL + (X - COL0) @ MC.T) * (1 - w) + (CEN + (X - CEN0) @ MH.T) * w
cabeca = lambda p: CEN + MH @ (np.array(p) - CEN0)
J |= dict(orelhaE=cabeca((.062, .965, .03)), orelhaD=cabeca((-.118, .905, .02)), lingua=cabeca((0, .765, .185)))
cab = reduz(alisa(maior(S.trim_by_plane(PLANO.tolist(), float((COL0 - PLANO * .0245) @ PLANO))), lambda X: X[:, 1] * 0, .02, 0), 3000)
C0 = np.asarray(cab.vertices); SOLTA = solta(C0)[:, 0]; cab.vertices = leva(C0)

# ---- corpo por distancias suaves ----
R = float(sys.argv[4]) if len(sys.argv) > 4 else .0055; lo, hi = np.array([-.15, -.012, -.36]), np.array([.15, .52, .33]); eixos = [np.arange(a, b, R) for a, b in zip(lo, hi)]
G = np.stack(np.meshgrid(*eixos, indexing='ij'), -1).reshape(-1, 3).astype(np.float32)
def cap(a, b, ra, rb, ex=1.):
    a, b = np.array(a, np.float32), np.array(b, np.float32); q = G - a; d = b - a; t = np.clip(q @ d / (d @ d), 0, 1); v = q - t[:, None] * d; v[:, 0] /= ex
    return np.linalg.norm(v, axis=1) - (ra + (rb - ra) * t)
def elip(c, r):
    q = (G - np.array(c, np.float32)) / np.array(r, np.float32); k = np.linalg.norm(q, axis=1); return (k - 1) * min(r)
def uni(a, b, k): h = np.clip(.5 + .5 * (b - a) / k, 0, 1); return b + (a - b) * h - k * h * (1 - h)
def corta(a, b, k): return -uni(-a, b, k)
tor = uni(cap((0, .322, .10), (0, .332, -.05), .098, .078, .92), cap((0, .332, -.05), (0, .328, -.19), .076, .086, .95), .04)
tor = uni(tor, elip((0, .300, .160), (.086, .104, .088)), .04)                              # peito
tor = uni(tor, cap((0, .350, .125), COL - EIXOP * .02, .094, .087), .05)                      # pescoco
tor = uni(tor, cap(COL - EIXOP * .015, COL + EIXOP * .010, .086, .078), .01)
tor = uni(tor, cap((0, .345, -.23), (0, .360, -.285), .044, .030), .03)                        # raiz do rabo
corpo = tor
for s in 'ED':
    a = lambda n: J[n + s]; L = np.sign(a('braco')[0]) * np.array([1, 0, 0])
    b = uni(cap(a('braco') + [0, .035, -.005], a('antebraco') + [0, 0, .004], .058, .040), cap(a('antebraco'), a('mao'), .039, .029), .025)
    b = uni(b, elip(a('dedos') + [0, .008, -.012], (.038, .030, .046)), .018)
    c = uni(cap(a('coxa') + L * .004 + [0, -.005, 0], a('canela') + [0, .015, 0], .080, .050), cap(a('canela'), a('pe'), .046, .027), .035)
    c = uni(uni(c, cap(a('pe'), a('dedo') + [0, .008, -.005], .027, .026), .012), elip(a('dedo') + [0, .006, .004], (.037, .028, .047)), .018)
    for d, m in ((b, a('dedos')), (c, a('dedo') + [0, 0, .016])):                              # sulcos entre os dedos
        for x in (-.0125, .0125): d[:] = corta(d, cap(m + [x, .034, .008], m + [x, -.004, .052], .0045, .0045), .006)
    corpo = np.minimum(corpo, np.minimum(uni(tor, b, .045), uni(tor, c, .045)))
corpo = np.maximum(corpo, -(G[:, 1] + .008) + 0)                                              # sola plana
v, f, *_ = marching_cubes(corpo.reshape([len(e) for e in eixos]), 0, spacing=(R,) * 3); v = v + lo
import fast_simplification
m = trimesh.Trimesh(v, f[:, ::-1] if trimesh.Trimesh(v, f).volume < 0 else f, process=True); trimesh.smoothing.filter_taubin(m, iterations=8)
v, f = fast_simplification.simplify(np.asarray(m.vertices, np.float32), np.asarray(m.faces), target_count=5200, agg=4); corpoM = trimesh.Trimesh(v, f, process=True)
raio = np.interp(np.linspace(0, 1, 60), [0, .15, .7, 1], [.030, .031, .027, .020]); raboM = malha(tubo(RABO, raio), 600)
partes = [('corpo', corpoM), ('rabo', raboM), ('cabeca', cab)]
for n, q in partes: print(n, len(q.faces), 'fechada', q.is_watertight, q.bounds.round(3).tolist())

# ---- ossos ----
PAI = dict(quadril=None, ventre='quadril', peito='ventre', pescoco='peito', cabeca='pescoco', orelhaE='cabeca', orelhaD='cabeca', lingua='cabeca')
for s in 'ED': PAI |= {f'braco{s}': 'peito', f'antebraco{s}': f'braco{s}', f'mao{s}': f'antebraco{s}', f'coxa{s}': 'quadril', f'canela{s}': f'coxa{s}', f'pe{s}': f'canela{s}', f'dedo{s}': f'pe{s}'}
NR = 6; ir = np.linspace(0, 59, NR + 1).round().astype(int)
for k in range(NR): PAI[f'rabo{k + 1}'] = f'rabo{k}' if k else 'quadril'; J[f'rabo{k + 1}'] = RABO[ir[k]]
nomes = list(PAI)
seg = lambda X, a, b: np.linalg.norm(X - (a + np.clip(((X - a) @ (b - a)) / ((b - a) @ (b - a)), 0, 1)[:, None] * (b - a)), axis=1)
def pesosCorpo(X):
    fim = dict(quadril=J['ventre'] - [0, 0, .02], ventre=J['peito'] - [0, 0, .02], peito=J['pescoco'] + [0, 0, .02], pescoco=J['cabeca'], cabeca=J['cabeca'] + [0, .08, 0])
    ini = dict(quadril=J['quadril'] - [0, 0, .07])
    for s in 'ED': fim |= {f'braco{s}': J['antebraco' + s], f'antebraco{s}': J['mao' + s], f'mao{s}': J['dedos' + s] + [0, 0, .03], f'coxa{s}': J['canela' + s], f'canela{s}': J['pe' + s], f'pe{s}': J['dedo' + s] - [0, 0, .015], f'dedo{s}': J['dedo' + s] + [0, 0, .04]}
    grosso = dict(quadril=.085, ventre=.085, peito=.095, pescoco=.07, cabeca=.06, braco=.045, antebraco=.034, mao=.03, coxa=.062, canela=.036, pe=.026, dedo=.03)
    W = np.zeros((len(X), len(nomes)))
    for i, n in enumerate(nomes):
        if n.startswith(('rabo', 'orelha', 'lingua', 'cabeca')): continue
        b = n[:-1] if n[-1] in 'ED' else n; d = seg(X, ini.get(n, J[n]), fim[n]) / grosso[b]
        W[:, i] = np.exp(-(np.maximum(d, .35) ** 2) * 3.2)
        if n[-1] in 'ED': W[:, i] *= np.clip((X[:, 0] * (1 if n[-1] == 'E' else -1) + .008) / .03, 0, 1)
    W /= W.sum(1, keepdims=True) + 1e-9
    # suaviza pela vizinhanca da malha
    e = corpoM.edges_unique; A = coo_matrix((np.ones(len(e) * 2), (np.r_[e[:, 0], e[:, 1]], np.r_[e[:, 1], e[:, 0]])), shape=(len(X),) * 2).tocsr(); g = np.asarray(A.sum(1)).ravel()
    for _ in range(5): W = .5 * W + .5 * (A @ W) / g[:, None]
    # perto da coleira o corpo segue so o pescoco
    t = np.clip(((X - COL) @ EIXOP + .062) / .042, 0, 1)[:, None] * (X[:, 1:2] > .33); alvo = np.zeros(len(nomes)); alvo[nomes.index('pescoco')] = 1
    return W * (1 - t) + alvo * t
WC = pesosCorpo(np.asarray(corpoM.vertices))
X = np.asarray(raboM.vertices); t = cKDTree(RABO).query(X)[1] / 59 * NR; WR = np.zeros((len(X), len(nomes)))
for k in range(NR): WR[:, nomes.index(f'rabo{k + 1}')] = np.exp(-((t - (k + .5)) / .55) ** 2)
WR /= WR.sum(1, keepdims=True)
X = np.asarray(cab.vertices); x, y, z = C0.T; WH = np.zeros((len(X), len(nomes)))
sem = [('cabeca', (y > .75) & (np.hypot(x, z - .06) < .125) | (z > .15) & (y > .77) | (y < .75) & (z < .15)), ('orelhaE', (x > .105) & (y > .865) & (z < .13)), ('orelhaD', (x < -.142) & (y > .75))]
WH[:, [nomes.index(n) for n, _ in sem]] = pesos(cab, [(n, lambda a, b, c, m=m: m) for n, m in sem])
a = np.clip((.768 - y) / .02, 0, 1) * np.clip((z - .175) / .02, 0, 1); i = nomes.index('lingua'); WH *= (1 - a)[:, None]; WH[:, i] = a
WH *= SOLTA[:, None]; WH[:, nomes.index('pescoco')] += 1 - SOLTA

# ---- pintura: um caramelo so, como na escultura, com sombra leve por baixo ----
PELO = np.median(C[(P[:, 1] > .45) & (P[:, 1] < .62) & (abs(N[:, 1]) < .5)], 0).astype(float); print('pelo', PELO)
def cor(p, X, c, longe, n):
    base = PELO * (1 - .16 * np.clip(-n[:, 1] - .2, 0, 1) - .10 * np.clip((.06 - X[:, 1]) / .06, 0, 1) + .06 * np.clip(n[:, 1], 0, 1))[:, None]
    return c if p == 'cabeca' else base
def verde(p, X, c):
    if p != 'cabeca': return np.zeros(len(c))
    r, g, b = c.T; d = (P[ALTO][VELHA.query(X)[1]] - COL0) @ PLANO
    return np.clip((g / np.maximum(r, 1) - .56) / .06, 0, 1) * np.clip((.45 - b / np.maximum(r, 1)) / .12, 0, 1) * (r > 90) * (abs(d) < .05)
ALTO = (P - COL0) @ PLANO > -.026; Q = P[ALTO]; NQ = N[ALTO]; w = solta(Q); NQ = NQ @ MC.T * (1 - w) + NQ @ MH.T * w; NQ /= np.linalg.norm(NQ, axis=1, keepdims=True) + 1e-9
Q = leva(Q).astype(np.float32); VELHA = cKDTree(Q); r = assar(partes, (Q, NQ.astype(np.float32), C[ALTO]), saida, 'peao-corre', cor, verde)

# ---- grava ----
g = Glb(); ids = {}; raiz = g.no(name='corrida', children=[]); g.j['scenes'][0]['nodes'] = [raiz]; filhos = g.j['nodes'][raiz]['children']
for n in nomes:
    pai = PAI[n]; ids[n] = g.no(name=n, translation=(J[n] - (J[pai] if pai else 0)).tolist())
    if pai: g.j['nodes'][ids[pai]].setdefault('children', []).append(ids[n])
filhos.append(ids['quadril'])
o, vs, fs, ns, us, ws = 0, [], [], [], [], []
for (V, F, NN, UV, vm), w in zip(r, (WC, WR, WH)): vs.append(V); fs.append(F + o); ns.append(NN); us.append(UV); ws.append(w[vm]); o += len(V)
w = np.concatenate(ws); j = np.argsort(-w, 1)[:, :4]; ww = np.take_along_axis(w, j, 1); ww /= ww.sum(1, keepdims=True)
ibm = np.tile(np.eye(4, dtype=np.float32), (len(nomes), 1, 1)); ibm[:, 3, :3] = [-J[n] for n in nomes]
g.j['skins'] = [dict(joints=[ids[n] for n in nomes], skeleton=ids['quadril'], inverseBindMatrices=g.acc(ibm.reshape(-1, 16), 'MAT4', 5126))]
filhos.append(g.no(name='corredora', skin=0, mesh=g.mesh(np.concatenate(vs), np.concatenate(fs), np.concatenate(ns), np.concatenate(us), j, ww)))
g.grava(f'{saida}/peao-corre.glb'); print('vertices', o, 'bytes', len(g.b))
import json; print(json.dumps({n: J[n].round(4).tolist() for n in nomes}))
print('escultura -> corrida: junta da cabeca na escultura', (CEN0 + MH.T @ (J['cabeca'] - CEN)).round(4).tolist())
