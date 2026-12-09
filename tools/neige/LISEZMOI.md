## Neige fond blanc : le style de tous les tests matos (9 déc. 2026)
Décision de Malik : tous les tests passent en Neige v2, fond blanc pur (#ffffff), sans Fraunces. Le papier #f7f4ee ne sert plus qu'aux cartes.
Ordre des CSS (fichier thème) : common, neige, carnet-extra, mobile-common, carnet-extra2, neige-blanc, contraste
  cat common.css neige.css carnet-extra.css mobile-common.css carnet-extra2.css neige-blanc.css contraste.css > /tmp/neige-blanc.full.css
1. Fonds de section clairs : mklight.py ASSETS NAME color SRC [YFRAC] (depuis l'original couleur) ou mono j-NAME.webp (pas d'original : gris chaud clair)
2. Conversion sur place d'un dossier carnet-* : neige_page.py DIR /tmp/neige-blanc.full.css neige-blanc.json limites,bilan[,merci] [EXTRA.css]
   EXTRA = réglages propres à la fiche, ajoutés tout à la fin (hero-mobile.css pour BD, neige-blanc-extras/<dossier>.css pour les autres : voile mobile d'origine du hero, masque haut de photo)
3. bash build.sh, puis publier page.html comme index.html + style.css + assets/l-*.
