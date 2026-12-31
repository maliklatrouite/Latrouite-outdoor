"""Outdoor Research Helium UL"""
from refonte import *
from pages import photo_de
RL='<a href="https://claude.ai/artifact/RKHMaBmMpdR3AGfg74w1ie" target="_blank" rel="noopener noreferrer">sac Raidlight</a>'
PL=[(52,11,'Capuche à armature','is-long'),(51,63,'Zip étanche','is-gauche is-long'),(36,42,'Poche poitrine','is-gauche'),(70,72,'Poignet ajusté')]
CMP='Tu peux y trier les vestes selon ton budget, le poids ou l’imperméabilité, puis en mettre plusieurs côte à côte pour <strong>trouver plus vite celle qui te correspond</strong>.'
def outdoor_research():
    p=P('outdoor-research')
    v=re.search(r'<div class="clip story-clip">.*?</div></div>',p.sec('contexte'),re.S).group(0)
    c=contexte('Deux vestes, un seul départ',[
     ('La veste prévue : la TNF (The North Face)',['À la base, je devais partir avec une <strong>The North Face Summit Superior FutureLight</strong>.','Un point à savoir sur la FutureLight : la membrane de TNF ne communique pas de données chiffrées claires en imperméabilité. D’après plusieurs retours, que confirme aussi la presse spécialisée, <strong>elle privilégierait nettement la respirabilité</strong> au détriment de l’imperméabilité pure : « pas faite pour des jours de pluie battante ».'],
      p.draw('x-tnf','Croquis au crayon de Malik en The North Face Summit Superior, la main sur le cordon du bas.','tnf-ourlet','La The North Face Summit Superior FutureLight, prévue au départ.',haut=True)),
     ('Puis la OR est arrivée',['J’ai eu la chance de récupérer cette Outdoor Research (OR) Helium UL, et ça tombait bien : avant le départ, j’ai pu <strong>porter les deux et faire des allers-retours comparatifs</strong> entre elles.','Spoiler : c’est finalement <strong>la OR</strong> que j’ai choisie pour traverser les Alpes.'],
      p.draw('x-vestes','Croquis au crayon des deux vestes rangées dans leur poche.','deux-vestes','Les deux vestes rangées dans leur poche : la OR à gauche, la TNF à droite.',haut=True)),
     ('Le matin, par-dessus mon hoodie',['Sur la Grande Traversée des Alpes (GTA), je l’ai surtout portée <strong>le matin par-dessus mon hoodie</strong>, quand j’avais trop froid pour partir juste avec ce haut, mais que je me réchauffais trop vite pour garder la doudoune.',f'Gros avantage par rapport à la doudoune : dès que j’avais chaud et qu’il fallait l’enlever, pas besoin d’ouvrir le sac. <strong>Je l’accrochais directement à l’extérieur</strong>, grâce aux élastiques de mon {RL}.'],
      f'<figure class="cx-draw is-video"><div class="cx-video">{v}</div><figcaption class="cx-legende">Dans le Beaufortain, sur la crête des Gittes : l’orage se rapproche au loin.</figcaption></figure>'),
     ('Un peu de pluie, un orage et des sommets',['Je l’ai aussi portée sous faible pluie, et même sous un bel orage… mais <strong>j’ai vite trouvé un abri</strong>, donc je n’ai pas vraiment pu l’éprouver.','<p class="cx-aparte">Tant mieux pour moi, tant pis pour vous.</p>','Enfin, je l’ai portée en grimpant quelques cols et petits sommets que je suis allé chercher en dehors du tracé de la GTA, <strong>surtout pour me protéger du vent avec l’altitude</strong>.'],
      p.draw('x-sommet','Croquis au crayon d’une pause au sommet, la Helium UL sur le dos.','or-sommet','Un jour off, sac posé pour la journée : je suis parti à l’assaut d’un sommet en mode trail.',haut=True)),
    ],fiche(('Les conditions de mon test','644 km','sur la Grande <br>Traversée des Alpes',['En juillet','Le matin et au vent des sommets','Comparée à la TNF avant le départ'],False),
            ('La météo','Clémente','faible pluie et un orage, <br>vite à l’abri',['Jamais de grosse pluie','Jamais de tempête'],True)))
    p.swap('contexte',c)
    planche(p,'x-planche','Croquis annoté de la Outdoor Research Helium UL, portée de face.','or-face','La Helium UL de face : zip YKK Aquaguard et poche poitrine zippée.',PL,part=74,legende='')
    p.sub(r'\n\s*<p>Un retour complémentaire arrivera[^\n]*</p>','')
    p.sub(r'<p class="lead-statement">.*?</p>','<p class="lead-statement">Entre la OR (Outdoor Research) et la TNF (The North Face), c’est elle que j’ai choisie pour traverser les Alpes : <strong>une veste de pluie minuscule une fois rangée</strong>, au prix d’un côté « sauna » dès que l’effort monte.</p>')
    s=p.sec('resume');n=re.sub(r'\n\s*<div><dt>Respirabilité</dt>.*?</div>','',s);n=re.sub(r'\n\s*<p class="star-note">.*?</p>','',n,flags=re.S);n=re.sub(r'\n\s*<p class="resume-honest">.*?</p>','',n,flags=re.S)
    n=n.replace('Là où la OR gagne','Points forts').replace('Là où la TNF gagne','Points à surveiller')
    for a,b in (('Une capuche nettement','<li><strong>Une capuche très bien conçue,</strong> qui tient sur la tête comme dans le dos.</li>'),
      ('Le poids et la compacité','<li><strong>Le poids et la compacité :</strong> elle se glisse dans une ceinture de trail.</li>'),
      ('Un rassurant 20K','<li><strong>Une coupe stable</strong> pour courir.</li>'),
      ('La respirabilité','<li><strong>La respirabilité,</strong> en retrait à l’effort.</li>'),
      ('Le confort de port','<li><strong>Un toucher plastique</strong> et du bruit à chaque mouvement.</li>\n              <li><strong>Une imperméabilité que je n’ai pas pu éprouver</strong> sous une pluie battante.</li>')):
        n,k=re.subn(r'<li><strong>'+a+r'[^\n]*</li>',lambda m:b,n);assert k==1,a
    p.rep(s,n)
    s=p.sec('caracteristiques');n=s
    for a,b in (('<dd>162 g seulement','<dd><strong>162 g</strong> seulement'),('<dd>Toray Dermizax 3D, 2,75 couches','<dd><strong>Toray Dermizax 3D</strong>, 2,75 couches'),('<dd>20 000 mm de colonne d’eau','<dd><strong>20 000 mm</strong> de colonne d’eau'),('DWR sans PFAS','avec un traitement déperlant (DWR) sans PFAS'),
      ('Coutures full seam-taped, zip YKK Aquaguard, capuche à armature, poche poitrine zippée faisant stuff sack, cordons de serrage à l’ourlet, poignets ajustés','Toutes les coutures étanchées, zip YKK Aquaguard, capuche à armature, poche poitrine zippée dans laquelle la veste se range, cordons de serrage à l’ourlet, poignets ajustés')):
        assert a in n,a;n=n.replace(a,b)
    p.rep(s,n)
    p.rep('data-title="Ce que j’ai aimé sur la OR"','data-title="Ce que j’ai aimé"');p.rep('<h2>Ce que j’ai aimé sur la OR</h2>','<h2>Ce que j’ai aimé</h2>')
    bord(p,'deux-vestes','x-compacite')
    p.rep('<p>162 g, ça se fait totalement oublier dans le sac. Dans ma pratique trail c’est aussi un gros avantage : je peux carrément la ranger dans ma ceinture de trail. C’est pour dire la compacité de la bête.</p>\n            <p>La TNF (à droite, 230 g) est <strong>un cran en dessous</strong> là-dessus.</p>','<p>Elle se fait totalement oublier dans le sac. Dans ma pratique trail c’est aussi un gros avantage : <strong>je peux carrément la ranger dans ma ceinture</strong>. C’est pour dire la compacité de la bête.</p>\n            <p>La TNF, avec ses 230 g, est un cran en dessous là-dessus.</p>')
    p.rep('data-title="Ce que la TNF fait mieux"','data-title="Ce que j’ai moins aimé"');p.rep('<h2>Ce que la TNF fait mieux</h2>','<h2>Ce que j’ai moins aimé</h2>')
    p.rep('Soyons honnête, le duel ne va pas à sens unique.','Soyons honnête, le duel ne va pas à sens unique : <strong>sur le confort, la TNF fait mieux</strong>.')
    p.rep('<p>La OR est plus bruyante et plus « plastique » à ce niveau.</p>','<p>À ce niveau, <strong>on l’entend quand on bouge</strong> et son toucher rappelle clairement le plastique.</p>')
    p.rep('<p>La TNF est plus agréable à porter. Elle donne','<p>Elle donne')
    p.rep('Son tissu, bien que plus épais, est plus souple, presque doux au toucher.','Son tissu, bien que plus épais, est plus souple, <strong>presque doux au toucher</strong>.')
    p.rep('Match nul, chacune son truc','Chacune son truc')
    ph=photo_de(p,'comparaison');p.rep(p.sec('comparaison'),'')
    f=vers_cmp('https://claude.ai/artifact/MqPcBHcgPjms3uB3qbPxK5','Avec toutes ces membranes, on finit par s’y perdre, non ?','C’est pour ça que j’ai créé <strong>un comparateur de vestes de pluie</strong>. '+CMP,'Ouvrir le comparateur de vestes de pluie')
    z='(max-width: 700px) 46vw, 40vw'
    p.rep(p.sec('pour-qui'),concurrence('Et chez les autres ?','La Helium UL se place sur le créneau de la <strong>veste de pluie ultralight d’urgence</strong>, celle qu’on emporte sans y penser et qu’on sort quand le ciel tourne. Face à elle, la Summit Superior joue une autre partition.',[
      cote(p,None,None,'Pour la compacité','Outdoor Research','Helium UL','<strong>Elle disparaît dans une ceinture de trail</strong>, avec une capuche bien plus enveloppante.',True,p.img('duel-or-2','Malik en Outdoor Research Helium UL, la main sur la poche poitrine.',z)),
      cote(p,None,None,'Pour l’effort soutenu','The North Face','Summit Superior','<strong>Plus respirante et plus confortable</strong>, elle reste agréable quand le rythme monte.',False,p.img('duel-tnf-2','Malik en The North Face Summit Superior, en train de serrer le cordon du bas de la veste.',z)),
     ],'is-duo',ph,f)+'\n'+p.sec('pour-qui'))
    p.rep('<h3>Tu veux la veste de pluie la plus légère possible.</h3>\n          <p>Tu veux la veste de pluie <strong>la plus légère et la plus compacte possible</strong>, celle qui disparaît dans un sac ou une ceinture de trail ; tu cours','<h3>Tu veux la veste de pluie la plus légère possible.</h3>\n          <p>Tu la gardes <strong>toujours avec toi, au cas où</strong>, sans vouloir y laisser de la place ; tu cours')
    s=p.sec('bilan');n=re.sub(r'\n\s*<aside class="rain-cta".*?</aside>','',s,flags=re.S)
    n=re.sub(r'<p>C’est sans doute le compromis.*?(?=\n\s*<div class="stamp")',lambda m:'<p>C’est sans doute le compromis consenti pour une meilleure imperméabilité. Le hic, c’est que <strong>je n’ai pu éprouver ni l’une ni l’autre sous une pluie vraiment sévère</strong>. Mon bilan vaut donc pour le poids, la capuche et le confort, pas pour une journée entière sous des trombes d’eau.</p>',n,count=1,flags=re.S)
    n=n.replace('Plume validée · Pluie attendue ·','Helium UL · 644 km de GTA ·').replace('Verdict<br>à suivre','Plume<br>validée');assert 'rain-cta' not in n and 'prochain retour' not in n;p.rep(s,n)
    return p
