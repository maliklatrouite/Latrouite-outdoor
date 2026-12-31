RED=(345,22,.5,.3); BLUE=(195,230,.4,.25); VERT=(50,85,.35,.2); JAUNE=(45,75,.45,.35)
J=[
 # Black Diamond Speed Zip 33
 ('black-diamond','scene','bd-montee','x-montee',dict(h=RED,bg=.6,box=(.12,0,1,1))),
 ('black-diamond','scene','bd-glacier','x-glacier',dict(h=RED,bg=.6,box=(0,.12,1,1),W=1100)),
 ('black-diamond','scene','bd-kit','x-kit',dict(h=RED,bg=.6,W=1100,box=(0,0,1,1))),
 ('black-diamond','objet','bd-cut','x-planche',dict(h=RED,W=1000)),
 ('black-diamond','bord','bd-crampons','x-crampons',dict(side='g')),
 ('black-diamond','bord','bd-cordee','x-cordee',dict(side='d',x0=.26)),
 ('black-diamond','bord','bd-sommet','x-bilan',dict(side='g',craie=1,x0=.26)),
 # Raidlight
 ('raidlight','scene','gta-course','x-course',dict(h=BLUE,zone=(.3,.3,.7,.55),box=(0,.12,1,.98),W=1100)),
 ('raidlight','scene','IMG_6081','x-sac',dict(bg=.55,lavis=.7,poly=[(.29,.33),(.45,.25),(.76,.27),(.82,.45),(.86,.65),(.77,.88),(.5,.93),(.33,.82),(.27,.62)],W=1100)),
 ('raidlight','scene','IMG_6040','x-poche',dict(bg=.55,lavis=.7,poly=[(.08,.42),(.78,.27),(.88,.38),(.84,.62),(.72,.74),(.22,.72)],W=1100)),
 ('raidlight','scene','IMG_6261','x-flasques',dict(bg=.8,lavis=.7,poly=[[(.26,.36),(.42,.36),(.45,.88),(.27,.88)],[(.5,.35),(.67,.35),(.68,.87),(.52,.88)]],W=1100)),
 ('raidlight','bord','IMG_6033','x-dos',dict(side='g',x0=.2)),
 ('raidlight','bord','IMG_6232','x-portage',dict(side='g',x0=.13)),
 ('raidlight','bord','IMG_6177','x-acces',dict(side='g',x0=.16)),
 ('raidlight','bord','IMG_6081','x-ripstop',dict(side='d',x0=.2)),
 # Outdoor Research
 ('outdoor-research','scene','tnf-ourlet','x-tnf',dict(box=(0,.08,1,1),bg=.9,W=1100)),
 ('outdoor-research','scene','deux-vestes','x-vestes',dict(h=VERT,box=(0,.22,1,1),bg=.85)),
 ('outdoor-research','scene','or-sommet','x-sommet',dict(fg='or-sommet-fg',box=(0,.1,1,1),bg=.5,W=1100)),
 ('outdoor-research','scene','or-face','x-planche',dict(h=(48,90,.35,.15),box=(0,.04,1,1),bg=.95,W=1100)),
 ('outdoor-research','bord','deux-vestes','x-compacite',dict(side='g',x0=.16)),
 ('outdoor-research','bord','or-vallon','x-bilan',dict(side='g',craie=1,x0=.14,W=1080)),
 # Rab Force
 ('rab-force','scene','f-passerelle','x-passerelle',dict(box=(0,.12,1,.95),bg=.7,W=1100)),
 ('rab-force','scene','f-vesper','x-vesper',dict(bg=.85,W=1100,box=(0,.1,1,1))),
 ('rab-force','scene','f-capuche-profil','x-planche',dict(bg=.75,W=1100,g=.7,box=(.1,.05,1,1),poly=[
   [(.33,.105),(.4,.09),(.47,.1),(.525,.18),(.5,.29),(.49,.32),(.4,.34),(.33,.36),(.36,.28),(.375,.2),(.35,.16),(.3,.125)],
   [(.33,.39),(.42,.345),(.53,.355),(.555,.4),(.53,.5),(.51,.57),(.47,.6),(.4,.5),(.28,.51),(.1,.52),(0,.515),(0,.445),(.12,.43),(.2,.43)],
   [(.27,.52),(.31,.57),(.45,.61),(.4,.64),(.26,.61)],[(.26,.62),(.4,.66),(.34,.68),(.26,.68)],[(.25,.7),(.32,.7),(.4,.735),(.52,.72),(.52,.8),(.27,.815)]])),
 ('rab-force','scene','f-pano','x-pano',dict(box=(0,.22,1,1),bg=.7,W=1100)),
 ('rab-force','bord','f-pouces','x-pouces',dict(side='d',x0=.16)),
 ('rab-force','bord','f-pano-buste','x-buste',dict(side='d',x0=.16,W=670)),
 ('rab-force','bord','f-sommet','x-bilan',dict(side='g',craie=1,x0=.26,W=1080)),
 # Rab Mythic
 ('rab-mythic','scene','m-bivouac','x-bivouac',dict(box=(0,.1,1,1),bg=1,W=1100,g=.95,hi=.95,line=1.3)),
 ('rab-mythic','scene','m-poignet','x-poignet',dict(h=JAUNE,box=(0,.1,1,1),bg=.9,W=1100,g=.9)),
 ('rab-mythic','objet','hero-fg','x-planche',dict(W=1100,k=.95,hi=.9,sans=(355,42,.25,.25),poly=[(.44,.2),(.62,.19),(.8,.3),(.92,.55),(.94,.68),(.78,.71),(.62,.76),(.36,.77),(.28,.72),(.08,.55),(.08,.48),(.2,.32)])),
 ('rab-mythic','bord','m-caissons','x-caissons',dict(side='g',W=861,x0=.2)),
 ('rab-mythic','bord','m-capuche','x-capuche',dict(side='d',x0=.16)),
 ('rab-mythic','bord','m-bivouac','x-bilan',dict(side='g',craie=1,x0=.2,W=1100)),
 # Rab Ultrasphere
 ('rab','scene','r-anterne','x-anterne',dict(bg=.75)),
 ('rab','scene','r-tente','x-tente',dict(lavis=.6,poly=[(.02,.06),(.08,.04),(.3,.045),(.4,.09),(.6,.195),(.8,.31),(1,.41),(1,.9),(.9,.83),(.75,.7),(.6,.6),(.5,.525),(.4,.44),(.3,.355),(.2,.265),(.1,.165),(.03,.1)],box=(0,.12,1,1),bg=.8,W=1100)),
 ('rab','scene','r-bivouac','x-bivouac',dict(box=(0,.1,1,.8),bg=.75,W=1100)),
 ('rab','scene','r-salon','x-planche',dict(bg=.45,W=900,c=(.5,.5,.75,.62),lavis=.6,poly=[(.27,.03),(.71,.03),(.74,.5),(.73,.92),(.28,.92),(.26,.5)])),
 ('rab','bord','r-compact','x-compact',dict(side='g',x0=.16,W=900)),
 ('rab','bord','r-logo','x-logo',dict(side='d',x0=.18)),
 ('rab','bord','r-bivouac','x-bilan',dict(side='g',craie=1,x0=.24,W=1100)),
]
