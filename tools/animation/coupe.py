"""Coupe du matelas, dessinée à titre indicatif : deux étages de chambres décalées et deux films réfléchissants."""
import numpy as np,cv2
from PIL import Image
W,H=1600,760;k=2;w,h=W*k,H*k;y,x=np.mgrid[0:h,0:w].astype(np.float32);x/=k;y/=k
P=196;rx,ry=112,118;yt,yb=255,420;x0=130;N=7
img=np.ones((h,w,3),np.float32);M=np.zeros((h,w),np.float32)
def rang(cx,cy,vis):
    global M
    r=np.sqrt(((x-cx)/rx)**2+((y-cy)/ry)**2);m=(r<1).astype(np.float32)
    nx=(x-cx)/rx;ny=(y-cy)/ry;nz=np.sqrt(np.clip(1-nx*nx-ny*ny,0,1));l=np.clip(.42+.5*(-.35*nx-.75*ny)+.28*nz,0,1)
    return r,m,l
base=np.array([.70,.69,.74],np.float32);R=1e9*np.ones((h,w),np.float32);L=np.ones((h,w),np.float32)
for cy,off in((yt,0),(yb,P/2)):
    for i in range(N if off==0 else N-1):
        r,m,l=rang(x0+P*(i+.5)+off,cy,1);q=r<R;L=np.where(q&(r<1),l,L);R=np.minimum(R,r)
# fermeture des bords : demi-chambres aux extrémités du bas
for cx in(x0+P*.5-20,x0+P*(N-.5)+20):
    r=np.sqrt(((x-cx)/78)**2+((y-yb-8)/104)**2);nx=(x-cx)/78;ny=(y-yb)/104;l=np.clip(.55+.4*(-.35*nx-.7*ny),0,1);q=r<R;L=np.where(q&(r<1),l,L);R=np.minimum(R,r)
M=(R<1).astype(np.float32);M=cv2.morphologyEx(M,cv2.MORPH_CLOSE,np.ones((61,61)));trou=(M>0)&(R>=1);L[trou]=.5
img[:]=1;c=base*(.55+.62*L[...,None]);img=np.where(M[...,None]>0,np.clip(c,0,1),1)
paroi=np.clip(1-np.abs(R-1)/.022,0,1)*(M>0);img*=1-.72*paroi[...,None]
film=np.zeros((h,w),np.float32)
def ligne(f):
    global film
    d=np.abs(y-f(x));film=np.maximum(film,np.clip(1-(d-2.6)/1.6,0,1)*((x>x0+18)&(x<x0+P*N-18)))
zz=lambda c,a:(lambda x:c+a*np.cos((x-x0)/P*2*np.pi))
ligne(zz(312,26));ligne(zz(364,26))
film*=M;or_=np.array([.80,.47,.13],np.float32);img=img*(1-film[...,None])+or_*film[...,None]
E=(cv2.GaussianBlur(M,(0,0),3));al=np.where(E>.5,1,0).astype(np.float32);al=cv2.GaussianBlur(al,(0,0),1.5)
o=np.dstack([img,al]);o=cv2.resize(o,(W,H),interpolation=cv2.INTER_AREA);Image.fromarray((o*255).clip(0,255).astype(np.uint8)).save('coupe.png')
f=cv2.resize(film,(W,H),interpolation=cv2.INTER_AREA);f=cv2.GaussianBlur(cv2.dilate(f,np.ones((33,33))),(0,0),6);Image.fromarray((f*255).clip(0,255).astype(np.uint8)).save('coupe-films.png')
