"""Raidlight Ultralight 24–30 L"""
from refonte import *
from pages import photo_de
SAC='/mnt/project-files/eclate-raidlight/croquis/page/'
def lien(u,t):return f'<a href="{u}" target="_blank" rel="noopener noreferrer">{t}</a>'
def numeros(p):
    """Pistes d'amélioration : les numéros se lisent de gauche à droite sur les photos (Malik, 02/01/2027)."""
    import re
    s=p.sec('ameliorations');ordre={'1':'1','4':'2','5':'3','3':'4','2':'5','6':'6'}
    n=re.sub(r'(<button class="pin" type="button" data-s=")(\d)("[^>]*>)\d(</button>)',lambda m:m[1]+ordre[m[2]]+m[3]+ordre[m[2]]+m[4],s)
    n=n.replace('--x:48%;--y:40%','--x:40%;--y:40%').replace('--x:48%;--y:80%','--x:56%;--y:80%')
    def trier(motif,t):
        l=re.findall(motif,t);assert len(l)>1
        i=iter(sorted(l,key=lambda b:re.search(r'data-s="(\d)"',b)[1]))
        return re.sub(motif,lambda m:next(i),t)
    n=re.sub(r'<div class="annotated">.*?</div>\s*</div>',lambda m:trier(r'<button class="pin".*?</button>',m[0]) if m[0].count('class="pin"')>1 else m[0],n,flags=re.S)
    n=re.sub(r'(<li data-s=")(\d)',lambda m:m[1]+ordre[m[2]],n)
    n=trier(r'<li data-s=.*?</li>',n)
    p.swap('ameliorations',n)
def raidlight():
    p=P('raidlight')
    p.sub(r'\n\s*<p class="author-note">.*?</p>','')
    a=p.h.index('<div class="reel" id="video">');k=p.h.index('\n  </div>\n</section>',a)
    p.h=p.h[:k]+'\n    <aside class="transparency is-large" aria-label="Transparence">\n      <p class="eyebrow">Transparence</p>\n      <p><strong>Sac acheté par mes soins.</strong> Aucun partenariat ni lien affilié avec Raidlight.</p>\n    </aside>'+p.h[k:]
    s=p.sec('resume');n=s.replace('data-title="À retenir"','data-title="En résumé"').replace('<h2>À retenir</h2>','<h2>En résumé</h2>').replace('<p class="eyebrow">L’essentiel</p>','<p class="eyebrow">La version courte</p>');assert n!=s;p.rep(s,n);p.rep('id="toc-pill-label">À retenir','id="toc-pill-label">En résumé')
    # contexte : le récit garde ses vraies photos (Malik, 2 janv. 2027 : le croquis les rendait difficiles à lire), avec le coin d'album
    s=p.sec('contexte');Z='(max-width: 900px) 92vw, 45vw'
    for a,b in (('class="story"','class="story is-album"'),('trop minimaliste — pas assez modulable pour un mois en autonomie — ni un sac','trop minimaliste, pas assez modulable pour un mois en autonomie, ni un sac'),('Mais non, non : tout rentrait dedans !','Mais non, non : <strong>tout rentrait dedans !</strong>')):
        assert a in s,a;s=s.replace(a,b)
    f=fiche(('Les conditions de mon test','644 km','et 20 jours sur la <br>Grande Traversée des Alpes',['35 000 m de dénivelé positif','En solo et en autonomie','Rando et trail'],False),
            ('Ce que je portais','7 à 8,5 kg','eau et nourriture <br>comprises',['Le bivouac dans le sac','Mes propres flasques'],True))
    k=s.rindex('    </div>\n  </section>');p.rep(p.sec('contexte'),s[:k]+f+'\n'+s[k:])
    # caractéristiques : vue éclatée
    e=re.search(r'<section class="chapter specs" id="caracteristiques">.*?</section>\n',open(SAC+'index.html').read(),re.S).group(0)
    p.swap('caracteristiques','  <!-- CARACTERISTIQUES -->\n  '+e.replace('<section class="chapter specs" id="caracteristiques">','<section class="chapter specs is-ec" id="caracteristiques" data-title="Les caractéristiques" data-scene="stone">').replace('</section>','\n  </section>'))
    shutil.copyfile(SAC+'eclate.js',f'{R}/carnet-raidlight/eclate.js');shutil.copyfile(SAC+'assets/eclate-sac.webp',f'{R}/carnet-raidlight/assets/eclate-sac.webp')
    def g(u,f,nom,txt,cls=''):
        return f'''        <li class="gm-s is-1{cls}">
          <div class="gm-shoes">
            <figure><a href="https://raidlight.com/{u}" target="_blank" rel="noopener noreferrer">{p.img(f,'Raidlight '+nom,'(max-width: 900px) 40vw, 20vw')}</a><figcaption>{nom}</figcaption></figure>
          </div>
          <p class="gm-txt">{txt}</p>
        </li>
'''
    p.swap('gamme-raidlight','''  <!-- GAMME -->
  <section class="chapter range" id="gamme-raidlight" data-title="Sa place chez Raidlight" data-scene="umber">
    <div class="wrap">
      <header class="sec-head">
        <p class="eyebrow">Positionnement</p>
        <h2>Sa place chez Raidlight</h2>
      </header>
      <p class="pp-text">Voici trois sacs de la marque, du plus petit au plus grand. Ce qui m’intéressait dans le 24–30 L, c’était d’<strong>emporter mon matériel de bivouac tout en gardant un portage proche du gilet de trail</strong>.</p>
      <div class="gm-plan">
        <svg class="gm-line" viewBox="0 0 1000 210" preserveAspectRatio="none" aria-hidden="true"><path d="M0 214C70 212 120 210 170 206C280 196 370 160 470 134C590 102 690 62 800 20C880 -8 940 -20 1000 -28"/></svg>
      <ol class="gm is-3m" data-reveal>
'''+g('en/products/gilet-trail-ultralight-12l-made-in-france','raidlight-ultralight12-cut','Ultralight 12 L','Le plus petit')+g('en/products/gilet-trail-responsiv-15l','raidlight-responsiv15-cut','Responsiv 15 L','Un peu plus de place')+g('products/gilet-trail-ultralight-24-30-made-in-france','raidlight-ultralight24-cut','Ultralight 24–30 L','L’itinérance en autonomie',' is-here')+'''      </ol>
      </div>
      <p class="cotes-source">Visuels : Raidlight.</p>
    </div>
  </section>
''')
    numeros(p)
    for a,b in (('assets/salomon-adventure-cut.webp" alt="Salomon S/Lab Adventure 20" width="538" height="600"','assets/salomon-adventure-net.webp" alt="Salomon S/Lab Adventure 20, vu de profil" width="891" height="1000"'),
      ('<span class="credit">Photo : Salomon</span>','<span class="credit">Photo : Salomon, via Tonton Outdoor</span>')):p.rep(a,b)
    for a,b in (('IMG_6033','x-dos'),('IMG_6232','x-portage'),('IMG_6177','x-acces'),('IMG_6081','x-ripstop')):bord(p,a,b)
    for a,b in (('330 g, soit près de 700 g gagnés par rapport à l’Osprey. Sur un mois, ça change tout.','Près de 700 g gagnés par rapport à l’Osprey. <strong>Sur un mois, ça change tout.</strong>'),
      ('roll-top, je pouvais ajuster le volume selon','roll-top, <strong>je pouvais ajuster le volume</strong> selon'),
      ('toutes les surfaces d’appui travaillent, d’où une super stabilité. Pour ~8 kg','<strong>toutes les surfaces d’appui travaillent</strong>, d’où une super stabilité. Pour environ 8 kg'),
      ('Je pouvais serrer ou desserrer le sac en marchant, sans','<strong>Je pouvais serrer ou desserrer le sac en marchant</strong>, sans'),
      ('J’avais mes snacks, mon téléphone et ma pochette électronique juste devant moi.','J’avais <strong>mes snacks, mon téléphone et ma pochette électronique juste devant moi</strong>.'),
      ('parfait pour faire sécher les affaires lavées,','<strong>parfait pour faire sécher les affaires lavées</strong>,'),
      ('la réparation a été très rapide, et sans frais pour moi.','<strong>la réparation a été très rapide, et sans frais pour moi</strong>.'),
      ('vers l’avant (comme des rappels de charge) → meilleure stabilité, mieux pensé que beaucoup de roll-tops.','vers l’avant, comme des rappels de charge. On y gagne en stabilité, et c’est mieux pensé que beaucoup de roll-tops.'),
      ('Il manque juste un bouton-pression ou un aimant pour','<strong>Il manque juste un bouton-pression ou un aimant</strong> pour'),
      ('au lieu de la faire coulisser — souvent les deux mains nécessaires) ;','au lieu de la faire coulisser, et il faut souvent les deux mains) ;'),
      ('les clips plastique généraient parfois des points de friction désagréables sur le torse. Deux pistes : des élastiques + passants','les clips en plastique généraient parfois <strong>des points de friction désagréables sur le torse</strong>. Je vois deux pistes : des élastiques avec des passants'),
      ('Le confort dépend beaucoup de ce qu’on met dedans et','<strong>Le confort dépend beaucoup de ce qu’on met dedans</strong> et'),
      ('Ma réparation a tenu jusqu’au bout !','<strong>Ma réparation a tenu jusqu’au bout !</strong>'),
      ('je regarderais plutôt un sac de randonnée : le','<strong>je regarderais plutôt un sac de randonnée</strong> : le')):p.rep(a,b)
    ph=photo_de(p,'comparaison');p.rep(p.sec('comparaison'),'')
    p.rep(p.sec('pour-qui'),concurrence('Les essais','Avant de choisir le Raidlight, <strong>j’ai essayé trois autres sacs</strong>. Voici, en une phrase, ce qui les distingue.',[
      cote(p,'raidlight-ultralight24-cut','Le Raidlight Ultralight 24–30 L','Pour courir en autonomie','Raidlight','Ultralight 24–30 L','<strong>Mon compromis entre la course et l’autonomie</strong> : la place d’un petit sac de rando, avec le portage d’un gilet de trail.',True),
      cote(p,'osprey-cut','Osprey Talon Velocity 30 L','Pour la randonnée','Osprey','Talon Velocity 30 L','Il est bien pensé, mais <strong>son dos rigide me blessait en courant</strong>.'),
      cote(p,'montane-cut','Montane Trailblazer 32 L','Pour le volume','Montane','Trailblazer 32 L','Le plus généreux sur le papier, mais <strong>trop étroit et d’apparence trop fragile</strong> à mon goût.'),
      cote(p,'kiprun-cut','Kiprun 900 20+5 L','Pour les petits chargements','Kiprun','900 20+5 L','<strong>Trop petit pour mon autonomie</strong>, avec un portage qui ne m’a pas convaincu.'),
     ],'is-haut is-4',ph,'      <p class="cotes-source">Visuels : Raidlight, '+lien('https://www.osprey.com/featured/shop-by-collections/talontm-velocity-30','Osprey')+', '+lien('https://us.montane.com/products/montane-trailblazer-r-32l-backpack','Montane')+' et '+lien('https://www.decathlon.fr/p/sac-trail-running-mixte-poche-a-eau-2l-incluse-kiprun-900-20-5l-kaki/343432/c311m8857657','Kiprun')+'.</p>\n')+'\n'+p.sec('pour-qui'))
    # la vue éclatée se charge à l'approche de la section (signature.js)
    return p
