"""Pinta as peças nas cores dos dois times, por cima das texturas originais.
Peão, onça e corpos de corrida do Amarelo não passam por aqui: ficam como o original.
Uso: python pintar.py originais mapas saida   (os mapas saem de mapa.py)
As cores são escritas no sRGB da textura. Nada muda na escultura.
Pensado para a impressão: cada cor é uma área cheia, com traço de 1 mm ou mais no tamanho real, e até 4 cores por parte impressa."""
import sys,numpy as np
from PIL import Image
from scipy.ndimage import map_coordinates,gaussian_filter
ORI,MAP,SAI=sys.argv[1:4];rng=np.random.default_rng(7);G=rng.random((48,48,48)).astype('f4')
hx=lambda s:np.array([int(s[i:i+2],16) for i in(1,3,5)],'f4')
def ruido(p,f,o=0): q=np.moveaxis(p*np.asarray(f,'f4')+o,-1,0);return map_coordinates(G,q,order=1,mode='grid-wrap')
sm=lambda x,a,b:np.clip((x-a)/(b-a),0,1)**2*(3-2*np.clip((x-a)/(b-a),0,1))
class Peca:
    def __init__(s,n):
        s.n=n;d=np.load(f'{MAP}/{n}.npz');s.a=np.asarray(Image.open(f'{ORI}/{n}.webp').convert('RGB')).astype('f4');s.h=np.asarray(Image.fromarray(s.a.astype('u1')).convert('HSV')).astype(int)
        s.H,s.S,s.V=s.h[...,0],s.h[...,1],s.h[...,2];s.p=d['pos'];s.x,s.y,s.z=[s.p[...,k] for k in range(3)];s.nos=list(d['nos']);s.o=d['osso'];ms=list(d['malhas']);s.em=lambda *k:np.isin(d['malha'],[ms.index(q) for q in k if q in ms])
        s.am=(s.H>21)&(s.H<43)&(s.S>150)&(s.V>125);s.ped=s.em('tronco')
    def osso(s,*k): return np.isin(s.o,[s.nos.index(q) for q in k])
    def cor(s,a,m,c,ref=None,forca=1.,lim=(.35,1.4)):
        "troca a cor onde m vale 1, guardando a sombra pintada na textura"
        m=np.asarray(m,'f4');L=s.a@np.array([.3,.59,.11],'f4');q=m>.5
        if not q.any(): print('  vazio',s.n);return a
        k=np.clip(L/(ref or np.median(L[q])),*lim)[...,None];novo=np.clip(hx(c)*(1+(k-1)*forca),0,255);return a*(1-m[...,None])+novo*m[...,None]
    def salva(s,a,time): Image.fromarray(np.clip(a,0,255).astype('u1')).save(f'{SAI}/{s.n}{time}.webp',quality=90,method=5)
AMA,VERM,CREME,ESC='#FFC400','#D3132B','#FFEBD2','#8E0F22'
# pedestal: Amarelo fica no barro com faixa amarela, como já era; Vermelho vira vinho com faixa creme
def pedestal(s,a,topo=9.):
    f=s.ped&s.am;m=s.ped&~f&(s.y<topo);a=s.cor(a,m,'#7A1B22',forca=.8);return s.cor(a,f,CREME,forca=.4)
def pinta():
    # ---- peão caramelo
    for n in('peao','peao-corre'):
        s=Peca(n)
        c=s.am&~s.ped;pele=~s.ped&~c&(s.H<24)&(s.S>95)&(s.V>45)&~((s.S<190)&(s.H>245))
        fio=ruido(s.p,(60,11,60))*.6+ruido(s.p,(110,20,110),9)*.4 if n=='peao' else ruido(s.p,(60,60,11))*.6+ruido(s.p,(110,110,20),9)*.4
        L=(s.a@np.array([.3,.59,.11],'f4'));L=np.clip(L/np.median(L[pele]),.4,1.35)
        # só dois tons, em áreas cheias: marrom no corpo; caramelo claro no focinho, no peito e nas patas
        cara=s.osso('cabeca')&(s.z>(.12 if n=='peao' else .36));peito=s.osso('peito','bracoE','bracoD')*sm(s.y,.475,.485) if n=='peao' else s.osso('pescoco','peito');pt=sm(s.z,.085,.095) if n=='peao' else sm(-s.y,-.30,-.29)
        pata=~s.ped&~s.osso('rabo1','rabo2','rabo3','rabo4','quadril')&(s.y<.30)&(s.z>.02) if n=='peao' else s.osso('maoE','maoD','peE','peD','dedoE','dedoD')&(s.y<.055)
        claro=np.maximum.reduce([cara*(sm(s.z,.155,.165) if n=='peao' else sm(s.z,.385,.395)),peito*pt,pata*1.])[...,None]
        cor=hx('#7E4220')*(1-claro)+hx('#CC8E58')*claro;cor=cor*(.94+.12*fio)[...,None]*(1+(L-1)*.8)[...,None];a=np.where(pele[...,None],cor,s.a)
        lingua=~s.ped&(np.abs(s.x)<.06)&(s.z>(.16 if n=='peao' else .33))&(s.y>(.70 if n=='peao' else .40))&(s.y<(.80 if n=='peao' else .52))&(s.V>90)&(s.a[...,2]>.58*s.a[...,1]);a=s.cor(a,lingua,VERM,forca=.6)
        a=s.cor(a,c,VERM,forca=.7);s.salva(pedestal(s,a),'-vermelho')
    # ---- motoboy
    s=Peca('cavalo');ver=((s.H<20)|(s.H>238))&(s.S>120)&(s.V>70);corpo=~s.ped;v=ver&corpo&~s.am;bag=s.osso('mochila')
    fx=bag&v&(s.y>.655)&(s.y<.70) # faixa refletiva da bag
    a=s.cor(s.a,v,'#FFCB00',forca=.75,lim=(.45,1.12))
    cap=s.osso('cabeca')&v&(np.abs(s.x)<.022)
    a=s.cor(a,s.ped&~s.am,'#C24E2C',forca=.8);s.salva(a,'')
    b=s.cor(s.a,v,'#E8102A',forca=.8);b=s.cor(b,fx,CREME,forca=.3);b=s.cor(b,cap,CREME,forca=.3);b=s.cor(b,corpo&s.am,CREME,forca=.6);s.salva(pedestal(s,b),'-vermelho')
    # ---- torre: tampa e cintas do filtro
    s=Peca('torre');tampa=s.osso('tampa');cinta=s.osso('baixo','cima')&((s.H<6)|(s.H>245))&(s.S>190)&(s.V>120)
    a=s.cor(s.a,tampa,AMA,forca=.8);a=s.cor(a,cinta,AMA,forca=.5);s.salva(a,'')
    b=s.cor(s.a,tampa,VERM,forca=.8);b=s.cor(b,cinta,VERM,forca=.5);s.salva(pedestal(s,b),'-vermelho')
    # ---- bispo: borda do vaso e bandeirinhas pintadas em volta
    s=Peca('bispo');barro=s.osso('vaso')&((s.H<22)|(s.H>245))&(s.S>110);borda=barro&(s.y>.40);r=np.hypot(s.x,s.z)
    k=(np.arctan2(s.x,s.z)/(2*np.pi)*7)%1;u=np.abs(k-.5)*2;alt=(.385-s.y)/.115 # 0 no alto, 1 na ponta
    band=barro&(r>.10)&(u<.94)&(alt>0)&(alt<1.05-.34*(1-u/.94));cord=barro&(r>.10)&(s.y>.375)&(s.y<.402)
    for c,t in((AMA,''),(VERM,'-vermelho')):
        a=s.cor(s.a,borda,c,forca=.7);dentro=barro&(r>.10)&(u<.70)&(alt>.10)&(alt<.80-.34*(1-u/.94))
        a=s.cor(a,band|cord,CREME,forca=.5);a=s.cor(a,dentro,c,forca=.5);s.salva(a if not t else pedestal(s,a),t)
    # ---- rainha: a pele fica; coleira e pedestal na cor do time (a gola de bandeirinhas é malha, em src/enfeites.js)
    for n in('rainha','corrida'):
        s=Peca(n);q=s.em('onca','corredora')&s.am&(s.S>200)&(s.osso('cabeca','pescoco') if n=='corrida' else s.osso('cabeca'))
        q&=(np.abs(s.y-.725)<.03) if n=='rainha' else True;a=s.cor(s.a,q,VERM,forca=.7);s.salva(pedestal(s,a,.11),'-vermelho')
    # ---- rei: Amarelo é a arara-azul com pontas amarelas; Vermelho é a arara-vermelha, com verde e azul nas asas
    s=Peca('rei');A=s.em('arara');pena=A&(s.H>125)&(s.H<190)&(s.S>70)&(s.V>45);asa=s.osso('fechadaE','fechadaD');rabo=s.osso('rabo1','rabo2','rabo3')
    n_=ruido(s.p,(60,14,60))*.03 # borda da cor irregular, como pena
    ab=np.maximum(np.where(s.x>-.03,s.x+.02,-s.x-.05),0) # distância do corpo na asa aberta
    aberta=s.osso('ombroE','punhoE','pontaE','ombroD','punhoD','pontaD')
    ponta=np.maximum.reduce([asa*sm(-(s.y+n_),-.57,-.55),rabo*sm(-(s.y+n_),-.29,-.27),aberta*sm(ab+n_,.40,.42)])*pena
    a=s.cor(s.a,ponta,AMA,forca=.8);s.salva(a,'')
    b=s.cor(s.a,pena,'#D8182B',forca=.95)
    g=np.maximum(asa*sm(-(s.y+n_),-.665,-.645),aberta*sm(ab+n_,.20,.22))*pena;az=np.maximum.reduce([asa*sm(-(s.y+n_),-.60,-.58),aberta*sm(ab+n_,.31,.33),rabo*sm(-(s.y+n_),-.27,-.25)])*pena
    b=s.cor(b,g,'#1E9A54',forca=.9);b=s.cor(b,az,'#1C57BE',forca=.9);b=s.cor(b,A&s.am,CREME,forca=.5);s.salva(pedestal(s,b,.125),'-vermelho')
pinta()
