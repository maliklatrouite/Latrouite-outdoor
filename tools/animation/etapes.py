"""Remplace la planche annotée des caractéristiques par la scène animée, dans index.html et page.html.
   usage : python3 etapes.py <page> <fichier html>..."""
import sys,re,json
V=json.load(open('/home/user/w/an/out/vues.json'))
def dl(*r):return '<dl class="sheet-details">'+''.join(f'<div><dt>{a}</dt><dd>{b}</dd></div>' for a,b in r)+'</dl>'
def p(*t):return ''.join(f'<p>{t[0]}</p>' if i==0 else f'<p class="ec-more">{x}</p>' for i,x in enumerate(t))
note=lambda t:f'<p class="ec-note">{t}</p>'
# étape : titre, texte, vue, zones en couleur, cadrage [centre x, centre y, largeur, hauteur], repères (x, y, mot, classe), tracé ocre
P={
'bd':dict(alt='Le Black Diamond Speed Zip 33 dessiné au crayon ; chaque partie dont parle le texte prend ses couleurs.',poster=(1000,1279),E=[
 ('',dl(('Poids','<strong>990 g</strong> à vide (taille M)'),('Volume','33 L, non modulable')),'bd-sac',[],[.45,.51,.72,.92],[],None),
 ('L’ouverture',p('Un <strong>grand zip</strong> court d’une épaule à l’autre, en passant par le sommet.')+note('D’après un visuel SportOkay.'),'bd-zip',[0],[.5,.5,1,1],[(.6,.125,'Grand zip','up')],[[(.775,.07),(.7,.09),(.6,.125),(.5,.165),(.44,.21),(.40,.26),(.385,.33),(.38,.44)]]),
 ('Le portage du matos',p('Les crampons ont leur emplacement à l’extérieur, le piolet son <strong>système de fixation</strong>, et le casque se range sous le porte-casque, sur le dessus.'),'bd-sac',[1],[.47,.45,.66,.76],[(.36,.2,'Porte-casque','tag left'),(.44,.66,'Crampons','tag left'),(.685,.62,'Piolet','tag')],None),
 ('La compression',p('Des <strong>sangles latérales</strong> resserrent le sac sur son chargement.'),'bd-sac',[2],[.5,.53,.9,.74],[(.75,.41,'Sangle latérale','tag')],None),
 ('Les poches',p('Les poches zippées sont <strong>bien placées pour l’organisation</strong>.'),'bd-sac',[3],[.45,.51,.72,.92],[],None)]),
'or':dict(alt='La Outdoor Research Helium UL dessinée au crayon ; chaque partie dont parle le texte prend ses couleurs.',poster=(1100,1409),E=[
 ('',dl(('Poids','<strong>162 g</strong> seulement, une vraie plume'),('Prix','225 € catalogue')),'or-veste',[],[.5,.56,.8,.86],[],None),
 ('Le tissu',p('C’est du nylon 15D ripstop, 100 % nylon, avec un traitement déperlant (DWR) <strong>sans PFAS</strong>.'),'or-veste',[0],[.5,.64,.8,.58],[],None),
 ('La membrane',p('<strong>Toray Dermizax 3D</strong>, 2,75 couches <span class="dd-aside">(ouais, 2,75… déjà que je galérais avec le 2, le 2,5 et le 3 couches ; là, me demandez pas, c’est ce qu’annonce OR)</span>'),'or-membrane',[0],[.48,.5,.96,.96],[],None),
 ('Les chiffres annoncés',dl(('Imperméabilité','<strong>20 000 mm</strong> de colonne d’eau (20K Schmerber)'),('Respirabilité','20 000 g/m²/24 h (MVTR)<sup class="star">*</sup>'))+note('* Chiffre relayé par les revendeurs ; Outdoor Research n’affiche qu’une échelle « très respirante » sur son site.'),'or-membrane',[0],[.42,.42,.5,.5],[],None),
 ('La capuche',p('Elle a une <strong>armature</strong>. Le zip est un YKK Aquaguard, et toutes les coutures sont étanchées.'),'or-capuche',[0,1],[.45,.42,.9,.84],[(.27,.14,'Armature','tag left'),(.475,.68,'Zip Aquaguard','tag left')],None),
 ('Les finitions',p('Les <strong>poignets sont ajustés</strong>, et des cordons permettent de serrer l’ourlet.'),'or-poignet',[0],[.5,.5,.98,.9],[(.5,.42,'Poignet ajusté','tag up')],None),
 ('Le rangement',p('La poche poitrine est zippée, et <strong>la veste se range dedans</strong>.'),'or-poche',[1],[.5,.5,1,.95],[],None)]),
'force':dict(alt='Le Rab Force Hoody dessiné au crayon ; chaque partie dont parle le texte prend ses couleurs.',poster=(1100,1416),E=[
 ('',dl(('Poids','<strong>187 g</strong> en taille M, pesé chez moi : ça correspond'),('Prix','65 €')),'f-profil',[],[.4,.53,.82,.9],[],None),
 ('Le tissu',p('<strong>Dryflo™ Solar Double Jersey</strong> : une maille double de 125 g/m², en polyester 100 % recyclé, sans PFAS et avec un traitement anti-odeur.'),'f-profil',[0],[.34,.47,.7,.56],[],None),
 ('La protection solaire',p('Elle est certifiée <strong>UPF 40+</strong>. La capuche ajustée et le col montant couvrent la tête et le cou.'),'f-profil',[1],[.45,.27,.42,.34],[(.56,.2,'Capuche ajustée','tag'),(.46,.34,'Col montant','tag')],None),
 ('La coupe',p('Elle est standard, ni slim ni ample. Les <strong>coutures d’épaules tombantes</strong> apportent du confort sous les bretelles du sac.'),'f-profil',[2],[.45,.45,.6,.44],[(.5,.44,'Couture tombante','tag left')],None),
 ('Les poignets',p('Les manches ont des <strong>passe-pouces</strong>.'),'f-pouces',[0],[.5,.5,1,.9],[(.69,.4,'Passe-pouces','tag up')],None),
 ('Les usages annoncés',p('Escalade, randonnée, alpinisme et rando de plusieurs jours.')+note('Visiblement, j’avais un truc à montrer.'),'f-profil',[3],[.4,.53,.82,.9],[],None)]),
'mythic':dict(alt='La Rab Mythic Alpine Light dessinée au crayon ; chaque partie dont parle le texte prend ses couleurs.',poster=(1000,1334),E=[
 ('',dl(('Poids','<strong>252 g</strong> en taille M, une plume'),('Prix','300 €')),'m-veste',[],[.465,.5,.82,.75],[],None),
 ('Le garnissage',p('<strong>Duvet d’oie 900 cuin</strong> avec traitement hydrophobe.','Le cuin mesure le pouvoir gonflant : plus il est élevé, plus le duvet emprisonne d’air pour son poids.'),'m-caissons',[0],[.5,.5,1,.98],[],None),
 ('Le renfort synthétique',p('De l’isolant <strong>PrimaLoft® Gold</strong> complète le duvet sur les flancs, les épaules, les poignets et la base de la capuche, là où le duvet craindrait l’humidité, j’imagine.')+note('Zones placées à titre indicatif.'),'m-veste',[0],[.52,.48,.82,.72],[(.28,.3,'Épaule','tag left'),(.57,.21,'Base de la capuche','tag'),(.33,.66,'Poignet','tag left')],None),
 ('Le tissu extérieur',p('<strong>Pertex® Quantum 10D</strong>, coupe-vent, ripstop pour la durabilité, et déperlant sans PFAS.'),'m-caissons',[0],[.5,.34,.62,.4],[],None),
 ('La capuche',p('Elle est <strong>ajustée</strong>.'),'m-capuche',[0],[.5,.42,.95,.8],[],None),
 ('La coupe et les détails',p('Étroite (slim), pour le gain de poids, je suppose. La veste a deux poches mains zippées, un <strong>cordon de serrage à l’ourlet</strong> et un sac de rangement fourni.')+'<p class="ec-note">(Ouais, je me la pète avec des termes techniques que je ne maîtrise pas.)</p>','m-veste',[3],[.52,.5,.82,.75],[(.61,.755,'Cordon de serrage','tag down')],None)]),
'ultra':dict(alt='Le Rab Ultrasphere 5 dessiné au crayon ; chaque partie dont parle le texte prend ses couleurs.',poster=(900,1704),E=[
 ('',dl(('Poids','<strong>345 g</strong> le matelas seul, environ 420 g avec housse, pump sack et kit'),('Prix','200 € en Regular, 220 € en Wide et Long Wide')),'u-matelas',[],[.5,.5,1,1],[],None),
 ('L’épaisseur',p('<strong>8 cm</strong>, généreux pour un ultralight.')+note('Coupe dessinée à titre indicatif.'),'u-coupe',[],[.5,.45,1.02,.6],[(.045,.18,'8 cm','up')],[[(.045,.18),(.045,.44),(.045,.71)],[(.035,.18),(.055,.18)],[(.035,.71),(.055,.71)]]),
 ('L’isolation',p('Une double couche de film réfléchissant <strong>TILT</strong> et des chambres d’air décalées piègent la chaleur.','La R-value est de <strong>5,5</strong>. C’est la mesure de l’isolation : plus le chiffre est élevé, mieux le matelas coupe du froid du sol.')+note('Coupe dessinée à titre indicatif.'),'u-coupe',[0],[.5,.45,.8,.7],[(.45,.2,'Chambres décalées','tag up'),(.5,.5,'Films réfléchissants','tag down')],None),
 ('Le tissu',p('C’est du polyester 20D <strong>recyclé</strong>, sans PFAS.'),'u-matelas',[0],[.5,.47,1,.4],[],None),
 ('La valve',p('Elle a <strong>deux étages</strong> : un cran pour gonfler avec clapet anti-retour, un second pour dégonfler d’un coup.'),'u-valve',[0],[.5,.47,.9,.8],[],None),
 ('Les versions',p('Regular (forme mummy, celle que j’ai testée), Regular Wide et Long Wide.','La largeur est de <strong>51 cm</strong> en Regular, comme la plupart des matelas de ce format.'),'u-matelas',[1],[.5,.5,1,1],[(.478,.968,'51 cm','down court')],[[(.257,.968),(.478,.968),(.698,.968)],[(.257,.958),(.257,.978)],[(.698,.958),(.698,.978)]])]),
}
# cadrage propre au téléphone
TEL={('bd',1):[.5,.45,1,1.16],('ultra',5):[.5,.53,1,1.12]}
def scene(pg):
    o=P[pg];E=o['E'];vs={};et=[];pins=[];g=[]
    for i,(t,x,v,z,c,pp,tr) in enumerate(E):
        vs[v]=V[v];k=dict(v=v,z=z,c=c)
        if tr:k['trait']=tr
        if (pg,i) in TEL:k['t']=TEL[pg,i]
        if v=='u-coupe':k['gonfle']=1;vs[v]={**V[v],'socle':.71}
        et.append(k)
        for a,b,m,cl in pp:pins.append(f'<div class="ec-pin {cl}" data-at="{i}" data-x="{a}" data-y="{b}"><span>{m}</span></div>')
        g.append(f'          <div class="ec-group{" on" if i==0 else ""}">'+(f'<h3>{t}</h3>' if t else '')+x+'</div>')
    w,h=o['poster'];return f'''<section class="chapter specs is-ec" id="caracteristiques" data-title="Les caractéristiques" data-scene="stone">
      <div class="ec">
        <header class="sec-head">
          <p class="eyebrow">Fiche technique</p>
          <h2>Les caractéristiques</h2>
        </header>
        <div class="ec-stage" role="img" aria-label="{o['alt']}">
          <img class="ec-poster" src="assets/x-planche.webp" alt="" width="{w}" height="{h}" loading="lazy" decoding="async">
          <canvas aria-hidden="true"></canvas>
          <svg class="ec-draft" aria-hidden="true"><path class="ec-trace is-halo" pathLength="1"/><path class="ec-trace" pathLength="1"/></svg>
          <div aria-hidden="true">{''.join(pins)}</div>
        </div>
        <div class="ec-list">
{chr(10).join(g)}
        </div>
      </div>
      <script type="application/json" id="ec-vues">{json.dumps(dict(vues=vs,etapes=et),separators=(',',':'),ensure_ascii=False)}</script>
'''
if __name__=='__main__':
    pg=sys.argv[1]
    for f in sys.argv[2:]:
        s=open(f).read();i=s.rindex('<section',0,s.index('id="caracteristiques"'));j=s.index('</section>',i)+10;old=s[i:j]
        k=re.search(r'\n *<div class="impressions-grid">.*(?=\n *</div>\s*</section>)',old,re.S);suite=f'      <div class="wrap">{k.group(0)}\n      </div>\n' if k else ''
        open(f,'w').write(s[:i]+scene(pg)+suite+'  </section>'+s[j:]);print(f,len(old),bool(k))
