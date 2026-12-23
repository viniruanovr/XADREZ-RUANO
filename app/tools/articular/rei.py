"""Arara (rei): galho com base | arara com ossos, duas asas fechadas e duas abertas | coroa solta.
As asas abertas nao existem na escultura: sao modeladas aqui, pena por pena, no mesmo jeito de massinha.
uso: python rei.py alta.glb basecolor.jpg pasta_saida"""
import sys, numpy as np, trimesh, manifold3d as mf
from comum import *
glb, jpg, saida = sys.argv[1:4]
S, P, N, C = carregar(glb, jpg)
XM = -.027                                                   # meio da ave
bola = lambda c, r: mf.Manifold.sphere(1., 48).scale([float(k) for k in r]).translate([float(k) for k in c])
soma = lambda l: mf.Manifold.batch_boolean(l, mf.OpType.Add)

# ---- ave e galho: o pedaco de galho dentro das garras e refeito como uma tora ----
def tora(f=0.):
    q = [(-.150, .455, .024), (-.12, .450, .029), (-.08, .442, .032), (-.03, .437, .042), (.02, .428, .044), (.07, .415, .050)]
    s = [bola((x, y, .017), (.02, a + f, .046 + f)) for x, y, a in q]; return soma([mf.Manifold.batch_hull([a, b]) for a, b in zip(s, s[1:])])
ave = maior((S ^ caixa(-1, 1, .1, 2, -1, 1)) - tora(.002) - caixa(-.150, -.128, .3, .515, -.2, .2))
galho = maior((S - ave) + tora())

# ---- coroa ----
EIXO = np.array([0, 1, -.13]); EIXO /= np.linalg.norm(EIXO); CC = np.array([-.0245, .8985, .0435])
PERFIL = [(0, -.006), (.0585, -.006), (.0605, -.012), (.100, -.012), (.100, .2), (0, .2)]
topo = torno(PERFIL, CC, EIXO); coroa = maior((ave ^ topo) - torno([(0, -.02), (.0585, -.02), (.0585, .030), (0, .034)], CC, EIXO)); ave = maior((ave - topo) + bola(CC - [0, .034, 0], (.0640, .058, .0640)))

# ---- asas fechadas: o que sobra por fora do tronco da ave ----
FAT = [(.50, -.040, .075, .080), (.54, -.020, .080, .090), (.58, .000, .087, .100), (.62, .022, .091, .110), (.66, .036, .091, .107), (.70, .045, .087, .097), (.73, .049, .081, .085), (.76, .049, .078, .078), (.80, .048, .082, .082)]
disco = lambda y, z, rx, rz: mf.Manifold.cylinder(.002, 1., 1., 64).rotate([-90, 0, 0]).scale([rx, 1, rz]).translate([XM, y, z])
miolo = soma([mf.Manifold.batch_hull([disco(*a), disco(*b)]) for a, b in zip(FAT, FAT[1:])] + [bola((XM + s * .047, .540, .026), (.041, .058, .053)) for s in (1, -1)]
 + [mf.Manifold.batch_hull([bola((XM, .60, -.045), (.055, .05, .045)), bola((XM - .004, .47, -.118), (.050, .03, .030))])])
fora = (ave - miolo) ^ caixa(-1, 1, .452, .792, -.2, .2); fora -= caixa(XM - .056, XM + .056, .57, .9, .06, .3) + caixa(XM - .013, XM + .010, .4, .9, -.3, 0) + caixa(-1, 1, .4, .515, .005, .3)
asaE, asaD = maior(fora ^ caixa(XM, 1, 0, 1, -1, 1)), maior(fora ^ caixa(-1, XM, 0, 1, -1, 1)); corpo = maior(ave - asaE - asaD)
print('volumes', {k: round(v.volume(), 5) for k, v in dict(galho=galho, coroa=coroa, corpo=corpo, asaE=asaE, asaD=asaD, tudo=S).items()})

# ---- asa aberta: ombro na origem, estende em +x, penas para tras (-z), espessura em y ----
BRACO = curva([(0, 0, 0), (.09, .010, .026), (.185, .006, .020), (.265, 0, -.004)], 24)
def pena(raiz, ang, comp, larg, alt, esp=.0085):
    a = np.radians(ang); d = np.array([np.sin(a), 0, -np.cos(a)]); p = np.asarray(raiz, float) + [0, alt, 0]; n = 9; u = np.linspace(0, 1, n); w = larg * np.interp(u, [0, .25, .7, .92, 1], [.62, .9, 1, .74, .34]); q = [p + d * comp * k + [0, -.030 * k * k, 0] for k in u]
    return soma([mf.Manifold.batch_hull([bola((0, 0, 0), (r0, esp, r0)).translate([float(x) for x in a0]), bola((0, 0, 0), (r1, esp, r1)).translate([float(x) for x in a1])]) for a0, a1, r0, r1 in zip(q, q[1:], w, w[1:])]), p, d
def faz_asa():
    M, eixos = [tubo(BRACO, np.interp(np.linspace(0, 1, 24), [0, .3, .7, 1], [.036, .034, .026, .017]))], []
    def poe(k, *a): m, p, d = pena(*a); M.append(m); eixos.append((p, d, a[2], k))
    ponto = lambda u: BRACO[int(round(u * 23))]
    for i in range(5): u = i / 4; poe(.10 + .50 * u, ponto(.10 + .50 * u), 4 + 13 * u, .150 + .022 * u, .024, -.006 + .0035 * (i % 2))              # secundarias
    for i in range(6): u = i / 5; poe(.70 + .30 * u, ponto(.70 + .30 * u), 22 + 58 * u, .200 + .030 * np.sin(np.pi * u) - .012 * u, .0225, -.005 + .0035 * (i % 2))   # primarias
    for i in range(6): u = i / 5; poe(.10 + .82 * u, ponto(.10 + .82 * u), 4 + 48 * u, .088, .025, .008 + .003 * (i % 2), .0095)                   # cobertura
    for i in range(5): u = i / 4; poe(.08 + .74 * u, ponto(.08 + .74 * u), 2 + 34 * u, .046, .024, .018 + .003 * (i % 2), .010)                     # cobertura curta
    return maior(soma(M)), eixos
aberta, eixos = faz_asa(); OMBRO = np.array([.050, .722, .038])

def liso(M, voltas=6, passo=.006):
    q = M.simplify(.0002).refine_to_length(passo).to_mesh(); m = trimesh.Trimesh(np.asarray(q.vert_properties)[:, :3], np.asarray(q.tri_verts).astype(np.int64), process=True); trimesh.smoothing.filter_taubin(m, iterations=voltas); return m
altaE = liso(aberta); LONGE = np.array([2., 0, 0])            # assada longe do corpo e trazida de volta depois
altaD = altaE.copy(); altaD.vertices = altaE.vertices * [-1, 1, 1]; altaD.invert()
altaE.apply_translation([OMBRO[0], OMBRO[1], OMBRO[2]] + LONGE); altaD.apply_translation([2 * XM - OMBRO[0], OMBRO[1], OMBRO[2]] - LONGE)
print('asa aberta', len(altaE.faces), np.ptp(altaE.vertices, 0).round(3))
AZUL = np.array([10, 66, 158.]); novas = []
for m in (altaE, altaD):
    p, f = trimesh.sample.sample_surface(m, 260000, seed=2); b = trimesh.triangles.points_to_barycentric(m.triangles[f], p); n = (np.asarray(m.vertex_normals)[m.faces[f]] * b[:, :, None]).sum(1); n /= np.linalg.norm(n, axis=1, keepdims=True)
    # vinco entre as penas: quanto a superficie em volta sobe acima do ponto
    viz = np.asarray(m.vertices); iv = cKDTree(viz).query(p, k=60, workers=-1)[1]; sobe = ((viz[iv] - p[:, None]) * n[:, None]).sum(2).mean(1); vinco = np.clip(sobe / .0022, 0, 1)
    baixo = np.clip(-n[:, 1] * 2, 0, 1); c = AZUL * (1 - .55 * vinco)[:, None]; c = c * (1 - .45 * baixo)[:, None] + np.array([26, 34, 52.]) * (.45 * baixo)[:, None]; novas.append((p, n, c))
enxuta = lambda M, n: reduz(malha(M, n), n, 8)
partes = [('tronco', enxuta(galho, 3000)), ('corpo', enxuta(corpo, 4400)), ('asaE', reduz(liso(asaE, 4), 1000, 4)), ('asaD', reduz(liso(asaD, 4), 1000, 4)), ('abertaE', reduz(altaE, 1500, 4)), ('abertaD', reduz(altaD, 1500, 4)), ('coroa', reduz(liso(coroa, 3, .003), 1100, 4))]
for n, m in partes: print(n, len(m.faces), 'fechada', m.is_watertight)

# ---- ossos ----
lado = lambda x: 2 * XM - x
OSSOS = [('corpo', None, (XM, .490, .020)), ('cabeca', 'corpo', (XM, .775, .030)), ('peE', 'corpo', (.026, .505, .020)), ('peD', 'corpo', (-.080, .505, .020)),
 ('fechadaE', 'corpo', (.050, .735, .045)), ('fechadaD', 'corpo', (lado(.050), .735, .045)),
 ('ombroE', 'corpo', tuple(OMBRO)), ('punhoE', 'ombroE', tuple(OMBRO + [.115, .010, .025])), ('pontaE', 'punhoE', tuple(OMBRO + [.235, .003, .008])),
 ('ombroD', 'corpo', (lado(OMBRO[0]), *OMBRO[1:])), ('punhoD', 'ombroD', (lado(OMBRO[0] + .115), OMBRO[1] + .010, OMBRO[2] + .025)), ('pontaD', 'punhoD', (lado(OMBRO[0] + .235), OMBRO[1] + .003, OMBRO[2] + .008)),
 ('rabo1', 'corpo', (XM, .520, -.105)), ('rabo2', 'rabo1', (-.036, .390, -.170)), ('rabo3', 'rabo2', (-.046, .265, -.225))]
nomes = [o[0] for o in OSSOS]; M = dict(partes); st = lambda x: np.clip(x, 0, 1) ** 2 * (3 - 2 * np.clip(x, 0, 1))
def pes_corpo(m):
    X = np.asarray(m.vertices); x, y, z = X.T; W = np.zeros((len(X), len(nomes))); J = {n: k for k, n in enumerate(nomes)}
    dq, iq = cKDTree(P).query(X, workers=-1); cq = C[iq].astype(int); bico = (y > .73) & (z > .115) & ((cq.max(1) < 90) | (cq[:, 0] > 180)); cab = np.maximum(st((y - .735) / .070), bico); L = np.array([(-.027, .56, -.085), (-.027, .520, -.105), (-.036, .390, -.170), (-.046, .265, -.225), (-.055, .145, -.280)]); lin = np.r_[[a + (b - a) * u for a, b in zip(L, L[1:]) for u in np.linspace(0, 1, 40)]]; s = cKDTree(lin).query(X)[1] / 39.
    rabo = st((s - .55) / .75) * ((z < -.05) & (y < .60)); r2, r3 = st((s - 1.6) / .8), st((s - 2.6) / .8)
    esc = cKDTree(P[pret]).query(X)[0] < .004; pe = esc & (y < .535) & (z > -.09)
    W[:, J['cabeca']] = cab; W[:, J['rabo1']] = rabo * (1 - r2); W[:, J['rabo2']] = rabo * (r2 - r3 * r2); W[:, J['rabo3']] = rabo * r2 * r3; W[:, 0] = np.clip(1 - W.sum(1), 0, 1)
    e = m.edges_unique; A = coo_matrix((np.ones(len(e) * 2), (np.r_[e[:, 0], e[:, 1]], np.r_[e[:, 1], e[:, 0]])), shape=(len(X),) * 2).tocsr(); g = np.asarray(A.sum(1)).ravel(); f = pe.astype(float)
    for _ in range(3): f = np.where(pe & (y < .49), 1, .5 * f + .5 * (A @ f) / g)
    W *= (1 - f)[:, None]; W[:, J['peE']] += f * (x > XM); W[:, J['peD']] += f * (x <= XM); return W
pret = (C.max(1) < 80) & (P[:, 1] < .54) & (P[:, 1] > .42) & (P[:, 2] > -.09) & (abs(P[:, 0] - XM) < .12)
def pes_asa(m, s):
    X = np.asarray(m.vertices) - (LONGE * s) - [OMBRO[0] if s > 0 else lado(OMBRO[0]), *OMBRO[1:]]; X = X * [s, 1, 1]; W = np.zeros((len(X), len(nomes))); melhor = np.full(len(X), 9.); u = np.zeros(len(X))
    d, i = cKDTree(BRACO).query(X); perto = d < .036; melhor[perto] = d[perto] - .036; u[perto] = i[perto] / 23
    for p, dr, comp, k in eixos:
        t = np.clip((X - p) @ dr, 0, comp); q = p + dr * t[:, None]; q[:, 1] -= .030 * (t / comp) ** 2; e = np.linalg.norm((X - q) * [1, 2.2, 1], axis=1) - .024; g = e < melhor; melhor[g] = e[g]; u[g] = k
    a, b = st((u - .28) / .28), st((u - .72) / .24); W0 = np.c_[1 - a, a * (1 - b), a * b]; e = m.edges_unique; A = coo_matrix((np.ones(len(e) * 2), (np.r_[e[:, 0], e[:, 1]], np.r_[e[:, 1], e[:, 0]])), shape=(len(X),) * 2).tocsr(); g = np.asarray(A.sum(1))
    for _ in range(3): W0 = .5 * W0 + .5 * (A @ W0) / g
    for k, n in enumerate(('ombro', 'punho', 'ponta')): W[:, nomes.index(n + ('E' if s > 0 else 'D'))] = W0[:, k]
    return W
pesosf = {'corpo': pes_corpo(M['corpo']), 'abertaE': pes_asa(M['abertaE'], 1), 'abertaD': pes_asa(M['abertaD'], -1)}

# ---- pintura ----
r_, g_, b_ = C.astype(float).T; daAve = (b_ > r_ + 25) | (C.max(1) < 80) & (P[:, 1] > .42); AZ, CAZ = cKDTree(P[b_ > r_ + 40]), C[b_ > r_ + 40]; am = (r_ > 180) & (b_ < 90) & (P[:, 1] > .895); GA = ~daAve & (r_ < 215) & (P[:, 1] < .8); TG, CG = cKDTree(P[GA]), C[GA]; PR = cKDTree(P[pret])
def cor(p, X, c, longe, n):
    if p in ('abertaE', 'abertaD'): return c
    r, g, b = c.T; x, y, z = X.T; c = c.copy()
    if p == 'tronco': s = longe | (b > r * .75) | (y > .40) & (y < .56) & (r < 105) & (abs(x + .03) < .13); c[s] = CG[TG.query(X[s], k=6, workers=-1)[1]].mean(1); return c
    if p == 'coroa': s = longe | (b > .45 * r); c[s] = [196, 134, 8]; return c
    pe = PR.query(X, workers=-1)[0] < np.where((y < .515) & (z > -.04), .024, .010); novo = cKDTree(P[::3]).query(X, workers=-1)[0] > .008
    s = (novo | (r > b * 1.25) & (y < .74) | (r > 120) & (y > .885)) & ~pe; c[s] = AZUL if p == 'corpo' else CAZ[AZ.query(X[s], k=4, workers=-1)[1]].mean(1)
    if p == 'corpo': k = (y > .893) & (np.hypot(x - CC[0], z - CC[2]) < .075); c[k] = AZUL; s = pe & (y < .53) & (novo | (r > b * 1.25) | (y < .485) & (z > -.03) & (b > r + 25)); c[s] = [38, 38, 42]
    return c
def verde(p, X, c):
    if p == 'coroa': return np.ones(len(c))
    r, g, b = c.T; return np.clip((g / np.maximum(r, 1) - .55) / .06, 0, 1) * np.clip((.45 - b / np.maximum(r, 1)) / .12, 0, 1) * (r > 90) * (X[:, 1] < .13) if p == 'tronco' else c[:, 0] * 0
nuvem = (np.concatenate([P] + [q[0] for q in novas]).astype(np.float32), np.concatenate([N] + [q[1] for q in novas]).astype(np.float32), np.clip(np.concatenate([C] + [q[2] for q in novas]), 0, 255).astype(np.uint8))
r = assar(partes, nuvem, saida, 'rei', cor, verde)

# ---- grava ----
for q, s in ((r[4], 1), (r[5], -1)): q[0][:] = q[0] - LONGE * s
g, ids, base = rigido(saida, 'rei', 'arara', OSSOS, r[:6], [n for n, _ in partes[:6]], {'asaE': 'fechadaE', 'asaD': 'fechadaD'}, pesosf)
V, F, NN, UV, _ = r[6]; cc = CC - EIXO * .012; g.j['nodes'][ids['cabeca']].setdefault('children', []).append(g.no(name='coroa', translation=(cc - base['cabeca']).tolist(), mesh=g.mesh(V - cc, F, NN, UV)))
g.grava(f'{saida}/rei.glb'); print('vertices', sum(len(q[0]) for q in r), 'triangulos', sum(len(q[1]) for q in r), 'bytes', len(g.b))
