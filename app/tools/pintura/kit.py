"""Leva para o jogo as cores do kit impresso: cada ponto da textura recebe a cor do filamento que está naquele lugar da peça física.
Uso: python kit.py originais mapas glb-do-kit saida [peça...]   (mapas de mapa.py em 2048; os GLB têm um corpo por cor, em mm)
Nada muda na escultura. Sobra da pintura antiga só uma sombra leve, para o relevo não ficar chapado."""
import sys,json,numpy as np,trimesh
from PIL import Image
from scipy.spatial import cKDTree
from scipy.ndimage import gaussian_filter,distance_transform_edt
ORI,MAP,KIT,SAI=sys.argv[1:5];HEX=json.load(open(f'{KIT}/cores.json'));CORES=list(HEX);R=1024
ABERTA=('ombro','punho','ponta') # asa aberta da arara: só existe no jogo
rgb=lambda c:np.array([int(HEX[c][i:i+2],16) for i in(1,3,5)],'f4')
def pontos(n,time,q=900000):
    "nuvem de pontos da superfície do kit, no espaço do jogo (altura 1, y para cima, frente em +z)"
    s=trimesh.load(f'{KIT}/{n}_{time}.glb');T=[(c.split('_')[0],s.geometry[c]) for c in s.geometry];alto=s.bounds[1][2];tot=sum(m.area for _,m in T);P,N,C=[],[],[]
    for c,m in T:
        p,f=trimesh.sample.sample_surface(m,int(q*m.area/tot),seed=3);P.append(p);N.append(m.face_normals[f]);C.append(np.full(len(p),CORES.index(c)))
    v=lambda a:np.stack([a[:,0],a[:,2],-a[:,1]],1);return v(np.concatenate(P))/alto,v(np.concatenate(N)),np.concatenate(C)
def transfere(n,time):
    d=np.load(f'{MAP}/{n}.npz');dentro=d['malha']>=0;p,q=d['pos'][dentro],d['nor'][dentro]
    P,N,C=pontos(n,time);nos=list(d['nos']);solta=np.isin(d['osso'][dentro],[i for i,x in enumerate(nos) if str(x).startswith(ABERTA)])
    # no kit a peça foi centrada pelo contorno; aqui ela volta para o eixo do pedestal
    rng=np.random.default_rng(1);am=rng.choice(np.flatnonzero(~solta),20000);t=np.zeros(3)
    cx=(p[~solta].max(0)+p[~solta].min(0))/2-(P.max(0)+P.min(0))/2;t[[0,2]]=cx[[0,2]];arv=cKDTree(P)
    for _ in range(40):
        D,I=arv.query(p[am]-t,workers=-1);e=(p[am]-t-P[I]);bom=(D<=np.percentile(D,80))&((N[I]*q[am]).sum(1)>.5);m=e[bom].mean(0)*1.5;m[1]=0;t+=m
        if np.abs(m).max()<1e-5: break
    # pneu, pata e fundo do vaso encostam na base: cada malha só recebe cor da sua parte
    ped=d['malha'][dentro]==[str(x) for x in d['malhas']].index('tronco');p=p-t;D,I=np.zeros((len(p),32)),np.zeros((len(p),32),int);topo=p[ped][:,1].max() if n!='rei' else 0;barro=C==CORES.index('terracota')
    base=(P[:,1]<topo+.002)&((n!='cavalo')|barro|(P[:,1]<.13)) if n!='rei' else barro|(P[:,1]<.125);corpo=~barro if n in('rei','cavalo') else P[:,1]>topo-(.03 if n=='rainha' else .008)
    if n in('rei','cavalo'): corpo&=P[:,1]>.13
    for m,k in((ped,base),(~ped,corpo)): q_=np.flatnonzero(k);D[m],i_=cKDTree(P[k]).query(p[m],k=32,workers=-1);I[m]=q_[i_]
    print('  deslocamento',t.round(4))
    # vale o ponto mais perto que olha para o mesmo lado; ignora as paredes internas entre um corpo de cor e outro
    nota=D+.05*np.clip(.35-(N[I]*q[:,None]).sum(2),0,None);w=np.exp(-((nota-nota.min(1,keepdims=True))/.0034)**2);voto=np.stack([(w*(C[I]==i)).sum(1) for i in range(len(CORES))],1)
    r=np.full(dentro.shape,-1);r[dentro]=voto.argmax(1);r[np.flatnonzero(dentro.ravel())[solta]//dentro.shape[1],np.flatnonzero(dentro.ravel())[solta]%dentro.shape[1]]=CORES.index('azul' if time=='amarelo' else 'vermelho');print(n,time,'distância até o kit (mm x altura): mediana %.4f, p99 %.4f'%(np.median(D[~solta,0]),np.percentile(D[~solta,0],99)));return r,d
def rx(a): return np.array([[1,0,0],[0,np.cos(a),-np.sin(a)],[0,np.sin(a),np.cos(a)]])
def corre(n,time):
    "corpos de corrida: a cabeça é a da escultura, então leva as cores do kit; o resto do corpo não existe na peça física e segue as mesmas regras"
    d=np.load(f'{MAP}/{n}.npz');dentro=d['malha']>=0;p,q=d['pos'],d['nor'];nos=[str(x) for x in d['nos']];osso=lambda *k:np.isin(d['osso'],[i for i,x in enumerate(nos) if x.startswith(k)])
    h=np.asarray(Image.open(f'{ORI}/{n}.webp').convert('HSV').resize((2048,2048),Image.LANCZOS)).astype(int);H,S,V=h[...,0],h[...,1],h[...,2];c=CORES.index;onca=n=='corrida';am=(H>21)&(H<43)&(S>(200 if onca else 150))&(V>125)
    pelo,time_='amarelo preto'.split()[time!='amarelo'] if onca else 'terracota marrom'.split()[time!='amarelo'],('terracota' if time=='amarelo' else 'vermelho') if onca else time
    r=np.where(dentro,c(pelo),-1)
    if onca: r[dentro&(V<92)&~osso('cabeca')]=c('preto')
    else:
        r[osso('mao','pe','dedo')&~osso('peito','pescoco')&(p[...,1]<.055)]=c('creme');lx,ly=(.055,.085) if time=='amarelo' else (.078,.105);b=(p[...,0]/lx)**2+((p[...,1]-.315)/ly)**2;r[osso('peito','pescoco','braco')&(p[...,2]>.12)&(q[...,2]>.25)&(b<1)]=c('creme')
    # de volta ao lugar da cabeça na escultura (contas de tools/articular/corrida.py e caramelo_corrida.py)
    if onca: a=np.radians(40);COL=np.array([0,.425,.205]);E=np.array([0,np.cos(a),np.sin(a)]);leva=lambda X:X-(COL+.145*E-np.array([.009,.84,.05]))
    else: a=np.radians(26);t=np.radians(13.7);CEN=np.array([0,.428,.200])+.160*np.array([0,np.cos(a),np.sin(a)]);MH=np.array([[np.cos(t),np.sin(t),0],[-np.sin(t),np.cos(t),0],[0,0,1]]);leva=lambda X:(X-CEN)@MH+np.array([0,.84,.04])
    EE=np.array([0,np.cos(a),np.sin(a)]);cab=osso('cabeca','orelha','lingua')&dentro;P,N,C=pontos('rainha' if onca else 'peao',time);X=leva(p[cab]);Q=q[cab] if onca else q[cab]@MH;P,N,C=[k[(P[:,1]>.70)&(P[:,1]<(.93 if onca else 2))] for k in(P,N,C)]
    if onca: ok=C!=c('amarelo') if time!='amarelo' else np.ones(len(C),bool);ok|=P[:,2]>.05;P,N,C=P[ok],N[ok],C[ok] # a coroa não entra
    D,I=cKDTree(P).query(X,k=32,workers=-1);nota=D+.05*np.clip(.35-(N[I]*Q[:,None]).sum(2),0,None);w=np.exp(-((nota-nota.min(1,keepdims=True))/.0034)**2);r[cab]=np.stack([(w*(C[I]==i)).sum(1) for i in range(len(CORES))],1).argmax(1)
    print(n,time,'cabeça: mediana %.4f, p90 %.4f'%(np.median(D[:,0]),np.percentile(D[:,0],90)))
    gola=dentro&osso('cabeca','pescoco','peito')&am&(np.abs((p-(COL if onca else CEN-.160*EE))@EE)<(.027 if onca else .045));r[gola]=c(time_);return r,d
def pinta(n,time,sombra=.30):
    r,d=(corre if n in('corrida','peao-corre') else transfere)(n,time);ori=np.asarray(Image.open(f'{ORI}/{n}.webp').convert('RGB').resize((2048,2048),Image.LANCZOS)).astype('f4');L=ori@np.array([.3,.59,.11],'f4');a=ori.copy()
    for i,c in enumerate(CORES):
        m=r==i
        if not m.any(): continue
        ref=np.median(L[m]);k=np.clip(L/max(ref,1),.72,1.18);k[(L<ref*.55)|(L>ref*1.6)]=1;k=gaussian_filter(k,1.2);tinta=rgb(c)*(1.55 if c=='preto' and time=='vermelho' and n in('rainha','corrida') else 1) # onça-preta um pouco acima do filamento: na tela, o preto puro come o relevo
        a[m]=np.clip(tinta*(1+(k[m][:,None]-1)*sombra/.30*.45),0,255)
    if time=='vermelho' and n in('rainha','corrida'): # as pintas da onça-preta: em relevo na peça física, meio tom abaixo do pelo aqui
        y=(corre if n=='corrida' else transfere)(n,'amarelo')[0];a[(y==CORES.index('preto'))&(r==CORES.index('preto'))]*=.45
    fora=distance_transform_edt(r<0,return_distances=False,return_indices=True);a=a[fora[0],fora[1]] # o vazio da textura leva a cor do pedaço vizinho: de longe, nada vaza na emenda
    im=Image.fromarray(a.astype('u1')).resize((R,R),Image.BOX);im.save(f'{SAI}/{n}{"" if time=="amarelo" else "-vermelho"}.webp',quality=90,method=5)
if __name__=='__main__':
    for n in sys.argv[5:] or ['torre','bispo','cavalo','rei','rainha','peao','corrida','peao-corre']:
        for t in('amarelo','vermelho'):
            if n=='peao' and t=='vermelho': continue # o vira-lata tem malha própria (tools/articular/caramelo.py)
            pinta(n,t)
