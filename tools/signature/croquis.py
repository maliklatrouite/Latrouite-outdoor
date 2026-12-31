"""Croquis des tests matos, tirés des photos de Malik (rendu : crayon.py).
   python3 croquis.py [filtre]   ex. python3 croquis.py rab-mythic
   scene : la photo entière au crayon, bords fondus, lavis ocre sur le produit (masque par teinte).
   objet : produit détouré au crayon, fond transparent.
   bord  : la vraie photo, avec un seul côté laissé au crayon (craie=1 pour les bandes sombres)."""
import cv2,numpy as np,sys,os
from concurrent.futures import ProcessPoolExecutor
from PIL import Image
from crayon import *
cv2.setNumThreads(1)
R=os.path.abspath(os.path.join(os.path.dirname(__file__),'../..'))
def load(f,W,box=None):
    i=Image.open(f)
    al='A' in i.getbands(); i=i.convert('RGBA')
    if box: i=i.crop(tuple(int(v*(i.width if k%2==0 else i.height)) for k,v in enumerate(box)))
    i=i.resize((W,round(W*i.height/i.width)),Image.LANCZOS)
    return np.asarray(i).astype(np.float32)/255,al
def teinte(rgb,h):
    """h = (h0,h1,smin,vmin) en degrés : zone du produit à laver d'ocre"""
    H=cv2.cvtColor(rgb.astype(np.float32),cv2.COLOR_RGB2HSV);a,b,s,v=h
    m=((H[...,0]>=a)&(H[...,0]<=b)) if a<b else ((H[...,0]>=a)|(H[...,0]<=b))
    m=(m&(H[...,1]>s)&(H[...,2]>v)).astype(np.float32)
    m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((7,7)));m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((21,21)))
    n,l,st,_=cv2.connectedComponentsWithStats(m.astype(np.uint8));k=np.zeros_like(m)
    if n>1:
        mx=st[1:,4].max()
        for q in range(1,n):
            if st[q,4]>.12*mx:k[l==q]=1
    return k
def lavis(rgb,o,M=None):
    """zone à laver d'ocre : par teinte (h), ou par contour grossier (poly) sans la peau (sans) et limité aux tons clairs (clairs)"""
    hh,w=rgb.shape[:2];z=None
    if 'h' in o:z=teinte(rgb,o['h'])
    if 'poly' in o:
        z=np.zeros((hh,w),np.uint8);P=o['poly'] if isinstance(o['poly'][0],list) else [o['poly']];[cv2.fillPoly(z,[np.array([(x*w,y*hh) for x,y in q],np.int32)],1) for q in P];z=z.astype(np.float32)
        H=cv2.cvtColor(rgb.astype(np.float32),cv2.COLOR_RGB2HSV)
        if 'sans' in o:z*=1-teinte(rgb,o['sans'])
        if 'clairs' in o:
            k=((H[...,1]<.42)&(H[...,2]>o['clairs'])).astype(np.float32);z*=cv2.morphologyEx(cv2.morphologyEx(k,cv2.MORPH_CLOSE,np.ones((19,19))),cv2.MORPH_OPEN,np.ones((9,9)))
    if z is not None and M is not None:z=z*(M>.5)
    return z
def clair(rgb,g=1.0):
    lab=cv2.cvtColor((rgb*255).astype('uint8'),cv2.COLOR_RGB2LAB);lab[...,0]=cv2.createCLAHE(2.5,(6,6)).apply(lab[...,0])
    o=cv2.cvtColor(lab,cv2.COLOR_LAB2RGB).astype(np.float32)/255;return np.clip(o**g,0,1)
def save(a,out,W,small,q=74):
    s=Image.fromarray(a.clip(0,255).astype(np.uint8))
    for w,suf in ((W,''),(small,f'-{small}')):
        s.resize((w,round(s.height*w/s.width)),Image.LANCZOS).save(out+suf+'.webp',quality=q,alpha_quality=72,method=5)
def job(j):
    d,kind,src,out,o=j;A=f'{R}/carnet-{d}/assets/';W=o.get('W',1200)
    im,al=load(A+src+'.webp',W,o.get('box'));rgb=im[...,:3];a=im[...,3];h,w=a.shape
    if kind=='scene':
        b=clair(rgb,o.get('g',.8));M=np.zeros((h,w),np.float32)
        if 'fg' in o:M=load(A+o['fg']+'.webp',W,o.get('box'))[0][...,3]
        z=lavis(rgb,o,M if 'fg' in o else None)
        if z is not None and 'zone' in o:
            x0,y0,x1,y1=o['zone'];k=np.zeros_like(z);k[int(y0*h):int(y1*h),int(x0*w):int(x1*w)]=1;z*=k
        has='fg' in o
        p=draw(b,M if has else None,bg=o.get('bg',.6),step=o.get('step',8.5),sig=o.get('sig',1.6),contour=has,tone_hi=o.get('hi',.8),line=o.get('line',1))
        c=o.get('c',(.5,.5,.60,.58));F=fade(h,w,*c,5,o.get('soft',.45));p*=np.maximum(F,M*.0+F)
        e=np.minimum.reduce([sm(np.mgrid[0:h,0:w][0]/h,0,.07),sm(1-np.mgrid[0:h,0:w][0]/h,0,.07),sm(np.mgrid[0:h,0:w][1]/w,0,.05),sm(1-np.mgrid[0:h,0:w][1]/w,0,.05)]);p*=e
        r=compose(p,None if z is None else z*F*o.get('lavis',.85));save(r,A+out,min(W,1200),640)
    elif kind=='objet':
        rgb=rgb*a[...,None]+(1-a[...,None]);H=cv2.cvtColor(rgb,cv2.COLOR_RGB2HSV);v=rgb.max(2);g=rgb.mean(2)
        t=sm(H[...,1],.2,.45);g=g*(1-t)+(.35*g+.65*v)*t;g=np.clip(1-(1-g)*o.get('k',.85),0,1)
        M=(a>.5).astype(np.float32);p=draw(np.repeat(g[...,None],3,2),M,bg=0,step=o.get('step',8),sig=1.5,tone_hi=o.get('hi',.85))
        z=lavis(rgb,o,M)
        cr=o.get('craie')
        r=compose(p,None if z is None else z*.8,ink=(240,231,218) if cr else (42,35,28)).astype(np.float32)
        pa=r[...,3:]/255;pap=np.array([24,18,13] if cr else [253,252,249],np.float32);aa=pa+M[...,None]*(1-pa)
        r=np.dstack([(r[...,:3]*pa+pap*M[...,None]*(1-pa))/np.maximum(aa,1e-4),aa*255]);save(r,A+out,min(W,1000),640)
    elif kind=='bord':
        cr=o.get('craie');side=o.get('side','g');x0=o.get('x0',.24);pt=o.get('pt',.14)
        b=clair(rgb,o.get('g',.85))
        if cr:
            p=np.maximum(draw(b,None,step=9,sig=1.6,tone_hi=.02),.55*draw(np.clip(1.1-b*.9,0,1),None,step=9,line=0,contour=False,tone_hi=.7))
            r=compose(p,ink=(240,231,218)).astype(np.float32)
        else:r=compose(draw(b,None,step=8.5,sig=1.5,tone_hi=o.get('hi',.78))).astype(np.float32)
        y,x=np.mgrid[0:h,0:w].astype(np.float32);u=x/w if side=='g' else 1-x/w
        u=u-x0+(y/h-.5)*pt+noise(h,w,150,5)*.018
        hh=hatch(h,w,-.95,15,33,3.);kk=sm(u,-.13,.13);co=sm(hh,1-kk*1.35-.1,1-kk*1.35+.1)*(kk>.001);co=np.maximum(co,sm(u,.07,.14))
        r[...,3]*=(1-sm(u,.09,.17));S=Image.fromarray(r.clip(0,255).astype(np.uint8))
        S.alpha_composite(Image.fromarray(np.dstack([rgb*255,co*255]).clip(0,255).astype(np.uint8)))
        save(np.asarray(S),A+out,W,600,80)
    f=A+out+'.webp';return f'{d}/{out} {os.path.getsize(f)//1024}ko'
from jobs import J
if __name__=='__main__':
    q=sys.argv[1] if len(sys.argv)>1 else '';L=[j for j in J if q in f'{j[0]}/{j[3]}']
    with ProcessPoolExecutor(4) as e:
        for r in e.map(job,L):print(r)
