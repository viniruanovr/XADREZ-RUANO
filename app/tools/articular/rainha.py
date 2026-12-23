"""Onca (rainha): tronco | onca com ossos | coroa. uso: python rainha.py alta.glb basecolor.jpg pasta_saida"""
import sys, numpy as np, manifold3d as mf
from comum import *
glb, jpg, saida = sys.argv[1:4]
S, P, N, C = carregar(glb, jpg)

# ---- cortes ----
Y, DESCE = .2255, .0085                                     # corte sob as patas; depois a onca desce para encostar no topo do tronco
tronco = maior(S ^ caixa(-1, 1, -1, .2148, -1, 1))
EIXO = np.array([0, 1, -.375]); EIXO /= np.linalg.norm(EIXO); CC = np.array([.011, .905, -.005]) - .010 * np.cross(EIXO, [1, 0, 0])                 # centro da coroa
PERFIL = [(0, -.003), (.0555, -.003), (.0575, .015), (.062, .028), (.088, .036), (.088, .2), (0, .2)]
regiao = torno(PERFIL, CC, EIXO) + torno([(max(0, a - .003), b) for a, b in PERFIL], CC - .009 * np.cross(EIXO, [1, 0, 0]), EIXO)
coroa = maior(S ^ regiao)
linha = curva([(.045, .372, -.142), (.045, .325, -.158), (.043, .28, -.164), (.025, .248, -.166), (-.03, .243, -.154), (-.09, .243, -.108), (-.13, .243, -.055), (-.148, .243, .005), (-.143, .243, .06), (-.122, .244, .1), (-.1, .244, .112)], 70)
raio = np.interp(np.linspace(0, 1, 70), [0, .15, .3, .9, 1], [.026, .031, .032, .0325, .030])
tb = tubo(linha, raio)
cima = S ^ caixa(-1, 1, Y, 2, -1, 1)
rabo = maior(cima ^ tb)
# vao entre as coxas, para as pernas de tras abrirem na corrida
vao = tubo(curva([(.008, .205, -.25), (.008, .215, -.12), (.006, .215, -.05), (.005, .225, .02)], 12), .052)
corpo = maior(cima - tb - regiao - vao - caixa(.0035, .0075, .1, .260, .06, .2) - caixa(.0050, .0095, .2575, .300, .06, .2))
# patas e coxas arredondadas por baixo: na escultura o corpo termina no tronco; aqui o arredondado fica escondido dentro dele
pes = [tubo(curva([(.098, .238, -.095), (.104, .222, -.045), (.106, .213, .005), (.110, .211, .036)], 14), np.interp(np.linspace(0, 1, 14), [0, .35, 1], [.043, .034, .027])),
 tubo(curva([(-.088, .238, -.095), (-.092, .222, -.045), (-.094, .213, .005), (-.094, .211, .032)], 14), np.interp(np.linspace(0, 1, 14), [0, .35, 1], [.043, .034, .027])),
 tubo([(.043, .216, .112), (.045, .213, .122)], .025), tubo([(-.030, .216, .112), (-.032, .213, .122)], .025)]
corpo = maior(mf.Manifold.batch_boolean([corpo] + pes, mf.OpType.Add) - caixa(.0035, .0075, .1, .260, .06, .2) - caixa(.0050, .0095, .2575, .300, .06, .2) - caixa(-.045, .06, .1, .275, .0695, .0745))
print('volumes', {k: round(v.volume(), 5) for k, v in dict(tronco=tronco, coroa=coroa, rabo=rabo, corpo=corpo, tudo=S).items()})
partes = [('tronco', malha(tronco, 1900)), ('corpo', malha(corpo, 8000)), ('rabo', malha(rabo, 900)), ('coroa', malha(coroa, 1000))]
for n, m in partes: print(n, len(m.faces), 'fechada', m.is_watertight)

# ---- ossos: nome, pai, pivo ----
OSSOS = [('quadril', None, (0, .34, -.09)), ('peito', 'quadril', (.005, .48, -.02)), ('cabeca', 'peito', (.005, .715, .02)),
 ('orelhaE', 'cabeca', (.088, .865, -.005)), ('orelhaD', 'cabeca', (-.078, .865, -.005)),
 ('bracoE', 'peito', (.048, .50, .06)), ('maoE', 'bracoE', (.042, .36, .088)), ('bracoD', 'peito', (-.035, .50, .06)), ('maoD', 'bracoD', (-.027, .36, .088)),
 ('coxaE', 'quadril', (.105, .37, -.07)), ('peE', 'coxaE', (.115, .25, -.035)), ('coxaD', 'quadril', (-.095, .37, -.07)), ('peD', 'coxaD', (-.10, .25, -.035)),
 ('rabo1', 'quadril', (.045, .35, -.15)), ('rabo2', 'rabo1', (.035, .25, -.165)), ('rabo3', 'rabo2', (-.095, .243, -.103)), ('rabo4', 'rabo3', (-.148, .243, .01))]
nomes = [o[0] for o in OSSOS]
meio = lambda x: x > .0055
frente = lambda x, z: z > .0725 + np.maximum(0, abs(x - .007) - .045) * .5     # divisa entre as patas da frente e as de tras
sem = [('quadril', lambda x, y, z: (abs(x - .01) < .09) & (y > .30) & (y < .46) & (z < -.09)),
 ('peito', lambda x, y, z: (y > .53) & (y < .66)), ('cabeca', lambda x, y, z: (y > .755) & (abs(x - .005) < .085)),
 ('orelhaE', lambda x, y, z: (x > .10) & (y > .875)), ('orelhaD', lambda x, y, z: (x < -.09) & (y > .875)),
 ('bracoE', lambda x, y, z: meio(x) & (y < .47) & (y > .40) & (z > .085)), ('maoE', lambda x, y, z: meio(x) & (y < .33) & frente(x, z)),
 ('bracoD', lambda x, y, z: ~meio(x) & (y < .47) & (y > .40) & (z > .085)), ('maoD', lambda x, y, z: ~meio(x) & (y < .33) & frente(x, z)),
 ('coxaE', lambda x, y, z: (x > .12) & (y > .29) & (y < .46) | (x > .065) & (y < .27) & (z > -.13) & (z < -.01)), ('peE', lambda x, y, z: (x > .06) & (y < .262) & (z > .01) & ~frente(x, z)),
 ('coxaD', lambda x, y, z: (x < -.108) & (y > .29) & (y < .46) | (x < -.05) & (y < .27) & (z > -.13) & (z < -.01)), ('peD', lambda x, y, z: (x < -.045) & (y < .262) & (z > .01) & ~frente(x, z))]
corpoM, raboM = partes[1][1], partes[2][1]
W = np.zeros((len(corpoM.vertices), len(OSSOS)))
W[:, [nomes.index(n) for n, _ in sem]] = pesos(corpoM, sem)
# rabo: peso pela posicao ao longo da linha
_, i = cKDTree(linha).query(np.asarray(raboM.vertices)); t = i / 69; cen = np.interp([0, 1, 2, 3], [0, 1, 2, 3], [.12, .38, .64, .88]); R = np.exp(-((t[:, None] - cen) / .11) ** 2); R /= R.sum(1, keepdims=True)
WR = np.zeros((len(raboM.vertices), len(OSSOS))); WR[:, [nomes.index(f'rabo{k}') for k in (1, 2, 3, 4)]] = R

# ---- pintura ----
PELO = np.array([196, 108, 18.])
# nuvem so com pelo limpo (sem coroa, coleira, sombra nem as faces encostadas)
cf = C.astype(float); fica = (P[:, 1] > .262) & (P[:, 1] < .69) & ~((abs(P[:, 0] - .005) < .1) & (P[:, 2] < .1) & (P[:, 2] > 0) & (P[:, 1] < .45)) | (cKDTree(linha).query(P, workers=-1)[0] < .034) & (P[:, 1] > .24)
fica &= ~((cf[:, 2] > .2 * cf[:, 0]) & (cf[:, 0] > 90))
PELE, CP = cKDTree(P[fica]), cf[fica]
def cor(p, X, c, longe, n):
    x, y, z = X.T; r = c[:, 0].copy()
    if p == 'tronco':
        topo = (y > .211) & (n[:, 1] > .5); d = np.hypot(x, z); a = np.arctan2(z, x)
        an = .5 + .5 * np.sin((d + .006 * np.sin(3 * a + 1) + .003 * np.sin(7 * a)) * 260); bor = np.clip((d - .145) / .02, 0, 1)
        madeira = np.array([196, 104, 62.]) * (.80 + .20 * an)[:, None] * (1 - .25 * bor)[:, None]; c = np.where(topo[:, None], madeira, c)
    if p in ('corpo', 'rabo'):
        # o que nao existia na escultura (cortes, encaixes) e o que trouxe cor da coroa ou do tronco vira pelo
        amarelo = (y > .865) & (c[:, 1] > .60 * r) & (c[:, 2] < .45 * r) & (np.linalg.norm(X - CC, axis=1) < .066)
        tijolo = (y < .24) & (c[:, 2] > .115 * r) & (c[:, 1] < .5 * r) & (r > 45)
        # pele nova para o que a escultura escondia: empresta as manchas de uma area vizinha a vista
        n1, fonte = np.zeros(len(X), bool), X.copy()
        if p == 'corpo':
            d, i = cKDTree(linha).query(X)
            peito = (y < .43) & (abs(x - .005) < .1) & (z > .035) & (z < .125) & (n[:, 2] < -.05); fonte[peito, 2] += .12
            barriga = (z < .075) & (z > .0) & (abs(x - .005) < .07) & (y < .43) & ~peito
            fundo = ((n[:, 1] < -.5) & (y < .235) | longe & (y < .32)) & ~peito & ~barriga; fonte[fundo] = np.c_[x, .34 + (z + .17) * 1.1, np.full(len(x), -.25)][fundo]
            perto = (d < .045) & ~fundo & ~peito & ~barriga; fonte[perto] = np.c_[x, y + .10, z - .05][perto]
            n1 = peito | fundo | perto; liso = barriga | amarelo | tijolo & ~fundo & ~peito
        else:
            _, i = cKDTree(linha).query(X); n1 = longe | tijolo | (cKDTree(np.asarray(corpoM.vertices)).query(X)[0] < .012); fonte[n1] = 2 * linha[i[n1]] - X[n1]; liso = np.zeros(len(X), bool)
        if n1.any():
            q = PELE.query(fonte[n1], k=4, workers=-1)[1]; c[n1] = CP[q].mean(1)
        c = np.where((liso | longe & ~n1)[:, None], PELO, c)
    if p == 'coroa':
        am = (c[:, 1] > .6 * r) & (c[:, 2] < .45 * r) & ~longe; c = np.where(am[:, None], c, np.array([168, 104, 10.]))
    return c
def verde(p, X, c):
    r, g, b = c.T; y = X[:, 1]; ok = np.clip((.45 - b / np.maximum(r, 1)) / .12, 0, 1) * (r > 90); f = lambda t: np.clip((g / np.maximum(r, 1) - t) / .05, 0, 1) * ok
    if p == 'coroa': return np.ones(len(c))
    if p == 'tronco': return f(.55) * (y < .13)
    if p == 'corpo': return np.maximum(f(.57) * ((y > .705) & (y < .755)), f(.63) * ((y > .68) & (y < .78)))
    return np.zeros(len(c))
r = assar(partes, (P, N, C), saida, 'rainha', cor, verde)

# ---- grava ----
for q in r[1:]: q[0][:, 1] -= DESCE
CC = CC - [0, DESCE, 0]; OSSOS = [(n, p, (v[0], v[1] - DESCE, v[2])) for n, p, v in OSSOS]
g = Glb(); base = {n: np.array(p) for n, _, p in OSSOS}; ids = {}
raiz = g.no(name='rainha', children=[]); g.j['scenes'][0]['nodes'] = [raiz]; filhos = g.j['nodes'][raiz]['children']
V, F, NN, UV, _ = r[0]; filhos.append(g.no(name='tronco', mesh=g.mesh(V, F, NN, UV)))
for n, pai, p in OSSOS:
    ids[n] = g.no(name=n, translation=(base[n] - (base[pai] if pai else 0)).tolist())
    if pai: g.j['nodes'][ids[pai]].setdefault('children', []).append(ids[n])
filhos.append(ids['quadril'])
V, F, NN, UV, _ = r[3]; cc = CC + EIXO * .004; g.j['nodes'][ids['cabeca']].setdefault('children', []).append(g.no(name='coroa', translation=(cc - base['cabeca']).tolist(), mesh=g.mesh(V - cc, F, NN, UV)))
A, B = r[1], r[2]; w = np.r_[W[A[4]], WR[B[4]]]; j = np.argsort(-w, 1)[:, :4]; ww = np.take_along_axis(w, j, 1); ww /= ww.sum(1, keepdims=True)
ibm = np.tile(np.eye(4, dtype=np.float32), (len(OSSOS), 1, 1)); ibm[:, 3, :3] = [-base[n] for n in nomes]
g.j['skins'] = [dict(joints=[ids[n] for n in nomes], skeleton=ids['quadril'], inverseBindMatrices=g.acc(ibm.reshape(-1, 16), 'MAT4', 5126))]
filhos.append(g.no(name='onca', skin=0, mesh=g.mesh(np.r_[A[0], B[0]], np.r_[A[1], B[1] + len(A[0])], np.r_[A[2], B[2]], np.r_[A[3], B[3]], j, ww)))
g.grava(f'{saida}/rainha.glb'); print('vertices', sum(len(q[0]) for q in r), 'triangulos', sum(len(q[1]) for q in r), 'bytes', len(g.b))
