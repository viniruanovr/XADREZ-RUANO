"""Converte uma peca em alta (OBJ/GLB com textura) para a versao leve do jogo.
uso: python bake.py alta.glb basecolor.jpg saida_dir nome triangulos"""
import sys,numpy as np,trimesh,xatlas,fast_simplification
from PIL import Image
from scipy.spatial import cKDTree
from scipy.ndimage import distance_transform_edt
src,texf,out,name,tri=sys.argv[1:6];tri=int(tri);R=1024
rng=np.random.default_rng(1)
hi=trimesh.load(src,force='mesh',process=False)
V=np.asarray(hi.vertices,np.float32);F=np.asarray(hi.faces);UV=np.asarray(hi.visual.uv);N=np.asarray(hi.vertex_normals)
V=V-[(V[:,0].min()+V[:,0].max())/2,V[:,1].min(),(V[:,2].min()+V[:,2].max())/2]
s=1/V[:,1].max();V=(V*s).astype(np.float32)
# centro pela base, para a peca assentar no meio da casa
b=V[V[:,1]<.06];V-=np.array([(b[:,0].min()+b[:,0].max())/2,0,(b[:,2].min()+b[:,2].max())/2],np.float32)
tex=np.asarray(Image.open(texf).convert('RGB'));H,W=tex.shape[:2]
# nuvem densa com cor e normal
a,bb,c=V[F[:,0]],V[F[:,1]],V[F[:,2]];ar=np.linalg.norm(np.cross(bb-a,c-a),axis=1);ar/=ar.sum()
n=2_500_000;fi=rng.choice(len(F),n,p=ar);u,v=rng.random(n),rng.random(n);k=u+v>1;u[k]=1-u[k];v[k]=1-v[k];w=1-u-v
mix=lambda A:A[F[fi,0]]*w[:,None]+A[F[fi,1]]*u[:,None]+A[F[fi,2]]*v[:,None]
P=mix(V).astype(np.float32);NN=mix(N);uv=mix(UV)
px=np.clip((uv[:,0]*W).astype(int),0,W-1);py=np.clip(((1-uv[:,1])*H).astype(int),0,H-1);C=tex[py,px]
tree=cKDTree(P)
# malha leve
m=trimesh.Trimesh(V,F,process=False);m.merge_vertices(merge_tex=True,merge_norm=True)
lv,lf=fast_simplification.simplify(np.asarray(m.vertices,np.float32),np.asarray(m.faces),target_count=tri,agg=4)
l=trimesh.Trimesh(lv,lf,process=True)
at=xatlas.Atlas();at.add_mesh(l.vertices,l.faces,l.vertex_normals);po=xatlas.PackOptions();po.resolution=R;po.padding=4;at.generate(pack_options=po)
vm,idx,uvs=at[0];LV=np.asarray(l.vertices)[vm]
_,near=tree.query(LV,k=8,workers=-1);LN=NN[near].mean(1);LN/=np.linalg.norm(LN,axis=1,keepdims=True)+1e-9
# rasteriza o atlas
pos=np.zeros((R,R,3),np.float32);mask=np.zeros((R,R),bool);T=uvs*R
for f in idx:
    t=T[f];x0,y0=np.floor(t.min(0)).astype(int);x1,y1=np.ceil(t.max(0)).astype(int)
    x,y=np.meshgrid(np.arange(max(x0,0),min(x1,R)),np.arange(max(y0,0),min(y1,R)))
    d=(t[1,1]-t[2,1])*(t[0,0]-t[2,0])+(t[2,0]-t[1,0])*(t[0,1]-t[2,1])
    if abs(d)<1e-9 or not x.size:continue
    X,Y=x+.5-t[2,0],y+.5-t[2,1]
    A=((t[1,1]-t[2,1])*X+(t[2,0]-t[1,0])*Y)/d;B=((t[2,1]-t[0,1])*X+(t[0,0]-t[2,0])*Y)/d;Cc=1-A-B
    g=(A>=-.02)&(B>=-.02)&(Cc>=-.02)
    pos[y[g],x[g]]=A[g][:,None]*LV[f[0]]+B[g][:,None]*LV[f[1]]+Cc[g][:,None]*LV[f[2]];mask[y[g],x[g]]=True
q=pos[mask];_,ii=tree.query(q,k=4,workers=-1)
col=C[ii].mean(1);nor=NN[ii].mean(1);nor/=np.linalg.norm(nor,axis=1,keepdims=True)+1e-9
def img(vals):
    im=np.zeros((R,R,3),np.uint8);im[mask]=np.clip(vals,0,255);j=distance_transform_edt(~mask,return_distances=False,return_indices=True);return im[j[0],j[1]]
# time verde: so as zonas de time (faixa, coleira, coroa), definidas por altura
Z={'peao':[(0,.25,.55),(.6,.8,.55)],'cavalo':[(0,.25,.55)],
   'rainha':[(0,.13,.55),(.705,.755,.57),(.68,.78,.63),(.9,.93,.63),(.93,1.1,.5)],
   'rei':[(0,.105,.55),(.885,1.1,.55)]}.get(name,[(0,.3,.55)])
r,g,bl=col.T.astype(float);hi_=col.max(1);ok=np.clip((.45-bl/np.maximum(r,1))/.12,0,1)*(r>90)
yel=np.max([np.clip((g/np.maximum(r,1)-t)/.05,0,1)*ok*((q[:,1]>=lo)&(q[:,1]<=up)) for lo,up,t in Z],0)
verde=np.array([22,150,84])*(hi_/235)[:,None];grn=col*(1-yel[:,None])+verde*yel[:,None]
Image.fromarray(img(col)).save(f'{out}/{name}.webp',quality=86)
Image.fromarray(img(grn)).save(f'{out}/{name}-verde.webp',quality=86)
Image.fromarray(img(nor*127.5+127.5)).save(f'{out}/{name}-n.webp',quality=88)
from trimesh.visual import TextureVisuals
o=trimesh.Trimesh(LV,idx,vertex_normals=LN,process=False);o.visual=TextureVisuals(uv=np.c_[uvs[:,0],1-uvs[:,1]])
o.export(f'{out}/{name}.raw.glb',include_normals=True)
print(name,len(idx),len(LV),'base',np.ptp(q[q[:,1]<.1][:,0]).round(3),'uso',mask.mean().round(2),'time',(yel>.5).mean().round(3))
