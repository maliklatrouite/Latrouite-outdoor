# Caractéristiques animées au défilement (tests sans vue éclatée 3D)
Ordre : coupe.py (coupe du matelas) → `python3 -I vues.py [filtre]` (crayon, photo détourée, zones, dans out/) → `bash poser.sh` (copie et monte les pages).
- vues.py : photo source, détourage et zones de chaque vue. crayon.py : rendu crayon.
- etapes.py : textes, vue, zones en couleur, cadrage [centre x, centre y, largeur, hauteur], légendes et tracé ocre de chaque étape.
- src/eclate.js : moteur commun (WebGL 2, sans bibliothèque). anim.css : ajouts à la fin de signature.css.
Nouveau test : ajouter ses vues dans vues.py et ses étapes dans etapes.py. Les chemins /home/user/w sont à adapter.
