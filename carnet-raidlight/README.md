# Carnet d’Endurance — Raidlight Ultralight 24–30 L

Nouvelle direction artistique de la page de test du Raidlight Ultralight 24–30 L.

- `index.html` : page autonome, prête à déposer sur n’importe quel hébergement statique (avec `style.css`, `app.js` et `assets/`).
- `page.html` : la même page sans l’enveloppe `<html>/<head>/<body>` (format d’aperçu Claude). Après une modification, lancer `./build.sh` pour régénérer `index.html`.
- `assets/hero-fg.webp` et `assets/nice-fg.webp` : sujets détourés posés au-dessus des photos pour faire passer les grands titres « derrière » (effet de profondeur).
- `assets/*-cut.webp` : packshots détourés pour les plaques studio.

Bibliothèques chargées depuis un CDN : GSAP 3.12.5 + ScrollTrigger (animations au scroll) et Lenis 1.1.13 (défilement fluide). Sans elles, la page reste complète et lisible, simplement sans animation.

## Fond « voyage » au scroll

- `#journey` (début de `page.html`) : un calque fixe derrière la page. Chaque section porte `data-scene` : soit un fond dégradé (`umber`, `stone`, `ochre`, `rust`, `dusk`), soit un paysage (`montblanc`, `minesdor`, `ridge`, `allos`), en alternance. Seule l’opacité change quand la section passe au milieu de l’écran, ce qui garde le scroll fluide ; le paysage suivant est chargé et décodé à l’avance.
- `assets/j-*.webp` (+ `-960` pour mobile) : paysages passés par le même étalonnage (noir chaud → terre d’ombre → ocre → crème), et les dégradés reprennent ces teintes.
- Photos du test en 600 / 1200 / 1800 px (`srcset`) : chaque appareil charge la taille utile.
- Photos Wikimedia Commons sous licence CC BY-SA 4.0 : auteurs et liens crédités dans le pied de page.
