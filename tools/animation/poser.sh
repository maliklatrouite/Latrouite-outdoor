cd /home/user/w/an; mkdir -p enc
python3 -I - <<'P'
import glob,os
from PIL import Image
for f in glob.glob('out/*.webp'):
    b='enc/ec-'+os.path.basename(f)
    if os.path.exists(b) and os.path.getmtime(b)>os.path.getmtime(f):continue
    i=Image.open(f);q=dict(c=62,p=80,z=60)[f[-6]]
    i.save(b,quality=q,alpha_quality=75 if f[-6]=='c' else 90,method=6)
P
declare -A V=([bd]=bd- [or]=or- [force]=f- [mythic]=m- [ultra]=u-)
for p in bd or force mythic ultra; do d=../s/ap/$p; a=../s/ap-avant-anim/$p
 cp $a/index.html $d/; cat $a/signature.css anim.css > $d/signature.css; cp src/eclate.js $d/; sed "s/eclate.js?v=4/eclate.js?v=5/" $a/signature.js > $d/signature.js
 sed -i -E 's/(signature\.(css|js))(\?v=[0-9a-z-]+)?"/\1?v=anim1"/' $d/index.html
 cp enc/ec-${V[$p]}*.webp $d/assets/; python3 etapes.py $p $d/index.html; done; du -ch enc/*-c.webp | tail -1; du -ch enc/*.webp | tail -1
