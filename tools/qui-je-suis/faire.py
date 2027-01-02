"""Touches au crayon de la page « Qui je suis », toutes tirées des photos de Malik déjà sur la page."""
import sys;sys.path.insert(0,'/home/user/w/cq')
from r1 import *
import os
O='/home/user/w/cq/out/';os.makedirs(O,exist_ok=True)
def rgba(p,ink=(42,35,28)):return Image.fromarray(compose(p,ink=ink))
def sauver(im,n,ws):
    for w,s in ws:
        j=im.resize((w,round(im.height*w/im.width)),Image.LANCZOS) if w!=im.width else im
        j.save(O+n+s+'.webp',quality=70,alpha_quality=(60 if 'bivouac' in n else 80),method=6);print(n+s,j.size,os.path.getsize(O+n+s+'.webp')//1024,'Ko')
def grid(h,w):
    y,x=np.mgrid[0:h,0:w].astype(np.float32);return y/h,x/w
def hero(src,out,W,ws,sd):
    a=L(src,W);h=a.shape[0];sky=ciel(a,sd(h,W));sky=(cv2.morphologyEx(sky,cv2.MORPH_CLOSE,np.ones((9,9)))>.5).astype(np.float32)
    # crête relevée à la main sur la photo (px de la photo 1599 ; le cadrage téléphone est décalé)
    P=np.array([(0,112),(20,110),(36,136),(54,160),(80,184),(100,210),(125,238),(140,258),(155,284),(170,311),(190,328),(214,348),(232,362),(252,374),(264,388),(282,406),(302,424),(322,438),(342,452),(362,468),(386,478),(410,486),(430,491),(452,487),(468,490),(482,496),(490,484),(500,480),(512,472),(520,464),(529,453),(540,464),(548,456),(560,452),(572,462),(584,464),(596,452),(607,448),(616,452),(628,470),(640,482),(650,492),(664,496),(680,506),(696,514),(712,518),(722,508),(732,500),(752,497),(768,508),(786,516),(800,506),(808,502),(820,512),(834,518),(842,506),(864,499),(882,508),(906,524),(930,548)],np.float32)
    if W<1000:P[:,0]=P[:,0]*.989-34
    top=np.interp(np.arange(W),P[:,0],P[:,1]);sky=(np.arange(h)[:,None]<top[None]).astype(np.float32);fin=1-sm(np.arange(W)/W,*((.44,.55) if W>1000 else (1.2,1.3)))[None]
    c=contour(sky,1.2,2.1*W/2000+.5,31);near=sm(cv2.GaussianBlur(sky,(0,0),W/33),.02,.5)*(1-sky)
    # la casquette et la veste restent intactes : pas de trait sur le rouge ni l'orange
    hsv=cv2.cvtColor(a,cv2.COLOR_RGB2HSV);chaud=(((hsv[...,0]<35)|(hsv[...,0]>345))&(hsv[...,1]>.6)).astype(np.uint8);chaud=cv2.morphologyEx(chaud,cv2.MORPH_OPEN,np.ones((9,9)));chaud=cv2.GaussianBlur(cv2.dilate(chaud,np.ones((25,25))).astype(np.float32),(0,0),6)
    f=hatch(h,W,-.95,20*W/2000,17,4.);c=np.maximum(c*.9,sm(f,.78,.95)*near*.30*sm(noise(h,W,150,3),-.4,.8))*(1-chaud)*fin
    e=3;b=np.zeros((h,W),np.float32);b[:,e:-e]=1;c*=b
    o=a*255*(1-c[...,None])+np.array([252,246,236],np.float32)*c[...,None];im=Image.fromarray(o.clip(0,255).astype(np.uint8))
    sauver(im,out,ws)
def ecrins():
    a=L('thabor',2800,(0,190,1400,350));h,W=a.shape[:2];sky=ciel(a,(3,W//2))
    hsv=cv2.cvtColor(a,cv2.COLOR_RGB2HSV);v=hsv[...,2];y,x=grid(h,W)
    # nuages au-dessus des cimes : ciel aussi. Crête relevée à la main sur la photo (px de la vue 1400)
    P=[(0,92),(40,90),(75,97),(110,95),(150,90),(190,88),(215,98),(240,82),(262,80),(290,72),(310,66),(345,58),(360,78),(380,75),(405,72),(425,82),(450,76),(480,68),(500,66),(520,98),(545,106),(560,92),(590,80),(612,78),(640,72),(650,52),(665,47),(685,55),(705,58),(722,76),(745,82),(775,76),(800,88),(822,102),(850,90),(880,86),(905,92),(930,110),(960,104),(985,102),(1010,106),(1040,100),(1062,92),(1078,80),(1098,73),(1118,76),(1135,90),(1160,110),(1190,100),(1220,90),(1250,84),(1275,88),(1305,70),(1330,58),(1350,53),(1368,62),(1390,64),(1400,64)]
    M=np.zeros((h,W),np.uint8);cv2.fillPoly(M,[np.array([(0,h)]+[(2*px,2*py) for px,py in P]+[(W,h)],np.int32)],1);M=(cv2.GaussianBlur(M.astype(np.float32),(0,0),2)>.5).astype(np.float32)
    bleu=((a.mean(2)<.70)|(y>.62)).astype(np.float32)
    g=cv2.createCLAHE(2.5,(4,16)).apply((a.mean(2)*255).astype(np.uint8)).astype(np.float32)/255
    p=draw(np.repeat(g[...,None],3,2),M,bg=0,step=9,sig=1.7,tone_hi=.62,contour=False);p=np.maximum(p,contour(M,2.2,1.9,31)*.95)
    k=(1-sm(y+noise(h,W,160,5)*.03,.50,.84))*sm(x,0,.07)*(1-sm(x,.93,1));sauver(rgba(p*k),'croquis-ecrins',[(2400,''),(1200,'-1200')])
def bivouac():
    i=Image.open('/home/user/w/s/ap/site/assets/anterne.webp').convert('RGB').resize((1700,1275),Image.LANCZOS);a=np.asarray(i).astype(np.float32)/255;h,W=a.shape[:2];y,x=grid(h,W)
    ok=((a.min(2)>.78)&(y<.36)).astype(np.uint8);n,l=cv2.connectedComponents(ok);sky=(l==l[6,W-60]).astype(np.uint8);sky=cv2.GaussianBlur(cv2.morphologyEx(sky,cv2.MORPH_CLOSE,np.ones((15,15))).astype(np.float32),(0,0),1.5)
    lab=cv2.createCLAHE(3.,(6,5)).apply((a.mean(2)*255).astype(np.uint8)).astype(np.float32)/255
    T=np.zeros((h,W),np.uint8);P=np.array([(366,461),(470,540),(655,667),(530,712),(405,752),(62,779),(105,690),(200,606)])*W/1100;cv2.fillPoly(T,[P.astype(np.int32)],1);t=cv2.GaussianBlur(T.astype(np.float32),(0,0),1.5)
    eau=((y>.455)&(y<.62)).astype(np.float32)
    g=np.clip(lab*.55+.45*a.mean(2)+.16,0,1);g=g*(1-t)+t*np.clip(.62+(a.mean(2)-.42)*1.6,0,1);falaise=cv2.GaussianBlur(((y<.41)&(a[...,2]>a[...,1]*1.02)).astype(np.float32),(0,0),9);g=g-.13*falaise*(1-t);g=g*(1-sky)+sky
    p=draw(np.repeat(g[...,None],3,2),None,bg=1,step=9,sig=1.7,tone_hi=.70)*(1-.97*sky);p=np.maximum(p*(1-.45*sm(y,.66,.9)*(1-t)),np.maximum(contour(t,1.8,2.,31),contour(sky,1.8,1.8,41)))
    k=fade(h,W,.47,.53,.56,.52,soft=.38);k=np.maximum(k,cv2.GaussianBlur(cv2.dilate(T,np.ones((41,41))).astype(np.float32),(0,0),14))*sm(x,0,.05)*(1-sm(x,.93,1))*(1-sm(y,.95,1))
    sauver(rgba_w(p*k,t*.72),'croquis-bivouac',[(1300,''),(800,'-800')])
def rgba_w(p,w):return Image.fromarray(compose(p,w))
def glacier():
    a=L('glacier',1100);h,W=a.shape[:2];g=np.clip(a.mean(2)*1.1,0,1);g3=np.repeat(g[...,None],3,2)
    p=np.maximum(draw(g3,None,bg=1,step=9,sig=1.6,tone_hi=.02),.55*draw(g3,None,bg=1,step=9,sig=1.6,tone_hi=.78,line=0))
    y,x=grid(h,W);k=sm(x,0,.05)*(1-sm(x+noise(h,W,120,5)*.03,.80,1))*sm(y,.10,.2)*(1-sm(y+noise(h,W,120,6)*.03,.78,.95))
    im=rgba(p*k,ink=(238,229,215)).crop((0,round(.10*h),W,round(.96*h)));sauver(im,'craie-glacier',[(900,''),(600,'-600')])
def sacs():
    W=1200;i=Image.open(A+'deux-sacs.webp').convert('RGB');a=np.asarray(i).astype(np.float32)/255;h,w=a.shape[:2];bg=np.median(a[:40].reshape(-1,3),0)
    M=(np.abs(a-bg).max(2)>.05).astype(np.uint8);M=cv2.morphologyEx(cv2.morphologyEx(M,cv2.MORPH_OPEN,np.ones((5,5))),cv2.MORPH_CLOSE,np.ones((31,31)));c,_=cv2.findContours(M,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);M=np.zeros((h,w),np.float32);cv2.drawContours(M,[q for q in c if cv2.contourArea(q)>.02*h*w],-1,1,-1)
    g=a.mean(2);g=np.clip((g*M+(1-M))**.55*1.05,0,1);p=draw(np.repeat(g[...,None],3,2),M,bg=0,step=8,sig=1.4,tone_hi=.80)
    y,x=grid(h,w);u=np.where(x<.5,(x-.235)+(y-.52)*.14,(x-.70)+(y-.60)*.14)+noise(h,w,150,5)*.012
    hh=hatch(h,w,-.95,14,33,3.);k=sm(u,-.06,.06);co=sm(hh,1-k*1.35-.1,1-k*1.35+.1)*(k>.001);co=np.maximum(co,sm(u,.03,.07));co=np.maximum(co,1-cv2.GaussianBlur(cv2.dilate(M,np.ones((9,9))),(0,0),2))
    d=compose(p).astype(np.float32);al=d[...,3:]/255;dess=d[...,:3]*al+bg*255*(1-al);o=a*255*co[...,None]+dess*(1-co[...,None]);sauver(Image.fromarray(o.clip(0,255).astype(np.uint8)),'croquis-deux-sacs',[(1000,'')])
if __name__=='__main__':
    SEUL=sys.argv[1:]
    from multiprocessing import Process
    J=[lambda:hero('hero-arete','carnet-arete',1599,[(1599,''),(960,'-960')],lambda h,w:(5,w//2)),lambda:hero('hero-arete-mobile','carnet-arete-mobile',Image.open(A+'hero-arete-mobile.webp').width,[(Image.open(A+'hero-arete-mobile.webp').width,'')],lambda h,w:(5,w//2)),ecrins,bivouac]
    P=[Process(target=j) for j in (J[:2] if SEUL else J)];[p.start() for p in P];[p.join() for p in P]
