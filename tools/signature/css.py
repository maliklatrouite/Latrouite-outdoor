"""Assemble signature.css : la couche carnet de la page Pegasus Plus 2, reprise telle quelle, plus les réglages communs aux autres tests."""
import os
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../..')
L=open(R+'/carnet-nike-pegasus-plus-2/style.css').read().splitlines()
def bloc(a,b):
    i=next(k for k,l in enumerate(L) if l.startswith(a));j=next((k for k in range(i+1,len(L)) if b and L[k].startswith(b)),len(L));return '\n'.join(L[i:j])
B=[bloc('/* Les autres points aimés','/* Texte sous le duel'),bloc('/* Résumé : la carte est posée','/* Contexte */'),bloc('/* Bandes sombres : elles arrivent','/* Ce que j\'ai moins aimé */'),
 bloc('/* ---------- Fiche technique : la chaussure se démonte','/* Concurrence : le ressenti'),bloc("/* Vue éclatée façon croquis",'/* le gras fait'),
 bloc('/* ===== Le contexte en pages de carnet','/* ===== Fondus entre'),
 '\n'.join(l for l in bloc('/* ===== Fondus entre','/* ===== Sommaire').splitlines() if 'weak-wet' not in l),bloc('/* ===== Sommaire','/* Fiche technique : la mousse'),
 '\n'.join(l for l in bloc('/* ===== Signature carnet dans','/* Mousse réelle').splitlines() if 'vs-card' not in l),bloc('/* Renvoi vers le comparateur','/* == flèches'),bloc('/* == flèches',None)]
open(os.path.dirname(os.path.abspath(__file__))+'/signature.css','w').write('/* Signature carnet, commune à tous les tests matos. Fichier assemblé par tools/signature/css.py : ne pas le modifier à la main. */\n'+'\n'.join(B)+'\n'+open(os.path.dirname(os.path.abspath(__file__))+'/commun.css').read())
