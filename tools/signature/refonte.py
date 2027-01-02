"""Applique la mise en page carnet (modèle : Pegasus Plus 2) aux autres fiches. Part de la page.html de git (HEAD ou branche d'origine)."""
import re,os,sys,subprocess,shutil
from PIL import Image
H=os.path.dirname(os.path.abspath(__file__));R=os.path.abspath(H+'/../..')
VER = '4'
ORIG={'rab-force':'origin/claude/page-rab-force'}
def src(d):
    return subprocess.run(['git','-C',R,'show',f"{ORIG.get(d,'origin/claude/page-pegasus-plus-2')}:carnet-{d}/page.html"],capture_output=True,text=True,check=True).stdout
class P:
    def __init__(s,d):s.d=d;s.h=src(d)
    def size(s,f):return Image.open(f'{R}/carnet-{s.d}/assets/{f}').size
    def sec(s,i):
        m=re.search(r'(?:  <!-- [^\n]*-->\n)?  <section class="[^"]*" (?:data-pinboard )?id="'+i+r'".*?\n  </section>\n',s.h,re.S)
        assert m,(s.d,i);return m.group(0)
    def rep(s,a,b,n=1):
        assert s.h.count(a)>=1,(s.d,a[:80]);s.h=s.h.replace(a,b) if n==0 else s.h.replace(a,b,n)
    def sub(s,a,b):
        s.h,n=re.subn(a,lambda m:b,s.h,count=1,flags=re.S);assert n,(s.d,a[:80])
    def swap(s,i,new):s.rep(s.sec(i),new)
    def move(s,i,avant):
        x=s.sec(i);s.rep(x,'');y=s.sec(avant);s.rep(y,x+'\n'+y)
    def img(s,f,alt,sizes,cls=''):
        w,h=s.size(f+'.webp');sm=s.d and next((k for k in (640,600) if os.path.exists(f'{R}/carnet-{s.d}/assets/{f}-{k}.webp')),None)
        ss=f' srcset="assets/{f}-{sm}.webp {sm}w, assets/{f}.webp {w}w" sizes="{sizes}"' if sm and w>sm else ''
        return f'<img{cls} src="assets/{f}.webp"{ss} alt="{alt}" width="{w}" height="{h}" loading="lazy" decoding="async">'
    def draw(s,f,alt,zoom,cap,pins='',haut=False,legende=None,tag='cx-draw'):
        w,h=s.size(f+'.webp');c=f'{tag}'+(' is-haut' if haut else '');leg=cap if legende is None else legende
        return (f'<figure class="{c}"><button class="cx-zoom zoomable" type="button" data-zoom="assets/{zoom}.webp" data-caption="{cap}" aria-label="Voir la photo : {cap}">'
          +s.img(f,alt,'(max-width: 900px) 92vw, 46vw')+'</button>'+pins+(f'<figcaption class="cx-legende">{leg}</figcaption>' if leg else '')+'</figure>')
def pin(x,y,t,cls=''):return f'<span class="cx-pin{" "+cls if cls else ""}" style="left:{x}%;top:{y}%" aria-hidden="true"><i>{t}</i></span>'
def pins(L):return ''.join(pin(*q) for q in L)
def note(h,ps,fig,left=False):
    t=''.join(f'\n            {p if p.startswith("<") else "<p>"+p+"</p>"}' for p in ps)
    return f'''        <article class="cx-note{' is-left' if left else ''}">
          <div class="cx-text">
            <h3>{h}</h3>{t}
          </div>
          {fig}
        </article>'''
D='        <svg class="cx-lien" viewBox="0 0 1000 200" preserveAspectRatio="none" aria-hidden="true"><path d="M700 0 C 700 90, 330 110, 330 200"/></svg>'
G='        <svg class="cx-lien" viewBox="0 0 1000 200" preserveAspectRatio="none" aria-hidden="true"><path d="M330 0 C 330 90, 700 110, 700 200"/></svg>'
def fiche(a,b):
    def s(x):
        t,k,l,items,seul=x
        return f'''          <section>
            <h3>{t}</h3>
            <p class="fiche-cle"><b>{k}</b><span>{l}</span></p>
            <ul{' class="is-seul"' if seul else ''}>{''.join(f'<li>{i}</li>' for i in items)}</ul>
          </section>
'''
    return '''      <div class="fiche" data-reveal>
          <span class="fiche-feuille" aria-hidden="true"></span>
          <p class="fiche-onglet">Le contexte en bref</p>
'''+s(a)+s(b)+'      </div>'
def contexte(eye,notes,fi):
    out=[]
    for i,n in enumerate(notes):
        if i:out.append(D if i%2 else G)
        out.append(note(*n,left=bool(i%2)))
    return f'''  <!-- CONTEXTE -->
  <section class="chapter contexte" id="contexte" data-title="Le contexte" data-scene="stone">
    <div class="wrap">
      <header class="sec-head">
        <p class="eyebrow">{eye}</p>
        <h2>Le contexte</h2>
      </header>
      <div class="cx">
'''+'\n'.join(out)+'\n      </div>\n'+fi+'\n    </div>\n  </section>\n'
def cote(p,f,alt,tag,marque,nom,txt,here=False,media=None):
    m=media or p.img(f,alt,'(max-width: 700px) 40vw, 30vw')
    return f'''        <li class="cote{' is-here' if here else ''}">
          <span class="cote-photo">{m}</span>
          <div class="cote-texte"><p class="cote-tag">{tag}</p><h3><small>{marque}</small> {nom}</h3><p>{txt}</p></div>
        </li>'''
def concurrence(eye,intro,cards,cls,photo,fin='',scene='umber'):
    return f'''  <!-- CONCURRENCE -->
  <section class="chapter compare has-photo" id="concurrence" data-title="Face à la concurrence" data-scene="{scene}">
    {photo}
    <div class="wrap">
      <header class="sec-head">
        <p class="eyebrow">{eye}</p>
        <h2>Face à la concurrence</h2>
      </header>
      <div class="compare-intro compare-solo">
        <p>{intro}</p>
      </div>
      <ul class="cotes {cls}" data-reveal>
'''+'\n'.join(cards)+f'''
      </ul>
{fin}    </div>
  </section>
'''
def notes(L):
    return '\n      <div class="pp-notes" data-reveal>\n'+''.join(f'        <div><h3>{a}</h3><p>{b}</p></div>\n' for a,b in L)+'      </div>\n'
T=[('raidlight','RKHMaBmMpdR3AGfg74w1ie','rel-raidlight-sac','Malik porte le sac Raidlight chargé, de trois quarts dos.','Sac à dos','Raidlight Ultralight 24–30 L'),
 ('outdoor-research','JY33cMji3qRsGERJNCcxNk','rel-or-produit','Malik en Outdoor Research Helium UL.','Veste de pluie','Outdoor Research Helium UL'),
 ('rab-force','XYHmLGiYFauKDc3YeDR8pC','rel-rab-force','Malik au sommet d’une crête des Cévennes, en Rab Force Hoody.','Hoody','Rab Force Hoody'),
 ('rab-mythic','Skb4KKVmRAotrmjSg9RVgH','rel-rab-mythic','Malik en Rab Mythic Alpine Light, le cordon de serrage en main.','Doudoune','Rab Mythic Alpine Light'),
 ('black-diamond','1W7126w7efWii3mc8355vZ','rel-bd-produit','Le Black Diamond Speed Zip 33 posé au sol, matériel accroché.','Sac d’alpinisme','Black Diamond Speed Zip 33'),
 ('rab','Kzd6hNbSfXC8TkjN4qk89d','rel-rab-ultrasphere','Le matelas Rab Ultrasphere 5 gonflé, vu du dessus.','Matelas','Rab Ultrasphere 5')]
def autres(p):
    o=''
    for d,a,f,alt,cat,nom in T:
        if d==p.d:continue
        t=f'{R}/carnet-{p.d}/assets/{f}.webp';s=f'{R}/carnet-nike-pegasus-plus-2/assets/{f}.webp'
        shutil.copyfile(s,t);w,h=p.size(f+'.webp')
        o+=f'''        <a class="at" href="https://claude.ai/artifact/{a}" target="_blank" rel="noopener noreferrer">
          <span class="at-photo"><img src="assets/{f}.webp" alt="{alt}" width="{w}" height="{h}" loading="lazy" decoding="async"></span>
          <span class="at-cat">{cat}</span>
          <h3>{nom}</h3>
        </a>
'''
    return f'''<!-- ============ AUTRES TESTS ============ -->
<section class="autres" aria-labelledby="autres-titre" data-scene="none">
  <div class="wrap">
    <header class="autres-tete">
      <p class="eyebrow">Dans le carnet</p>
      <h2 class="h2-plain" id="autres-titre">Mes autres tests matos</h2>
      <div class="autres-nav" hidden>
        <button type="button" aria-label="Tests précédents"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg></button>
        <button type="button" aria-label="Tests suivants"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button>
      </div>
    </header>
    <div class="autres-liste">
{o}    </div>
  </div>
</section>

'''
def vers_cmp(url,titre,txt,apercu,bouton='Ouvrir le comparateur'):
    return f'''      <aside class="vers-cmp" aria-labelledby="vers-cmp-titre">
        <a class="vers-cmp-vue" href="{url}" target="_blank" rel="noopener noreferrer" aria-label="{apercu}">
          <picture><source media="(max-width: 760px)" srcset="assets/v-comparateur-tel.webp" width="780" height="960"><img src="assets/v-comparateur.webp" alt="" width="1288" height="840" loading="lazy" decoding="async"></picture>
          <video muted loop playsinline disablepictureinpicture preload="none" tabindex="-1" aria-hidden="true" data-large="assets/v-comparateur.mp4" data-tel="assets/v-comparateur-tel.mp4"></video>
        </a>
        <div class="vers-cmp-texte">
          <h3 id="vers-cmp-titre">{titre}</h3>
          <p>{txt}</p>
          <a class="btn" href="{url}" target="_blank" rel="noopener noreferrer">{bouton} <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>
        </div>
      </aside>
'''
def bord(p,photo,dessin,alt=None):
    """remplace l'image d'un détail par sa version au bord crayonné ; l'agrandissement garde la vraie photo"""
    m=re.search(r'(data-zoom="assets/'+photo+r'\.webp"[^>]*>)<img src="assets/'+photo+r'[^"]*" alt="([^"]*)"[^>]*>',p.sec('aime'),re.S);assert m,(p.d,photo)
    a=p.sec('aime');p.rep(a,a.replace(m.group(0),m.group(1)+p.img(dessin,m.group(2),'(max-width: 900px) 92vw, 45vw')))
def planche(p,f,alt,zoom,cap,L,part=78,legende=None):
    """remplace la photo de la fiche technique par une planche dessinée et annotée"""
    q=''.join(pin(0,y,t,*c).replace('left:0%',f'left:calc(50% + var(--part) * {(x-50)/100:.2f})') for x,y,t,*c in L)
    fig=p.draw(f,alt,zoom,cap,q,legende=legende,tag='planche cx-draw').replace('<figure class="planche cx-draw"',f'<figure class="planche cx-draw" style="--part:{part}%"')
    s=p.sec('caracteristiques');n=re.sub(r'        <div class="spec-photo" data-reveal>.*?\n        </div>\n(?=\n        <div class="sheet-body">)',lambda m:'        '+fig+'\n',s,count=1,flags=re.S);assert n!=s,p.d
    p.rep(s,n.replace('class="chapter specs"','class="chapter specs is-planche"'))
def bilan_craie(p,f,alt,cap=None):
    s=p.sec('bilan');n=re.sub(r'<figure class="verdict-scene" id="verdict-scene">.*?</figure>',lambda m:f'<figure class="verdict-scene is-craie" id="verdict-scene">\n        <div class="vs-frame">\n          '+p.img(f,alt,'(max-width: 900px) 92vw, 40vw',' class="vs-bg"')+'\n        </div>'+(f'\n        <figcaption>{cap}</figcaption>' if cap else '')+'\n      </figure>',s,count=1,flags=re.S);assert n!=s;p.rep(s,n)
GRAS={'raidlight':['Le tissu a pourtant bien résisté à l’abrasion'],
 'black-diamond':['ce sac est très bien pensé pour l’alpi','ce genre de détail compte','le confort devient franchement limite','un grand merci à lui'],
 'rab-mythic':['c’est grâce à ses conseils'],
 'rab':['une fois que mon corps s’est habitué, je me suis senti vraiment bien dessus','Personnellement ça ne m’a pas dérangé','on glisse du matelas','au dégonflage et au roulage il fait beaucoup de bruit','c’est grâce à ses conseils']}
def fin(p):
    for t in GRAS.get(p.d,()):
        k=[m.start() for m in re.finditer(re.escape(t),p.h) if '<p' in p.h[p.h.rfind('<',0,p.h.rfind('>',0,m.start())):m.start()] or p.h[max(0,m.start()-300):m.start()].rfind('<p')>p.h[max(0,m.start()-300):m.start()].rfind('</p>')]
        assert k,(p.d,t);i=k[-1];p.h=p.h[:i]+'<strong>'+t+'</strong>'+p.h[i+len(t):]
    h=p.h
    h=re.sub(r'class="chapter (limits|verdict|thanks) is-dark"',r'class="chapter \1 is-dark has-fade"',h)
    # « Continuer la lecture » devient la ligne des autres tests, placée avant les commentaires
    h,n=re.subn(r'<!-- =+ FURTHER READING =+ -->\n<section class="further".*?\n</section>\n','',h,flags=re.S);assert n==1,p.d
    p.h=h;a=autres(p)
    m=re.search(r'<!-- =+ [^\n]*-->\n<section[^>]*(?:id="commentaires"|class="discussion)[^>]*>|<section[^>]*(?:id="commentaires"|class="[^"]*discussion)[^>]*>',h);assert m,p.d
    h=h[:m.start()]+a+h[m.start():]
    h=re.sub(r'(data-title="|<h2>)(?:Le sac|La doudoune) en détail',r'\1Les caractéristiques',h)
    # sommaire tiré des sections
    L=re.findall(r'<section class="chapter[^"]*" (?:data-pinboard )?id="([^"]+)" data-title="([^"]+)"',h)
    h,n=re.subn(r'(<p class="toc-title">Dans ce test</p>\n    <ol>\n).*?(    </ol>)',lambda m:m.group(1)+''.join(f'      <li><a href="#{i}">{t}</a></li>\n' for i,t in L)+m.group(2),h,count=1,flags=re.S);assert n==1
    h=re.sub(r'(<link rel="stylesheet" href="style\.css\?v=)(\d+)(">)',lambda m:f'{m.group(1)}{int(m.group(2))+1}{m.group(3)}',h)
    assert 'signature.css' not in h
    h=re.sub(r'(<link rel="stylesheet" href=")(style\.css\?v=\d+">)',lambda m:f'{m.group(0)}\n{m.group(1)}signature.css?v={VER}">',h,count=1)
    h=h.replace('data-caption="','data-caption="')
    # l'ancien script des bandes sombres est repris par signature.js
    h,n=re.subn(r'<script>\n/\* Bande(?:s|aux) sombres :.*?\n\}\)\(\);\n(.*?)</script>',lambda m:f'<script src="signature.js?v={VER}"></script>'+(f'\n<script>\n{m.group(1)}</script>' if m.group(1).strip() else ''),h,count=1,flags=re.S);assert n==1,p.d
    h=re.sub(r'<script src="app\.js[^"]*">','<script src="app.js?v=3">',h)
    d=f'{R}/carnet-{p.d}'
    open(d+'/page.html','w').write(h)
    for f in ('signature.css','signature.js'):shutil.copyfile(f'{H}/{f}',f'{d}/{f}')
    a=open(d+'/app.js').read()
    if '__lenis' not in a:
        n=re.sub(r'(\n(\s*)(?:const|let|var)?\s*lenis = new Lenis\([^\n]*\n)',lambda m:m.group(1),a)
        i=re.search(r'lenis = new Lenis\(.*?\);\n',a,re.S);a=a[:i.end()]+'      window.__lenis = lenis;\n'+a[i.end():]
        a=a.replace("closest('.story-step, ","closest('.cx-note, .story-step, ")
    open(d+'/app.js','w').write(a)
    b=open(d+'/build.sh').read();open(d+'/build.sh','w').write(b.replace('href="style.css','href="signature.css'))
    subprocess.run(['bash','build.sh'],cwd=d,check=True,stdout=subprocess.DEVNULL)
    print(p.d,'ok',[i for i,_ in L])
