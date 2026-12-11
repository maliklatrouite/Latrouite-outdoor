## Encart affiliation (11 déc. 2026)
Encart sobre, style Neige fond blanc, pour présenter un site partenaire, mettre en avant le code promo de Malik et signaler le lien affilié.

Règle de Malik : l'encart ne va que sur les tests où un article présenté (le produit testé ou un produit comparé sur la page) est vendu chez le partenaire. Une phrase de l'encart dit lequel.
Mention légale : badge « Collaboration commerciale » + ligne « Lien et code affiliés » (obligation en France), liens en rel="sponsored". On ne donne pas le taux de commission sur la page.
Transparence : on ajoute une petite ligne `<p class="affil-note">` dans l'encart Transparence du haut de page, sans toucher à la mention reprise du document.

### Partenaires
| id | Nom affiché | Site | Code | Remise |
|---|---|---|---|---|
| lyophilise | Lyophilise & Co (orthographe officielle, sans accent) | https://www.lyophilise.fr/ | MALIK | 10 % |

Source : Google Doc « CONTENU des sections », partie Partenariats (Drive SITE WEB).
Pour un nouveau partenaire : ajouter une ligne ici et son logo dans `logos/<id>.svg` (ou .png, en adaptant l'extension dans le snippet).

### Ajouter l'encart sur une fiche
1. `encart.html` : remplacer les {{…}} (titre, présentation en 1 ou 2 phrases qui cite l'article vendu, remise, pourquoi, texte du lien, mention). Le lien pointe vers la page produit ou la catégorie la plus utile.
2. Coller l'encart à la fin de la section où l'article est présenté (pas dans le hero ni dans « En résumé »).
3. Copier le logo dans `carnet-<…>/assets/partenaires/`, ajouter `affiliation.css` à la fin de `style.css`, monter le `?v=` du lien CSS, puis `bash build.sh`.
4. Le script du bouton « Copier » est dans le snippet ; il ne s'active qu'une fois par page.

### Pages équipées
- carnet-rab (Rab Ultrasphere 5) : après « Face à la concurrence ». Le Rab n'est pas vendu chez Lyophilise & Co, mais les 4 matelas comparés (NEMO Tensor All Season, Trail, Elite, Therm-a-Rest NeoAir XLite NXT) le sont. Lien vers la catégorie matelas gonflables.
- Vérifié le 11 déc. 2026, non vendus chez Lyophilise & Co : Rab Force Hoody, Rab Mythic Alpine Light, Rab Ultrasphere 5 (seul l'Ultrasphere 1.5 y est), Raidlight Ultralight 24–30 L, Outdoor Research Helium UL, Black Diamond Speed Zip 33 (Black Diamond y a seulement le Trail Vista 28). Pas d'encart sur ces pages.
