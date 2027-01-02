import sys
from PIL import Image,ImageDraw
import json
J=json.load(open('/home/user/w/an/out/vues.json'));q=sys.argv[1:]
S=Image.new('RGB',(2000,1500),(253,252,248));x=y=0;H=370
for n in J:
    if q and not any(a in n for a in q):continue
    c=Image.open(f'out/{n}-c.webp').convert('RGBA');p=Image.open(f'out/{n}-p.webp').convert('RGBA');z=Image.open(f'out/{n}-z.webp').convert('L');w=c.width*H//c.height
    T=[c]
    m=z.crop((0,0,z.width//J[n]['n'],z.height)).resize(c.size);a=Image.composite(p.split()[3],Image.new('L',c.size,0),m);k=Image.new('RGBA',c.size,(253,252,248,255));k.alpha_composite(c);q2=p.copy();q2.putalpha(a);k.alpha_composite(q2);T.append(k)
    k=Image.new('RGBA',c.size,(253,252,248,255));k.alpha_composite(p);T.append(k)
    for t in T:
        t=t.resize((w,H),Image.LANCZOS)
        if x+w>2000:x=0;y+=H+5
        S.paste(t,(x,y),t);x+=w+4
    x+=10
S.save('/home/user/w/p7.jpg')
