import sys;sys.path.insert(0,'/home/user/w/cq')
import cv2,numpy as np
from PIL import Image
from crayon import *
A='/home/user/w/s/av/qui/assets/'
def L(n,W=None,box=None):
    i=Image.open(A+n+'.webp').convert('RGB')
    if box:i=i.crop(box)
    if W:i=i.resize((W,round(W*i.height/i.width)),Image.LANCZOS)
    return np.asarray(i).astype(np.float32)/255
def contour(M,am,s,seed):
    e=np.abs(cv2.GaussianBlur((M>.5).astype(np.float32),(0,0),s)-.5);e=1-sm(e,.10,.40);h,w=M.shape
    v=.55+.45*sm(noise(h,w,110,seed+9),-.8,.6)
    return np.maximum(.95*warp(e,am,60,seed)*v,.5*warp(e,am*2.6,85,seed+4)*(1-.6*v))
def ciel(a,sd):
    hsv=cv2.cvtColor(a,cv2.COLOR_RGB2HSV);ok=((hsv[...,0]>190)&(hsv[...,0]<235)&(hsv[...,1]>.35)).astype(np.uint8)
    n,l=cv2.connectedComponents(ok);return (l==l[sd]).astype(np.float32)
if __name__=='__main__':
    # skyline Thabor, glacier, lever
    a=L('lever-ecrins');print(a.shape);Image.fromarray((a*255).astype(np.uint8)).resize((900,675)).save('lever.jpg')
    a=L('thabor',2800,(0,190,1400,350));print(a.shape);Image.fromarray((a*255).astype(np.uint8)).resize((1400,160)).save('th.jpg')
    for n,W in(('glacier',1000),('trail-automne',1200)):
        a=L(n,W);g=np.clip(np.repeat(a.mean(2,keepdims=True),3,2)*1.1,0,1);p=draw(g,None,bg=1,step=8,sig=1.5,tone_hi=.8);paper(compose(p),n+'.jpg')
