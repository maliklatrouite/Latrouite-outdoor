import cv2,numpy as np
rng=np.random.default_rng(7)
def noise(h,w,s,seed=0):
    r=np.random.default_rng(seed).standard_normal((max(2,int(h/s)+3),max(2,int(w/s)+3))).astype(np.float32)
    return cv2.resize(r,(w,h),interpolation=cv2.INTER_CUBIC)
def warp(a,amp,s,seed):
    h,w=a.shape[:2];y,x=np.mgrid[0:h,0:w].astype(np.float32)
    return cv2.remap(a,x+noise(h,w,s,seed)*amp,y+noise(h,w,s,seed+1)*amp,cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
def sm(a,lo,hi):
    t=np.clip((a-lo)/(hi-lo),0,1);return t*t*(3-2*t)
def lines(g,sig,tau=.98,eps=.0,phi=14):
    a=cv2.GaussianBlur(g,(0,0),sig);b=cv2.GaussianBlur(g,(0,0),sig*1.6);d=a-tau*b
    return np.where(d>eps,0,-np.tanh(phi*(d-eps)))
def hatch(h,w,ang,step,seed,wob=2.2):
    y,x=np.mgrid[0:h,0:w].astype(np.float32);c,s=np.cos(ang),np.sin(ang)
    u=x*c+y*s+noise(h,w,90,seed)*wob+noise(h,w,26,seed+3)*.5
    f=np.abs((u/step)%1-.5)*2
    return f                                     # 1 au centre du trait
def draw(rgb,mask=None,bg=.45,step=7.5,sig=1.5,ang=-.95,gam=1.0,line=1.0,contour=True,tone_hi=.80):
    """rgb 0..1, mask 0..1 (sujet) ; renvoie la densité de crayon 0..1"""
    h,w=rgb.shape[:2];g=cv2.cvtColor(rgb.astype(np.float32),cv2.COLOR_RGB2GRAY)
    g=cv2.bilateralFilter(g,9,.08,5);m=np.ones((h,w),np.float32) if mask is None else mask
    L=np.clip(lines(g,sig)*1.1,0,1)*.9+np.clip(lines(g,sig*2.1,.985),0,1)*.5
    L=L*(bg+(1-bg)*m);L=np.maximum(warp(L,1.1,28,11),.6*warp(L,2.0,40,21))
    if mask is not None and contour:
        e=np.abs(cv2.GaussianBlur((m>.5).astype(np.float32),(0,0),2.0)-.5);e=1-sm(e,.16,.42)
        L=np.maximum(L,np.maximum(.95*warp(e,1.4,45,31),.6*warp(e,3.2,60,41)))
    t=cv2.GaussianBlur(g,(0,0),2.2)**gam;d=np.clip((tone_hi-t)/tone_hi,0,1);d=d*(bg*.8+(1-bg*.8)*m)
    H=np.zeros((h,w),np.float32)
    for i,(a,lo,hi) in enumerate([(ang,.08,.75),(ang+.5,.50,1.05)]):
        k=sm(d,lo,hi);f=hatch(h,w,a,step*(1+.12*i),50+7*i)
        wd=.17+(.40 if i==0 else .22)*k;H=np.maximum(H,sm(f,1-wd-.18,1-wd+.18)*np.where(k>.02,.38+.42*k,0)*sm(k,0,.1))
    p=1-(1-np.clip(L*line,0,1))*(1-H)
    gr=noise(h,w,1.3,77);p=p*(.80+.20*sm(gr,-1.2,.9))-.05*(gr<-1.4)
    return np.clip(p,0,1)
def fade(h,w,cx,cy,rx,ry,seed=5,soft=.35):
    y,x=np.mgrid[0:h,0:w].astype(np.float32);r=np.sqrt(((x/w-cx)/rx)**2+((y/h-cy)/ry)**2)+noise(h,w,120,seed)*.05
    return 1-sm(r,1-soft,1)
def compose(p,wash=None,ink=(42,35,28),ocre=(214,146,74)):
    """RGBA : encre + lavis, fond transparent"""
    h,w=p.shape;W=np.zeros((h,w),np.float32) if wash is None else np.clip(wash,0,1)
    if wash is not None:
        W=warp(cv2.GaussianBlur(W,(0,0),3),5,70,61);W=W*(.52+.035*noise(h,w,80,63))+.10*W*(cv2.GaussianBlur(W,(0,0),6)<.8)
        W=np.clip(W,0,.8)
    pa=p*.92;a=pa+W*(1-pa);rgb=[(np.array(ink)[i]*pa+np.array(ocre)[i]*W*(1-pa))/np.maximum(a,1e-4) for i in range(3)]
    return np.dstack([*rgb,a*255]).clip(0,255).astype(np.uint8)
def paper(rgba,path):
    a=rgba[...,3:]/255.;o=rgba[...,:3]*a+np.array([253,252,248])*(1-a);cv2.imwrite(path,o[...,::-1].astype(np.uint8))
