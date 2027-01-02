import json
from PIL import Image,ImageDraw
V=json.load(open('out/vues.json'));H=720;x=0;y=0;S=Image.new('RGB',(2300,H*3),(253,252,248));d=ImageDraw.Draw(S)
for n in ['bd-sac','bd-zip','or-veste','or-capuche','or-poignet','or-membrane','or-poche','f-profil','f-pouces','m-veste','m-caissons','m-capuche','u-matelas','u-valve']:
    v=V[n];h=H-10;w=int(h*v['w']/v['h']);
    if n=='u-valve':w=560;h=420
    if x+w>2300:x=0;y+=H
    im=Image.open(f'out/{n}-p.webp').convert('RGBA').resize((w,h));S.paste(im,(x,y),im)
    for i in range(1,10):
        c=(220,40,40) if i==5 else (255,150,0);d.line([(x+w*i/10,y),(x+w*i/10,y+h)],fill=c);d.line([(x,y+h*i/10),(x+w,y+h*i/10)],fill=c)
    d.text((x+4,y+4),n,fill=(0,0,255));x+=w+8
S.save('/home/user/w/p8.jpg',quality=88)
