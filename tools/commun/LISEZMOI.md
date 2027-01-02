# En-tête, menus, loupe et pied de page communs
`python3 -I construire.py <version en ligne> <sortie>` : passe sur toutes les pages du site (accueil, Tests, Outils,
Qui je suis, sept tests, trois comparateurs) l'en-tête et le pied de page de l'accueil.
- Le script part des pages d'AVANT le 2 janvier 2027 (en-têtes différents). Pour une retouche, modifier `entete()` ou `pied()`,
  puis remplacer le bloc <header>… menu mobile et le <footer> des pages en ligne.
- Fichiers par page : commun-site.css, nav.js, barre.js, search.js, loupe-test.js (tests). Dans les comparateurs, tout est dans index.html.
- Liens vers Tests et Outils depuis un autre artifact : accueil + #tous-les-tests, #tous-les-outils, #chaussures, #vetements, #sacs, #couchage.
