"""Para cada ponto da textura, diz onde ele fica na peça: posição, direção, malha e osso.
Uso: python mapa.py pasta_da_skin saida nome..."""
import sys,json,struct,numpy as np
T={5120:'i1',5121:'u1',5122:'i2',5123:'u2',5125:'u4',5126:'f4'};K={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4,'MAT4':16}
def le(f):
    b=open(f,'rb').read();n=struct.unpack('<I',b[12:16])[0];j=json.loads(b[20:20+n]);B=b[28+n:]
    def ac(i):
        a=j['accessors'][i];v=j['bufferViews'][a['bufferView']];d=np.dtype('<'+T[a['componentType']]);k=K[a['type']];st=v.get('byteStride') or d.itemsize*k;o=v.get('byteOffset',0)+a.get('byteOffset',0)
        r=np.ndarray((a['count'],k),d,B,o,(st,d.itemsize)).copy()
        if a.get('normalized'): r=np.maximum(r/np.iinfo(d).max,-1)
        return r
    return j,ac
def mat(n):
    if 'matrix' in n: return np.array(n['matrix']).reshape(4,4).T
    x,y,z,w=n.get('rotation',[0,0,0,1]);R=np.array([[1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w)],[2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w)],[2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y)]])
    M=np.eye(4);M[:3,:3]=R*np.array(n.get('scale',[1,1,1]));M[:3,3]=n.get('translation',[0,0,0]);return M
def malhas(f):
    j,ac=le(f);N=j['nodes'];pai={c:i for i,n in enumerate(N) for c in n.get('children',[])}
    def W(i): return mat(N[i]) if i not in pai else W(pai[i])@mat(N[i])
    for i,n in enumerate(N):
        if 'mesh' not in n: continue
        for p in j['meshes'][n['mesh']]['primitives']:
            a=p['attributes'];P=ac(a['POSITION']);Q=ac(a['NORMAL']);osso=np.full(len(P),-1)
            if 'JOINTS_0' in a:
                sk=j['skins'][n['skin']];J=ac(a['JOINTS_0']);w=ac(a['WEIGHTS_0']);osso=np.array(sk['joints'])[J[np.arange(len(P)),w.argmax(1)].astype(int)]
                g=np.linalg.inv(ac(sk['inverseBindMatrices'])[0].reshape(4,4).T); M=W(sk['joints'][0])@np.linalg.inv(g)  # escultura em repouso, no espaço da cena
            else: M=W(i)
            P=P@M[:3,:3].T+M[:3,3];Q=Q@np.linalg.inv(M[:3,:3]);Q/=np.linalg.norm(Q,axis=1,keepdims=True)+1e-9
            yield n['name'],P,Q,ac(a['TEXCOORD_0']),ac(p['indices']).reshape(-1,3).astype(int),osso,[x.get('name') for x in N]
def mapa(f,R=1024,borda=5):
    pos=np.zeros((R,R,3),'f4');nor=np.zeros((R,R,3),'f4');mal=np.full((R,R),-1,'i2');oss=np.full((R,R),-1,'i2');nomes=[]
    for k,(nome,P,Q,U,I,o,ns) in enumerate(malhas(f)):
        nomes.append(nome);X=U*R-.5
        for t in I:
            a,b,c=X[t];x0,y0=np.floor(np.minimum(np.minimum(a,b),c)-1).astype(int);x1,y1=np.ceil(np.maximum(np.maximum(a,b),c)+1).astype(int)
            x0,y0=max(x0,0),max(y0,0);x1,y1=min(x1,R-1),min(y1,R-1);d=(b[0]-a[0])*(c[1]-a[1])-(c[0]-a[0])*(b[1]-a[1])
            if abs(d)<1e-9 or x1<x0 or y1<y0: continue
            gy,gx=np.mgrid[y0:y1+1,x0:x1+1];v=((gx-a[0])*(c[1]-a[1])-(c[0]-a[0])*(gy-a[1]))/d;w=((b[0]-a[0])*(gy-a[1])-(gx-a[0])*(b[1]-a[1]))/d;u=1-v-w
            m=(u>-.02)&(v>-.02)&(w>-.02)
            if not m.any(): continue
            B=np.stack([u[m],v[m],w[m]],1);yy,xx=gy[m],gx[m];pos[yy,xx]=B@P[t];nor[yy,xx]=B@Q[t];mal[yy,xx]=k;oss[yy,xx]=o[t[B.argmax(1)]]
    for _ in range(borda): # estica a borda de cada pedaço, para não vazar cor na emenda
        for dx,dy in((1,0),(-1,0),(0,1),(0,-1)):
            s=lambda A:np.roll(A,(dy,dx),(0,1));m=(mal<0)&(s(mal)>=0)
            for A in(pos,nor,oss,mal): A[m]=s(A)[m]
    return dict(pos=pos,nor=nor,malha=mal,osso=oss,malhas=np.array(nomes),nos=np.array([str(x) for x in ns]))
if __name__=='__main__':
    for n in sys.argv[3:]:
        d=mapa(f'{sys.argv[1]}/{n}.glb');np.savez_compressed(f'{sys.argv[2]}/{n}.npz',**d);m=d['malha']>=0
        print(n,list(d['malhas']),m.mean().round(2))
        for k,x in enumerate(d['malhas']): q=d['pos'][d['malha']==k];print('  ',x,q.min(0).round(3),q.max(0).round(3))
