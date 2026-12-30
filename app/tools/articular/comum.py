"""Ferramentas para transformar uma escultura (malha unica) em boneco articulado.
Corta com solidos fechados, refaz a pele, assa textura e normal tangente e grava um GLB com ossos."""
import json, struct, numpy as np, trimesh, xatlas, fast_simplification, manifold3d as mf
from PIL import Image
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import dijkstra
from scipy.spatial import cKDTree
from scipy.ndimage import distance_transform_edt

def carregar(glb, jpg):
    m = trimesh.load(glb, force='mesh', process=False)
    V = np.asarray(m.vertices, np.float64); F = np.asarray(m.faces)
    V = V - [(V[:, 0].min() + V[:, 0].max()) / 2, V[:, 1].min(), (V[:, 2].min() + V[:, 2].max()) / 2]; V /= V[:, 1].max()
    b = V[V[:, 1] < .06]; V -= [(b[:, 0].min() + b[:, 0].max()) / 2, 0, (b[:, 2].min() + b[:, 2].max()) / 2]
    UV = np.asarray(m.visual.uv); N = np.asarray(m.vertex_normals)
    tex = np.asarray(Image.open(jpg).convert('RGB')); H, W = tex.shape[:2]
    a, b, c = V[F[:, 0]], V[F[:, 1]], V[F[:, 2]]; ar = np.linalg.norm(np.cross(b - a, c - a), axis=1); ar /= ar.sum()
    rng = np.random.default_rng(1); n = 2_500_000; fi = rng.choice(len(F), n, p=ar); u, v = rng.random(n), rng.random(n); k = u + v > 1; u[k] = 1 - u[k]; v[k] = 1 - v[k]
    mix = lambda A: A[F[fi, 0]] * (1 - u - v)[:, None] + A[F[fi, 1]] * u[:, None] + A[F[fi, 2]] * v[:, None]
    P = mix(V).astype(np.float32); uv = mix(UV)
    C = tex[np.clip(((1 - uv[:, 1]) * H).astype(int), 0, H - 1), np.clip((uv[:, 0] * W).astype(int), 0, W - 1)]
    k, inv = np.unique(np.round(V * 1e6).astype(np.int64), axis=0, return_inverse=True); f = inv.ravel()[F]
    f = f[(f[:, 0] != f[:, 1]) & (f[:, 1] != f[:, 2]) & (f[:, 0] != f[:, 2])]
    S = mf.Manifold(mf.Mesh((k / 1e6).astype(np.float32), f.astype(np.uint32)))
    assert S.status() == mf.Error.NoError, S.status()
    return S, P, mix(N).astype(np.float32), C

def carregar_kit(glb, cores):
    "peca do kit impresso: uma pele so, dividida por cor, em mm e com Z para cima. Leva para altura 1 e devolve o mesmo que carregar"
    s = trimesh.load(glb); hx = json.load(open(cores)); alto = s.bounds[1][2]; V, F, K, o = [], [], [], 0; lado = lambda a: np.stack([a[:, 0], a[:, 2], -a[:, 1]], 1)
    for nome, g in s.geometry.items(): h = hx[nome.split('_')[0]]; V.append(g.vertices); F.append(g.faces + o); o += len(g.vertices); K.append(np.tile([int(h[i:i + 2], 16) for i in (1, 3, 5)], (len(g.faces), 1)))
    k, inv = np.unique(np.round(lado(np.concatenate(V)) / alto * 1e6).astype(np.int64), axis=0, return_inverse=True); f = inv.ravel()[np.concatenate(F)]; bom = (f[:, 0] != f[:, 1]) & (f[:, 1] != f[:, 2]) & (f[:, 0] != f[:, 2]); f = f[bom]; K = np.concatenate(K)[bom]
    m = trimesh.Trimesh(k / 1e6, f, process=False); S = mf.Manifold(mf.Mesh(np.asarray(m.vertices, np.float32), f.astype(np.uint32))); assert S.status() == mf.Error.NoError, S.status()
    ar = m.area_faces; rng = np.random.default_rng(1); n = 2_500_000; fi = rng.choice(len(f), n, p=ar / ar.sum()); u, v = rng.random(n), rng.random(n); q = u + v > 1; u[q] = 1 - u[q]; v[q] = 1 - v[q]
    mix = lambda A: (A[f[fi, 0]] * (1 - u - v)[:, None] + A[f[fi, 1]] * u[:, None] + A[f[fi, 2]] * v[:, None]).astype(np.float32)
    return S, mix(np.asarray(m.vertices)), mix(np.asarray(m.vertex_normals)), K[fi].astype(np.uint8)

def caixa(x0, x1, y0, y1, z0, z1):
    return mf.Manifold.cube([x1 - x0, y1 - y0, z1 - z0]).translate([x0, y0, z0])

def curva(pts, n=60):
    from scipy.interpolate import CubicSpline
    p = np.array(pts, float); t = np.r_[0, np.cumsum(np.linalg.norm(np.diff(p, axis=0), axis=1))]
    return CubicSpline(t, p)(np.linspace(0, t[-1], n))

def tubo(pts, r):
    r = np.broadcast_to(r, len(pts)); s = [mf.Manifold.sphere(float(a), 28).translate([float(x) for x in p]) for p, a in zip(pts, r)]
    return mf.Manifold.batch_boolean([mf.Manifold.batch_hull([a, b]) for a, b in zip(s, s[1:])], mf.OpType.Add)

def torno(perfil, centro, eixo):
    """solido de revolucao: perfil [(raio, altura)] em volta de um eixo inclinado"""
    m = mf.CrossSection([np.array(perfil, float)]).revolve(64)          # eixo z
    z = np.array(eixo, float); z /= np.linalg.norm(z); x = np.cross([0, 1, .0001] if abs(z[0]) > .9 else [1, 0, 0], z); x /= np.linalg.norm(x); y = np.cross(z, x)
    return m.transform(np.c_[x, y, z, centro])

def maior(M):
    return max(M.decompose(), key=lambda q: q.volume())

def malha(M, alvo):
    q = M.to_mesh(); V, F = np.asarray(q.vert_properties)[:, :3].astype(np.float32), np.asarray(q.tri_verts).astype(np.int64)
    m = trimesh.Trimesh(V, F, process=True)
    v, f = fast_simplification.simplify(np.asarray(m.vertices, np.float32), np.asarray(m.faces), target_count=alvo, agg=3)
    return trimesh.Trimesh(v, f, process=True)

def alisa(M, onde, passo=.007, voltas=220):
    """refaz a malha em triangulos pequenos e alisa so a regiao marcada (onde(X) -> 0 a 1), para apagar o degrau de um corte"""
    q = M.refine_to_length(passo).to_mesh(); m = trimesh.Trimesh(np.asarray(q.vert_properties)[:, :3], np.asarray(q.tri_verts).astype(np.int64), process=True)
    V = np.asarray(m.vertices).copy(); k = onde(V)[:, None]; e = m.edges_unique; A = coo_matrix((np.ones(len(e) * 2), (np.r_[e[:, 0], e[:, 1]], np.r_[e[:, 1], e[:, 0]])), shape=(len(V),) * 2).tocsr(); g = np.asarray(A.sum(1))
    for _ in range(voltas): V += k * .6 * (A @ V / g - V)
    return trimesh.Trimesh(V, m.faces, process=False)

def reduz(m, alvo, agg=3):
    v, f = fast_simplification.simplify(np.asarray(m.vertices, np.float32), np.asarray(m.faces), target_count=alvo, agg=agg); return trimesh.Trimesh(v, f, process=True)

def base_redonda(P, ymax, alturas, topo, n=72):
    """base torneada de novo, com o perfil medido na escultura: alturas de baixo para cima e o topo como [(raio, y)]"""
    r = np.hypot(P[:, 0], P[:, 2]); per = [(0, 0)] + [(float(np.percentile(r[(abs(P[:, 1] - y) < .004)], 96)), y) for y in alturas if y < ymax] + topo[::-1]
    return mf.CrossSection([np.array([(a, b) for a, b in per], float)]).revolve(n).rotate([-90, 0, 0])

def pesos(m, juntas, exp=3, folga=.012):
    """distancia pela superficie ate a semente de cada osso; ate 4 ossos por vertice"""
    P = np.asarray(m.vertices); e = m.edges_unique; w = np.linalg.norm(P[e[:, 0]] - P[e[:, 1]], axis=1) + 1e-6
    G = coo_matrix((w, (e[:, 0], e[:, 1])), shape=(len(P),) * 2).tocsr(); D = []
    for nome, s in juntas:
        ids = np.where(s(*P.T))[0]; assert len(ids), nome
        D.append(dijkstra(G, directed=False, indices=ids, min_only=True))
    D = np.nan_to_num(np.array(D), posinf=9); W = 1 / (D + folga) ** exp; W[D == 0] *= 4; W /= W.sum(0)
    # suaviza pela vizinhanca
    A = coo_matrix((np.ones(len(e) * 2), (np.r_[e[:, 0], e[:, 1]], np.r_[e[:, 1], e[:, 0]])), shape=(len(P),) * 2).tocsr(); g = np.asarray(A.sum(1)).ravel()
    for _ in range(6): W = .5 * W + .5 * (A @ W.T / g[:, None]).T
    return W.T

def assar(partes, nuvem, saida, nome, cor, verde, R=1024, relevo=True):
    """partes: [(id, trimesh)]. cor(id,pos,rgb,longe,normal)->rgb; verde(id,pos,rgb)->mascara. Devolve por parte vertices, faces, normais, uv, indice original"""
    P, N, C = nuvem; tree = cKDTree(P); at = xatlas.Atlas(); ln = []
    for _, m in partes: at.add_mesh(np.asarray(m.vertices, np.float32), np.asarray(m.faces, np.uint32), np.asarray(m.vertex_normals, np.float32))
    po = xatlas.PackOptions(); po.resolution = R; po.padding = 4; at.generate(pack_options=po)
    rgb = np.zeros((R, R, 3)); grn = np.zeros((R, R, 3)); nm = np.zeros((R, R, 3)); mask = np.zeros((R, R), bool); out = []
    for k, (pid, m) in enumerate(partes):
        vm, idx, uvs = at[k]; V = np.asarray(m.vertices)[vm]; mn = np.asarray(m.vertex_normals)[vm]
        d, near = tree.query(V, k=8, workers=-1); cn = N[near].mean(1); cn /= np.linalg.norm(cn, axis=1, keepdims=True) + 1e-9
        tampa = (d[:, 0] > .004) | ((cn * mn).sum(1) < .35); VN = np.where(tampa[:, None], mn, cn) if relevo else mn
        T = uvs * R; pos = []; ij = []; nn = []; tt = []; bb = []
        for f in idx:
            t = T[f]; x0, y0 = np.floor(t.min(0)).astype(int); x1, y1 = np.ceil(t.max(0)).astype(int)
            x, y = np.meshgrid(np.arange(max(x0, 0), min(x1, R)), np.arange(max(y0, 0), min(y1, R)))
            de = (t[1, 1] - t[2, 1]) * (t[0, 0] - t[2, 0]) + (t[2, 0] - t[1, 0]) * (t[0, 1] - t[2, 1])
            if abs(de) < 1e-9 or not x.size: continue
            X, Y = x + .5 - t[2, 0], y + .5 - t[2, 1]
            a = ((t[1, 1] - t[2, 1]) * X + (t[2, 0] - t[1, 0]) * Y) / de; b = ((t[2, 1] - t[0, 1]) * X + (t[0, 0] - t[2, 0]) * Y) / de; c = 1 - a - b
            g = (a >= -.02) & (b >= -.02) & (c >= -.02); q = np.c_[a[g], b[g], c[g]]
            if not len(q): continue
            # gradiente de u e v na superficie, como o three calcula a base tangente
            e1, e2 = V[f[1]] - V[f[0]], V[f[2]] - V[f[0]]; s1, s2 = uvs[f[1]] - uvs[f[0]], uvs[f[2]] - uvs[f[0]]
            pos.append(q @ V[f]); ij.append(np.c_[y[g], x[g]]); n = q @ VN[f]; n /= np.linalg.norm(n, axis=1, keepdims=True) + 1e-9; nn.append(n)
            q0, q1 = np.cross(n, e1), np.cross(e2, n); sg = np.sign((np.cross(e1, e2) * n).sum(1))[:, None]
            tt.append((q1 * s1[0] + q0 * s2[0]) * sg); bb.append((q1 * s1[1] + q0 * s2[1]) * sg)
        pos, ij, nn, tt, bb = map(np.concatenate, (pos, ij, nn, tt, bb))
        d, near = tree.query(pos, k=4, workers=-1); col = C[near].mean(1).astype(float); hn = N[near].mean(1); hn /= np.linalg.norm(hn, axis=1, keepdims=True) + 1e-9
        longe = d[:, 0] > .003; hn0 = hn.copy(); torto = longe | ((hn * nn).sum(1) < .3); hn[torto] = nn[torto]
        if not relevo: hn = nn
        col = cor(pid, pos, col, longe | ((hn0 * nn).sum(1) < .1), nn); gm = verde(pid, pos, col)[:, None]
        esc = np.maximum(np.linalg.norm(tt, axis=1), np.linalg.norm(bb, axis=1))[:, None] + 1e-12; tt /= esc; bb /= esc
        # resolve hn = a*T + b*B + c*N
        M = np.stack([tt, bb, nn], 2); ab = np.linalg.solve(M + np.eye(3) * 1e-9, hn[..., None])[..., 0]; ab /= np.linalg.norm(ab, axis=1, keepdims=True) + 1e-9
        i, j = ij.T; mask[i, j] = True; rgb[i, j] = col; nm[i, j] = ab
        lum = col.max(1, keepdims=True); grn[i, j] = col * (1 - gm) + np.array([22, 150, 84]) * (lum / 235) * gm
        out.append((V, idx, VN, uvs, vm))
    jj = distance_transform_edt(~mask, return_distances=False, return_indices=True)
    def sal(a, f, q): Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)[jj[0], jj[1]]).save(f'{saida}/{f}.webp', quality=q)
    sal(rgb, nome, 86); sal(grn, nome + '-verde', 86); sal(nm * 127.5 + 127.5, nome + '-n', 90); print('uso do atlas', mask.mean().round(2))
    return out

class Glb:
    def __init__(s): s.j = dict(asset=dict(version='2.0', generator='articular'), scene=0, scenes=[dict(nodes=[])], nodes=[], meshes=[], accessors=[], bufferViews=[], buffers=[{}]); s.b = b''
    def acc(s, a, tipo, comp, alvo=None, norm=False, mm=False):
        a = np.ascontiguousarray(a); s.b += b'\0' * (-len(s.b) % 4); v = dict(buffer=0, byteOffset=len(s.b), byteLength=a.nbytes)
        if alvo: v['target'] = alvo
        s.b += a.tobytes(); s.j['bufferViews'].append(v); d = dict(bufferView=len(s.j['bufferViews']) - 1, componentType=comp, count=len(a), type=tipo)
        if norm: d['normalized'] = True
        if mm: d['min'] = a.min(0).tolist(); d['max'] = a.max(0).tolist()
        s.j['accessors'].append(d); return len(s.j['accessors']) - 1
    def mesh(s, V, F, N, UV, J=None, W=None):
        at = dict(POSITION=s.acc(V.astype(np.float32), 'VEC3', 5126, 34962, mm=True), NORMAL=s.acc(N.astype(np.float32), 'VEC3', 5126, 34962), TEXCOORD_0=s.acc(UV.astype(np.float32), 'VEC2', 5126, 34962))
        if J is not None: at['JOINTS_0'] = s.acc(J.astype(np.uint8), 'VEC4', 5121, 34962); at['WEIGHTS_0'] = s.acc(W.astype(np.float32), 'VEC4', 5126, 34962)
        s.j['meshes'].append(dict(primitives=[dict(attributes=at, indices=s.acc(F.astype(np.uint16).ravel(), 'SCALAR', 5123, 34963))])); return len(s.j['meshes']) - 1
    def no(s, **k): s.j['nodes'].append({a: b for a, b in k.items() if b is not None}); return len(s.j['nodes']) - 1
    def grava(s, f):
        s.b += b'\0' * (-len(s.b) % 4); s.j['buffers'][0] = dict(byteLength=len(s.b)); t = json.dumps(s.j, separators=(',', ':')).encode(); t += b' ' * (-len(t) % 4)
        open(f, 'wb').write(struct.pack('<III', 0x46546C67, 2, 28 + len(t) + len(s.b)) + struct.pack('<II', len(t), 0x4E4F534A) + t + struct.pack('<II', len(s.b), 0x004E4942) + s.b)

def rigido(saida, arquivo, nome, ossos, r, ids_partes, dono, pesos_de=None):
    """grava base solta + uma malha com ossos; cada parte segue um osso so (dono) ou usa pesos_de[parte] = matriz de pesos"""
    nomes = [o[0] for o in ossos]; g = Glb(); base = {n: np.array(p, float) for n, _, p in ossos}; ids = {}
    raiz = g.no(name=arquivo, children=[]); g.j['scenes'][0]['nodes'] = [raiz]; filhos = g.j['nodes'][raiz]['children']
    V, F, NN, UV, _ = r[0]; filhos.append(g.no(name='tronco', mesh=g.mesh(V, F, NN, UV)))
    for n, pai, p in ossos:
        ids[n] = g.no(name=n, translation=(base[n] - (base[pai] if pai else 0)).tolist())
        if pai: g.j['nodes'][ids[pai]].setdefault('children', []).append(ids[n])
    filhos.append(ids[nomes[0]]); W = []
    for (v, _, _, _, vm), p in zip(r[1:], ids_partes[1:]):
        if pesos_de and p in pesos_de: W.append(pesos_de[p][vm])
        else: w = np.zeros((len(v), len(nomes))); w[:, nomes.index(dono[p])] = 1; W.append(w)
    w = np.concatenate(W); j = np.argsort(-w, 1)[:, :4]; ww = np.take_along_axis(w, j, 1); ww /= ww.sum(1, keepdims=True); j[ww == 0] = 0
    off = np.cumsum([0] + [len(q[0]) for q in r[1:]]); junta = lambda k: np.concatenate([q[k] for q in r[1:]])
    ibm = np.tile(np.eye(4, dtype=np.float32), (len(ossos), 1, 1)); ibm[:, 3, :3] = [-base[n] for n in nomes]
    g.j['skins'] = [dict(joints=[ids[n] for n in nomes], skeleton=ids[nomes[0]], inverseBindMatrices=g.acc(ibm.reshape(-1, 16), 'MAT4', 5126))]
    filhos.append(g.no(name=nome, skin=0, mesh=g.mesh(junta(0), np.concatenate([q[1] + off[k] for k, q in enumerate(r[1:])]), junta(2), junta(3), j, ww)))
    return g, ids, base
