"""Vues de l'animation des caractéristiques : pour chaque photo, le crayon (-c), la photo détourée (-p) et les zones à colorier (-z)."""
import sys;sys.path.insert(0,'/home/user/w/an')
import cv2,numpy as np,json,os
from PIL import Image
from crayon import *
from concurrent.futures import ProcessPoolExecutor
cv2.setNumThreads(1)
S='/home/user/w/s/ap/';O='/home/user/w/an/out/'
TILE=420
def poly(P,w,h):
    m=np.zeros((h,w),np.uint8);P=P if isinstance(P[0][0],(tuple,list)) else [P]
    for q in P:cv2.fillPoly(m,[np.array([(x*w,y*h) for x,y in q],np.int32)],1)
    return m
def hue(a,r,o=5,c=15):
    H=cv2.cvtColor(a,cv2.COLOR_RGB2HSV);x,y,s,v=r;m=((H[...,0]>=x)&(H[...,0]<=y)) if x<y else ((H[...,0]>=x)|(H[...,0]<=y))
    m=(m&(H[...,1]>s)&(H[...,2]>v)).astype(np.uint8);return cv2.morphologyEx(cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((o,o))),cv2.MORPH_CLOSE,np.ones((c,c)))
def grab(a,P,it=5,marge=.022):
    """détourage : intérieur du contour grossier = sujet probable, tout ce qui est loin = fond"""
    H,W=a.shape[:2];w=480;h=round(H*w/W);s=cv2.resize((a*255).astype(np.uint8),(w,h),interpolation=cv2.INTER_AREA);p=poly(P,w,h);k=max(3,int(marge*w*2)|1)
    pad=cv2.copyMakeBorder(p,k,k,k,k,cv2.BORDER_REPLICATE);ker=np.ones((k,k),np.uint8);d=cv2.dilate(pad,ker)[k:-k,k:-k];e=cv2.erode(pad,np.ones((k*2+1,)*2,np.uint8))[k:-k,k:-k]
    m=np.where(e>0,1,np.where(p>0,3,np.where(d>0,2,0))).astype(np.uint8);b=np.zeros((1,65));f=np.zeros((1,65));cv2.grabCut(s[...,::-1].copy(),m,None,b,f,it,cv2.GC_INIT_WITH_MASK)
    r=((m==1)|(m==3)).astype(np.uint8);r=cv2.morphologyEx(r,cv2.MORPH_OPEN,np.ones((3,3)));n,l,st,_=cv2.connectedComponentsWithStats(r);r=np.isin(l,[i for i in range(1,n) if st[i,4]>.004*w*h]).astype(np.float32)
    r=cv2.resize(r,(W,H),interpolation=cv2.INTER_CUBIC);return sm(cv2.GaussianBlur(r,(0,0),W/w*.9),.42,.62)
def clair(a,g):
    l=cv2.cvtColor((a*255).astype('uint8'),cv2.COLOR_RGB2LAB);l[...,0]=cv2.createCLAHE(2.5,(6,6)).apply(l[...,0]);return np.clip((cv2.cvtColor(l,cv2.COLOR_LAB2RGB).astype(np.float32)/255)**g,0,1)
def vue(v):
    n,o=v;i=Image.open(os.path.join(S,o['src'])).convert('RGBA');q=Image.new('RGBA',i.size,(255,)*4);al0=np.asarray(i)[...,3].astype(np.float32)/255;q.alpha_composite(i);i=q.convert('RGB');B=o.get('box')
    if B:bx=(int(B[0]*i.width),int(B[1]*i.height),int(B[2]*i.width),int(B[3]*i.height));i=i.crop(bx);al0=al0[bx[1]:bx[3],bx[0]:bx[2]]
    W=o.get('W',1200);h=round(W*i.height/i.width);a=np.asarray(i.resize((W,h),Image.LANCZOS)).astype(np.float32)/255;y,x=np.mgrid[0:h,0:W].astype(np.float32);y/=h;x/=W
    if 'alpha' in o:
        M=np.asarray(Image.open(S+o['alpha']).convert('RGBA').resize((W,h),Image.LANCZOS))[...,3].astype(np.float32)/255;M=sm(M,.35,.75)
    elif o.get('plein'):M=poly(o['sujet'],W,h).astype(np.float32);M=cv2.GaussianBlur(M,(0,0),2)
    elif 'sujet' in o:M=grab(a,o['sujet'],marge=o.get('marge',.022))
    else:M=sm(cv2.resize(al0,(W,h)),.3,.8)
    for q in o.get('oter',[]):M=M*(1-cv2.GaussianBlur(poly(q,W,h).astype(np.float32),(0,0),1.2))
    # bords de la photo coupés : ils se fondent
    F=np.ones((h,W),np.float32);f=o.get('fondu',{})
    nz=noise(h,W,130,5)*.02
    for c,d in f.items():
        t={'g':x,'d':1-x,'h':y,'b':1-y}[c]+nz;F*=sm(t,0,d)
    b=clair(a,o.get('g',.8));bg=o.get('bg',0);im=b*M[...,None]+(1-M[...,None]) if bg==0 else b
    p=draw(im,M if M.min()<.5 else None,bg=bg if M.min()<.5 else 1,step=o.get('step',8.5)*W/1200,sig=1.6*W/1200,tone_hi=o.get('hi',.8),line=o.get('line',1.))
    if bg:p*=np.maximum(fade(h,W,*o.get('c',(.5,.5,.6,.58)),5,.45),M)
    p*=F;c=compose(p);Image.fromarray(c).save(O+n+'-c.webp',quality=70,alpha_quality=66,method=6)
    al=M
    Image.fromarray(np.dstack([a*255,al*255]).clip(0,255).astype(np.uint8)).save(O+n+'-p.webp',quality=78,alpha_quality=80,method=6)
    T=[];th=round(TILE*h/W)
    for z in o['zones']:
        if z=='tout':k=np.ones((h,W),np.float32)
        elif 'image' in z:k=np.asarray(Image.open(z['image']).convert('L').resize((W,h))).astype(np.float32)/255
        else:
            k=poly(z['p'],W,h).astype(np.float32) if 'p' in z else np.ones((h,W),np.float32)
            if 'h' in z:k*=hue(a,z['h'],c=z.get('c',15))
            if 'sans' in z:k*=1-hue(a,z['sans'])
            if 'moins' in z:k*=1-poly(z['moins'],W,h)
            k=cv2.GaussianBlur(k,(0,0),W*z.get('flou',.012))
        # au bord fondu, la couleur s'arrête avant le crayon
        k=k*sm(F,.35,.95) if f else k
        T.append(cv2.resize(k,(TILE,th),interpolation=cv2.INTER_AREA))
    Image.fromarray((np.hstack(T)*255).clip(0,255).astype(np.uint8)).convert('RGB').save(O+n+'-z.webp',quality=70,method=6)
    return n,dict(w=W,h=h,n=len(T)),[os.path.getsize(O+n+s+'.webp')//1024 for s in('-c','-p','-z')]
SKIN=(0,32,.28,.25)
V={
'bd-sac':dict(src='bd/assets/bd-global.webp',W=1300,marge=.03,sujet=[(.33,.12),(.42,.075),(.55,.075),(.65,.12),(.69,.17),(.74,.21),(.74,.31),(.78,.36),(.82,.46),(.77,.5),(.77,.58),(.78,.7),(.9,.68),(1,.66),(1,.72),(.88,.77),(.74,.8),(.73,.89),(.72,.99),(.69,.98),(.66,.92),(.5,.955),(.35,.95),(.24,.93),(.21,.8),(.02,.79),(0,.7),(.19,.7),(.2,.6),(.17,.58),(.18,.47),(.21,.42),(.17,.41),(.17,.34),(.22,.3),(.22,.23),(.1,.28),(.3,.2)],
  zones=[dict(p=[[(.3,.2),(.33,.12),(.42,.07),(.55,.07),(.65,.12),(.685,.19),(.665,.27),(.62,.315),(.45,.315),(.35,.3),(.31,.25)]]),
         dict(p=[[(.33,.49),(.42,.47),(.43,.36),(.5,.35),(.6,.38),(.61,.47),(.615,.7),(.6,.86),(.5,.86),(.44,.81),(.41,.72),(.41,.64),(.33,.6)],[(.65,.24),(.68,.16),(.75,.2),(.725,.3),(.725,.5),(.71,.7),(.64,.85),(.74,.88),(.72,.92),(.55,.92),(.56,.86),(.64,.66),(.655,.48)],[(.3,.2),(.33,.12),(.42,.07),(.55,.07),(.65,.12),(.685,.19),(.665,.27),(.62,.315),(.45,.315),(.35,.3),(.31,.25)]],flou=.008),
         dict(p=[[(.17,.72),(.44,.75),(.44,.81),(.17,.78)],[(.16,.33),(.34,.35),(.34,.4),(.17,.43)],[(.71,.33),(.82,.42),(.82,.49),(.75,.49),(.7,.4)],[(.6,.69),(.74,.67),(.77,.77),(.73,.83),(.74,1),(.69,1),(.68,.83),(.69,.735),(.6,.75)],[(.4,.45),(.62,.44),(.72,.5),(.74,.58),(.7,.6),(.62,.5),(.41,.5)]],flou=.01),'tout']),
'bd-zip':dict(src='bd/assets/zip-bag.webp',W=616,fondu=dict(d=.14),hi=.9,g=1.1,
  zones=[dict(p=[(.02,.23),(.1,.1),(.5,0),(.8,0),(.88,.09),(.72,.105),(.58,.15),(.48,.2),(.44,.27),(.43,.345),(.345,.345),(.36,.26),(.38,.225),(.1,.24)],flou=.02),'tout']),
'or-veste':dict(src='or/assets/or-face.webp',oter=[[(.735,.36),(.752,.43),(.80,.462),(.806,.462),(.80,.5),(.77,.513),(.74,.51),(.70,.45)]],W=1300,fondu=dict(b=.12),sujet=[(.33,.15),(.45,.12),(.57,.2),(.58,.3),(.56,.38),(.68,.4),(.75,.47),(.78,.46),(.73,.39),(.8,.365),(.88,.39),(.91,.5),(.84,.63),(.74,.63),(.66,.57),(.7,.88),(.72,1),(.25,1),(.27,.85),(.29,.7),(.17,.72),(.1,.66),(.12,.58),(.2,.46),(.3,.4),(.31,.33),(.33,.28)],
  zones=[dict(p=[(.3,.32),(.56,.32),(.58,.37),(.7,.4),(.77,.5),(.88,.44),(.93,.5),(.85,.64),(.72,.64),(.67,.58),(.71,.92),(.5,.95),(.26,.92),(.28,.72),(.1,.72),(.1,.58),(.2,.44)],h=(45,92,.3,.1),c=31,flou=.004),dict(p=[(.43,.36),(.49,.36),(.505,.94),(.45,.94)],flou=.008),dict(p=[(.47,.45),(.62,.45),(.62,.65),(.47,.65)],flou=.014),'tout']),
'or-capuche':dict(src='or/assets/or-capuche.webp',W=1200,fondu=dict(b=.16,g=.08,d=.08),sujet=[(.2,.12),(.26,.05),(.44,0),(.56,.03),(.68,.2),(.68,.35),(.7,.44),(.9,.47),(1,.5),(1,1),(0,1),(0,.7),(.2,.55),(.4,.5),(.27,.46),(.19,.36)],
  zones=[dict(p=[(.17,.37),(.18,.13),(.25,.04),(.44,-.02),(.58,.02),(.69,.19),(.7,.33),(.72,.46),(.56,.53),(.4,.5),(.27,.48)],sans=SKIN,flou=.005),dict(p=[(.4,.45),(.55,.5),(.55,.64),(.48,.72),(.4,.72),(.5,.58),(.42,.48)],flou=.01),'tout']),
'or-membrane':dict(src='or/assets/membrane-or.webp',W=1000,plein=1,fondu=dict(g=.2,d=.1,h=.14,b=.18),sujet=[(0,0),(.705,0),(.755,.1),(.79,.15),(.84,.19),(.9,.32),(.965,.47),(1,.49),(1,.68),(.84,.6),(.77,.58),(.8,.8),(.86,1),(0,1)],zones=['tout']),
'or-poignet':dict(src='or/assets/or-poignet.webp',W=1200,box=(0,.12,1,1),fondu=dict(g=.14,b=.14,d=.12),sujet=[(0,.52),(.19,.44),(.34,.34),(.5,.28),(.55,.235),(.7,.16),(.88,.08),(.92,.11),(.87,.18),(1,.17),(1,.88),(.86,.8),(.73,.81),(.68,.69),(.65,.55),(.58,.53),(.56,.56),(.25,.84),(.12,1),(0,1)],
  zones=[dict(p=[(-.1,.5),(.18,.41),(.33,.32),(.5,.27),(.54,.35),(.6,.5),(.59,.57),(.53,.57),(.27,.85),(.12,1.1),(-.1,1.1)],sans=SKIN,flou=.006),'tout']),
'or-poche':dict(src='or/assets/deux-vestes.webp',W=1000,box=(0,.27,.5,.92),fondu=dict(g=.16,b=.2),sujet=[(.24,.22),(.48,.1),(.68,.06),(.86,.12),(.96,.26),(.93,.4),(.78,.57),(.62,.62),(.5,.63),(.51,.72),(.48,.9),(.42,.9),(.44,.68),(.34,.77),(.06,1.08),(0,1.1),(0,.55),(.12,.26),(.18,.21)],
  zones=[dict(p=[(.18,.21),(.45,.08),(.68,.04),(.9,.1),(1,.28),(.95,.45),(.8,.6),(.55,.63),(.55,.92),(.38,.92),(.42,.63),(.18,.56),(.2,.4)],sans=SKIN,flou=.006),'tout']),
'f-profil':dict(src='force/assets/f-capuche-profil.webp',W=1100,bg=.42,g=.7,c=(.5,.55,.56,.56),fondu=dict(g=.05,d=.05,b=.1,h=.05),sujet=[(.28,.2),(.37,.16),(.46,.13),(.55,.15),(.575,.22),(.55,.34),(.63,.34),(.74,.39),(.785,.5),(.78,.65),(.6,.72),(.58,.82),(.53,1),(.31,1),(.32,.85),(.25,.8),(.33,.68),(.33,.55),(0,.55),(0,.47),(.33,.44),(.38,.35),(.33,.27),(.34,.22)],
  zones=[dict(p=[[(-.1,.47),(.2,.45),(.34,.435),(.42,.4),(.5,.375),(.58,.4),(.6,.45),(.585,.53),(.565,.6),(.545,.65),(.47,.57),(.455,.52),(.34,.535),(.17,.555),(-.1,.55)],[(.33,.56),(.36,.55),(.42,.6),(.55,.66),(.54,.675),(.33,.69)],[(.34,.72),(.4,.7),(.5,.755),(.575,.72),(.575,.825),(.33,.835)]],flou=.004),
         dict(p=[(.4,.14),(.47,.13),(.535,.145),(.575,.2),(.57,.27),(.55,.33),(.555,.36),(.5,.38),(.41,.395),(.395,.35),(.435,.31),(.445,.25),(.435,.215),(.39,.18)],flou=.004),
         dict(p=[(.38,.43),(.48,.37),(.57,.385),(.61,.44),(.58,.5),(.46,.48)],flou=.012),'tout']),
'f-pouces':dict(src='force/assets/f-pouces.webp',W=1200,fondu=dict(g=.14,b=.1),sujet=[[(0,.49),(.2,.34),(.33,.25),(.47,.115),(.52,.18),(.6,.265),(.67,.28),(.69,.32),(.71,.37),(.65,.42),(.7,.5),(.56,.55),(.45,.59),(.3,.7),(.1,.9),(.03,1),(0,1)],[(.47,.12),(.55,.07),(.8,.07),(.93,.2),(.94,.24),(.88,.3),(.78,.28),(.76,.34),(.72,.33),(.9,.31),(.97,.34),(.85,.46),(.7,.5),(.6,.4),(.5,.2)]],
  zones=[dict(p=[(-.1,.55),(0,.47),(.2,.32),(.33,.23),(.47,.105),(.53,.18),(.6,.26),(.67,.27),(.7,.32),(.72,.37),(.655,.42),(.71,.505),(.56,.56),(.45,.61),(.3,.72),(.1,.92),(0,1.1),(-.1,1.1)],flou=.004),'tout']),
'm-veste':dict(src='mythic/assets/hero.webp',alpha='mythic/assets/hero-fg.webp',W=1170,g=.95,hi=.9,fondu=dict(b=.14),
  zones=[dict(p=[[(.22,.31),(.33,.21),(.42,.19),(.42,.27),(.3,.33)],[(.7,.24),(.8,.28),(.82,.36),(.7,.31)],[(.26,.63),(.36,.59),(.41,.655),(.33,.71)],[(.75,.62),(.92,.65),(.88,.73),(.77,.67)],[(.36,.45),(.425,.5),(.45,.68),(.405,.67),(.38,.55)],[(.705,.5),(.755,.5),(.755,.74),(.7,.74)],[(.4,.2),(.46,.15),(.54,.2),(.62,.25),(.68,.215),(.69,.25),(.6,.275),(.48,.24)]],sans=SKIN,flou=.009),
         dict(p=[(.46,.68),(.55,.68),(.73,.74),(.79,.78),(.6,.8),(.48,.77)],sans=(0,34,.3,.25),flou=.008),
         dict(p=[(.4,.14),(.7,.2),(.84,.3),(.95,.6),(.9,.75),(.78,.68),(.76,.8),(.5,.8),(.4,.68),(.3,.72),(.1,.6),(.1,.45),(.25,.25)],sans=SKIN,flou=.004),'tout']),
'm-caissons':dict(src='mythic/assets/m-caissons.webp',W=1100,g=.9,hi=.9,fondu=dict(g=.05,d=.14,b=.12,h=.12),sujet=[(0,.1),(.3,0),(1,0),(1,.5),(.85,.42),(.82,.6),(.85,.85),(.89,1),(.06,1),(.05,.9),(.02,.65),(.06,.47),(0,.48)],
  zones=[dict(p=[(.1,.14),(.3,.04),(.55,.07),(.7,.3),(.84,.42),(.81,.6),(.86,1.1),(0,1.1),(0,.6),(.09,.4)],sans=SKIN,flou=.02),dict(p=[(.44,.11),(.63,.11),(.63,.25),(.44,.25)],flou=.03),'tout']),
'm-capuche':dict(src='mythic/assets/m-capuche.webp',oter=[[(.885,.42),(1.1,.38),(1.1,.545),(.93,.545),(.865,.50)],[(.222,.5),(.3,.45),(.37,.48),(.43,.575),(.30,.62),(.215,.66)]],W=1200,g=.9,hi=.9,box=(0,.06,1,1),fondu=dict(g=.08,d=.08,b=.16),sujet=[(.32,.32),(.35,.2),(.46,.1),(.67,.07),(.77,.14),(.82,.22),(.85,.14),(.95,.1),(1,.12),(1,1),(.27,1),(.25,.85),(0,.88),(0,.6),(.1,.53),(.08,.4),(.1,.3),(.2,.3)],
  zones=[dict(p=[[(.3,.36),(.31,.24),(.42,.12),(.55,.07),(.68,.06),(.78,.14),(.83,.24),(.81,.29),(.63,.315),(.45,.325),(.25,.38)],[(.33,.44),(.47,.54),(.6,.54),(.75,.46),(.84,.38),(.89,.47),(.9,.58),(.8,.66),(.6,.68),(.42,.6)]],sans=SKIN,flou=.006),'tout']),
'u-matelas':dict(src='ultra/assets/r-salon.webp',W=1000,g=.62,hi=.72,sujet=[(.28,.06),(.33,.03),(.55,.025),(.66,.045),(.7,.07),(.72,.2),(.728,.5),(.705,.9),(.66,.948),(.3,.948),(.265,.9),(.25,.6),(.255,.3),(.27,.1)],
  zones=[dict(p=[(.2,.36),(.8,.36),(.8,.64),(.2,.64)],flou=.05),'tout']),
'u-coupe':dict(src='/home/user/w/an/coupe.png',W=1600,g=.85,hi=.8,step=8,zones=[dict(image='/home/user/w/an/coupe-films.png',flou=.001),'tout']),
'u-valve':dict(src='ultra/assets/r-valve-ouverte.webp',W=1300,g=.75,hi=.75,plein=1,fondu=dict(g=.16,d=.06,h=.14,b=.18),sujet=[(0,0),(.82,0),(.835,.15),(.81,.35),(.8,.55),(.76,.66),(.765,.8),(.72,1),(0,1)],
  zones=[dict(p=[(.11,.32),(.15,.245),(.22,.24),(.25,.205),(.33,.205),(.375,.26),(.385,.3),(.5,.365),(.57,.34),(.65,.39),(.735,.48),(.705,.62),(.63,.61),(.56,.64),(.48,.58),(.445,.49),(.36,.44),(.3,.455),(.24,.42),(.21,.36)],flou=.006),'tout']),
}
if __name__=='__main__':
    q=sys.argv[1:];L=[(k,o) for k,o in V.items() if not q or any(a in k for a in q)]
    f=O+'vues.json';J=json.load(open(f)) if os.path.exists(f) else {}
    with ProcessPoolExecutor(4) as e:
        for n,d,s in e.map(vue,L):J[n]=d;print(n,d,s)
    json.dump(J,open(f,'w'))
