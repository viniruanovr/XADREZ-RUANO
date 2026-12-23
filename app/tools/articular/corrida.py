"""Corpo de corrida da onca: a cabeca, a coleira e as cores sao da escultura; o tronco do corpo, as quatro pernas e o rabo,
que na escultura estao dobrados ou escondidos, sao modelados aqui em pe, com juntas de verdade.
uso: python corrida.py alta.glb basecolor.jpg pasta_saida"""
import sys, numpy as np, trimesh
from skimage.measure import marching_cubes
from comum import *
glb, jpg, saida = sys.argv[1:4]
S, P, N, C = carregar(glb, jpg)
rng = np.random.default_rng(7)

# ---- juntas em pe (y = 0 e o chao, z = frente). E = lado +x ----
J = dict(quadril=(0, .315, -.19), ventre=(0, .325, -.03), peito=(0, .325, .12), pescoco=(0, .362, .150), cabeca=(0, .486, .258),
 bracoE=(.062, .285, .165), antebracoE=(.066, .165, .125), maoE=(.064, .050, .150), dedosE=(.064, .022, .185),
 coxaE=(.060, .305, -.195), canelaE=(.074, .185, -.125), peE=(.070, .095, -.245), dedoE=(.070, .024, -.205))
for k in list(J):
    if k.endswith('E'): J[k[:-1] + 'D'] = (-J[k][0],) + J[k][1:]
J = {k: np.array(v, float) for k, v in J.items()}
RABO = curva([(0, .355, -.27), (0, .350, -.34), (0, .325, -.42), (0, .30, -.50), (0, .295, -.58), (0, .31, -.67), (0, .325, -.74)], 60)

# ---- pescoco: na escultura ele e vertical; correndo vai para a frente. A coleira inclina junto, a cabeca fica nivelada
# e a pele entre as duas estica (garganta) e encolhe (nuca) ----
TOMBA = np.radians(40); COL0, COL = np.array([.009, .725, .034]), np.array([0, .425, .205]); EIXOP = np.array([0, np.cos(TOMBA), np.sin(TOMBA)])
MUDA = COL + .145 * EIXOP - np.array([.009, .84, .05])                                       # a cabeca so anda, sem girar
def solta(X): t = np.clip((X[:, 1] - .747 + 1.2 * np.maximum(0, X[:, 2] - .095)) / .055, 0, 1); return (t * t * (3 - 2 * t))[:, None]   # 0 na coleira, 1 na cabeca
def tomba(X, a): c, s = np.cos(a), np.sin(a); return np.stack([X[:, 0], X[:, 1] * c - X[:, 2] * s, X[:, 1] * s + X[:, 2] * c], 1)
def leva(X): w = solta(X); return (COL + tomba(X - COL0, TOMBA)) * (1 - w) + (X + MUDA) * w

# ---- cabeca com coleira, sem a coroa ----
EIXO = np.array([0, 1, -.375]); EIXO /= np.linalg.norm(EIXO); CC = np.array([.011, .905, -.005]) - .010 * np.cross(EIXO, [1, 0, 0])                 # centro da coroa
PERFIL = [(0, -.003), (.0555, -.003), (.0575, .015), (.062, .028), (.088, .036), (.088, .2), (0, .2)]
regiao = torno(PERFIL, CC, EIXO) + torno([(max(0, a - .003), b) for a, b in PERFIL], CC - .009 * np.cross(EIXO, [1, 0, 0]), EIXO)
cab = malha(maior((S ^ caixa(-1, 1, .7045, 2, -1, 1)) - regiao), 3400); SOLTA = solta(np.asarray(cab.vertices))[:, 0]; cab.vertices = leva(np.asarray(cab.vertices))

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
tor = uni(cap((0, .325, .10), (0, .325, -.04), .098, .086, .90), cap((0, .325, -.04), (0, .325, -.20), .083, .090, .92), .04)
tor = uni(tor, elip((0, .305, .165), (.082, .100, .085)), .04)                              # peito
tor = uni(tor, cap((0, .355, .125), COL - EIXOP * .02, .086, .068), .05)                      # pescoco
tor = uni(tor, cap(COL - EIXOP * .015, COL + EIXOP * .012, .064, .060), .01)
tor = uni(tor, cap((0, .35, -.25), (0, .355, -.285), .045, .034), .04)                        # raiz do rabo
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
v, f = fast_simplification.simplify(np.asarray(m.vertices, np.float32), np.asarray(m.faces), target_count=7600, agg=4); corpoM = trimesh.Trimesh(v, f, process=True)
raio = np.interp(np.linspace(0, 1, 60), [0, .1, .8, 1], [.034, .031, .029, .026]); raboM = malha(tubo(RABO, raio), 900)
partes = [('corpo', corpoM), ('rabo', raboM), ('cabeca', cab)]
for n, q in partes: print(n, len(q.faces), 'fechada', q.is_watertight, q.bounds.round(3).tolist())

# ---- ossos ----
PAI = dict(quadril=None, ventre='quadril', peito='ventre', pescoco='peito', cabeca='pescoco')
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
        if n.startswith('rabo'): continue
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
X = np.asarray(cab.vertices); a = SOLTA; WH = np.zeros((len(X), len(nomes))); WH[:, nomes.index('cabeca')] = a; WH[:, nomes.index('pescoco')] = 1 - a

# ---- pintura: rosetas como as da escultura ----
PELO, CLARO, PRETO, MIOLO = (np.array(c, float) for c in ((198, 112, 22), (222, 150, 62), (30, 17, 8), (184, 74, 16)))
def semeia(m, passo, filtro):
    q, fi = trimesh.sample.sample_surface(m, 60000, seed=3); ok = filtro(q); q, n = q[ok], m.face_normals[fi][ok]; fica = []
    for i in range(len(q)):
        if len(fica) == 0 or np.min(np.linalg.norm(q[fica] - q[i], axis=1)) > passo: fica.append(i)
        if i > 9000: break
    return q[fica], n[fica]
perna = lambda q: (q[:, 1] < .235)
miuda = lambda q: perna(q) | (q[:, 1] > .40)
G1, N1 = semeia(corpoM, .060, lambda q: ~miuda(q)); G2, N2 = semeia(corpoM, .030, lambda q: miuda(q) & (q[:, 1] > .045)); G3, N3 = semeia(raboM, .031, lambda q: q[:, 2] > -.60)
F1 = rng.random((len(G1), 6)); F2 = rng.random(len(G2)); F3 = rng.random(len(G3)); T1, T2, T3 = cKDTree(G1), cKDTree(G2), cKDTree(G3)
suav = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
def ruido(X, f): return (np.sin(X @ np.array([1.7, 2.3, -1.1]) * f) + np.sin(X @ np.array([-2.1, .9, 1.9]) * f * 1.3 + 1) + np.sin(X @ np.array([.7, -1.9, 2.4]) * f * .8 + 2)) / 3
def cor(p, X, c, longe, n):
    if p == 'cabeca': return np.where((longe | (np.linalg.norm(X - MUDA - CC, axis=1) < .066) & (c[:, 1] > .60 * c[:, 0]) & (c[:, 2] < .45 * c[:, 0]))[:, None], PELO, c)
    base = PELO * (1 + .05 * ruido(X, 60)[:, None])
    if p == 'corpo':
        x, y, z = X.T; bar = suav(.2, -.75, n[:, 1]) * suav(.20, .25, y); dentro = suav(.05, .02, abs(x)) * suav(.27, .2, y); claro = np.maximum(np.maximum(bar, dentro), suav(.05, .02, y) * .5)
        base = base + (CLARO - PELO) * claro[:, None]
        d, i = T1.query(X); g = G1[i]; f = F1[i]; nn = N1[i]; u = np.cross(nn, [0, 1, .01]); u /= np.linalg.norm(u, axis=1, keepdims=True) + 1e-9; w = np.cross(nn, u); q = X - g; th = np.arctan2((q * w).sum(1), (q * u).sum(1))
        R0 = (.0195 + .004 * f[:, 0]) * (1 + .09 * np.sin(2 * th + 6 * f[:, 1]) + .055 * np.sin(5 * th + 6 * f[:, 2])); esp = .0052 * (1 + .55 * np.sin(2 * th + 6 * f[:, 3]) * np.sin(5 * th + 6 * f[:, 4]))
        anel = 1 - suav(0, .0022, abs(d - R0) - esp); mio = 1 - suav(0, .004, d - R0); forca = 1 - .8 * bar
        base = base + (MIOLO - base) * (mio * .85 * forca)[:, None]; base = base + (PRETO - base) * (anel * forca)[:, None]
        # pintinhas entre as rosetas e nas pernas
        d2, i2 = T2.query(X); r2 = .0066 + .0045 * F2[i2]; r2 = r2 * (1 + .22 * ruido(X, 170)); base = base + (PRETO - base) * ((1 - suav(0, .002, d2 - r2)) * (1 - .55 * dentro))[:, None]
    else:
        t = cKDTree(RABO).query(X)[1] / 59; d, i = T3.query(X); r = (.0075 + .004 * F3[i]) * (1 + .2 * ruido(X, 170)); k = 1 - suav(0, .002, d - r)
        for a, b in ((.60, .635), (.70, .74), (.80, .84)): k = np.maximum(k, suav(a - .008, a, t) * (1 - suav(b, b + .008, t)) * (n[:, 1] > -.55 + .3 * ruido(X, 200)))
        k = np.maximum(k, suav(.895, .905, t)); base = base + (PRETO - base) * k[:, None]
    return base
def verde(p, X, c):
    if p != 'cabeca': return np.zeros(len(c))
    r, g, b = c.T; y = P[ALTO][VELHA.query(X)[1], 1]; ok = np.clip((.45 - b / np.maximum(r, 1)) / .12, 0, 1) * (r > 90); h = lambda t: np.clip((g / np.maximum(r, 1) - t) / .05, 0, 1) * ok
    return np.maximum(h(.57) * ((y > .700) & (y < .755)), h(.63) * ((y > .68) & (y < .78)))
ALTO = P[:, 1] > .70; Q = P[ALTO]; NQ = N[ALTO]; w = solta(Q); NQ = tomba(NQ, TOMBA) * (1 - w) + NQ * w; NQ /= np.linalg.norm(NQ, axis=1, keepdims=True) + 1e-9
Q = leva(Q).astype(np.float32); VELHA = cKDTree(Q); r = assar(partes, (Q, NQ.astype(np.float32), C[ALTO]), saida, 'corrida', cor, verde)

# ---- grava ----
g = Glb(); ids = {}; raiz = g.no(name='corrida', children=[]); g.j['scenes'][0]['nodes'] = [raiz]; filhos = g.j['nodes'][raiz]['children']
for n in nomes:
    pai = PAI[n]; ids[n] = g.no(name=n, translation=(J[n] - (J[pai] if pai else 0)).tolist())
    if pai: g.j['nodes'][ids[pai]].setdefault('children', []).append(ids[n])
filhos.append(ids['quadril']); cc = CC + EIXO * .004 + MUDA
g.j['nodes'][ids['cabeca']].setdefault('children', []).append(g.no(name='lugarCoroa', translation=(cc - J['cabeca']).tolist()))
o, vs, fs, ns, us, ws = 0, [], [], [], [], []
for (V, F, NN, UV, vm), w in zip(r, (WC, WR, WH)): vs.append(V); fs.append(F + o); ns.append(NN); us.append(UV); ws.append(w[vm]); o += len(V)
w = np.concatenate(ws); j = np.argsort(-w, 1)[:, :4]; ww = np.take_along_axis(w, j, 1); ww /= ww.sum(1, keepdims=True)
ibm = np.tile(np.eye(4, dtype=np.float32), (len(nomes), 1, 1)); ibm[:, 3, :3] = [-J[n] for n in nomes]
g.j['skins'] = [dict(joints=[ids[n] for n in nomes], skeleton=ids['quadril'], inverseBindMatrices=g.acc(ibm.reshape(-1, 16), 'MAT4', 5126))]
filhos.append(g.no(name='corredora', skin=0, mesh=g.mesh(np.concatenate(vs), np.concatenate(fs), np.concatenate(ns), np.concatenate(us), j, ww)))
g.grava(f'{saida}/corrida.glb'); print('vertices', o, 'bytes', len(g.b))
import json; print(json.dumps({n: J[n].round(4).tolist() for n in nomes}))
