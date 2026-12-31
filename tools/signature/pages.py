import sys,re
from refonte import *
MM='<a href="https://www.monsieurmatos.com/" target="_blank" rel="noopener noreferrer">Monsieur Matos</a>'
def photo_de(p,i):return re.search(r'<div class="sec-photo".*?</div>',p.sec(i),re.S).group(0)

def black_diamond():
    p=P('black-diamond')
    c=contexte('Pourquoi ce sac ?',[
     ('Un sacré binôme',[f'Avant tout, un grand merci à {MM}, dont les conseils m’ont orienté vers ce sac. Grâce à lui, je suis parti en stage d’initiation à l’alpinisme avec <strong>un compagnon fidèle (et léger)</strong> sur le dos. Pour une première, c’était un sacré binôme.'],
      p.draw('x-glacier','Croquis au crayon de deux alpinistes encordés sur un glacier des Écrins, le sac sur le dos.','bd-glacier','Sur le glacier, pendant le stage dans les Écrins.',haut=True)),
     ('Ma toute première immersion',['Ce sac m’a accompagné pendant <strong>3 jours d’initiation à l’alpinisme dans le massif des Écrins</strong>. C’était mon tout premier sac d’alpi, et aussi ma toute première immersion dans cet univers. Autant dire que je ne prétends pas avoir le recul d’un guide chamoniard… mais je peux vous livrer un retour honnête, et peut-être utile si vous débutez aussi dans la discipline.','<p class="cx-aparte">D’ailleurs, faudra que je vous raconte cette expérience un jour…</p>'],
      p.draw('x-montee','Croquis au crayon de la montée vers le Glacier Blanc, le sac sur le dos.','bd-montee','En montée en direction du Glacier Blanc, pendant le stage.')),
     ('Premières impressions',['Quand on vient du monde du trekking et du trail, comme moi, le Speed Zip 33 surprend. En randonnée, on est habitué à des sacs moelleux avec des poches partout ; en trail, à l’inverse, on joue la carte du minimalisme. Ici, c’est un entre-deux, avec sa propre philosophie et <strong>un système d’ouverture à zip… carrément original</strong>.'],
      p.draw('x-kit','Croquis au crayon du Speed Zip 33 posé sur les rochers, crampons, piolet et chaussures accrochés.','bd-kit','Au départ du stage, le sac à son plus chargé : crampons et piolet fixés, chaussures d’alpi accrochées sur le côté.',haut=True)),
    ],fiche(('Les conditions de mon test','3 jours','de stage dans <br>le massif des Écrins',['Glacier Blanc','Roche Faurio','Nuits en refuge','Taille M'],False),
            ('Mon profil','1<sup>er</sup>','sac d’alpinisme, <br>je viens du trail et du trek',['Initiation à l’alpinisme','Habitué aux sacs de rando moelleux'],True)))
    p.swap('contexte',c)
    planche(p,'x-planche','Croquis annoté du Black Diamond Speed Zip 33, crampons et piolet fixés.','bd-global','Vue globale du sac.',[(56,9,'Porte-casque'),(76,46,'Piolet'),(47,52,'Crampons','is-gauche is-long'),(24,72,'Sangles','is-gauche')],part=62)
    s=p.sec('caracteristiques');n=re.sub(r'\n      <div class="impressions-grid">.*?</figure>\n      </div>\n','\n',s,flags=re.S);assert n!=s
    n=n.replace('Fiche technique et premières impressions','Fiche technique').replace('<dd>Grand zip d’une épaule à l’autre, par le sommet</dd>','<dd><strong>Grand zip</strong> d’une épaule à l’autre, par le sommet</dd>').replace('<dd>990 g à vide (taille M)</dd>','<dd><strong>990 g</strong> à vide (taille M)</dd>')
    p.rep(s,n)
    ph=photo_de(p,'comparaison');p.rep(p.sec('comparaison'),'')
    p.rep(p.sec('pour-qui'),concurrence('Et chez les autres ?','Sur le terrain, mes compagnons de cordée avaient des modèles <strong>Simond</strong> plus accessoirisés. Voici, en une phrase par sac, ce qui peut faire pencher la balance.',[
      cote(p,'bd-cut','Le Black Diamond Speed Zip 33, crampons et piolet fixés','Pour grimper léger','Black Diamond','Speed Zip 33','<strong>Exactement ce qu’il faut pour grimper</strong>, et rien de plus : c’est un parti pris, et il faut le savoir avant d’acheter.',True),
      cote(p,'simond-alpinism33-cut','Sac d’alpinisme Simond Alpinism 33','Pour le rangement','Simond','Alpinism 33*','Plus accessoirisé, ce type de sac est aussi <strong>plus tolérant quand la charge varie</strong>.'),
      cote(p,'millet-mixt-cut','Sac à roll-top Millet Mixt 25+5','Pour une charge qui change','Millet','Mixt 25+5','Le haut s’enroule et <strong>le volume s’ajuste à ce qu’on emporte ce jour-là</strong>, comme sur mon <a href="https://claude.ai/artifact/RKHMaBmMpdR3AGfg74w1ie" target="_blank" rel="noopener noreferrer">Raidlight</a>.'),
     ],'is-haut is-3',ph,'      <p class="cotes-source">* Un sac du même genre que ceux de mes compagnons, mais pas exactement leur modèle. Visuels : Simond et Millet.</p>\n')+'\n'+p.sec('pour-qui'))
    bord(p,'bd-crampons','x-crampons');bord(p,'bd-cordee','x-cordee')
    p.rep('<p>990 g à vide, contre <strong>plus de 1,3 kg</strong> pour les modèles de mes compagnons de cordée. La différence se sent, surtout quand on empile crampons, baudrier, corde, doudoune et ravitaillement.</p>\n          <p>Même avec ses accessoires, le Zip 33 reste un excellent compromis poids / fonctionnalité / confort.</p>','<p>Sur un sac d’alpi, les grammes gagnés se sentent vraiment dès qu’on commence à empiler crampons, baudrier, corde, doudoune et barres énergétiques.</p>\n          <p>Même avec ses accessoires, le Zip 33 reste <strong>un excellent compromis entre le poids, la fonctionnalité et le confort</strong>.</p>')
    p.rep('<p>L’ouverture zippée est pratique, mais à l’usage j’ai compris concrètement ce que m’avait expliqué <a href="https://www.monsieurmatos.com/" target="_blank" rel="noopener noreferrer">Monsieur Matos</a> en visio : pour un stage en refuge avec des variations de charge quotidiennes, un système roll-top aurait probablement été plus adapté.</p>',f'<p>L’ouverture zippée est pratique, mais à l’usage j’ai compris concrètement ce que m’avait expliqué {MM} en visio : pour un stage en refuge avec des variations de charge quotidiennes, <strong>un système roll-top aurait probablement été plus adapté</strong>.</p>')
    s=p.sec('limites');n=re.sub(r'\n\s*<p class="advice">.*?</p>(?=\s*<p class="aside-line">Monsieur Matos)','',s,flags=re.S);assert n!=s;p.rep(s,n.replace('là où un sac à volume fixe devient tout flagada.','là où un sac à volume fixe <strong>devient tout flagada</strong>.'))
    return p

def rab_force():
    p=P('rab-force')
    v=re.search(r'<div class="ctx-video">.*?</div>',p.sec('hoody'),re.S).group(0)
    c=contexte('Important pour bien lire ce retour',[
     ('Deux hoodies pour traverser les Alpes',['Cet été, j’ai traversé les Alpes en autonomie sur la Grande Traversée des Alpes (GTA), mi-rando mi-trail, en mode ultralight et en plein juillet.','Je partais avec deux hoodies, le Patagonia Cap Cool Ultra et ce Rab Force. Et autant le dire tout de suite : <strong>en journée, c’est surtout le Patagonia que j’ai porté</strong>, beaucoup plus fin et respirant, donc mieux adapté aux grosses chaleurs estivales.'],
      p.draw('x-passerelle','Croquis au crayon de Malik qui traverse une passerelle en bois pendant la GTA.','f-passerelle','En journée, c’est le Patagonia Cap Cool Ultra que je portais.',haut=True)),
     ('Le soir, la nuit et les matins frais',['Le Rab, lui, je l’ai principalement utilisé <strong>le soir au camp, la nuit comme vêtement de couchage, et les matins frais</strong>.'],
      p.draw('x-vesper','Croquis au crayon de Malik au réveil dans sa tente, la capuche du Rab Force sur la tête.','f-vesper','Le hoody a clairement mieux dormi que moi. Il m’a souvent servi de vêtement de couchage.')),
     ('Pourquoi un hoody plutôt qu’un tee-shirt ?',['Sur cette GTA, je me protégeais du soleil avec trois choses seulement : mon hoody, ma casquette et mes lunettes. Et franchement, c’est d’une efficacité redoutable : <strong>pas un seul coup de soleil, zéro crème solaire en 20 jours</strong>.','<p class="cx-aparte">À nuancer : je ne suis pas du tout sensible aux coups de soleil, j’en attrape très rarement. Mais le principe fonctionne à merveille.</p>'],
      f'<figure class="cx-draw is-video"><div class="cx-video">{v}</div><figcaption class="cx-legende">Hoody, casquette et lunettes : mon trio anti-soleil (ici dans les Cévennes).</figcaption></figure>'),
     ('Pourquoi du synthétique plutôt que du mérinos ?',['Je viens du trail, j’ai l’habitude de ce type de textile : <strong>je le trouve plus respirant et il sèche plus vite</strong>.','Et petite surprise sur ces deux hoodies, le Patagonia comme le Rab : <strong>le traitement anti-odeur est bluffant</strong>. J’ai été soufflé de voir à quel point ça ne puait pas. (Ou alors c’est juste moi qui m’étais habitué aux senteurs montagnardes ?)'],
      p.draw('x-pano','Croquis au crayon de Malik sur une crête des Cévennes, en Rab Force Hoody.','f-pano','En test dans les Cévennes.',haut=True)),
    ],fiche(('Les conditions de mon test','20 jours','sur les 644 km <br>de la GTA, en juillet',['En autonomie','Rando et trail','Ultralight','Taille M'],False),
            ('Quand je le portais','Au frais','le soir, la nuit <br>et tôt le matin',['Au camp et au couchage','Le Patagonia prenait le relais en journée'],True)))
    p.rep(p.sec('hoody'),'');p.rep(p.sec('synthetique'),'');p.swap('contexte',c)
    planche(p,'x-planche','Croquis annoté du Rab Force Hoody, porté de profil face aux crêtes des Cévennes.','f-capuche-profil','Visiblement, j’avais un truc à montrer.',[(50,16,'Capuche ajustée'),(36,34,'Col montant','is-gauche'),(47,37,'Coutures tombantes','is-long')],part=80)
    p.rep('<dd>UPF 40+ certifié</dd>','<dd><strong>UPF 40+</strong> certifié</dd>');p.rep('<dd>187 g (taille M), pesé chez moi : ça correspond</dd>','<dd><strong>187 g</strong> en taille M, pesé chez moi : ça correspond</dd>')
    p.rep('<dd>Dryflo™ Solar Double Jersey (125 gsm), 100 % polyester recyclé, sans PFAS</dd>','<dd><strong>Dryflo™ Solar Double Jersey</strong>, une maille double de 125 g/m², 100 % polyester recyclé, sans PFAS</dd>')
    ph=photo_de(p,'concurrence');s=p.sec('concurrence');vs=re.findall(r'<video.*?</video>',s,re.S);p.rep(s,'')
    p.rep(p.sec('pour-qui'),concurrence('Et chez les autres ?','Voici le face-à-face avec le hoody que j’ai utilisé en parallèle, <strong>filmés tous les deux sur la GTA</strong>.',[
      cote(p,None,None,'Pour le temps frais','Rab','Force Hoody','<strong>Plus épais et plus couvrant</strong>, il prend l’avantage quand je marche tranquillement et qu’il fait plus frais.',True,vs[0]),
      cote(p,None,None,'Pour la forte chaleur','Patagonia','Cap Cool Ultra','<strong>Plus fin et plus respirant</strong>, c’est lui qui l’emporte chez moi quand je cours sous une forte chaleur.',False,vs[1]),
     ],'is-duo',ph)+'\n'+p.sec('pour-qui'))
    bord(p,'f-pouces','x-pouces');bord(p,'f-pano-buste','x-buste')
    s=p.sec('aime');n=re.sub(r'\n\s*<p class="impressions-intro".*?</p>','',s,count=1,flags=re.S)
    n=re.sub(r'\n\s*<h3 class="sub-head".*?</ul>\n',lambda m:notes([('Un textile de qualité','<strong>C’est ce qui m’a frappé en premier.</strong> On le sent dès qu’on l’enfile : il est agréable à porter, et la coupe est bien pensée, ni trop moulante ni trop large.'),('Un coloris clair','J’ai pris le blanc crème, et <strong>ça aide vraiment à repousser le soleil et la chaleur</strong>. Le style n’aide pas à avancer sur la GTA, mais c’est toujours agréable de porter un textile qu’on trouve beau.')]),n,count=1,flags=re.S);assert 'pp-notes' in n;p.rep(s,n)
    p.rep('<p>Mais je le reconnais : vu ma façon d’avancer sur cette GTA, je n’étais pas vraiment dans son usage idéal.</p>','<p>Mais je le reconnais : vu ma façon d’avancer sur cette GTA, <strong>je n’étais pas vraiment dans son usage idéal</strong>.</p>')
    bilan_craie(p,'x-bilan','Malik souriant au sommet d’une crête des Cévennes, en Rab Force Hoody, bâtons à la main.','Sur une crête des Cévennes, en plein soleil.')
    p.rep('<p>Pour de la rando plus classique, moins intense, par temps moyen à frais, il est top, que ce soit pour la qualité, la protection solaire, le confort ou la durabilité. En revanche, pour de la grosse chaleur ou des activités intenses, ce n’est pas lui que je choisirais.</p>','<p>Pour de la rando plus classique, moins intense, par temps moyen à frais, <strong>il est top</strong>, que ce soit pour la qualité, la protection solaire, le confort ou la durabilité. En revanche, pour de la grosse chaleur ou des activités intenses, ce n’est pas lui que je choisirais.</p>')
    p.sub(r'      <p>Je compte bien continuer.*?</p>\n','''        <div class="verdict-suite">
          <h3>Quelques mois plus tard</h3>
          <p>Depuis mon retour de la GTA, je l’ai repris pour mes sorties running et trail d’automne et d’hiver, et ça se confirme : <strong>c’est par temps frais qu’il est le meilleur.</strong> Le détail que j’apprécie le plus à l’usage, c’est le col de la capuche, qui remonte haut sur le cou : face à un tee-shirt classique, ça fait une vraie protection supplémentaire contre le froid.</p>
        </div>
''')
    p.rep(p.sec('mise-a-jour'),'')
    return p

def rab_mythic():
    p=P('rab-mythic')
    c=contexte('Important pour bien lire ce retour',[
     ('Un mois de juillet sur la GTA',['J’ai emporté cette doudoune sur la Grande Traversée des Alpes (GTA), en autonomie et avec une philosophie ultralight : <strong>20 jours en plein mois de juillet</strong>, et rarement à haute altitude.'],
      p.draw('x-bivouac','Croquis au crayon de Malik assis au bivouac, capuche de la doudoune sur la tête.','m-bivouac','Bien au chaud sur le bivouac, pendant la GTA.',haut=True)),
     ('Jamais de vraies conditions froides',['Autant le dire tout de suite : <strong>je n’ai jamais rencontré de vraies conditions froides</strong>. Elle m’a donc largement suffi, je n’ai jamais eu froid, mais je n’ai pas non plus pu éprouver ses limites thermiques réelles. Gardez-le en tête pour toute la suite de ce retour.'],
      p.draw('x-poignet','Croquis au crayon du poignet élastique de la doudoune.','m-poignet','Le poignet élastique.',haut=True)),
    ],fiche(('Les conditions de mon test','20 jours','sur les 644 km <br>de la GTA, en juillet',['En autonomie','Ultralight','Nuits en bivouac','Taille M'],False),
            ('L’altitude','2 800 m','au plus haut, <br>1 500 m au plus bas en général',['Rarement en haute altitude','Aucune nuit vraiment froide'],True)))
    p.swap('contexte',c)
    planche(p,'x-planche','Croquis annoté de la Rab Mythic Alpine Light, le cordon de serrage en main.','m-cordon','Le cordon de serrage à la base.',[(57,22,'Capuche ajustée'),(47,46,'Petits caissons','is-gauche is-long'),(56,76,'Cordon à l’ourlet','is-long')],part=72)
    s=p.sec('caracteristiques');n=re.sub(r'\n\s*<p class="impressions-intro">.*?</p>','',s,count=1,flags=re.S)
    n=n.replace('<dd>252 g (taille M), une plume</dd>','<dd><strong>252 g</strong> en taille M, une plume</dd>').replace('Duvet d’oie 900 cuin haut de gamme avec traitement hydrophobe, complété d’isolant synthétique PrimaLoft® Gold placé stratégiquement (flancs, épaules, poignets, base de la capuche), là où le duvet craindrait l’humidité, j’imagine','<strong>Duvet d’oie 900 cuin</strong> avec traitement hydrophobe (le cuin mesure le pouvoir gonflant : plus il est élevé, plus le duvet emprisonne d’air pour son poids), complété d’isolant synthétique PrimaLoft® Gold sur les flancs, les épaules, les poignets et la base de la capuche, là où le duvet craindrait l’humidité, j’imagine').replace('<dd>Pertex® Quantum 10D, coupe-vent','<dd><strong>Pertex® Quantum 10D</strong>, coupe-vent');assert n.count('<strong>')>=3;p.rep(s,n)
    ph=photo_de(p,'positionnement');p.rep(p.sec('positionnement'),'')
    p.rep(p.sec('pour-qui'),concurrence('Son positionnement','La Mythic Alpine Light joue clairement la carte du <strong>rapport chaleur/poids poussé à l’extrême</strong>. Rab annonce lui-même un niveau d’isolation modéré, et sa coupe étroite confirme l’intention.',[
      cote(p,'hero-fg','La Rab Mythic Alpine Light portée, de face','Pour la légèreté','Rab','Mythic Alpine Light','Une doudoune d’appoint, faite pour <strong>se glisser dans un système multicouche</strong> ou servir de couche chaude l’été en montagne, pas une doudoune d’expédition.',True)],
      'is-haut is-seul',ph,'      <p class="cotes-mot">C’est aussi ce qui explique son tarif : <strong>on paie le duvet, le tissu et la construction mixte</strong>, pas le volume d’isolation.</p>\n')+'\n'+p.sec('pour-qui'))
    bord(p,'m-caissons','x-caissons');bord(p,'m-capuche','x-capuche')
    s=p.sec('aime');n=re.sub(r'\n\s*<p class="impressions-intro".*?</p>','',s,count=1,flags=re.S)
    n=re.sub(r'\n\s*<h3 class="sub-head".*?</ul>\n',lambda m:notes([('Un poids plume dans le sac','Le rapport entre la chaleur, l’encombrement et le poids, <strong>c’est LE point fort</strong>. Elle se fait totalement oublier dans le sac.'),('De beaux matériaux','C’est un beau produit, où <strong>on sent immédiatement les matériaux haut de gamme</strong>.'),('Le cordon de serrage','Placé à la base, <strong>il empêche l’air de s’engouffrer par le bas</strong>. Un détail qui change tout.'),('Deux vraies poches','Toujours agréable de <strong>pouvoir mettre les mains au chaud</strong>.')]),n,count=1,flags=re.S);assert 'pp-notes' in n;p.rep(s,n)
    p.rep('Mais soyons transparent : je n’ai pas eu de conditions vraiment fraîches, donc je ne l’ai jamais mise à rude épreuve. Résultat, je m’en suis peut-être plus servi comme oreiller que comme apport thermique (ça fait cher l’oreiller, je vous l’accorde).','Il faut dire que je m’en suis peut-être <strong>plus servi comme oreiller que comme apport thermique</strong> (ça fait cher l’oreiller, je vous l’accorde).')
    bilan_craie(p,'x-bilan','Malik au bivouac sur la GTA, avec la Mythic Alpine Light.')
    p.rep('<p>Idéale comme doudoune d’appoint ultralight pour l’été en montagne ou comme couche dans un système multicouche.</p>\n','')
    p.sub(r'<p class="lead-statement">.*?</p>','<p class="lead-statement">Une vraie usine à gaz, vu toutes les technologies qu’elle embarque, et pourtant <strong>elle se fait oublier dans le sac</strong>. Une doudoune d’appoint aux finitions d’un autre niveau, à réserver aux nuits fraîches plutôt qu’au grand froid.</p>')
    s=p.sec('resume');n=re.sub(r'\n\s*<li><strong>La compressibilité.*?</li>','',s);n=re.sub(r'\n\s*<li><strong>Pas testée par vrai froid.*?</li>','',n)
    n=n.replace('<strong>Le rapport chaleur / poids / encombrement,</strong> LE point fort.','<strong>La chaleur</strong> qu’elle apporte pour si peu de poids.').replace('<strong>Une isolation volontairement modérée,</strong> pas faite pour le grand froid.','<strong>Une isolation volontairement modérée,</strong> que je n’ai pas pu éprouver par vrai froid.');assert n.count('<li>')==s.count('<li>')-2;p.rep(s,n)
    return p

def rab():
    p=P('rab')
    for a in ('rab','tensor-allseason','tensor-elite','tensor-trail','xlite-nxt'):
        i=Image.open(f'{R}/carnet-rab/assets/cmp-{a}.webp').convert('RGBA').rotate(90,expand=True);i.save(f'{R}/carnet-rab/assets/h-{a}.webp',quality=82,method=6)
    c=contexte('Important pour bien lire ce retour',[
     ('Mon rêve : traverser les Alpes',['Cet été, j’ai réalisé mon rêve : j’ai traversé les Alpes en autonomie, entre rando et trail, sur les 644 km de la <strong>Grande Traversée des Alpes (GTA)</strong>. Avec une philosophie ultralight assumée : un petit sac de trail et la chasse au moindre gramme.'],
      p.draw('x-anterne','Croquis au crayon d’une tente posée au bord du lac d’Anterne, face aux Fiz.','r-anterne','Bivouac au lac d’Anterne, face aux Fiz, pendant ma GTA.')),
     ('Mon gabarit',['Je fais 1,69 m pour environ 67 kg. Sur un matelas ultralight, donc étroit, <strong>être petit aide clairement au confort</strong>, et un grand gabarit ne vivra pas la même expérience.'],
      p.draw('x-tente','Croquis au crayon du matelas installé dans la tente.','r-tente','Installé dans la tente.',haut=True)),
     ('Vingt nuits en plein été',['Je suis parti en plein été, en dormant rarement au-dessus de 2&nbsp;000&nbsp;m. Je n’ai donc jamais approché les limites thermiques de ce matelas, et <strong>je ne peux pas vous dire ce qu’il vaut par vrai froid</strong>.'],
      p.draw('x-bivouac','Croquis au crayon d’un bivouac en forêt pendant la GTA.','r-bivouac','Au bivouac sur la GTA, devant la tente.',haut=True)),
    ],fiche(('Les conditions de mon test','20 nuits','de bivouac <br>sur les 644 km de la GTA',['En autonomie','Rando et trail','Ultralight','En plein été'],False),
            ('Mon gabarit','1,69 m','pour environ <br>67 kg',['Version Regular, forme mummy','Un petit sac de trail'],True)))
    p.swap('contexte',c)
    planche(p,'x-planche','Croquis annoté du Rab Ultrasphere 5 gonflé, vu du dessus.','r-salon','Le matelas gonflé, en version Regular (forme mummy).',[(55,30,'Chambres décalées','is-long'),(28,62,'Tissu 20D','is-gauche'),(72,88,'51 cm de large')],part=54)
    s=p.sec('caracteristiques');n=re.sub(r'\n\s*<p class="impressions-intro">.*?</p>','',s,count=1,flags=re.S)
    n=n.replace('<dd>345 g le matelas seul','<dd><strong>345 g</strong> le matelas seul').replace('<dt>R-value</dt><dd>5,5</dd>','<dt>R-value</dt><dd><strong>5,5</strong>. C’est la mesure de l’isolation : plus le chiffre est élevé, mieux le matelas coupe du froid du sol</dd>').replace('Double couche de film réfléchissant TILT et chambres','Double couche de film réfléchissant <strong>TILT</strong> et chambres');assert '5,5</strong>' in n;p.rep(s,n)
    ph=photo_de(p,'comparaison');p.rep(p.sec('comparaison'),'')
    f='(max-width: 700px) 40vw, 30vw'
    p.rep(p.sec('usage'),concurrence('Et chez les autres ?','Dans le monde du trekking, on entend surtout parler du <strong>Therm-a-Rest NeoAir XLite NXT</strong> et des <strong>NEMO Tensor</strong>. C’est là que ce Rab devient vraiment intéressant.',[
      cote(p,'h-rab','Le Rab Ultrasphere 5 vu du dessus','Pour le compromis','Rab','Ultrasphere 5','Sur le papier, <strong>l’un des meilleurs équilibres entre chaleur, poids et prix</strong>. Dommage que la marque soit moins connue sur ce segment.',True),
      cote(p,'h-tensor-allseason','Le NEMO Tensor All Season vu du dessus','Pour la même chaleur','NEMO','Tensor All Season','Annoncé <strong>aussi isolant</strong>, il est un peu plus lourd et un peu plus cher.'),
      cote(p,'h-xlite-nxt','Le Therm-a-Rest NeoAir XLite NXT vu du dessus','Pour la référence','Therm-a-Rest','NeoAir XLite NXT','<strong>Le plus connu des cinq</strong>, annoncé moins isolant et un peu plus lourd.'),
      cote(p,'h-tensor-trail','Le NEMO Tensor Trail vu du dessus','Pour gonfler vite','NEMO','Tensor Trail','<strong>Son gonflage est nettement plus fluide</strong>, mais il est bien moins isolant.'),
      cote(p,'h-tensor-elite','Le NEMO Tensor Elite vu du dessus','Pour gagner du poids','NEMO','Tensor Elite','<strong>Le plus léger des cinq</strong>, et aussi le moins isolant.'),
     ],'',ph,'      <p class="cotes-source">Je compare ici les chiffres annoncés par les marques en décembre 2026, pas des ressentis. Visuels : Rab, NEMO, Therm-a-Rest (via Bergfreunde, Sportfits, Snowleader et Lyophilise).</p>\n')+'\n'+p.sec('usage'))
    bord(p,'r-compact','x-compact');bord(p,'r-logo','x-logo')
    p.rep('j’avais clairement plus de R-value qu’il n’en fallait. J’ai même eu chaud certaines nuits en vallée','<strong>j’avais clairement plus de R-value qu’il n’en fallait</strong>. J’ai même eu chaud certaines nuits en vallée')
    p.rep('<p>C’est LE point fort. Il se fait oublier dans le sac','<p>Il se fait oublier dans le sac')
    p.rep('<p>Parti en plein été et dormant rarement au-dessus de 2&nbsp;000&nbsp;m d’altitude, <strong>','<p>À cette saison et à ces altitudes, <strong>')
    p.sub(r'<p class="lead-statement">.*?</p>','<p class="lead-statement">Un matelas construit autour d’un seul objectif, <strong>le meilleur rapport possible entre la chaleur, le poids et l’encombrement</strong>, et il le tient.</p>')
    s=p.sec('resume');n=re.sub(r'\n\s*<li><strong>(Un gonflage un peu|Une valve tout|Du bruit au|Le pump sack|Étroit en).*?</li>','',s)
    n=n.replace('<li><strong>Un revêtement qui glisse,</strong> sans anti-glisse.</li>','<li><strong>Un gonflage un peu laborieux,</strong> entre le sac de gonflage et la valve.</li>\n              <li><strong>Un revêtement qui glisse</strong> et du bruit au rangement.</li>\n              <li><strong>Étroit en version Regular,</strong> avec ses 51 cm.</li>').replace('<strong>L’encombrement et le poids :</strong> il se fait oublier dans le sac.','<strong>L’encombrement et le poids,</strong> parfaits pour un petit sac.').replace('<strong>Le confort :</strong> 8 cm, bien moelleux.','<strong>Le confort,</strong> bien moelleux.')
    assert n.count('<li>')==s.count('<li>')-3,(n.count('<li>'),s.count('<li>'));p.rep(s,n)
    bilan_craie(p,'x-bilan','Au bivouac sur la GTA, en train de gonfler mon matelas devant la tente.')
    p.rep('<p>Pour un petit gabarit, ou quelqu’un qui n’a pas forcément besoin d’un confort 4 étoiles en bivouac, c’est un vrai bon choix. Je ne l’ai utilisé qu’en été : s’il isole aussi bien par temps froid que sa R-value de 5,5 le promet, c’est l’un des meilleurs matelas du marché en isolation, poids et compacité.</p>','<p>Pour un petit gabarit, ou quelqu’un qui n’a pas forcément besoin d’un confort 4 étoiles en bivouac, <strong>c’est un vrai bon choix</strong>. Je ne l’ai utilisé qu’en été : s’il isole aussi bien par temps froid que sa R-value le promet, c’est l’un des meilleurs matelas du marché.</p>')
    return p

if __name__=='__main__':
    from pages_or import outdoor_research
    from pages_sac import raidlight
    for d in sys.argv[1:] or ('black_diamond','rab_force','rab_mythic','rab','outdoor_research','raidlight'):fin(globals()[d]())
