/* Comparateur de montres GPS : le moteur du comparateur de Malik, posé dans la page Outils du site.
   Seules différences avec l'original : onglets en .cw-tabs, lightbox renommée, et le retour en haut
   ramène au début du comparateur plutôt qu'en haut de la page. */
function cwTop(onlyIfBelow){
  if(!window.__cwReady) return;
  var app=document.getElementById('cw-app'); if(!app) return;
  var hh=(document.getElementById('site-header')||{}).offsetHeight||70;
  var top=app.getBoundingClientRect().top+window.scrollY-hh-8;
  if(onlyIfBelow && window.scrollY<=top) return;
  window.scrollTo({top:top,behavior:'auto'});
}

// ============================================================
// BASE DE DONNÉES MONTRES — Matos
// Pour ajouter une montre : copier un bloc, remplir les champs. null = non vérifié.
// prix = prix catalogue de référence (€). prixPromo = optionnel (bon plan repéré).
// categorie : aventure | expedition | run | perf | lifestyle | plongee
// musique : "stream" (streaming Spotify/Deezer hors-ligne, sans tel) | "mp3" (fichiers MP3 via USB) | "aucune"
// ============================================================

const WATCHES = [
  // ===================== GARMIN FORERUNNER =====================
  { id:"fr55", marque:"Garmin", gamme:"Forerunner", categories:["run"], segment:"Running entrée de gamme",
    nom:"Forerunner 55", statut:"remplacée",
    prix:199.99, prixPromo:null, prixLabel:"~199,99 € (lancement)",
    ecran:"Transflectif", tactile:false, boitier:"Polymère, verre chimiquement transformé",
    tailles:"42 mm", poids:"37 g", atm:5, memoire:"32 Mo", gps:"GPS simple", multibande:false,
    autonomieMontre:14, autonomieGPS:20, autonomieGPSmax:20, carto:"aucune",
    musique:"aucune", garminPay:false, altibaro:false, hpMicro:false, solaire:false, led:false, eauLibre:false, triathlon:false,
    vigilance:"Pas de navigation GPS (pas de retour au point de départ selon un test), pas d'altibaromètre, pas de musique, pas de Garmin Pay",
    change:"Point de départ historique de la gamme", cible:"Débutant strict, budget minimal", liveTrack:false, positionnement:"L'entrée de gamme running historique de Garmin : simple, fiable, pour démarrer la course à pied sans se ruiner.", concurrents:["coros_pace3","fr70"], vigilanceCourt:"", points:["Interface simple et prise en main immédiate","Poids plume (37 g)","Garmin Coach adaptatif gratuit pour progresser"], concPhrases:{"coros_pace3":"plus complète (carto trace, multibande, musique MP3) pour un peu plus cher","fr70":"écran AMOLED tactile et GPS multi-GNSS en restant chez Garmin"} },
  { id:"fr70", marque:"Garmin", gamme:"Forerunner", categories:["run"], segment:"Running entrée de gamme",
    nom:"Forerunner 70", statut:"actuelle",
    prix:249.99, prixPromo:null, prixLabel:"249,99 €",
    ecran:"AMOLED", tactile:true, boitier:"Polymère, verre standard renforcé",
    tailles:"42,6 mm", poids:"40 g", atm:5, memoire:"512 Mo", gps:"Multi-GNSS", multibande:false,
    autonomieMontre:13, autonomieGPS:23, autonomieGPSmax:23, carto:"aucune",
    musique:"aucune", garminPay:false, altibaro:false, hpMicro:false, solaire:false, led:false, eauLibre:false, triathlon:false,
    vigilance:"Pas d'altibaromètre, pas de Garmin Pay, ni eau libre ni triathlon (piscine uniquement)",
    change:"vs FR55 : écran AMOLED tactile, GPS multi-GNSS, mémoire ×16, navigation de base", cible:"Débutant, budget serré", liveTrack:true, positionnement:"La porte d'entrée moderne de Garmin : écran AMOLED et GPS multi-constellations pour débuter en couleur.", concurrents:["coros_pace3","fr165"], vigilanceCourt:"Pas d'altibaromètre ni de carto", points:["Écran AMOLED lumineux dès l'entrée de gamme","GPS multi-GNSS plus fiable que la 55","Très léger, confortable au quotidien"], concPhrases:{"coros_pace3":"multibande et musique MP3 en plus, mais interface Coros à s'approprier","fr165":"gagne altibaromètre, musique et eau libre pour ~50 € de plus"} },
  { id:"fr165", marque:"Garmin", gamme:"Forerunner", categories:["run"], segment:"Running intermédiaire",
    nom:"Forerunner 165", statut:"remplacée",
    prix:249.99, prixPromo:null, prixLabel:"249,99 € (299,99 € Music)",
    ecran:"AMOLED", tactile:true, boitier:"Polymère, verre chimiquement renforcé",
    tailles:"43 mm", poids:"39 g", atm:5, memoire:"4 Go", gps:"Multi-GNSS", multibande:false,
    autonomieMontre:11, autonomieGPS:19, autonomieGPSmax:19, carto:"aucune",
    musique:"stream", garminPay:true, altibaro:true, hpMicro:false, solaire:false, led:false, eauLibre:true, triathlon:false,
    vigilance:"Pas de mode triathlon, pas de compas ni gyroscope (contrairement à la FR170). Streaming musical réservé à la version 165 Music",
    change:"Point de départ de la sous-gamme intermédiaire", cible:"Coureur en progression, budget moyen", liveTrack:true, positionnement:"Le premier vrai palier running de Garmin : altibaromètre et musique pour le coureur qui progresse.", concurrents:["fr170","coros_pace4"], vigilanceCourt:"", points:["Bel écran AMOLED pour le prix","Altibaromètre et musique (version Music)","Suivi santé complet (Body Battery, sommeil)"], concPhrases:{"fr170":"quasi identique, ajoute juste compas/gyroscope","coros_pace4":"moins chère, AMOLED aussi, et carto récente — mais musique MP3 seulement"} },
  { id:"fr170", marque:"Garmin", gamme:"Forerunner", categories:["run"], segment:"Running intermédiaire",
    nom:"Forerunner 170", statut:"actuelle",
    prix:299.99, prixPromo:null, prixLabel:"299,99 € (349,99 € Music)",
    ecran:"AMOLED", tactile:true, boitier:"Polymère, verre standard renforcé",
    tailles:"42,6 mm", poids:"43 g", atm:5, memoire:"4 Go", gps:"Multi-GNSS", multibande:false,
    autonomieMontre:10, autonomieGPS:20, autonomieGPSmax:20, carto:"aucune",
    musique:"stream", garminPay:true, altibaro:true, hpMicro:false, solaire:false, led:false, eauLibre:true, triathlon:false,
    vigilance:"Pas de GPS multibande malgré le prix (~300€), pas de mode triathlon (eau libre en revanche). Streaming musical réservé à la version 170 Music",
    change:"vs FR165 : compas + gyroscope ajoutés, poids légèrement supérieur", cible:"Coureur régulier, dénivelé léger, nageur eau libre", liveTrack:true, positionnement:"Le milieu de gamme running accessible : tout l'essentiel du coureur régulier, avec eau libre.", concurrents:["fr165","coros_pace4"], vigilanceCourt:"Pas de GPS multibande malgré le prix", points:["Écran AMOLED lumineux","Altibaromètre + compas + gyroscope","Eau libre et Garmin Pay inclus"], concPhrases:{"fr165":"quasi identique en moins cher (sans compas/gyroscope)","coros_pace4":"carto en plus et moins chère, mais écosystème Coros et musique MP3"} },
  { id:"fr255", marque:"Garmin", gamme:"Forerunner", categories:["perf"], segment:"Running avancé / triathlon",
    nom:"Forerunner 255 / 255S", statut:"actuelle",
    prix:349.99, prixPromo:null, prixLabel:"349,99 € (399,99 € Music)",
    ecran:"MIP", tactile:false, boitier:"Lunette fibres synthétiques, verre Gorilla Glass 3",
    tailles:"41 mm (255S) / 46 mm", poids:"39–49 g", atm:5, memoire:"4 Go", gps:"Multibande (L1+L5)", multibande:true,
    autonomieMontre:14, autonomieGPS:30, autonomieGPSmax:30, autonomieGPSrange:"26 h (255S) → 30 h (255)", carto:"aucune",
    musique:"stream", garminPay:true, altibaro:true, hpMicro:false, solaire:false, led:false, eauLibre:true, triathlon:true,
    vigilance:"Écran MIP daté / moins agréable en intérieur, pas de cartographie. Streaming musical réservé à la version Music",
    change:"vs FR170 : GPS multibande, mode triathlon, analyse physio avancée. Perd le tactile (MIP)", cible:"Coureur + triathlète amateur, écran classique", liveTrack:true, positionnement:"La montre du coureur-triathlète qui veut du GPS précis et de l'autonomie, sans écran tactile ni carto.", concurrents:["fr265","coros_pace4"], vigilanceCourt:"Écran MIP non tactile, pas de carto", points:["GPS multibande précis pour le prix","Grosse autonomie (30h GPS)","Mode triathlon complet","Écran MIP ultra-lisible au soleil"], concPhrases:{"fr265":"même base en AMOLED tactile pour ~70 € de plus","coros_pace4":"moins chère, AMOLED et carto — mais moins d'autonomie GPS"}, autonomies:{connectee:"14 j",gpsSimple:"30 h",gnss:"—",doubleFreq:"—",eco:"—",note:"255S : 26h GPS"} },
  { id:"fr265", marque:"Garmin", gamme:"Forerunner", categories:["perf"], segment:"Running avancé / triathlon",
    nom:"Forerunner 265 / 265S", statut:"actuelle",
    prix:419.99, prixPromo:null, prixLabel:"~420 €",
    ecran:"AMOLED", tactile:true, boitier:"Lunette fibres synthétiques, verre Gorilla Glass 3",
    tailles:"42 mm (265S) / 46 mm", poids:"39–47 g", atm:5, memoire:"8 Go", gps:"Multibande (L1+L5)", multibande:true,
    autonomieMontre:14, autonomieGPS:21, autonomieGPSmax:21, autonomieGPSrange:"20 h (265S) → 21 h (265)", carto:"aucune",
    musique:"stream", garminPay:true, altibaro:true, hpMicro:false, solaire:false, led:false, eauLibre:true, triathlon:true,
    vigilance:"Autonomie ~30% inférieure à la 255, pas de cartographie, moins lisible en plein soleil que le MIP",
    change:"vs FR255 : écran AMOLED tactile, mémoire doublée (8 Go). Autonomie GPS en baisse", cible:"Même profil que 255, préférence écran couleur", liveTrack:true, positionnement:"La 255 en version AMOLED tactile : le running-triathlon avancé avec un bel écran couleur.", concurrents:["fr255","coros_pace4"], vigilanceCourt:"Pas de cartographie malgré le prix AMOLED", points:["Bel écran AMOLED tactile","GPS multibande précis","Mode triathlon complet","Suivi physiologique avancé (Training Readiness)"], concPhrases:{"fr255":"moins chère en écran MIP (moins beau mais plus autonome)","coros_pace4":"bien moins chère avec carto, mais autonomie et écosystème différents"}, autonomies:{connectee:"14 j",gpsSimple:"—",gnss:"—",doubleFreq:"21 h",eco:"—",note:""} },
  { id:"fr570", marque:"Garmin", gamme:"Forerunner", categories:["perf"], segment:"Running haut de gamme connecté",
    nom:"Forerunner 570", statut:"actuelle",
    prix:549.99, prixPromo:null, prixLabel:"549,99 €",
    ecran:"AMOLED", tactile:true, boitier:"Lunette aluminium, verre Gorilla",
    tailles:"42 mm / 47 mm", poids:"42–50 g", atm:5, memoire:"8 Go", gps:"Multibande", multibande:true,
    autonomieMontre:11, autonomieGPS:18, autonomieGPSmax:18, autonomieGPSrange:"18 h (42 & 47mm)", carto:"aucune",
    musique:"stream", garminPay:true, altibaro:true, hpMicro:true, solaire:false, led:false, eauLibre:true, triathlon:true,
    vigilance:"Pas de cartographie malgré un prix élevé (~550€). Autonomie GPS faible (18h)",
    change:"vs FR265 : haut-parleur/micro (appels), capteur température cutanée, écran plus lumineux, lunette alu", cible:"Coureur/triathlète voulant la montre connectée avant la carto", liveTrack:true, positionnement:"Le haut de gamme running connecté : appels au poignet et écran lumineux, pour qui n'a pas besoin de carto.", concurrents:["fr265","suunto_race2"], vigilanceCourt:"Pas de cartographie à ~550 € — point le plus reproché", points:["Haut-parleur + micro pour les appels au poignet","Écran très lumineux","Capteur de température cutanée","Lunette aluminium premium"], concPhrases:{"fr265":"moins chère mais perd les appels et l'écran premium","suunto_race2":"moins chère, gros écran et carto — mais ni appels ni Garmin Pay"}, autonomies:{connectee:"11 j",gpsSimple:"—",gnss:"—",doubleFreq:"18 h",eco:"—",note:""} },
  { id:"fr955", marque:"Garmin", gamme:"Forerunner", categories:["perf"], segment:"Running/trail carto + autonomie",
    nom:"Forerunner 955", statut:"actuelle",
    prix:549.99, prixPromo:null, prixLabel:"549,99 € (Solar 649,99 €)",
    ecran:"MIP + solaire", tactile:true, boitier:"Lunette titane, verre Gorilla DX",
    tailles:"46,5 mm", poids:"52–53 g", atm:5, memoire:"32 Go", gps:"Multibande", multibande:true,
    autonomieMontre:15, autonomieGPS:21, autonomieGPSrange:"21 h", autonomieGPSmax:21, carto:"topoactive",
    musique:"aucune", garminPay:true, altibaro:true, hpMicro:false, solaire:true, led:false, eauLibre:true, triathlon:true,
    vigilance:"Fonctions smartwatch en retrait vs Apple/Pixel Watch, écran moins beau qu'AMOLED, pas de musique embarquée",
    change:"vs FR570 : cartographie TopoActive, mémoire ×4 (32 Go), grosse autonomie, option solaire. Perd le HP/micro et la musique", cible:"Traileur/voyageur, carto + autonomie", liveTrack:true, positionnement:"La montre du traileur-voyageur : carto TopoActive et grosse autonomie dans un format running léger.", concurrents:["fr965","coros_apex4"], vigilanceCourt:"Pas de musique embarquée", autoDetail:[["Standard","15 j","42 h","—","21 h"],["Solar","15 j (20 j soleil)","49 h","—","21 h (léger gain soleil)"]], points:["Cartographie TopoActive embarquée","Énorme autonomie (42h GPS, option solaire)","Boîtier titane léger","Suite d'entraînement très complète"], concPhrases:{"fr965":"même montre en AMOLED (plus beau, moins autonome)","coros_apex4":"moins chère avec carto et grosse autonomie — mais MIP et pas de Garmin Pay"}, autonomies:{connectee:"15 j (20 j solaire)",gpsSimple:"42 h",gnss:"—",doubleFreq:"—",eco:"49 h (solaire)",note:"Version Solar"} },
  { id:"fr965", marque:"Garmin", gamme:"Forerunner", categories:["perf"], segment:"Running/trail carto + autonomie",
    nom:"Forerunner 965", statut:"actuelle",
    prix:624.99, prixPromo:null, prixLabel:"~600-649 €",
    ecran:"AMOLED", tactile:true, boitier:"Lunette titane, verre Gorilla DX",
    tailles:"47 mm", poids:"53 g", atm:5, memoire:"32 Go", gps:"Multibande", multibande:true,
    autonomieMontre:23, autonomieGPS:31, autonomieGPSmax:31, carto:"topoactive",
    musique:"aucune", garminPay:true, altibaro:true, hpMicro:false, solaire:false, led:false, eauLibre:true, triathlon:true,
    vigilance:"Prix en hausse vs 955, autonomie always-on plus faible, taille unique, pas de musique embarquée",
    change:"vs FR955 : écran AMOLED (au lieu de MIP+solaire)", cible:"Même profil que 955, écran couleur", liveTrack:true, positionnement:"La 955 en AMOLED : carto et autonomie de trail avec le plus bel écran de la gamme Forerunner.", concurrents:["fr955","fr970"], vigilanceCourt:"Pas de musique embarquée", points:["Superbe écran AMOLED","Cartographie TopoActive couleur","Grosse autonomie (31h GPS)","Boîtier titane premium"], concPhrases:{"fr955":"moins chère en MIP+solaire (plus autonome, écran moins beau)","fr970":"monte en gamme : LED, saphir, appels, carto complète"}, autonomies:{connectee:"23 j",gpsSimple:"—",gnss:"—",doubleFreq:"31 h",eco:"—",note:""} },
  { id:"fr970", marque:"Garmin", gamme:"Forerunner", categories:["perf"], segment:"Running haut de gamme complet",
    nom:"Forerunner 970", statut:"actuelle",
    prix:749.99, prixPromo:null, prixLabel:"749,99 €",
    ecran:"AMOLED", tactile:true, boitier:"Lunette titane, verre saphir",
    tailles:"47 mm", poids:"56 g", atm:5, memoire:"32 Go", gps:"Multibande", multibande:true,
    autonomieMontre:15, autonomieGPS:26, autonomieGPSmax:26, carto:"complete",
    musique:"stream", garminPay:true, altibaro:true, hpMicro:true, solaire:false, led:true, eauLibre:true, triathlon:true,
    vigilance:"Taille unique, prix en forte hausse vs 965 (+150€), latence recalcul d'itinéraire",
    change:"vs FR965 : lampe LED, verre saphir, HP/micro, cartographie couleur complète, capteur température cutanée, ECG", cible:"Athlète sérieux, haut de gamme running", liveTrack:true, positionnement:"Le sommet du running Garmin : carto complète, lampe LED, appels et ECG dans un boîtier titane/saphir.", concurrents:["fr965","suunto_race2"], vigilanceCourt:"", points:["Cartographie couleur complète","Lampe LED intégrée","Haut-parleur + micro (appels)","Verre saphir + ECG","Nouvelles métriques (Running Economy)"], concPhrases:{"fr965":"moins chère mais perd LED, appels, saphir et carto complète","suunto_race2":"moins chère avec gros écran — mais ni appels ni paiement"}, autonomies:{connectee:"15 j",gpsSimple:"—",gnss:"—",doubleFreq:"26 h",eco:"—",note:""} },
  // ===================== GARMIN FENIX / EPIX / ENDURO =====================
  { id:"epix2", marque:"Garmin", gamme:"Epix", categories:["aventure"], segment:"Aventure / montagne haut de gamme",
    nom:"Epix Gen 2", statut:"arrêtée",
    prix:899, prixPromo:449, prixLabel:"899 € (lancement) — dès 449 € en promo/occasion",
    ecran:"AMOLED", tactile:true, boitier:"Acier ou titane/saphir selon édition",
    tailles:"47 mm", poids:"70-76 g selon matière", atm:10, memoire:"16–32 Go", gps:"Multi-GNSS ou multibande selon édition", multibande:true,
    autonomieMontre:16, autonomieGPS:22, autonomieGPSmax:22, autonomieGPSrange:"21 h", carto:"topoactive",
    musique:"stream", garminPay:true, altibaro:true, hpMicro:false, solaire:false, led:false, eauLibre:true, triathlon:true,
    vigilance:"Ligne arrêtée, plus d'évolutions logicielles majeures à venir",
    change:"vs Instinct : écran AMOLED tactile + cartographie. Perd robustesse pure outdoor et autonomie", cible:"Aventure/outdoor, bon plan occasion", liveTrack:true, positionnement:"La première Fenix à écran AMOLED (avant fusion) : l'aventure premium en couleur, aujourd'hui en fin de vie.", concurrents:["fenix8","coros_apex4"], vigilanceCourt:"Ligne arrêtée — plus de nouveautés logicielles", points:["Écran AMOLED tactile superbe","Cartographie TopoActive","Matériaux premium (titane/saphir en option)"], concPhrases:{"fenix8":"plus récente, appels, carto complète et solaire en option","coros_apex4":"bien moins chère, énorme autonomie — mais MIP et pas de streaming"}, autonomies:{connectee:"16 j",gpsSimple:"42 h",gnss:"30 h",doubleFreq:"22 h",eco:"75 h",note:"Valeurs 47mm. Sapphire = multibande + carto ; Standard = multi-GNSS sans carto"} },
  { id:"epixpro2", marque:"Garmin", gamme:"Epix", categories:["aventure"], segment:"Aventure / montagne haut de gamme",
    nom:"Epix Pro Gen 2", statut:"arrêtée",
    prix:524.99, prixPromo:419.99, prixLabel:"~420-570 € (occasion/promo)",
    ecran:"AMOLED", tactile:true, boitier:"Acier ou titane/saphir selon édition",
    tailles:"42 / 47 / 51 mm", poids:"64-73 g (47mm selon matière)", atm:10, memoire:"32 Go", gps:"Multibande", multibande:true,
    autonomieMontre:16, autonomieGPS:20, autonomieGPSmax:38, autonomieGPSrange:"13 h (42mm) → 38 h (51mm)", autonomieGPSrange:"13 h (42mm) → 38 h (51mm)", carto:"topoactive",
    musique:"stream", garminPay:true, altibaro:true, hpMicro:false, solaire:false, led:true, eauLibre:true, triathlon:true,
    vigilance:"Ligne arrêtée. Reste le meilleur bon plan de la gamme outdoor en occasion/promo",
    change:"vs Epix Gen 2 : lampe LED, choix de 3 tailles, mémoire doublée sur la version Standard", cible:"Aventure/outdoor, très bon rapport specs/prix en promo", liveTrack:true, positionnement:"Le meilleur bon plan outdoor premium en occasion : specs proches d'une Fenix 8 pour bien moins cher.", concurrents:["fenix8","coros_apex4"], vigilanceCourt:"Ligne arrêtée (mais excellent bon plan en promo)", autoDetail:[["42mm","10 j","28 h","21 h","13 h"],["47mm","16 j","42 h","32 h","20 h"],["51mm","31 j","82 h","62 h","38 h"]], points:["Écran AMOLED tactile","Lampe LED intégrée","Cartographie TopoActive","3 tailles au choix","Excellent rapport specs/prix en promo"], concPhrases:{"fenix8":"plus chère mais appels, carto complète, solaire et suivi à jour","coros_apex4":"moins chère avec plus d'autonomie — mais MIP et pas de streaming"}, autonomies:{connectee:"16 j",gpsSimple:"42 h",gnss:"32 h",doubleFreq:"20 h",eco:"75 h",note:"Valeurs 47mm. Memes chiffres que la Fenix 7 Pro AMOLED"} },
  { id:"enduro3", marque:"Garmin", gamme:"Enduro", categories:["aventure"], segment:"Aventure / montagne — ultra-endurance",
    nom:"Enduro 3", statut:"actuelle",
    prix:899, prixPromo:749, prixLabel:"899 € (dès 749 € en promo)",
    ecran:"MIP + solaire", tactile:true, boitier:"Polymère, lunette titane, verre saphir",
    tailles:"~51 mm", poids:"65 g", atm:10, memoire:"32 Go", gps:"Multibande", multibande:true,
    autonomieMontre:36, autonomieGPS:60, autonomieGPSmax:90, autonomieGPSrange:"60 h (90 h solaire)", carto:"topoactive",
    musique:"stream", garminPay:true, altibaro:true, hpMicro:false, solaire:true, led:true, eauLibre:true, triathlon:true,
    vigilance:"Pas d'écran AMOLED, pas d'appels au poignet, interface surtout aux boutons, lecteur musical plus limité que sur Fenix",
    change:"vs Epix Pro : autonomie extrême (jusqu'à 320h GPS solaire), carto de série. Perd l'AMOLED", cible:"Ultra-trail, expédition, raids multi-jours", liveTrack:true, positionnement:"La spécialiste de l'ultra-endurance : autonomie extrême et solaire pour partir loin, très loin.", concurrents:["fenix8","suunto_vertical2"], vigilanceCourt:"Pas d'AMOLED, pas d'appels au poignet", autoDetail:[["51mm Solar","36 j (90 j soleil)","120 h (320 h soleil)","80 h","60 h (90 h soleil)"]], points:["Autonomie extrême (jusqu'à 320h GPS solaire)","Lampe LED intégrée","Cartographie embarquée","Très léger pour sa catégorie (65 g)","Verre saphir + lunette titane"], concPhrases:{"fenix8":"écran AMOLED et appels au poignet, mais bien moins d'autonomie","suunto_vertical2":"moins chère, AMOLED et LED — mais moins d'autonomie extrême"}, autonomies:{connectee:"36 j (90 j avec solaire)",gpsSimple:"120 h",gnss:"80 h",doubleFreq:"60 h",eco:"320 h (solaire, plein soleil)",note:"L'autonomie solaire suppose une exposition prolongée au soleil"} },
  { id:"fenix7pro", marque:"Garmin", gamme:"Fenix", categories:["aventure","perf"], segment:"Aventure / montagne haut de gamme",
    nom:"Fenix 7 Pro", statut:"remplacée", ordre:1,
    prix:849, prixPromo:599, prixLabel:"849 € (lancement) — dès 599 €",
    ecran:"MIP + solaire", tactile:true, boitier:"Lunette acier ou titane, verre Power Glass/Sapphire",
    tailles:"42 / 47 / 51 mm", poids:"73 g (47mm titane)", atm:10, memoire:"32 Go", gps:"Multibande", multibande:true,
    autonomieMontre:18, autonomieGPS:23, autonomieGPSmax:42, autonomieGPSrange:"24 h (47mm) → 42 h (51mm solaire)", autonomieGPSrange:"24 h (47mm) → 42 h (51mm solaire)", carto:"topoactive",
    musique:"stream", garminPay:true, altibaro:true, hpMicro:false, solaire:true, led:true, eauLibre:true, triathlon:true,
    vigilance:"Écran MIP+solaire uniquement (pas d'AMOLED — c'était le rôle de l'Epix 2 Pro). Pas d'appels au poignet (ni micro ni haut-parleur). Génération précédente, remplacée par la Fenix 8. Bon plan en promo",
    change:"vs Fenix 7 : capteur Elevate 5 (6 capteurs), lampe LED généralisée, solaire généralisé, ECG, score endurance/ascension, carto améliorée. Autonomie inchangée",
    cible:"Aventure/trail/ultra voulant MIP+solaire et grosse autonomie, en promo",
    liveTrack:true,
    positionnement:"La génération précédente de la Fenix haut de gamme MIP+solaire : robuste, très autonome, excellent bon plan en promo.",
    concurrents:["fenix8","enduro3"],
    vigilanceCourt:"MIP seulement (l'AMOLED était l'Epix 2 Pro), pas d'appels. Génération remplacée", autoDetail:[["47mm (base)","18 j","57 h (GPS)","40 h","24 h"],["47mm Solar","18 j +4 soleil","73 h (GPS)","48 h","26 h"],["51mm (base)","28 j","89 h (GPS)","63 h","38 h"],["51mm Solar","28 j +9 soleil","122 h (GPS)","77 h","42 h"]], points:["Écran MIP + solaire très autonome","Lampe LED intégrée","ECG et capteur Elevate 5","100 m d'étanchéité","Excellent bon plan en promo"],
    concPhrases:{"fenix8":"plus récente, écran AMOLED en option, appels au poignet et carto complète — mais bien plus chère","enduro3":"autonomie extrême et lampe LED, mais MIP aussi et plus chère"}, autonomies:{connectee:"18 j (22 j avec solaire)",gpsSimple:"57 h",gnss:"40 h",doubleFreq:"23 h",eco:"73 h (solaire, plein soleil)",note:"Valeurs 47mm Solar"} },
  { id:"fenix8", marque:"Garmin", gamme:"Fenix", categories:["aventure","perf"], segment:"Aventure / montagne haut de gamme",
    nom:"Fenix 8", statut:"actuelle", ordre:2,
    prix:999, prixPromo:704, prixLabel:"~999-1199 € selon taille (dès 704 € promo)",
    ecran:"AMOLED ou MIP+solaire", tactile:true, boitier:"Lunette titane, verre saphir",
    tailles:"42 / 47 / 51 mm", poids:"60-102 g selon taille", atm:10, memoire:"32 Go", gps:"Multibande (SatIQ)", multibande:true,
    autonomieMontre:16, autonomieGPS:35, autonomieGPSmax:65, autonomieGPSrange:"21 h (43mm) -> 62 h (51mm), 52-65 h solaire", autonomieGPSrange:"21 h (43mm) → 62 h (51mm), 52-65 h solaire", carto:"complete",
    musique:"stream", garminPay:true, altibaro:true, hpMicro:true, solaire:true, led:true, eauLibre:true, triathlon:true, plongee:true,
    vigilance:"Version AMOLED : pas de solaire (c'est la version Solar qui l'a)",
    change:"vs Enduro : retrouve l'AMOLED, + appels (HP/micro), + Garmin Pay, + carto couleur complète", cible:"Aventure + quotidien connecté, sans compromis marqué", liveTrack:true, positionnement:"La montre outdoor tout-en-un de référence : aventure, quotidien connecté et carto complète sans compromis.", concurrents:["fenix9","fenix8pro","suunto_vertical2"], vigilanceCourt:"", autoDetail:[["43mm AMOLED","10 j","28 h","23 h","21 h"],["47mm AMOLED","16 j","47 h","38 h","35 h"],["51mm AMOLED","29 j","84 h","68 h","62 h"],["47mm Solar","21 j","67 h (92 h soleil)","48 h","37 h (43 h soleil)"],["51mm Solar","30 j","95 h (149 h soleil)","68 h","52 h (65 h soleil)"]], points:["Écran AMOLED ou MIP+solaire au choix","Haut-parleur + micro (appels)","Cartographie couleur complète","Plongée récréative (40 m)","Boîtier titane premium"], concPhrases:{"fenix8pro":"version avec LTE + satellite (inReach intégré) pour communiquer sans smartphone, mais +100 € et abonnement obligatoire","fenix9":"génération plus récente (2000 nits, 64 Go, nouvelles fonctions)","suunto_vertical2":"moins chère, LED et AMOLED — mais ni appels ni Garmin Pay"}, autonomies:{connectee:"16 j (7 j always-on)",gpsSimple:"47 h",gnss:"38 h",doubleFreq:"35 h",eco:"81 h",note:"Valeurs 47mm AMOLED. Autonomie GPS meilleure que la Fenix 9 malgre une generation d ecart"} },
  { id:"fenix9", marque:"Garmin", gamme:"Fenix", categories:["aventure","perf"], segment:"Aventure / montagne haut de gamme",
    nom:"Fenix 9", statut:"actuelle", ordre:4,
    prix:999.99, prixPromo:null, prixLabel:"dès 999,99 € (43/47mm)",
    ecran:"AMOLED (jusqu'à 2000 nits)", tactile:true, boitier:"Boîtier composite, lunette + fond titane, verre saphir",
    tailles:"43 / 47 / 51 mm", poids:"61–91 g selon taille", atm:10, memoire:"64 Go", gps:"Multibande (SatIQ, plus de double fréquence forcé)", multibande:true,
    autonomieMontre:18, autonomieGPS:26, autonomieGPSmax:45, autonomieGPSrange:"15 h (43mm) → 45 h (51mm)", carto:"complete",
    musique:"stream", garminPay:true, altibaro:true, hpMicro:true, solaire:false, led:true, eauLibre:true, triathlon:true, plongee:true,
    vigilance:"Pas de titane sur cette version standard — réservé au Pro",
    change:"vs Fenix 8 : écran 2× plus lumineux (2000 nits), mémoire doublée (64 Go), nouvelles fonctions (Garmin Epic, stamina avancée)", cible:"Aventure + quotidien, dernière génération", liveTrack:true, positionnement:"La dernière génération Fenix : plus lumineuse, plus de mémoire, nouvelles fonctions logicielles.", concurrents:["fenix8","fenix9pro"], vigilanceCourt:"Pas de titane sur cette version (réservé au Pro)", autoDetail:[["43mm","10 j","22 h (longue durée)","—","15 h"],["47mm","16 j","37 h (longue durée)","—","25 h"],["51mm","29 j","65 h (longue durée)","—","45 h"]], points:["Écran AMOLED jusqu'à 2000 nits","64 Go de mémoire","Nouvelles fonctions (Garmin Epic, stamina avancée)","Cartographie couleur complète","Plongée récréative"], concPhrases:{"fenix8":"moins chère, très proche (sans les derniers raffinements logiciels)","fenix9pro":"titane, 3000 nits et inReach satellite en option"}, autonomies:{connectee:"18 j (7 j always-on)",gpsSimple:"37 h",gnss:"32 h",doubleFreq:"26 h",eco:"87 h",note:"Valeurs 47mm AMOLED. Garmin supprime le double fréquence forcé (SatIQ auto). Autonomie GPS en recul vs Fenix 8. Chiffres identiques Fenix 9 et 9 Pro"} },
  { id:"fenix9pro", marque:"Garmin", gamme:"Fenix", categories:["aventure","perf"], segment:"Aventure / montagne haut de gamme",
    nom:"Fenix 9 Pro", statut:"actuelle", ordre:5,
    prix:1099.99, prixPromo:null, prixLabel:"dès 1099,99 € (1199 € en 51mm)",
    ecran:"AMOLED (jusqu'à 3000 nits) ou Solar", tactile:true, boitier:"Boîtier intégralement titane (1ère fois), verre saphir",
    tailles:"43 / 47 / 51 mm", poids:"62–102 g selon taille", atm:10, memoire:"64 Go", gps:"Multibande (SatIQ, plus de double fréquence forcé)", multibande:true,
    autonomieMontre:18, autonomieGPS:26, autonomieGPSmax:54, autonomieGPSrange:"15 h (43mm) → 45 h (51mm), 54-75 h solaire", carto:"complete",
    musique:"stream", garminPay:true, altibaro:true, hpMicro:true, solaire:true, led:true, eauLibre:true, triathlon:true, inreach:true, plongee:true,
    vigilance:"Le 43mm Pro n'existe qu'en AMOLED (pas de Solar sur cette taille)",
    change:"vs Fenix 9 : titane intégral, luminosité 3000 nits, option inReach satellite, écran 1,5\" sur le 51mm", cible:"Aventure engagée, haut de gamme absolu", liveTrack:true, positionnement:"Le nec plus ultra de l'aventure Garmin : titane intégral, 3000 nits et communication satellite inReach.", concurrents:["fenix9","suunto_vertical2"], vigilanceCourt:"", autoDetail:[["43mm","10 j","22 h (longue durée)","—","15 h"],["47mm","18 j","37 h (longue durée)","—","26 h"],["51mm","31 j","65 h (longue durée)","—","45 h"],["47mm Solar","21 j (+13 soleil)","71 h (+56 soleil, longue durée)","—","38 h (+11 soleil)"],["51mm Solar","30 j (+27 soleil)","100 h (+111 soleil, longue durée)","—","54 h (+21 soleil)"]], points:["Boîtier titane intégral (nano-moulé)","Écran jusqu'à 3000 nits","Option inReach satellite (SOS mondial)","Plus grand écran fēnix (1,5\" en 51mm)","Plongée récréative"], concPhrases:{"fenix9":"moins chère mais sans titane, 3000 nits ni inReach","suunto_vertical2":"bien moins chère — mais ni appels, ni paiement, ni inReach"}, autonomies:{connectee:"18 j (7 j always-on)",gpsSimple:"37 h",gnss:"32 h",doubleFreq:"26 h",eco:"87 h",note:"Valeurs 47mm AMOLED. Processeur plus rapide (325 MHz) + RAM +50% vs Fenix 9. Autonomie GPS en recul vs Fenix 8"} },
  // ===================== SUUNTO =====================
  { id:"suunto_race2", marque:"Suunto", gamme:"Race", categories:["perf"], segment:"Performance / compétition",
    nom:"Race 2", statut:"actuelle", ordre:3,
    prix:499, prixPromo:null, prixLabel:"~499 €",
    ecran:"AMOLED LTPO (2000 nits)", tactile:true, boitier:"Acier ou titane, verre saphir",
    tailles:"49 mm (51 mm avec molette)", poids:"76 g (acier) / 65 g (titane)", atm:10, memoire:"32 Go", gps:"Multibande double fréquence", multibande:true,
    autonomieMontre:null, autonomieGPS:55, autonomieGPSmax:55, carto:"topoactive",
    musique:"aucune", garminPay:false, altibaro:true, hpMicro:false, solaire:false, led:false, eauLibre:true, triathlon:true,
    vigilance:"À ce jour : pas de musique embarquée ni de paiement sans contact (transfert USB activé + antenne NFC détectée — ces fonctions pourraient arriver par mise à jour). Pas d'enchaînement multisport en boucle (ni swimrun ni run&bike). Carto désactivée dès le mode d'autonomie endurance. Logiciel identique à la Race 1 au lancement Live tracking non natif mais disponible via une app SuuntoPlus dédiée (téléphone requis).",
    change:"vs Race (1) : refonte hardware complète — nouvelle puce GPS multibande, nouveau capteur cardio (fournisseur Xiaomi, précision nettement améliorée), nouvel altimètre, processeur Apollo 510 (même que Coros Pace Pro), écran plus grand/lumineux (2000 nits) et plus léger. Autonomie record (55h double fréquence)",
    cible:"Coureur/traileur performance, gros écran + autonomie, sans besoin de musique/paiement", liveTrack:"tiers", positionnement:"La montre performance de Suunto : grand écran AMOLED lumineux et autonomie record pour la compétition.", concurrents:["fr970","coros_pace4"], vigilanceCourt:"Ni musique ni paiement à ce jour (peut-être via MàJ)", points:["Grand écran AMOLED très lumineux (2000 nits)","Autonomie record (55h double fréquence)","Cartographie hors-ligne fluide et stable","Molette de navigation pratique","Capteur cardio nettement amélioré"], concPhrases:{"fr970":"plus chère mais appels, Garmin Pay, LED et carto complète","coros_pace4":"bien moins chère avec carto — mais plus petite et moins d'écran"}, autonomies:{connectee:"—",gpsSimple:"70 h",gnss:"70 h",doubleFreq:"55 h",eco:"90 h",note:"Mode éco = multi-GNSS économique ; pas de mode montre connectée en jours communiqué"} },
  { id:"suunto_vertical2", marque:"Suunto", gamme:"Vertical", categories:["aventure"], segment:"Aventure / montagne haut de gamme",
    nom:"Vertical 2", statut:"actuelle",
    prix:599, prixPromo:null, prixLabel:"599 € (acier) / 699 € (titane)",
    ecran:"AMOLED LTPO (2000 nits)", tactile:true, boitier:"Boîtier polyamide, lunette acier ou titane, verre saphir",
    tailles:"49 mm (13,6 mm ép.)", poids:"86 g (acier) / 74 g (titane)", atm:10, memoire:"32 Go", gps:"Multibande double fréquence", multibande:true,
    autonomieMontre:20, autonomieGPS:65, autonomieGPSmax:65, carto:"topoactive",
    musique:"aucune", garminPay:false, altibaro:true, hpMicro:false, solaire:false, led:true, eauLibre:true, triathlon:true,
    vigilance:"À ce jour : pas de musique embarquée ni de paiement sans contact (transfert USB activé + antenne NFC détectée, fonctions pourraient arriver par mise à jour). Abandon du solaire et de l'écran transflectif vs Vertical 1 (autonomie en baisse). Navigation par boutons uniquement (pas de molette), bouton retour uniquement au tactile. 32 Go sous-exploités (carto seulement) Live tracking non natif mais disponible via une app SuuntoPlus dédiée (téléphone requis).",
    change:"vs Vertical 1 : écran AMOLED LTPO (fin du transflectif), 2000 nits, plus grand (1,5\"/466px), nouveau capteur cardio Xiaomi plus précis, processeur Apollo 510, lampe LED blanc/rouge. Perd le solaire et de l'autonomie (30j->20j montre, 90h->75h GPS standard)",
    cible:"Outdoor/montagne/multisport robuste, navigation avec gants, autonomie — l'aventure plutôt que la performance pure", liveTrack:"tiers", positionnement:"L'outdoor grand format de Suunto : lampe LED, carto et robustesse pour l'aventure en montagne.", concurrents:["fenix8","coros_apex4"], vigilanceCourt:"Ni musique ni paiement à ce jour, plus de solaire vs V1", points:["Écran AMOLED LTPO 2000 nits","Lampe LED (blanc/rouge + SOS)","Grosse autonomie (65h double fréquence)","Navigation aux boutons (pratique avec gants)","Applications tierces installables"], concPhrases:{"fenix8":"plus chère mais appels, Garmin Pay et carto complète","coros_apex4":"moins chère, énorme autonomie et appels — mais MIP (pas d'AMOLED)"}, autonomies:{connectee:"20 j",gpsSimple:"90 h",gnss:"75 h",doubleFreq:"65 h",eco:"250 h",note:"Mode éco = tour mode ; version sans solaire (abandonné vs Vertical 1)"} },
  // ===================== COROS APEX =====================
  { id:"coros_apex2", marque:"Coros", gamme:"Apex", categories:["aventure"], segment:"Aventure / montagne haut de gamme",
    nom:"Apex 2", statut:"remplacée",
    prix:479, prixPromo:299, prixLabel:"479 € (lancement) — dès 299 € en promo",
    ecran:"MIP transflectif", tactile:true, boitier:"Boîtier composite, lunette titane, verre saphir",
    tailles:"43 mm", poids:"42 g", atm:5, memoire:"8 Go", gps:"Multi-GNSS (pas de double fréquence)", multibande:false,
    autonomieMontre:17, autonomieGPS:30, autonomieGPSmax:30, carto:"topoactive",
    musique:"mp3", garminPay:false, altibaro:true, hpMicro:false, solaire:false, led:true, eauLibre:true, triathlon:true,
    vigilance:"Autonomie GPS = multi-GNSS (pas de double fréquence sur ce modèle). Pas de GPS double fréquence (réservé à l'Apex 2 Pro), mémoire limitée à 8 Go (carto à télécharger manuellement), pas de paiement sans contact, plus de connectivité ANT+. Musique = MP3 perso via USB (pas de streaming). Remplacée par l'Apex 4",
    change:"vs Apex 1 : nouveau capteur cardio + ECG, cartographie, mémoire ×, interface 2 boutons + couronne, verre saphir/lunette titane",
    cible:"Trail/outdoor compact, budget, bon plan en promo/occasion", liveTrack:true, positionnement:"Le trail compact de Coros, génération précédente : bon plan carto + autonomie en occasion.", concurrents:["coros_apex2pro","coros_apex4"], vigilanceCourt:"Pas de double fréquence (réservé à la 2 Pro)", autoDetail:[["43mm","17 j","45 h (GPS normal)","30 h (multi-GNSS)","— (pas de double fréq)"]], points:["Cartographie hors-ligne fluide et réactive","Molette de navigation bien placée pour zoomer","Verre saphir + lunette titane","Très bon rapport qualité/prix en promo","Journal d'aventure COROS (via l'app)"], concPhrases:{"coros_apex2pro":"gagne le double fréquence, un plus grand écran et 32 Go","coros_apex4":"génération actuelle : appels, plus d'autonomie, processeur récent"}, autonomies:{connectee:"17 j",gpsSimple:"—",gnss:"30 h",doubleFreq:"—",eco:"—",note:"Pas de mode double fréquence sur ce modèle"} },
  { id:"coros_apex2pro", marque:"Coros", gamme:"Apex", categories:["aventure"], segment:"Aventure / montagne haut de gamme",
    nom:"Apex 2 Pro", statut:"remplacée",
    prix:579, prixPromo:null, prixLabel:"579 € (lancement)",
    ecran:"MIP transflectif", tactile:true, boitier:"Boîtier composite, lunette titane, verre saphir",
    tailles:"46,5 mm", poids:"53 g", atm:5, memoire:"32 Go", gps:"Multibande (L1+L5)", multibande:true,
    autonomieMontre:30, autonomieGPS:25, autonomieGPSmax:25, carto:"topoactive",
    musique:"mp3", garminPay:false, altibaro:true, hpMicro:false, solaire:false, led:true, eauLibre:true, triathlon:true,
    vigilance:"⚠️ Autonomie GPS double fréquence à reconfirmer (33h estimé). Pas de paiement sans contact, plus de connectivité ANT+. Mode double fréquence un peu bridé en précision au profit de l'autonomie. Musique = MP3 perso via USB (pas de streaming). Remplacée par l'Apex 4",
    change:"vs Apex 2 : GPS double fréquence, écran plus grand (46,5mm), mémoire 32 Go (carto mondiale préinstallée), profil escalade dédié",
    cible:"Trail/ultra/outdoor, grosse autonomie, carto — bon plan en occasion", liveTrack:true, positionnement:"Le trail/ultra premium de Coros (génération précédente) : double fréquence et grosse autonomie.", concurrents:["coros_apex4","fr955"], vigilanceCourt:"", points:["GPS double fréquence + grosse autonomie (45h)","Cartographie fluide avec molette de navigation","Verre saphir + lunette titane","Lampe LED intégrée","Journal d'aventure COROS (via l'app)"], concPhrases:{"coros_apex4":"plus récente : appels mains libres, meilleure autonomie","fr955":"chez Garmin : Garmin Pay et streaming, mais plus chère"}, autonomies:{connectee:"30 j",gpsSimple:"—",gnss:"45 h",doubleFreq:"25 h",eco:"—",note:"Valeurs 46,5mm"}, autoDetail:[["46mm","30 j","75 h (GPS normal)","45 h (multi-GNSS)","25 h (double fréq)"]] },
  { id:"coros_apex4", marque:"Coros", gamme:"Apex", categories:["aventure"], segment:"Aventure / montagne haut de gamme",
    nom:"Apex 4 (42/46mm)", statut:"actuelle",
    prix:449, prixPromo:null, prixLabel:"449 € (42mm) / 499 € (46mm)",
    ecran:"MIP transflectif", tactile:true, boitier:"Boîtier composite, lunette titane, verre saphir",
    tailles:"42 mm / 46 mm", poids:"56 g (42mm) / 64 g (46mm)", atm:5, memoire:"32 Go", gps:"Multibande double fréquence", multibande:true,
    autonomieMontre:24, autonomieGPS:41, autonomieGPSmax:41, autonomieGPSrange:"26 h (42mm) → 41 h (46mm)", carto:"topoactive",
    musique:"mp3", garminPay:false, altibaro:true, hpMicro:true, solaire:false, led:false, eauLibre:true, triathlon:true,
    vigilance:"Reste sur un écran MIP transflectif (pas d'AMOLED, choix à contre-courant du marché), pas de lampe LED, pas de paiement sans contact, pas d'ANT+, seulement 5 ATM. Musique = MP3 perso via USB (pas de streaming). Autonomie GPS ci-contre = 46mm en mode Endurance (Max double fréquence : 41h/46mm, 26h/42mm)",
    change:"vs Apex 2/2 Pro : processeur Apollo 510, autonomie nettement en hausse, haut-parleur + micro (appels mains libres), capteur de profondeur, carto enrichie (noms de rues/POI). Plus de distinction Pro : juste 2 tailles",
    cible:"Trail/ultra/outdoor voulant grosse autonomie + écran lisible au soleil, sans besoin d'AMOLED ni de paiement", liveTrack:true, positionnement:"L'outdoor Coros actuel : autonomie énorme, appels mains libres et écran MIP ultra-lisible au soleil.", concurrents:["suunto_vertical2","fenix8"], vigilanceCourt:"Pas de lampe LED — surprenant pour une outdoor montagne. Pas de paiement", points:["Cartographie fluide et réactive (processeur Apollo 510)","Molette de navigation pour zoomer/naviguer","Bouton action pour afficher/masquer la carto","Haut-parleur + micro (appels mains libres)","Journal d'aventure COROS complet (mémos vocaux au poignet)","Énorme autonomie et écran ultra-lisible au soleil"], concPhrases:{"suunto_vertical2":"AMOLED et LED, mais plus chère et moins d'autonomie","fenix8":"appels, Garmin Pay, carto complète et AMOLED — mais bien plus chère"}, autonomies:{connectee:"24 j",gpsSimple:"—",gnss:"65 h",doubleFreq:"41 h",eco:"65 h",note:"Valeurs 46mm ; le 42mm descend à 26h en double fréquence"} },
  // ===================== COROS PACE =====================
  { id:"coros_pace3", marque:"Coros", gamme:"Pace", categories:["run"], segment:"Running léger / entrée-milieu de gamme",
    nom:"Pace 3", statut:"remplacée",
    prix:249, prixPromo:229, prixLabel:"249 € (lancement) — dès 229 €",
    ecran:"MIP transflectif", tactile:true, boitier:"Boîtier composite, lunette composite, verre minéral",
    tailles:"42 mm", poids:"30 g (nylon) / 39 g (silicone)", atm:5, memoire:"4 Go", gps:"Multibande (L1+L5)", multibande:true,
    autonomieMontre:24, autonomieGPS:15, autonomieGPSmax:15, carto:"aucune",
    musique:"mp3", garminPay:false, altibaro:true, hpMicro:false, solaire:false, led:false, eauLibre:true, triathlon:true,
    vigilance:"Autonomie GPS = 15h en double fréquence (38h en GPS simple, 25h multi-GNSS). Pas de cartographie (suivi de trace fil d'Ariane seulement), pas de paiement sans contact, plus de connectivité ANT+. Musique = MP3 perso via USB. Remplacée par la Pace 4",
    change:"vs Pace 2 : écran tactile, Wi-Fi, musique MP3, GPS double fréquence, capteur cardio nouvelle génération + SpO2, profils trail/rando/ski ajoutés, poids plume maintenu (30 g)",
    cible:"Coureur cherchant le meilleur rapport qualité/prix, poids plume, budget serré", liveTrack:true, positionnement:"Le meilleur rapport qualité/prix du running léger (génération précédente), bon plan en promo.", concurrents:["coros_pace4","fr70"], vigilanceCourt:"Pas de cartographie", points:["Poids plume (30 g avec bracelet nylon)","GPS double fréquence précis","Excellent rapport qualité/prix","Journal d'aventure COROS (via l'app)"], concPhrases:{"coros_pace4":"passe à l'AMOLED et gagne la carto pour ~40 € de plus","fr70":"chez Garmin : AMOLED aussi mais sans multibande ni musique"}, autonomies:{connectee:"24 j",gpsSimple:"38 h",gnss:"25 h",doubleFreq:"15 h",eco:"—",note:"Le double fréquence réduit fortement l'autonomie sur ce modèle"} },
  { id:"coros_pace4", marque:"Coros", gamme:"Pace", categories:["run"], segment:"Running léger / entrée-milieu de gamme",
    nom:"Pace 4", statut:"actuelle",
    prix:269, prixPromo:null, prixLabel:"269 € (289 € versions Premium)",
    ecran:"AMOLED (1500 nits)", tactile:true, boitier:"Boîtier composite, lunette composite/alu, verre minéral 2.5D",
    tailles:"43 mm", poids:"32 g (nylon) / 40 g (silicone)", atm:5, memoire:"4 Go", gps:"Multibande double fréquence", multibande:true,
    autonomieMontre:19, autonomieGPS:31, autonomieGPSmax:31, carto:"topoactive",
    musique:"mp3", garminPay:false, altibaro:true, hpMicro:false, microOnly:true, solaire:false, led:false, eauLibre:true, triathlon:true,
    vigilance:"Micro (notes vocales) mais pas de haut-parleur. Pas de paiement sans contact, pas d'ANT+. Musique = MP3 perso via USB. Cartographie ajoutée gratuitement en sept. 2026 (bêta) mais limitée par les 4 Go de mémoire (~80 Mo par zone). Autonomie GPS ci-contre = mode Max double fréquence (41h en mode Précision)",
    change:"vs Pace 3 : écran AMOLED (au lieu de MIP), définition ×2,6 (390px), bouton action, micro pour notes vocales, capteur cardio revu, carto par mise à jour. Prix +20€",
    cible:"Coureur cherchant AMOLED + carto à petit prix, poids plume", liveTrack:true, positionnement:"Le poids plume running de Coros : AMOLED, carto récente et micro, à petit prix.", concurrents:["coros_pace3","fr265"], vigilanceCourt:"Micro seul (pas de haut-parleur), carto limitée par 4 Go", points:["Premier écran AMOLED de la gamme Pace","Cartographie récente (ajoutée gratuitement)","Micro pour mémos vocaux","Poids plume","Journal d'aventure COROS complet (mémos au poignet)"], concPhrases:{"coros_pace3":"moins chère en MIP (plus autonome, sans carto ni AMOLED)","fr265":"chez Garmin : streaming Spotify et Garmin Pay, mais plus chère et sans carto"}, autonomies:{connectee:"19 j",gpsSimple:"—",gnss:"41 h",doubleFreq:"31 h",eco:"41 h",note:"Mode Max = double fréquence à 31h, mode Précision à 41h"} },
  { id:"coros_pacepro", marque:"Coros", gamme:"Pace", categories:["perf"], segment:"Performance / compétition",
    nom:"Pace Pro", statut:"actuelle",
    prix:350, prixPromo:null, prixLabel:"350 €",
    ecran:"AMOLED (1500 nits)", tactile:true, boitier:"Boîtier composite, lunette composite, verre minéral",
    tailles:"46 mm", poids:"49 g", atm:5, memoire:"32 Go", gps:"Multibande double fréquence", multibande:true,
    autonomieMontre:20, autonomieGPS:31, autonomieGPSmax:31, carto:"topoactive",
    musique:"mp3", garminPay:false, altibaro:true, hpMicro:false, solaire:false, led:false, eauLibre:true, triathlon:true,
    vigilance:"Pas de micro ni haut-parleur (pas de notes vocales ni d'appels). Pas de paiement sans contact, pas d'ANT+. Musique = MP3 perso via USB (pas de streaming). Pas de lampe LED. Câble de charge non fourni (embout USB-C seulement)",
    change:"vs Pace 3 : 1er écran AMOLED de COROS (1500 nits), boîtier plus grand (46mm), cartographie, capteur ECG (VFC), bouton rotatif métal, meilleure autonomie double fréquence. Positionnée milieu de gamme (même prix que l'Apex 2)",
    cible:"Coureur/triathlète voulant AMOLED + carto + ECG à prix contenu, sans besoin d'appels",
    liveTrack:true,
    positionnement:"Le premier AMOLED de COROS : carto, ECG et bel écran lumineux à prix milieu de gamme, pensée performance.",
    concurrents:["suunto_race2","fr265"],
    vigilanceCourt:"Ni micro/HP, ni paiement, ni LED — pensée pure performance", points:["Écran AMOLED lumineux (1500 nits)","Cartographie + ECG à prix contenu","Molette rotative métal","GPS double fréquence","Journal d'aventure COROS (via l'app)"],
    concPhrases:{"suunto_race2":"plus grand écran et plus d'autonomie, mais plus chère et sans ECG au poignet","fr265":"chez Garmin : streaming Spotify et Garmin Pay, mais plus chère et sans carto"}, autonomies:{connectee:"20 j",gpsSimple:"—",gnss:"38 h",doubleFreq:"31 h",eco:"—",note:""} },
  // ===================== COROS VERTIX =====================
  { id:"coros_vertix2s", marque:"Coros", gamme:"Vertix", categories:["expedition","aventure"], segment:"Robuste / expédition",
    nom:"Vertix 2S", statut:"actuelle",
    prix:699, prixPromo:null, prixLabel:"699 €",
    ecran:"MIP transflectif", tactile:true, boitier:"Boîtier et lunette titane, verre saphir",
    tailles:"50,3 mm", poids:"70 g", atm:10, memoire:"32 Go", gps:"Multibande double fréquence", multibande:true,
    autonomieMontre:36, autonomieGPS:43, autonomieGPSmax:43, carto:"topoactive",
    musique:"mp3", garminPay:false, altibaro:true, hpMicro:false, microOnly:true, solaire:false, led:true, eauLibre:true, triathlon:true,
    vigilance:"Écran MIP uniquement (pas d'AMOLED). Micro (mémos vocaux) mais pas de haut-parleur ni appels. Pas de paiement sans contact, pas d'ANT+, câble USB-A propriétaire. Mise à jour mineure de la Vertix 2 (capteur cardio + antenne GPS)",
    change:"vs Vertix 2 : nouveau capteur cardio (celui des Apex 2), nouvelle antenne GPS plus précise, lampe LED ajoutée, micro + mémos vocaux, Live Track et SOS. Autonomie légèrement en baisse (capteur plus gourmand)",
    cible:"Expédition / ultra / outdoor extrême voulant une autonomie énorme et une robustesse titane",
    liveTrack:true,
    positionnement:"Le haut de gamme extrême de Coros : titane, saphir, autonomie parmi les meilleures du marché, pensée expédition.",
    concurrents:["coros_apex4","suunto_vertical2"],
    vigilanceCourt:"MIP seulement, micro sans haut-parleur, ni paiement ni ANT+", points:["Autonomie parmi les meilleures du marché (43h double fréquence)","Boîtier titane + verre saphir","Lampe LED intégrée","Micro pour mémos vocaux","Journal d'aventure COROS complet (mémos au poignet)"],
    concPhrases:{"coros_apex4":"moins chère et plus légère avec haut-parleur, mais un peu moins d'autonomie","suunto_vertical2":"écran AMOLED et plus abordable, mais moins d'autonomie extrême"}, autonomies:{connectee:"36 j",gpsSimple:"118 h",gnss:"—",doubleFreq:"43 h",eco:"—",note:"Autonomie parmi les meilleures du marché"} },
  { id:"suunto_race", marque:"Suunto", gamme:"Race", categories:["perf"], segment:"Performance / compétition",
    nom:"Race", statut:"remplacée", ordre:1,
    prix:449, prixPromo:344, prixLabel:"449 € (lancement) — dès 344 €",
    ecran:"AMOLED", tactile:true, boitier:"Lunette titane ou acier, verre saphir",
    tailles:"49 mm", poids:"74 g (acier) / 83 g (titane)", atm:10, memoire:"32 Go", gps:"Multibande double fréquence", multibande:true,
    autonomieMontre:26, autonomieGPS:50, autonomieGPSmax:50, carto:"topoactive",
    musique:"aucune", garminPay:false, altibaro:true, hpMicro:false, solaire:false, led:false, eauLibre:true, triathlon:true, plongee:true,
    vigilance:"Hardware vieillissant vs la Race 2 : capteur cardio moins précis (point faible reconnu de la Race 1), puce GPS et processeur de génération antérieure (interface moins fluide). Pas de musique ni de paiement sans contact, pas d'ANT+. Écran 1000 nits (2000 sur la Race 2). Reste un excellent bon plan en promo si le cardio au poignet n'est pas prioritaire (ceinture recommandée) Live tracking non natif mais disponible via une app SuuntoPlus dédiée (téléphone requis).",
    change:"vs Suunto 9 Peak Pro : écran AMOLED, cartographie hors-ligne, molette de navigation, GPS double fréquence, prix agressif",
    cible:"Coureur/traileur performance voulant grand écran AMOLED + carto à prix contenu, en promo",
    liveTrack:"tiers",
    positionnement:"La montre qui a relancé Suunto : grand écran AMOLED, carto et molette à prix agressif. 1ère génération, désormais un très bon plan.",
    concurrents:["suunto_race2","fr965"],
    vigilanceCourt:"Ni musique ni paiement, génération remplacée par la Race 2",
    concPhrases:{"suunto_race2":"la nouvelle génération : capteurs et écran revus, plus lumineux — mais plus chère","fr965":"chez Garmin : Garmin Pay et streaming musical, mais plus chère"},
    points:["Grand écran AMOLED lumineux","Cartographie hors-ligne fluide + molette de navigation","Verre saphir + titane","Étanche 10 ATM (snorkeling/plongée récréative)","Excellent bon plan en promo"],
    autoDetail:[["49 mm","26 j","—","—","50 h"]] },
  { id:"suunto_races", marque:"Suunto", gamme:"Race", categories:["run","perf"], segment:"Running polyvalente compacte",
    nom:"Race S", statut:"remplacée", ordre:2,
    prix:349, prixPromo:299, prixLabel:"349 € (dès 299 €)",
    ecran:"AMOLED", tactile:true, boitier:"Boîtier composite, lunette acier/titane, verre Gorilla Glass",
    tailles:"45 mm", poids:"60 g (acier) / 53 g (titane)", atm:5, memoire:"32 Go", gps:"Multibande double fréquence", multibande:true,
    autonomieMontre:7, autonomieGPS:30, autonomieGPSmax:30, carto:"topoactive",
    musique:"aucune", garminPay:false, altibaro:true, hpMicro:false, solaire:false, led:false, eauLibre:true, triathlon:true,
    vigilance:"Autonomie montre limitée (7 j, 5 j always-on) nettement sous la Race. Pas de musique ni de paiement. Pas d'ANT+. Verre Gorilla Glass (pas saphir). 5 ATM (pas de plongée) Live tracking non natif mais disponible via une app SuuntoPlus dédiée (téléphone requis).",
    change:"vs Suunto Race : boîtier plus petit (45mm), plus léger et plus fin, verre Gorilla Glass (au lieu saphir), 5 ATM (au lieu 10), meilleur ratio écran/boîtier. Fonctions logicielles identiques",
    cible:"Coureur/triathlète voulant un format compact avec carto et double fréquence, poignets fins",
    liveTrack:"tiers",
    positionnement:"La Race en format compact : même logiciel et carto, meilleur ratio écran/boîtier, plus légère — au prix d'une autonomie et d'une étanchéité réduites.",
    concurrents:["suunto_race","coros_pace4"],
    vigilanceCourt:"Autonomie montre faible (7j), Gorilla Glass, 5 ATM, ni musique ni paiement",
    concPhrases:{"suunto_race":"plus grande, plus autonome (26j/50h), verre saphir et 10 ATM — mais plus lourde","coros_pace4":"chez Coros : musique MP3 et plus légère, mais écosystème différent"},
    points:["Format compact idéal poignets fins (meilleur ratio écran/boîtier de la gamme)","Écran AMOLED lumineux","Cartographie hors-ligne + molette","GPS double fréquence","Prix agressif"],
    autoDetail:[["45 mm","7 j (5 j always-on)","40 h (multi-GNSS)","—","30 h"]] },
  { id:"suunto_vertical", marque:"Suunto", gamme:"Vertical", categories:["aventure","expedition"], segment:"Aventure / montagne haut de gamme",
    nom:"Vertical", statut:"remplacée",
    prix:599, prixPromo:399, prixLabel:"599 € acier / 799 € titane solaire — dès 399 €",
    ecran:"MIP transflectif", tactile:true, boitier:"Lunette titane ou acier, verre saphir",
    tailles:"49 mm", poids:"74 g (titane) / 86 g (acier)", atm:10, memoire:"32 Go", gps:"Multibande double fréquence", multibande:true,
    autonomieMontre:60, autonomieGPS:60, autonomieGPSmax:60, carto:"topoactive",
    musique:"aucune", garminPay:false, altibaro:true, hpMicro:false, solaire:true, led:false, eauLibre:true, triathlon:true, plongee:true,
    vigilance:"Écran MIP transflectif (pas d'AMOLED — c'est la Vertical 2 qui passe à l'AMOLED). Pas de musique ni de paiement sans contact, pas d'ANT+, pas de lampe LED. Capteur cardio optique peu fiable en sport (ceinture recommandée). SpO2 aléatoire. 1ère génération, remplacée par la Vertical 2 Live tracking non natif mais disponible via une app SuuntoPlus dédiée (téléphone requis).",
    change:"vs Suunto 9 Peak Pro : boîtier plus grand (49mm), cartographie hors-ligne, GPS double fréquence, charge solaire (version titane), Wi-Fi, mémoire 32 Go. Énorme autonomie (60h double fréquence, 500h en mode tour)",
    cible:"Ultra-trail / expédition / outdoor voulant une autonomie énorme et le solaire, à prix cassé en promo",
    liveTrack:"tiers",
    positionnement:"L'outdoor grande autonomie de Suunto (1ère génération) : MIP + solaire, carto et 60h en double fréquence. Remplacée par la Vertical 2 (AMOLED), donc excellent bon plan en promo.",
    concurrents:["suunto_vertical2","enduro3"],
    vigilanceCourt:"MIP (pas AMOLED), ni musique ni paiement, cardio poignet peu fiable. Génération remplacée",
    concPhrases:{"suunto_vertical2":"la nouvelle génération : écran AMOLED, lampe LED et capteur cardio revu — mais perd le solaire et de l'autonomie","enduro3":"chez Garmin : appels, Garmin Pay et LED, mais plus chère"},
    points:["Autonomie énorme (60h double fréquence, jusqu'à 500h en mode tour)","Charge solaire (version titane) qui peut recharger la montre en plein soleil","Modes de batterie personnalisables (absent sur la Race)","Cartographie hors-ligne + verre saphir + titane","Étanche 10 ATM avec profondimètre snorkeling"],
    autoDetail:[["Acier / Titane","60 j","90 h (multi-GNSS)","—","60 h"],["Titane Solar","60 j (+solaire)","90 h +30% soleil","—","60 h +30% soleil"]] },
  { id:"coros_pace4pro", marque:"Coros", gamme:"Pace", categories:["perf"], segment:"Performance / compétition",
    nom:"Pace 4 Pro", statut:"actuelle",
    prix:450, prixPromo:null, prixLabel:"450 €",
    ecran:"AMOLED LTPO (3500 nits)", tactile:true, boitier:"Lunette titane, verre saphir, boîtier polymère",
    tailles:"47,6 mm", poids:"43 g (nylon) / 51 g (silicone)", atm:5, memoire:"32 Go", gps:"Multibande double fréquence", multibande:true,
    autonomieMontre:21, autonomieGPS:40, autonomieGPSmax:40, carto:"topoactive",
    musique:"mp3", garminPay:false, altibaro:true, hpMicro:true, solaire:false, led:false, eauLibre:true, triathlon:true,
    vigilance:"Cartographie uniquement en fond sombre (choix d'économie AMOLED, moins lisible). Boussole électronique et non magnétique (pas d'orientation carte à l'arrêt). Pas de paiement sans contact, pas d'ANT+. Musique MP3 via USB (pas de streaming). ECG limité à la mesure VFC (pas de détection fibrillation). Pas de lampe LED intégrée (juste écran blanc d'appoint)",
    change:"vs Pace Pro : écran AMOLED bien plus grand (37,5mm vs 33) et le plus lumineux du marché (3500 nits), verre saphir, bouton Action, micro + haut-parleur (appels Bluetooth), journal d'aventure, commandes vocales, meilleure autonomie, RAM ×2",
    cible:"Coureur/triathlète/traileur voulant un grand écran AMOLED premium + carto + grosse autonomie, alternative directe à la FR970 moins chère",
    liveTrack:true,
    positionnement:"L'alternative COROS à la Forerunner 970 : plus grand écran AMOLED du marché (3500 nits), très légère, carto fluide et grosse autonomie, à prix contenu.",
    concurrents:["fr970","suunto_race2"],
    vigilanceCourt:"Carto fond noir seulement, boussole non magnétique, ni paiement ni ANT+",
    concPhrases:{"fr970":"écosystème Garmin, Garmin Pay, streaming Spotify et lampe LED — mais plus chère et moins d'autonomie GPS","suunto_race2":"encore plus d'autonomie (55h) et molette — mais écran moins lumineux et plus chère"},
    points:["Plus grand écran AMOLED du marché testé (37,5mm, 3500 nits, saphir)","Ultra-légère (43 g avec bracelet nylon de 5 g)","Cartographie très fluide + bouton Action pour l'afficher/masquer","Micro + haut-parleur (appels Bluetooth, notes vocales, commandes vocales)","Journal d'aventure COROS complet (mémos au poignet)","Grosse autonomie (40h double fréquence) — plus que la FR970"],
    autoDetail:[["47,6 mm","21 j (7 j always-on)","60 h (multi-GNSS)","—","40 h"]] },
  // ===================== GARMIN LIFESTYLE (Venu / Vivoactive) =====================
  { id:"vivoactive6", marque:"Garmin", gamme:"Vivoactive", categories:["lifestyle"], segment:"Lifestyle / bien-être",
    nom:"Vivoactive 6", statut:"actuelle",
    prix:299.99, prixPromo:null, prixLabel:"299,99 €",
    ecran:"AMOLED", tactile:true, boitier:"Boîtier aluminium, verre Gorilla Glass 3",
    tailles:"42 mm", poids:"36 g", atm:5, memoire:"8 Go", gps:"Multi-GNSS", multibande:false,
    autonomieMontre:11, autonomieGPS:17, autonomieGPSmax:17, carto:"aucune",
    musique:"stream", garminPay:true, altibaro:false, hpMicro:false, solaire:false, led:false, eauLibre:true, triathlon:false,
    vigilance:"Pas de multibande, pas d'ECG, pas de cartographie ni suivi d'itinéraire, pas d'altibaromètre, pas de lampe LED ni micro/HP. Montre bien-être/fitness avant tout",
    change:"vs Vivoactive 5 : capteur cardio revu, écran plus lumineux, plus de profils sportifs, Garmin Coach adaptatif",
    cible:"Bien-être, fitness et quotidien connecté à prix accessible",
    liveTrack:true,
    positionnement:"La montre bien-être/fitness accessible de Garmin : AMOLED, suivi santé complet, musique et paiement, à petit prix.",
    concurrents:["venu4","fr165"],
    vigilanceCourt:"Ni ECG, ni multibande, ni carto — orientée bien-être",
    concPhrases:{"venu4":"monte en gamme : acier, ECG, multibande, suivi d'itinéraire, LED et appels — mais bien plus chère","fr165":"chez les Forerunner : plus orientée running/entraînement structuré"},
    points:["Prix accessible (299 €)","Écran AMOLED + suivi santé complet (Body Battery, sommeil, stress)","Musique streaming (Spotify/Deezer) + Garmin Pay","80+ profils sportifs, Garmin Coach adaptatif","Bonne autonomie (11 j)"] },
  { id:"venu4", marque:"Garmin", gamme:"Venu", categories:["lifestyle","perf"], segment:"Lifestyle sportive premium",
    nom:"Venu 4", statut:"actuelle",
    prix:549.99, prixPromo:null, prixLabel:"549,99 € (41mm) / 599,99 € (45mm)",
    ecran:"AMOLED", tactile:true, boitier:"Boîtier acier, verre Gorilla Glass",
    tailles:"41 mm / 45 mm", poids:"Non vérifié", atm:5, memoire:"32 Go", gps:"Multibande", multibande:true,
    autonomieMontre:12, autonomieGPS:null, autonomieGPSmax:null, carto:"aucune",
    musique:"stream", garminPay:true, altibaro:true, hpMicro:true, solaire:false, led:true, eauLibre:true, triathlon:true,
    vigilance:"Suivi d'itinéraire simple sur fond noir mais PAS de vraie cartographie. Seulement 2 boutons + tactile (limitant en sport sous la pluie ou avec gants). Pas de LTE",
    change:"vs Venu 3 : GPS multibande, ECG, température cutanée, suivi d'itinéraire, lampe LED, écran plus lumineux, capacités sportives largement étendues (proche d'une Forerunner 570)",
    cible:"Style + sport + connecté : la lifestyle la plus sportive de Garmin, alternative métal à une Forerunner",
    liveTrack:true,
    positionnement:"À la croisée du style, du sport et du connecté : « une Forerunner 570 avec boîtier métal, lampe LED et ECG » (Montre Cardio GPS).",
    concurrents:["vivoactive6","venu_x1"],
    vigilanceCourt:"Suivi d'itinéraire mais pas de vraie carto ; 2 boutons seulement (limitant en sport)",
    concPhrases:{"vivoactive6":"moins chère mais sans ECG, multibande, LED ni suivi d'itinéraire","venu_x1":"écran géant et titane/saphir, mais plus chère, sans ECG et sans multibande"},
    points:["ECG (détection fibrillation) + capteur cardio 5e génération","GPS multibande","Boîtier acier, lampe LED, micro/HP (appels)","Suivi d'itinéraire + profils sportifs très complets (triathlon inclus)","Analyse perf avancée (proche Forerunner 970/Fenix 8)","Température cutanée + Lifestyle Logging"] },
  { id:"venu_x1", marque:"Garmin", gamme:"Venu", categories:["lifestyle"], segment:"Lifestyle sportive premium",
    nom:"Venu X1", statut:"actuelle",
    prix:799.99, prixPromo:599, prixLabel:"799,99 € (dès 599 €)",
    ecran:"AMOLED 2\" (le + grand Garmin)", tactile:true, boitier:"Boîtier titane, verre saphir",
    tailles:"41 x 61,6 mm (ultra-fine 7,9 mm)", poids:"34 g (40 g avec bracelet)", atm:5, memoire:"32 Go", gps:"Multi-GNSS", multibande:false,
    autonomieMontre:8, autonomieGPS:14, autonomieGPSmax:16, carto:"topoactive",
    musique:"stream", garminPay:true, altibaro:true, hpMicro:true, solaire:false, led:true, eauLibre:true, triathlon:true,
    vigilance:"⚠️ Pas d'ECG (surprenant à ce prix), pas de GPS multibande. Autonomie modeste (8j montre, 1,5j always-on en réel, ~13h GPS réel). Seulement 2 boutons + tactile (limitant en sport). Logiciel instable au lancement. Montre « vitrine » plus que vraiment rationnelle",
    change:"Nouveau format dans la gamme : écran AMOLED 2\" (le plus grand jamais mis par Garmin), titane + saphir, 7,9 mm d'épaisseur, quasi toutes les fonctions sport/analyse de la Forerunner 970",
    cible:"Celui qui veut le plus grand et plus bel écran Garmin, ultra-fin et premium, pour le style avant tout",
    liveTrack:true,
    positionnement:"L'OVNI premium de Garmin : le plus grand écran AMOLED de la marque, titane/saphir ultra-fin. Une montre « vitrine » qui montre le savoir-faire Garmin.",
    concurrents:["venu4","fenix8"],
    vigilanceCourt:"Pas d'ECG ni multibande, autonomie modeste, prix élevé pour du « style »",
    concPhrases:{"venu4":"moins chère, avec ECG et multibande — mais écran plus petit et pas de vraie carto","fenix8":"vraie montre outdoor (boutons, multibande, plongée, solaire) — mais moins fine/élégante"},
    points:["Le plus grand écran AMOLED jamais fait par Garmin (2\")","Ultra-fine (7,9 mm) et légère (34 g), titane + verre saphir","Vraie cartographie hors-ligne","Lampe LED + micro/HP + Garmin Pay","Fonctions sport/analyse au niveau Forerunner 970"] },
  { id:"fenix8pro", marque:"Garmin", gamme:"Fenix", categories:["aventure","perf"], segment:"Aventure / montagne haut de gamme",
    nom:"Fenix 8 Pro", statut:"actuelle", ordre:3,
    prix:1099, prixPromo:null, prixLabel:"~1099-1299 € selon taille (+100 € vs Fenix 8)",
    ecran:"AMOLED (~2000 nits)", tactile:true, boitier:"Lunette titane, verre saphir (boîtier +2 mm plus épais)",
    tailles:"47 / 51 mm (pas de 43 mm)", poids:"Non vérifié", atm:10, memoire:"32 Go", gps:"Multibande (SatIQ)", multibande:true,
    autonomieMontre:15, autonomieGPS:30, autonomieGPSmax:53, carto:"complete",
    musique:"stream", garminPay:true, altibaro:true, hpMicro:true, solaire:false, led:true, eauLibre:true, triathlon:true, plongee:true, inreach:true,
    vigilance:"⚠️ Fonctions LTE/satellite nécessitent un ABONNEMENT payant (dès 10 €/mois + 50 € d'activation). LTE-M propriétaire (appels seulement via Garmin Messenger, pas d'eSIM classique, impossible d'appeler le 112). Couverture satellite non mondiale (Skylo géostationnaire : pas aux pôles ni au Japon, masquée par forêt/immeuble). Boîtier épais (16,5 mm en 51mm). Pas de 43 mm. Autonomie -10% vs Fenix 8, et chute à 12-21h avec LiveTrack LTE actif. Pas de version Solar",
    change:"vs Fenix 8 : ajout connexion LTE-M + satellite (balise inReach intégrée) → messages, appels, LiveTrack, SOS et météo SANS smartphone. Écran plus lumineux (~2000 nits). Sinon identique à la Fenix 8 (mêmes capteurs, ECG, plongée, sport)",
    cible:"Aventurier/sportif voulant la sécurité et la communication sans smartphone (SOS, messages, position) — à condition d'accepter l'abonnement",
    liveTrack:true,
    positionnement:"La première Fenix totalement indépendante du smartphone : LTE + satellite (inReach intégré) pour communiquer et déclencher un SOS n'importe où. Une Fenix 8 avec une balise de sécurité en plus.",
    concurrents:["fenix8","fenix9pro"],
    vigilanceCourt:"LTE/satellite = abonnement payant obligatoire ; couverture satellite limitée ; boîtier épais",
    concPhrases:{"fenix8":"identique mais sans LTE/satellite ni abonnement — moins chère et plus fine","fenix9pro":"génération plus récente avec inReach en option aussi, titane intégral et 64 Go"},
    points:["Communication sans smartphone : messages, appels (via Garmin Messenger), LiveTrack, position et SOS","Connexion satellite (type inReach) pour le SOS hors réseau","Écran AMOLED plus lumineux (~2000 nits)","Garde tout le reste de la Fenix 8 (ECG, plongée 40m, carto couleur, capteurs)","Centre de secours Garmin 24h/24 (140 pays)"],
    autoDetail:[["47 mm","15 j","44 h (GPS seul)","34 h","30 h"],["51 mm","27 j","78 h (GPS seul)","60 h","53 h"],["47 mm + LiveTrack LTE","—","—","—","12 h"],["51 mm + LiveTrack LTE","—","—","—","21 h"]]},
  { id:"suunto_run", marque:"Suunto", gamme:"Run", categories:["run"], segment:"Running léger / entrée-milieu de gamme",
    nom:"Run", statut:"actuelle", ordre:1,
    prix:249, prixPromo:199, prixLabel:"249 € (dès 199 €)",
    ecran:"AMOLED", tactile:true, boitier:"Boîtier composite, lunette acier, verre Gorilla Glass",
    tailles:"46 mm", poids:"36 g (nylon)", atm:5, memoire:"4 Go", gps:"Multibande double fréquence", multibande:true,
    autonomieMontre:12, autonomieGPS:20, autonomieGPSmax:20, carto:"aucune",
    musique:"mp3", garminPay:false, altibaro:true, hpMicro:false, solaire:false, led:false, eauLibre:true, triathlon:true,
    vigilance:"Pas de cartographie (suivi de trace seulement). Pas de SuuntoPlus → pas d'apps tierces NI de live tracking (même via tiers). Pas d'ECG, pas de paiement, pas d'ANT+, pas de micro/HP. Tactile toujours actif et non verrouillable (activités qui se lancent sous la pluie/douche). Interface déroutante si on vient d'une Suunto récente. 4 Go de mémoire",
    change:"Porte d'entrée course à pied de Suunto, dérivée de la Race S allégée (36 g, bracelet nylon). Nouveautés maison : musique MP3 hors-ligne (1ère chez Suunto), profil piste optimisé, profil marathon, couplage de plusieurs capteurs identiques, logiciel entièrement revu",
    cible:"Première montre de course à pied, coureur route/piste voulant un GPS précis et la musique MP3 à petit prix",
    liveTrack:false,
    positionnement:"La porte d'entrée running de Suunto : légère (36 g), GPS multibande précis, musique MP3 et profil piste, à prix serré. Idéale première montre de course à pied.",
    concurrents:["suunto_races","coros_pace4","fr170"],
    vigilanceCourt:"Ni carto, ni SuuntoPlus, ni live tracking ; tactile non verrouillable",
    concPhrases:{"suunto_races":"plus grande sœur : cartographie, molette, SuuntoPlus et plus grand écran — mais plus chère et plus lourde","coros_pace4":"chez Coros : carto récente et AMOLED aussi, écosystème différent","fr170":"chez Garmin : streaming Spotify et Garmin Pay, mais pas de multibande"},
    points:["Très légère (36 g avec bracelet nylon)","GPS multibande double fréquence (précision)","Musique MP3 hors-ligne (1ère chez Suunto)","Profil piste optimisé + profil marathon","Prix serré (dès 199 €) — idéale 1ère montre running"],
    autoDetail:[["46 mm","12 j","30 h (multi-GNSS)","—","20 h"]]},
  { id:"suunto_run2", marque:"Suunto", gamme:"Run", categories:["run"], segment:"Running léger / entrée-milieu de gamme",
    nom:"Run 2", statut:"actuelle", ordre:2,
    prix:299, prixPromo:null, prixLabel:"299 € (4 Go) / 349 € (64 Go)",
    ecran:"AMOLED LTPS (2000 nits)", tactile:true, boitier:"Boîtier composite, lunette acier inox, verre Gorilla Glass",
    tailles:"46 mm", poids:"35 g", atm:5, memoire:"4 Go ou 64 Go", gps:"Multibande double fréquence", multibande:true,
    autonomieMontre:10, autonomieGPS:24, autonomieGPSmax:24, carto:"topoactive",
    musique:"mp3", garminPay:false, altibaro:true, hpMicro:false, solaire:false, led:false, eauLibre:true, triathlon:true,
    vigilance:"Pas de SuuntoPlus → pas de live tracking. Pas d'ECG, pas de paiement, pas d'ANT+, pas de micro/HP. Prix en hausse de 50 à 100 € vs la Run 1. Orientée course sur route avant tout",
    change:"vs Run (1) : grande nouveauté = cartographie hors-ligne gratuite mondiale (rare sous 300 €). Écran bien plus lumineux (2000 vs 600 nits), nouveau capteur cardio 12 canaux, batterie +29% (24h GPS haute perf), version 64 Go disponible",
    cible:"Coureur sur route / marathonien voulant du léger, lisible, avec carto et musique à prix contenu",
    liveTrack:false,
    positionnement:"La Run qui gagne la carto : légère (35 g), écran très lumineux (2000 nits), cartographie hors-ligne et musique à moins de 300 €. Excellente première montre route/marathon.",
    concurrents:["suunto_run","coros_pace4","fr170"],
    vigilanceCourt:"Ni SuuntoPlus/live tracking, ni ECG, ni paiement ; prix en hausse vs Run 1",
    concPhrases:{"suunto_run":"la génération précédente, sans cartographie ni écran 2000 nits — mais moins chère","coros_pace4":"chez Coros : carto et AMOLED aussi, écosystème différent","fr170":"chez Garmin : streaming Spotify et Garmin Pay, mais pas de carto ni multibande"},
    points:["Très légère (35 g) et facile à prendre en main","Écran AMOLED 2000 nits très lisible au soleil","Cartographie hors-ligne gratuite mondiale (rare sous 300 €)","Musique + podcasts hors-ligne, version 64 Go dispo","GPS double fréquence + capteur cardio 12 canaux"],
    autoDetail:[["46 mm","10 j","—","—","24 h"]]},
  { id:"suunto_race3s", marque:"Suunto", gamme:"Race", categories:["run","perf"], segment:"Running polyvalente compacte", ordre:4,
    nom:"Race 3S", statut:"actuelle",
    prix:499, prixPromo:null, prixLabel:"499 €",
    ecran:"AMOLED (2000 nits)", tactile:true, boitier:"Lunette titane, verre saphir (de série)",
    tailles:"46 mm", poids:"56 g", atm:5, memoire:"64 Go", gps:"Multibande double fréquence", multibande:true,
    autonomieMontre:12, autonomieGPS:38, autonomieGPSmax:38, carto:"topoactive",
    musique:"mp3", garminPay:false, altibaro:true, hpMicro:false, solaire:false, led:false, eauLibre:true, triathlon:true,
    vigilance:"Pas d'ECG, pas de lampe LED (regrettée alors que la Vertical 2 l'a), pas de paiement sans contact, pas de micro/HP. Pas de live tracking natif (via SuuntoPlus seulement). Capteur cardio et GPS en retrait sur les séances difficiles (fractionnés, sous-bois) d'après le test — bons en conditions faciles. Musique MP3 via USB (pas de streaming)",
    change:"vs Race S : titane + saphir de série, écran 2000 nits (vs 600), nouveau capteur cardio Xiaomi (même que Run 2), mémoire 64 Go (vs 32), musique MP3 hors-ligne, meilleure autonomie. Boîtier 45->46 mm. 3e génération (il n'y a jamais eu de Race 2S)",
    cible:"Coureur/triathlète aux poignets fins voulant du compact premium (titane/saphir) avec carto, musique et grand écran lumineux",
    liveTrack:"tiers",
    positionnement:"Le format compact premium de Suunto : titane/saphir de série, écran 2000 nits, carto et musique hors-ligne. La Race S qui monte en gamme.",
    concurrents:["suunto_races","coros_pace4pro","fr265"],
    vigilanceCourt:"Ni ECG, ni LED, ni paiement ; cardio/GPS en retrait sur séances dures",
    concPhrases:{"suunto_races":"la génération précédente, sans titane de série ni écran 2000 nits — mais moins chère","coros_pace4pro":"chez Coros : écran encore plus lumineux (3500 nits), micro/HP et appels — mais écosystème différent","fr265":"chez Garmin : streaming Spotify et Garmin Pay, mais pas de cartographie"},
    points:["Titane + verre saphir de série (matériaux premium)","Écran AMOLED 2000 nits (vs 600 sur Race S)","Format compact idéal poignets fins","Cartographie hors-ligne + molette + musique MP3","Nouveau capteur cardio + 64 Go de mémoire"],
    autoDetail:[["46 mm","12 j","50 h (multi-GNSS)","—","38 h"]] }
];

const CARTO_LABEL = { "aucune":"Aucune", "topoactive":"TopoActive", "complete":"Couleur complète" };
const STATUT_LABEL = { "actuelle":"Actuelle", "remplacée":"Remplacée", "arrêtée":"Arrêtée" };
const IMAGES = {"coros_apex2":"img/coros_apex2.webp", "coros_apex2pro":"img/coros_apex2pro.webp", "coros_apex4":"img/coros_apex4.webp", "coros_pace3":"img/coros_pace3.webp", "coros_pace4":"img/coros_pace4.webp", "coros_pace4pro":"img/coros_pace4pro.webp", "coros_pacepro":"img/coros_pacepro.webp", "coros_vertix2s":"img/coros_vertix2s.webp", "enduro3":"img/enduro3.webp", "epix2":"img/epix2.webp", "epixpro2":"img/epixpro2.webp", "fenix7pro":"img/fenix7pro.webp", "fenix8":"img/fenix8.webp", "fenix8pro":"img/fenix8pro.webp", "fenix9":"img/fenix9.webp", "fenix9pro":"img/fenix9pro.webp", "fr165":"img/fr165.webp", "fr170":"img/fr170.webp", "fr255":"img/fr255.webp", "fr265":"img/fr265.webp", "fr55":"img/fr55.webp", "fr570":"img/fr570.webp", "fr70":"img/fr70.webp", "fr955":"img/fr955.webp", "fr965":"img/fr965.webp", "fr970":"img/fr970.webp", "suunto_race":"img/suunto_race.webp", "suunto_race2":"img/suunto_race2.webp", "suunto_race3s":"img/suunto_race3s.webp", "suunto_races":"img/suunto_races.webp", "suunto_run":"img/suunto_run.webp", "suunto_run2":"img/suunto_run2.webp", "suunto_vertical":"img/suunto_vertical.webp", "suunto_vertical2":"img/suunto_vertical2.webp", "venu4":"img/venu4.webp", "venu_x1":"img/venu_x1.webp", "vivoactive6":"img/vivoactive6.webp"};
const MUSIQUE_LABEL = { "stream":"Streaming (Spotify/Deezer hors-ligne)", "mp3":"MP3 perso (via USB)", "aucune":"Aucune" };
const CATEGORIE_LABEL = {
  "aventure":"Aventure / montagne", "expedition":"Robuste / expédition",
  "run":"Polyvalente run", "perf":"Polyvalente perf",
  "lifestyle":"Lifestyle", "plongee":"Plongée"
};

// ============ NAV ============
document.querySelectorAll(".cw-tabs button").forEach(b=>{
  b.onclick=()=>{
    document.querySelectorAll(".cw-tabs button").forEach(x=>x.classList.remove("active"));
    document.querySelectorAll(".view").forEach(x=>x.classList.remove("active"));
    b.classList.add("active");
    document.getElementById("view-"+b.dataset.view).classList.add("active");
    cwTop(true);
  };
});

function uniq(key){ return [...new Set(WATCHES.map(w=>w[key]))]; }
function marqueClass(m){ return "m-"+m.toLowerCase().normalize("NFD").replace(/[^a-z]/g,""); }
function gpsModeSuffix(w){ if(w.multibande) return ""; if(/GPS simple/i.test(w.gps||"")) return ' <span class="gps-mode">(GPS simple, non multibande)</span>'; return ' <span class="gps-mode">(multi-GNSS, non multibande)</span>'; }
function gpsCell(w){ const suf=gpsModeSuffix(w); if(w.autoRangeSolar){ return '<div class="gps-split"><span class="gps-ns">'+(w.autonomieGPSrange||(w.autonomieGPS+"h"))+suf+'</span><span class="gps-sol">☀️ '+w.autoRangeSolar+'</span></div>'; } if(w.autonomieGPSrange) return w.autonomieGPSrange+suf; return (w.autonomieGPS!=null?w.autonomieGPS+"h":"—")+suf; }
function priceCell(w){
  if(w.prixPromo!=null && w.prix!=null) return '<span class="promo-price">'+w.prixPromo+' €</span><span class="promo-old">'+w.prix+' €</span>';
  return w.prixLabel||"—";
}
function goToFiche(id){
  document.querySelectorAll(".cw-tabs button").forEach(x=>x.classList.remove("active"));
  document.querySelectorAll(".view").forEach(x=>x.classList.remove("active"));
  document.querySelector('.cw-tabs button[data-view="fiche"]').classList.add("active");
  document.getElementById("view-fiche").classList.add("active");
  const w=WATCHES.find(x=>x.id===id);
  document.getElementById("fiche-marque").value=w.marque; onFicheMarque();
  document.getElementById("fiche-modele").value=id; renderFiche(id);
  cwTop();
}

// ============ COMPARATEUR : FILTRES DROPDOWN ============
let filters={ marque:new Set(),gamme:new Set(),carto:new Set(),statut:new Set(),feats:new Set(),prixMin:null,prixMax:null,autoMin:null };
let sortKey="prix", sortAsc=true;

const FEATURES=[["carto_any","Cartographie"],["multibande","GPS multibande"],["mus_any","Musique embarquée"],["mus_stream","Musique — streaming (Spotify/Deezer)"],["mus_mp3","Musique — MP3 perso"],["garminPay","Paiement sans contact"],["hpMicro","Appels au poignet (haut-parleur)"],["altibaro","Altibaromètre"],["solaire","Solaire"],["led","Lampe LED"],["eauLibre","Eau libre"],["triathlon","Triathlon"],["inreach","inReach"]];

function makeDropdown(label, items, filterSet, labelMap){
  const dd=document.createElement("div"); dd.className="dd";
  const btn=document.createElement("button"); btn.className="dd-btn";
  const txt=document.createElement("span"); txt.textContent=label;
  const cnt=document.createElement("span"); cnt.className="cnt"; cnt.style.display="none";
  btn.appendChild(txt); btn.appendChild(cnt);
  const panel=document.createElement("div"); panel.className="dd-panel";
  panel.addEventListener("click",e=>e.stopPropagation());
  items.forEach(v=>{
    const lab=document.createElement("label");
    const cb=document.createElement("input"); cb.type="checkbox";
    cb.onchange=()=>{ if(cb.checked)filterSet.add(v); else filterSet.delete(v);
      cnt.textContent=filterSet.size; cnt.style.display=filterSet.size?"inline-block":"none"; applyFilters(); };
    const sp=document.createElement("span"); sp.textContent=labelMap?labelMap[v]:v;
    lab.appendChild(cb); lab.appendChild(sp); panel.appendChild(lab);
  });
  btn.onclick=(e)=>{ e.stopPropagation(); document.querySelectorAll(".dd-panel").forEach(p=>{if(p!==panel)p.classList.remove("open");}); panel.classList.toggle("open"); };
  dd.appendChild(btn); dd.appendChild(panel);
  return dd;
}
function makeRangeDropdown(label, kind){
  const dd=document.createElement("div"); dd.className="dd";
  const btn=document.createElement("button"); btn.className="dd-btn";
  btn.innerHTML="<span>"+label+"</span>";
  const rangeBadge=document.createElement("span"); rangeBadge.className="cnt"; rangeBadge.style.display="none"; btn.appendChild(rangeBadge);
  const panel=document.createElement("div"); panel.className="dd-panel";
  panel.addEventListener("click",e=>e.stopPropagation());
  if(kind==="prix"){
    const row=document.createElement("div"); row.className="dd-range";
    const min=document.createElement("input"); min.type="number"; min.placeholder="min €";
    const max=document.createElement("input"); max.type="number"; max.placeholder="max €";
    min.oninput=e=>{filters.prixMin=e.target.value?+e.target.value:null;updPrixBadge();applyFilters();};
    max.oninput=e=>{filters.prixMax=e.target.value?+e.target.value:null;updPrixBadge();applyFilters();};
    function updPrixBadge(){const n=(filters.prixMin!=null?1:0)+(filters.prixMax!=null?1:0);if(rangeBadge){rangeBadge.textContent=n||"";rangeBadge.style.display=n?"inline-block":"none";}}
    row.appendChild(min); const sep=document.createElement("span"); sep.textContent="—"; row.appendChild(sep); row.appendChild(max);
    panel.appendChild(row);
  } else {
    const row=document.createElement("div"); row.className="dd-range";
    const inp=document.createElement("input"); inp.type="number"; inp.placeholder="ex: 30";
    inp.oninput=e=>{filters.autoMin=e.target.value?+e.target.value:null;if(rangeBadge){rangeBadge.textContent=filters.autoMin!=null?"1":"";rangeBadge.style.display=filters.autoMin!=null?"inline-block":"none";}applyFilters();};
    const sp=document.createElement("span"); sp.textContent="h minimum";
    row.appendChild(inp); row.appendChild(sp); panel.appendChild(row);
  }
  btn.onclick=(e)=>{ e.stopPropagation(); document.querySelectorAll(".dd-panel").forEach(p=>{if(p!==panel)p.classList.remove("open");}); panel.classList.toggle("open"); };
  dd.appendChild(btn); dd.appendChild(panel);
  return dd;
}
document.addEventListener("click",()=>document.querySelectorAll(".dd-panel").forEach(p=>p.classList.remove("open")));

const toolbar=document.getElementById("toolbar");
toolbar.appendChild(makeDropdown("Marque", uniq("marque"), filters.marque));
toolbar.appendChild(makeDropdown("Gamme", uniq("gamme"), filters.gamme));
toolbar.appendChild(makeRangeDropdown("Prix", "prix"));
toolbar.appendChild(makeRangeDropdown("Autonomie GPS *", "auto"));
toolbar.appendChild(makeDropdown("Cartographie", ["aucune","topoactive","complete"], filters.carto, CARTO_LABEL));
toolbar.appendChild(makeDropdown("Fonctionnalités", FEATURES.map(f=>f[0]), filters.feats, Object.fromEntries(FEATURES)));
toolbar.appendChild(makeDropdown("Statut", ["actuelle","remplacée","arrêtée"], filters.statut, STATUT_LABEL));
const resetB=document.createElement("button"); resetB.className="reset-btn"; resetB.textContent="Réinitialiser"; resetB.onclick=resetFilters; toolbar.appendChild(resetB);

function resetFilters(){
  filters={ marque:new Set(),gamme:new Set(),carto:new Set(),statut:new Set(),feats:new Set(),prixMin:null,prixMax:null,autoMin:null };
  document.querySelectorAll(".dd-panel input[type=checkbox]").forEach(c=>c.checked=false);
  document.querySelectorAll(".dd-range input").forEach(i=>i.value="");
  document.querySelectorAll(".dd-btn .cnt").forEach(c=>c.style.display="none");
  applyFilters();
}
function hasFeature(w,k){
  if(k==="carto_any")return w.carto&&w.carto!=="aucune";
  if(k==="mus_any")return w.musique&&w.musique!=="aucune";
  if(k==="mus_stream")return w.musique==="stream";
  if(k==="mus_mp3")return w.musique==="mp3"||w.musique==="stream"; // stream implique lecture locale possible; on inclut
  return !!w[k];
}

// ============ COLONNES (toggle) ============
// Feature icon set (label shown on hover via title attr + in legend)
const FEATURE_ICONS=[
  ["carto","🗺️","Cartographie"],
  ["musique","🎵","Musique embarquée"],
  ["garminPay","💳","Paiement sans contact"],
  ["altibaro","⛰️","Altibaromètre"],
  ["liveTrack","📡","Live Track (suivi en direct)"],
  ["hp","🔊","Haut-parleur (appels au poignet)"],
  ["micro","🎙️","Microphone"],
  ["solaire","☀️","Recharge solaire"],
  ["led","🔦","Lampe LED"],
  ["eauLibre","🌊","Natation eau libre"],
  ["plongee","🤿","Plongée"],
  ["triathlon","🏊","Triathlon"],
  ["inreach","🛰️","inReach satellite"]
];
function hasMicro(w){ return !!w.hpMicro || !!w.microOnly; }
function hasHP(w){ return !!w.hpMicro; }
function featureIconsCell(w){
  const on=FEATURE_ICONS.filter(([k])=>{
    if(k==="carto")return w.carto&&w.carto!=="aucune";
    if(k==="musique")return w.musique&&w.musique!=="aucune";
    if(k==="plongee")return w.plongee===true;
    if(k==="hp")return hasHP(w);
    if(k==="micro")return hasMicro(w);
    if(k==="liveTrack")return w.liveTrack===true||w.liveTrack==="tiers";
    return !!w[k];
  });
  if(!on.length)return '<span class="no">–</span>';
  return '<div class="feat-icons">'+on.map(([k,ico,label])=>'<span class="feat-ico" title="'+label+'">'+ico+'</span>').join("")+'</div>';
}

// Rows of the transposed table: [label, value-fn]
const YESNO = v => v ? '<span class="yes">✓</span>' : '<span class="no">✗</span>';
const GLOBAL_ROWS=[
  ["Marque", w=>'<span class="marque-tag '+marqueClass(w.marque)+'">'+w.marque+'</span>'],
  ["Gamme", w=>w.gamme],
  ["Prix", w=>priceCell(w)],
  ["Fonctionnalités", w=>featureIconsCell(w)],
  ["Autonomie GPS *", w=>'<div class="gps-bold">'+gpsCell(w)+'</div>'],
  ["Autonomie montre", w=>w.autonomieMontre!=null?w.autonomieMontre+"j":"—"],
  ["GPS", w=>w.gps],
  ["Écran", w=>w.ecran+(w.tactile?" tactile":"")],
  ["Boîtier", w=>w.boitier||"—"],
  ["Tailles", w=>w.tailles||"—"],
  ["Poids", w=>w.poids||"—"],
  ["Étanchéité", w=>w.atm!=null?w.atm+" ATM":"—"],
  ["Mémoire", w=>w.memoire||"—"],
  ["Cible", w=>'<span class="cible-cell">'+w.cible+'</span>'],
  ["Statut", w=>'<span class="badge '+w.statut+'">'+STATUT_LABEL[w.statut]+'</span>'],
  ["⚠️ À savoir", w=>w.vigilanceCourt?'<span class="vig-cell">'+w.vigilanceCourt+'</span>':'<span class="no">—</span>']
];

// build the icon legend block
(function buildLegend(){
  const el=document.getElementById("feat-legend-items");
  if(el) el.innerHTML=FEATURE_ICONS.map(([k,ico,label])=>'<span class="li"><span class="i">'+ico+'</span>'+label+'</span>').join("");
})();

// sort selector
let globalSort="prix", globalAsc=true;
const sortSel=document.getElementById("global-sort");
if(sortSel){
  sortSel.onchange=()=>{ const v=sortSel.value.split("|"); globalSort=v[0]; globalAsc=v[1]==="asc"; applyFilters(); };
}

let hiddenRows = new Set();
function hideRow(label){ hiddenRows.add(label); buildCritPanel(); applyFilters(); }
function buildCritPanel(){
  const box=document.getElementById("crit-toggle-chips");
  if(!box) return;
  box.innerHTML="";
  GLOBAL_ROWS.filter(r=>r[0]!=="__sep__").forEach(([label])=>{
    const chip=document.createElement("span");
    chip.className="col-chip"+(hiddenRows.has(label)?"":" on");
    chip.innerHTML=label;
    chip.onclick=()=>{ if(hiddenRows.has(label))hiddenRows.delete(label); else hiddenRows.add(label); buildCritPanel(); applyFilters(); if(typeof renderSegment==="function"&&document.getElementById("view-segment").classList.contains("active"))renderSegment(document.getElementById("seg-picker").value); };
    box.appendChild(chip);
  });
}
function openLightbox(src,alt){ var lb=document.getElementById('cw-lightbox'); var im=document.getElementById('cw-lightbox-img'); im.src=src; im.alt=alt||''; lb.classList.add('open'); }
function closeLightbox(){ document.getElementById('cw-lightbox').classList.remove('open'); }
document.addEventListener('keydown',function(e){ if(e.key==='Escape') closeLightbox(); });

function photoCell(w){
  var src=(typeof IMAGES!=="undefined")?IMAGES[w.id]:null;
  if(!src) return '<span class="no-photo" title="Photo à venir">—</span>';
  var alt=(w.marque+' '+w.nom).replace(/"/g,'').replace(/'/g,'');
  return '<img class="tbl-thumb" src="'+src+'" alt="'+alt+'" onclick="openLightbox(IMAGES[\''+w.id+'\'],\''+alt+'\')">';
}
function photoRow(list){
  return '<tr class="photo-row"><td class="critcol photo-crit">Photo</td>'
    +list.map(w=>'<td class="row-'+marqueClass(w.marque).slice(2)+' photo-cell">'+photoCell(w)+'</td>').join("")+'</tr>';
}
function applyFilters(){
  let list=WATCHES.filter(w=>{
    if(filters.marque.size&&!filters.marque.has(w.marque))return false;
    if(filters.gamme.size&&!filters.gamme.has(w.gamme))return false;
    if(filters.carto.size&&!filters.carto.has(w.carto))return false;
    if(filters.statut.size&&!filters.statut.has(w.statut))return false;
    if(filters.prixMin!=null&&(w.prix==null||w.prix<filters.prixMin))return false;
    if(filters.prixMax!=null&&(w.prix==null||w.prix>filters.prixMax))return false;
    if(filters.autoMin!=null&&(((w.autonomieGPSmax!=null?w.autonomieGPSmax:w.autonomieGPS)||0)<filters.autoMin))return false;
    for(const k of filters.feats){ if(!hasFeature(w,k))return false; }
    return true;
  });
  list.sort((a,b)=>{ let va=a[globalSort],vb=b[globalSort];
    if(va==null)return 1; if(vb==null)return -1;
    if(typeof va==="number")return globalAsc?va-vb:vb-va;
    return globalAsc?String(va).localeCompare(vb):String(vb).localeCompare(va); });
  const box=document.getElementById("global-table-box");
  if(!list.length){ box.innerHTML='<p class="empty">Aucune montre ne correspond à ces filtres.</p>';
    document.getElementById("count").textContent="0 montre sur "+WATCHES.length; return; }
  let html='<table class="transposed"><thead><tr><th class="critcol">Modèle →</th>'
    +list.map(w=>'<th class="row-'+marqueClass(w.marque).slice(2)+'"><span class="model-link '+marqueClass(w.marque)+'" onclick="goToFiche(\''+w.id+'\')">'+w.nom+'</span></th>').join("")
    +'</tr></thead><tbody>';
  html+=photoRow(list);
  GLOBAL_ROWS.forEach(([label,fn])=>{
    if(label==="__sep__"){
      html+='<tr class="sep-row"><td class="critcol sep">'+fn+'</td>'+list.map(w=>'<td class="row-'+marqueClass(w.marque).slice(2)+' sep"></td>').join("")+'</tr>';
      return;
    }
    if(hiddenRows.has(label)) return;
    html+='<tr><td class="critcol"><span class="row-x" title="Masquer cette ligne" onclick="hideRow(\''+label.replace(/'/g,"\\'")+'\')">✕</span>'+label+'</td>'
      +list.map(w=>'<td class="row-'+marqueClass(w.marque).slice(2)+'">'+fn(w)+'</td>').join("")+'</tr>';
  });
  html+='</tbody></table><p class="asterisk-note">* Autonomie GPS indiquée dans le mode le plus précis (multibande / double fréquence) pour permettre une comparaison homogène. Les modes plus économes offrent des durées supérieures.</p>';
  box.innerHTML=html;
  document.getElementById("count").textContent=list.length+" montre"+(list.length>1?"s":"")+" sur "+WATCHES.length;
}
buildCritPanel(); applyFilters();


// ============ MODE PAR MODÈLES ============
let cmpSelected=new Set();
function setMode(m){
  document.getElementById("mode-crit").classList.toggle("active",m==="crit");
  document.getElementById("mode-model").classList.toggle("active",m==="model");
  document.getElementById("crit-block").style.display=m==="crit"?"block":"none";
  document.getElementById("model-block").style.display=m==="model"?"block":"none";
  if(m==="model")renderCmpList();
}
function renderCmpList(){
  const q=(document.getElementById("cmp-search").value||"").toLowerCase();
  const list=document.getElementById("cmp-list"); list.innerHTML="";
  WATCHES.filter(w=>(w.marque+" "+w.nom).toLowerCase().includes(q)).forEach(w=>{
    const item=document.createElement("div"); item.className="cmp-item"+(cmpSelected.has(w.id)?" sel":"");
    item.textContent=w.marque+" "+w.nom;
    item.onclick=()=>{ if(cmpSelected.has(w.id))cmpSelected.delete(w.id); else cmpSelected.add(w.id); renderCmpList(); renderCmpResult(); };
    list.appendChild(item);
  });
  const bar=document.getElementById("cmp-selected-bar");
  bar.textContent=cmpSelected.size?(cmpSelected.size+" montre"+(cmpSelected.size>1?"s":"")+" sélectionnée"+(cmpSelected.size>1?"s":"")):"Aucune montre sélectionnée";
}
document.getElementById("cmp-search").oninput=renderCmpList;

const CMP_ROWS=[
  ["Prix",w=>priceCell(w)],["Écran",w=>w.ecran+(w.tactile?" tactile":"")],["Boîtier",w=>w.boitier],
  ["Tailles",w=>w.tailles||"—"],["Poids",w=>w.poids||"—"],["GPS",w=>w.gps],
  ["Autonomie GPS *",w=>'<b>'+gpsCell(w)+'</b>'],["Autonomie montre",w=>w.autonomieMontre!=null?w.autonomieMontre+"j":"—"],
  ["Cartographie",w=>CARTO_LABEL[w.carto]],["Mémoire",w=>w.memoire||"—"],["ATM",w=>w.atm!=null?w.atm+" ATM":"—"],
  ["Musique",w=>w.musique&&w.musique!=="aucune"?'<span class="yes">✓</span> '+MUSIQUE_LABEL[w.musique]:'<span class="no">–</span>'],
  ["Appels",w=>w.hpMicro?'<span class="yes">✓</span>':'<span class="no">–</span>'],
  ["Paiement",w=>w.garminPay?'<span class="yes">✓</span>':'<span class="no">–</span>'],
  ["Solaire",w=>w.solaire?'<span class="yes">✓</span>':'<span class="no">–</span>'],
  ["Lampe LED",w=>w.led?'<span class="yes">✓</span>':'<span class="no">–</span>'],
  ["Live Track",w=>w.liveTrack===true?'<span class="yes">✓</span>':(w.liveTrack==="tiers"?'<span class="lt-tiers">✓ via SuuntoPlus</span>':'<span class="no">–</span>')],
  ["Cible",w=>w.cible]
];
function renderCmpResult(){
  const box=document.getElementById("cmp-result");
  if(!cmpSelected.size){ box.innerHTML='<p class="empty">Sélectionnez au moins une montre ci-dessus pour lancer la comparaison.</p>'; return; }
  const list=WATCHES.filter(w=>cmpSelected.has(w.id));
  let html='<div class="table-wrap"><table class="transposed"><thead><tr><th class="critcol">Critère</th>';
  list.forEach(w=>html+='<th class="row-'+marqueClass(w.marque).slice(2)+'"><span class="model-link '+marqueClass(w.marque)+'" onclick="goToFiche(\''+w.id+'\')">'+w.marque+" "+w.nom+'</span></th>');
  html+="</tr></thead><tbody>";
  html+=photoRow(list);
  CMP_ROWS.forEach(([label,fn])=>{ if(hiddenRows.has(label))return; html+='<tr><td class="critcol"><b>'+label+"</b></td>"; list.forEach(w=>html+='<td class="row-'+marqueClass(w.marque).slice(2)+'">'+fn(w)+"</td>"); html+="</tr>"; });
  html+="</tbody></table></div>";
  box.innerHTML=html;
}
renderCmpResult();

// ============ FICHE (marque -> modèle) ============
const fMarque=document.getElementById("fiche-marque");
uniq("marque").forEach(m=>{ const o=document.createElement("option"); o.value=m; o.textContent=m; fMarque.appendChild(o); });
function onFicheMarque(){
  const m=fMarque.value; const sel=document.getElementById("fiche-modele"); sel.innerHTML="";
  WATCHES.filter(w=>w.marque===m).forEach(w=>{ const o=document.createElement("option"); o.value=w.id; o.textContent=w.nom; sel.appendChild(o); });
  renderFiche(sel.value);
}
function toBullets(text){
  if(!text) return "";
  // Split on sentence boundaries (". ") and on " · " separators, keep meaningful chunks
  let parts = text.split(/\.\s+(?=[A-ZÀ-ÜÉÈ0-9])|\s·\s/).map(s=>s.trim()).filter(Boolean);
  parts = parts.map(s=> s.replace(/\.$/,"").trim()).filter(Boolean);
  if(parts.length<=1) return "<ul><li>"+text.replace(/\.$/,"")+"</li></ul>";
  return "<ul>"+parts.map(p=>"<li>"+p+"</li>").join("")+"</ul>";
}
function renderFiche(id){
  const w=WATCHES.find(x=>x.id===id); if(!w)return;
  const others=WATCHES.filter(x=>x.marque===w.marque && x.id!==w.id);
  let html=ficheCardHtml(w);
  if(others.length){
    html+='<div class="cascade-sep">Autres '+w.marque+'</div>';
    html+=others.map(o=>ficheCardHtml(o)).join("");
  }
  document.getElementById("fiche-content").innerHTML=html;
  cwTop();
}
function ficheCardHtml(w){
  const feats=[
    ["🗺️","Cartographie "+(w.carto!=="aucune"?CARTO_LABEL[w.carto]:"aucune"),w.carto!=="aucune"],
    ["🛰️","GPS multibande",w.multibande],
    ["🎵","Musique : "+(w.musique&&w.musique!=="aucune"?MUSIQUE_LABEL[w.musique]:"aucune"),w.musique&&w.musique!=="aucune"],
    ["💳","Paiement sans contact",w.garminPay],
    ["🎙️","Microphone",hasMicro(w)],
    ["🔊","Haut-parleur (appels)",hasHP(w)],
    ["📡","Live Track"+(w.liveTrack==="tiers"?" (via SuuntoPlus)":""),w.liveTrack===true||w.liveTrack==="tiers"],
    ["⛰️","Altibaromètre",w.altibaro],
    ["☀️","Solaire",w.solaire],
    ["🔦","Lampe LED",w.led],
    ["🌊","Eau libre",w.eauLibre],
    ["🏊","Triathlon",w.triathlon],
    ["🛰️","inReach satellite",w.inreach===true]
  ];
  let concHtml="";
  if(w.concurrents&&w.concurrents.length){
    const rowsC=[["Prix",x=>priceCell(x)],["Écran",x=>x.ecran],["Matériaux",x=>x.boitier||"—"],["Autonomie GPS *",x=>'<b>'+gpsCell(x)+'</b>'],["Cartographie",x=>x.carto!=="aucune"?CARTO_LABEL[x.carto]:'<span class="no">✗</span>'],["Fonctionnalités",x=>featureIconsCell(x)]];
    const rivals=w.concurrents.map(cid=>WATCHES.find(x=>x.id===cid)).filter(Boolean);
    const cols=[w,...rivals];
    let phrasesHtml="";
    if(w.concPhrases){
      phrasesHtml='<div class="conc-phrases"><p class="conc-intro">Par rapport à '+w.nom+'&nbsp;:</p><ul>'+rivals.map(r=>{
        const ph=w.concPhrases[r.id]; if(!ph)return "";
        return '<li><span class="model-link '+marqueClass(r.marque)+'" onclick="goToFiche(\''+r.id+'\')">'+r.marque+" "+r.nom+'</span> : '+ph+'</li>';
      }).join("")+'</ul></div>';
    }
    concHtml='<div class="conc-block"><h4>Face à la concurrence</h4><div class="table-wrap"><table class="transposed conc-table"><thead><tr><th class="critcol">Critère</th>'+cols.map((x,i)=>'<th class="row-'+marqueClass(x.marque).slice(2)+'">'+(i===0?'<b>'+x.nom+'</b>':'<span class="model-link '+marqueClass(x.marque)+'" onclick="goToFiche(\''+x.id+'\')">'+x.marque+" "+x.nom+'</span>')+'</th>').join("")+'</tr></thead><tbody>'+rowsC.map(([lab,fn])=>'<tr><td class="critcol">'+lab+'</td>'+cols.map(x=>'<td class="row-'+marqueClass(x.marque).slice(2)+'">'+fn(x)+'</td>').join("")+'</tr>').join("")+'</tbody></table></div>'+phrasesHtml+'</div>';
  }
  // bloc autonomie détaillée
  let autoHtml="";
  if(w.autoDetail && w.autoDetail.length){
    // colonnes: [index dans la ligne, entête]
    const allCols=[[1,"Montre"],[2,"GPS / longue durée"],[3,"Multi-GNSS"],[4,"Précision max *"]];
    // ne garder que les colonnes qui ont au moins une valeur renseignée (pas vide ni —)
    const cols=allCols.filter(([idx])=>w.autoDetail.some(r=>r[idx]&&r[idx]!=="\u2014"&&r[idx].trim()!==""));
    autoHtml='<div class="auto-block"><h4>Autonomie par configuration</h4><div class="table-wrap"><table class="auto-table2"><thead><tr><th>Config</th>'
      +cols.map(([,lbl])=>'<th>'+lbl+'</th>').join("")
      +'</tr></thead><tbody>'
      +w.autoDetail.map(r=>'<tr><td class="auto-cfg">'+r[0]+'</td>'+cols.map(([idx])=>{var v=(r[idx]&&r[idx].trim()!=="")?r[idx]:"\u2014";return idx===4?'<td class="auto-val">'+v+'</td>':'<td>'+v+'</td>';}).join("")+'</tr>').join("")
      +'</tbody></table></div><p class="auto-note">* Précision max = mode multibande / double fréquence (le plus précis). « soleil » = gain avec exposition solaire prolongée.</p></div>';
  } else if(w.autonomies){
    const a=w.autonomies;
    const rows=[
      ["🔋 Montre connectée",a.connectee],
      ["🛰️ GPS simple",a.gpsSimple],
      ["🛰️ Multi-GNSS",a.gnss],
      ["🛰️ Multibande / double fréquence",a.doubleFreq],
      ["🌙 Mode économique",a.eco]
    ].filter(r=>r[1]&&r[1]!=="—");
    if(rows.length){
      autoHtml='<div class="auto-block"><h4>Autonomie détaillée</h4><table class="auto-table"><tbody>'
        +rows.map(r=>'<tr><td class="auto-mode">'+r[0]+'</td><td class="auto-val">'+r[1]+'</td></tr>').join("")
        +'</tbody></table>'+(a.note?'<p class="auto-note">'+a.note+'</p>':'')+'</div>';
    }
  }
  // bloc points positifs
  let pointsHtml = "";
  if(w.points && w.points.length){
    pointsHtml='<div class="box-plus"><b>✅ Les points forts</b><ul>'+w.points.map(p=>'<li>'+p+'</li>').join("")+'</ul></div>';
  }
  // titre dynamique "ce qui change vs X"
  let changeTitle="Ce qui change";
  let changeText=w.change;
  const mvs=w.change.match(/^vs ([^:]+)\s*:\s*(.*)$/s);
  if(mvs){ changeTitle="Ce qui change vs "+mvs[1].trim(); changeText=mvs[2].trim(); }
  return '<div class="fiche-card row-'+marqueClass(w.marque).slice(2)+'-accent">'+(typeof IMAGES!=="undefined"&&IMAGES[w.id]?'<div class="fiche-photo"><img src="'+IMAGES[w.id]+'" alt="'+w.marque+" "+w.nom+'"></div>':'')+'<div class="fiche-head"><h3>'+w.marque+" "+w.nom+'</h3><span class="fiche-price">'+priceCell(w)+'</span></div><div class="fiche-sub">'+w.gamme+" · "+w.segment+' · <span class="badge '+w.statut+'">'+STATUT_LABEL[w.statut]+'</span></div>'+(w.positionnement?'<div class="positionnement">'+w.positionnement+'</div>':'')+'<div class="spec-grid"><div class="s"><b>Écran</b><span>'+w.ecran+(w.tactile?", tactile":", non tactile")+'</span></div><div class="s"><b>Boîtier / Matière</b><span>'+w.boitier+'</span></div><div class="s"><b>Tailles</b><span>'+(w.tailles||"—")+'</span></div><div class="s"><b>Poids</b><span>'+(w.poids||"—")+'</span></div><div class="s"><b>GPS</b><span>'+w.gps+'</span></div><div class="s"><b>Autonomie montre</b><span>'+(w.autonomieMontre!=null?w.autonomieMontre+" jours":"—")+'</span></div><div class="s"><b>Autonomie GPS *</b><span><b>'+(w.autonomieGPS!=null?w.autonomieGPS+" h":"—")+'</b></span></div><div class="s"><b>Mémoire</b><span>'+(w.memoire||"—")+'</span></div><div class="s"><b>Étanchéité</b><span>'+(w.atm!=null?w.atm+" ATM":"—")+'</span></div><div class="s"><b>Cartographie</b><span>'+(w.carto!=="aucune"?CARTO_LABEL[w.carto]:"✗")+'</span></div></div>'+autoHtml+'<div class="feat-block"><h4>Fonctionnalités &amp; équipements</h4><div class="feat-grid">'+feats.map(([ico,l,on])=>'<span class="feat-tile '+(on?"on":"off")+'"><span class="fico">'+ico+'</span><span class="ftxt">'+l+'</span></span>').join("")+'</div></div><div class="box-change"><b>'+changeTitle+'</b>'+toBullets(changeText)+'</div>'+pointsHtml+'<div class="box-vigil"><b>⚠️ Points de vigilance</b>'+toBullets(w.vigilance)+'</div><div class="box-cible"><b>Cible :</b> '+w.cible+'</div>'+concHtml+'<p class="asterisk-note">* Autonomie GPS en mode le plus précis (multibande / double fréquence).</p></div>';
}
onFicheMarque();

// ============ VUE PAR GAMME (marque -> gamme) ============
const gMarque=document.getElementById("gamme-marque");
uniq("marque").forEach(m=>{ const o=document.createElement("option"); o.value=m; o.textContent=m; gMarque.appendChild(o); });
function onGammeMarque(){
  const m=gMarque.value; const sel=document.getElementById("gamme-gamme"); sel.innerHTML="";
  [...new Set(WATCHES.filter(w=>w.marque===m).map(w=>w.gamme))].forEach(g=>{ const o=document.createElement("option"); o.value=g; o.textContent=g; sel.appendChild(o); });
  renderGamme(sel.value);
}
const GAMME_STATUS_ORDER={"remplacée":0,"arrêtée":0,"actuelle":1};
function renderGamme(g){
  const m=gMarque.value;
  const list=WATCHES.filter(w=>w.marque===m&&w.gamme===g).sort((a,b)=>{
    if(a.ordre!=null&&b.ordre!=null)return a.ordre-b.ordre;
    if(a.ordre!=null)return -1; if(b.ordre!=null)return 1;
    if(GAMME_STATUS_ORDER[a.statut]!==GAMME_STATUS_ORDER[b.statut])return GAMME_STATUS_ORDER[a.statut]-GAMME_STATUS_ORDER[b.statut];
    return (a.prix||0)-(b.prix||0);
  });
  let html='<div class="gamme-block"><div class="gamme-title '+marqueClass(m)+'-bg">'+m+" — "+g+'</div>';
  list.forEach((w,i)=>{
    if(i>0)html+='<div class="arrow">↓</div>';
    // key spec chips
    const chips=[
      w.ecran,
      w.gps,
      (w.autonomieGPS!=null?w.autonomieGPS+"h GPS":null),
      (w.carto!=="aucune"?"🗺️ "+CARTO_LABEL[w.carto]:null),
      (w.atm!=null?w.atm+" ATM":null)
    ].filter(Boolean);
    const changeHtml = w.change ? toBullets(w.change) : "<ul><li>Modèle de référence de la gamme</li></ul>";
    html+='<div class="prog-card row-'+marqueClass(w.marque).slice(2)+'-accent">'
      +'<div class="prog-head"><span class="prog-name"><span class="model-link '+marqueClass(w.marque)+'" onclick="goToFiche(\''+w.id+'\')">'+w.nom+'</span> <span class="badge '+w.statut+'">'+STATUT_LABEL[w.statut]+'</span>'+(w.triathlon?' <span class="badge tri-yes">🏊 TRI</span>':'')+'</span><span class="prog-price">'+priceCell(w)+'</span></div>'
      +'<div class="prog-chips">'+chips.map(ch=>'<span class="prog-chip">'+ch+'</span>').join("")+'</div>'
      +'<div class="prog-pos">'+(w.positionnement||"")+'</div>'
      +'<div class="prog-change-label">Ce qui change :</div><div class="prog-change">'+changeHtml+'</div>'
      +'</div>';
  });
  html+="</div>";
  document.getElementById("gamme-content").innerHTML=html;
}
onGammeMarque();

// ============ SEGMENT (par grande catégorie) ============
const segPicker=document.getElementById("seg-picker");
const cats=[...new Set(WATCHES.flatMap(w=>w.categories))];
cats.forEach(c=>{ const o=document.createElement("option"); o.value=c; o.textContent=CATEGORIE_LABEL[c]||c; segPicker.appendChild(o); });
function renderSegment(cat){
  const list=WATCHES.filter(w=>w.categories&&w.categories.includes(cat));
  if(!list.length){ document.getElementById("segment-content").innerHTML='<p class="empty">Aucune montre dans cette catégorie pour l\'instant (sera enrichie avec Coros/Suunto).</p>'; return; }
  let html='<div class="table-wrap"><table class="transposed"><thead><tr><th class="critcol">Critère</th>';
  list.forEach(w=>html+='<th class="row-'+marqueClass(w.marque).slice(2)+'"><span class="model-link '+marqueClass(w.marque)+'" onclick="goToFiche(\''+w.id+'\')">'+w.marque+" "+w.nom+'</span></th>');
  html+="</tr></thead><tbody>";
  html+=photoRow(list);
  CMP_ROWS.forEach(([label,fn])=>{ if(hiddenRows.has(label))return; html+='<tr><td class="critcol"><b>'+label+"</b></td>"; list.forEach(w=>html+='<td class="row-'+marqueClass(w.marque).slice(2)+'">'+fn(w)+"</td>"); html+="</tr>"; });
  html+="</tbody></table></div>";
  document.getElementById("segment-content").innerHTML=html;
}
renderSegment(cats[0]);


// ============ TECHNOLOGIES ============
const TECHS=[{t:"Multibande / double fréquence (L1+L5)",m:"Toutes",c:"GPS / Précision",d:"Le récepteur capte chaque satellite sur deux fréquences radio au lieu d'une. Ça corrige les erreurs dues aux rebonds du signal (bâtiments, forêt, falaises) → trace GPS nettement plus précise en terrain difficile. Consomme plus de batterie que le mode simple."},{t:"Multi-GNSS",m:"Toutes",c:"GPS / Précision",d:"Le récepteur capte plusieurs constellations de satellites (GPS, GLONASS, Galileo, BeiDou, QZSS) au lieu du seul GPS. Plus de satellites visibles = meilleure précision et accroche plus rapide qu'un GPS simple."},{t:"SatIQ",m:"Garmin",c:"GPS / Précision",d:"Mode GPS automatique qui bascule tout seul entre les modes (multibande, multi-GNSS, GPS simple) selon la qualité du signal. En ville il passe en multibande pour la précision, en terrain dégagé il économise la batterie. L'autonomie réelle dépend donc de l'environnement."},{t:"TracBack",m:"Garmin",c:"Navigation",d:"Fonction qui te fait retracer exactement le chemin déjà parcouru pour revenir au point de départ. Présente même sans cartographie. Utile si tu t'es perdu : la montre te ramène sur tes pas."},{t:"ClimbPro",m:"Garmin",c:"Navigation",d:"Pendant un parcours avec itinéraire chargé, découpe les montées à venir en segments et affiche pour chacun la pente, le dénivelé restant et la distance. Permet de gérer son effort dans les côtes."},{t:"TopoActive",m:"Garmin",c:"Navigation",d:"Cartes topographiques préchargées en usine : sentiers, routes, courbes de niveau, points d'intérêt. Le niveau « randonnée/trail ». Moins détaillé que la cartographie couleur complète des modèles premium."},{t:"Up Ahead",m:"Garmin",c:"Navigation",d:"Affiche en « roadbook » les points d'intérêt à venir sur ton itinéraire (ravitos, sommets, points d'eau) avec la distance qui t'en sépare. Pratique en ultra pour anticiper."},{t:"Climb Guidance (V2)",m:"Suunto",c:"Navigation",d:"Équivalent Suunto de ClimbPro : découpe l'itinéraire en tronçons selon la pente et affiche, pour chaque portion, le dénivelé et l'inclinaison. Aide à doser l'effort en montée."},{t:"Snap to route (suivre le chemin)",m:"Suunto",c:"Navigation",d:"Pendant un suivi d'itinéraire, la montre « colle » ta position au tracé théorique plutôt qu'à la position GPS brute. Gomme les erreurs GPS et donne une distance plus fidèle à l'itinéraire prévu."},{t:"Stamina",m:"Garmin",c:"Entraînement / Analyse",d:"Estime en temps réel, pendant l'effort, ton « réservoir » d'énergie restant (%) et la distance que tu peux encore tenir à l'allure actuelle. Aide à ne pas partir trop vite et à gérer une course."},{t:"Body Battery",m:"Garmin",c:"Entraînement / Analyse",d:"Jauge 0-100 de ton niveau d'énergie sur la journée (VFC, stress, sommeil, activité). Monte avec le repos, descend avec l'effort et le stress. Aide à savoir quand s'entraîner ou récupérer."},{t:"Training Readiness",m:"Garmin",c:"Entraînement / Analyse",d:"Score matinal (0-100) qui dit si ton corps est prêt pour une grosse séance. Combine sommeil, récupération, VFC, charge. Réservé aux modèles sport (Forerunner, Fenix) — absent des Vivoactive/Venu."},{t:"Training Status",m:"Garmin",c:"Entraînement / Analyse",d:"Analyse ta charge d'entraînement sur plusieurs semaines et dit si tu progresses, maintiens, te surmènes ou te désentraînes. S'appuie sur la VO2max et l'équilibre de charge."},{t:"PacePro",m:"Garmin",c:"Entraînement / Analyse",d:"Stratégie d'allure intelligente : la montre propose un plan d'allure km par km selon le dénivelé du parcours (plus lent en montée, plus rapide en descente), pour viser un chrono cible."},{t:"VO2max",m:"Toutes",c:"Entraînement / Analyse",d:"Estimation de ta consommation maximale d'oxygène, indicateur clé de la condition cardio-respiratoire. Base de beaucoup d'autres métriques (prédictions de temps de course, statut d'entraînement)."},{t:"Running Economy / Tolerance",m:"Garmin",c:"Entraînement / Analyse",d:"Métriques récentes (FR970) : l'économie de course mesure ton efficacité énergétique à une allure ; la tolérance évalue la charge que tes jambes encaissent. Certaines nécessitent la ceinture HRM 600."},{t:"Zone Sense",m:"Suunto",c:"Entraînement / Analyse",d:"Alternative aux 5 zones cardio classiques (basées sur la FC max). Zone Sense utilise la variabilité de fréquence cardiaque pour détecter dynamiquement tes seuils d'effort en temps réel. Propre à Suunto."},{t:"Suunto Coach",m:"Suunto",c:"Entraînement / Analyse",d:"Outil d'analyse de l'app Suunto qui passe au crible tes 6 dernières semaines d'entraînement (filtres par sport/semaine). Un Suunto Coach IA génère aussi des programmes personnalisés."},{t:"Suunto AI Coach",m:"Suunto",c:"Entraînement / Analyse",d:"Coach IA intégré à l'app Suunto, annoncé avec la Race 3S (oct. 2026). Contrairement à Coros/Strava qui ouvrent leurs données à l'agent IA de ton choix, Suunto garde une IA maison dans son écosystème. Il analyse tes données d'entraînement pour répondre à tes questions et bâtir des plans. Comme les fonctions logicielles Suunto sont généralement déployées sur toutes les montres compatibles, il sera probablement accessible largement (non confirmé noir sur blanc à ce jour)."},{t:"Garmin Coach",m:"Garmin",c:"Entraînement / Analyse",d:"Plans d'entraînement adaptatifs gratuits qui s'ajustent à ta progression. Course à pied (tous modèles), cyclisme, musculation, et triathlon (Triathlon Coach, réservé aux FR570/970 au lancement)."},{t:"Journal d'aventure",m:"Coros",c:"Entraînement / Analyse",d:"Fonction COROS : ajoute à une activité des photos, positions GPS et mémos audio (pendant/après la sortie), géolocalisés dans l'app. Les modèles avec micro (Apex 4, Pace 4, Vertix 2S) permettent la saisie vocale au poignet."},{t:"LiveTrack",m:"Garmin",c:"Connectivité / Sécurité",d:"Partage en direct ta position pendant une activité : tes proches reçoivent un lien web pour te suivre sur une carte. Nécessite le smartphone à portée Bluetooth (sauf Fenix 8 Pro en LTE)."},{t:"inReach (satellite)",m:"Garmin",c:"Connectivité / Sécurité",d:"Communication par satellite, indépendante du réseau mobile : messages courts, position et SOS partout avec ciel dégagé. Vrai inReach = réseau Iridium (balises dédiées). Sur Fenix 8 Pro : réseau Skylo, couverture plus limitée."},{t:"LTE-M (Fenix 8 Pro)",m:"Garmin",c:"Connectivité / Sécurité",d:"Connexion cellulaire pour objets connectés — PAS une vraie 4G avec eSIM comme une Apple Watch (pas ton numéro, la montre ne sonne pas sur tes appels). Messages/appels via Garmin Messenger uniquement, sans smartphone, là où il y a du réseau. Abonnement payant obligatoire."},{t:"Garmin Pay",m:"Garmin",c:"Connectivité / Sécurité",d:"Paiement sans contact depuis la montre (comme Apple Pay). Nécessite une banque compatible. Absent de toute la gamme Coros et Suunto."},{t:"SuuntoPlus",m:"Suunto",c:"Connectivité / Sécurité",d:"Petites apps installables depuis le SuuntoPlus Store (variomètre parapente, backyard ultra, live tracking…). C'est par ce biais que le suivi en direct est possible chez Suunto (pas natif)."},{t:"AMOLED",m:"Toutes",c:"Écran / Matériaux",d:"Écran couleur lumineux et contrasté (comme un smartphone). Très beau en intérieur et dans le noir, mais consomme plus et moins lisible en plein soleil direct que le MIP. Luminosité en « nits »."},{t:"MIP / transflectif",m:"Toutes",c:"Écran / Matériaux",d:"Écran qui utilise la lumière ambiante : ultra-lisible en plein soleil, très économe (grosses autonomies), mais terne en intérieur (besoin de rétroéclairage) et moins de couleurs qu'un AMOLED."},{t:"LTPO AMOLED",m:"Suunto",c:"Écran / Matériaux",d:"Variante d'AMOLED (Race 2, Vertical 2) qui module la fréquence de rafraîchissement pour consommer moins, surtout en always-on. Bel écran sans trop sacrifier l'autonomie."},{t:"Corning Gorilla Glass",m:"Toutes",c:"Écran / Matériaux",d:"Verre chimiquement renforcé, résistant aux rayures et chocs (standard de l'industrie). La variante « DX » (FR955/965) réduit les reflets au soleil. Moins dur que le saphir mais plus résistant aux chocs."},{t:"Verre saphir",m:"Toutes",c:"Écran / Matériaux",d:"Cristal quasi inrayable (3× plus dur que le Gorilla Glass), réservé aux modèles premium. Inconvénients : plus lourd, un peu moins lumineux, légèrement plus cassant aux chocs violents."},{t:"ECG",m:"Garmin / Coros",c:"Santé",d:"Électrocardiogramme au poignet. Attention : chez Coros et certaines Garmin, il sert uniquement à mesurer la VFC, PAS à détecter une fibrillation. Seules certaines Garmin (Venu 4, Fenix 8…) font la vraie détection médicale."},{t:"VFC",m:"Toutes",c:"Santé",d:"Variabilité de fréquence cardiaque : micro-variations de temps entre deux battements. Bon indicateur de récupération : une VFC haute et stable = bien récupéré. Base de nombreux scores (Body Battery, préparation)."},{t:"SpO2",m:"Toutes",c:"Santé",d:"Taux d'oxygène dans le sang via capteur optique. Utile en altitude (acclimatation) et pour le suivi du sommeil. Mesure indicative, pas médicale."}];
const TECH_BRANDCLASS = m => {
  if(m==="Garmin")return"tc-garmin";
  if(m==="Suunto")return"tc-suunto";
  if(m==="Coros")return"tc-coros";
  if(m==="Garmin / Coros")return"tc-garmin";
  return"tc-multi";
};
let techOpen = {}; // category -> bool
let techBrand="all";
function setTechBrand(b){
  techBrand=b;
  document.querySelectorAll("#techno-brands .tbtn").forEach(btn=>btn.classList.toggle("tbtn-on",btn.dataset.brand===b));
  renderTechno();
}
function techMatchesBrand(x){
  if(techBrand==="all")return true;
  // "Toutes" techs are common to all brands -> show them whatever the brand filter
  if(x.m==="Toutes")return true;
  // handle combos like "Garmin / Coros"
  return x.m.split(/\s*\/\s*/).includes(techBrand);
}
function renderTechno(){
  const q=(document.getElementById("techno-search").value||"").toLowerCase().trim();
  const box=document.getElementById("techno-content");
  // group by category, filtered
  const cats={};
  TECHS.forEach(x=>{
    if(!techMatchesBrand(x)) return;
    if(q && !(x.t.toLowerCase().includes(q)||x.d.toLowerCase().includes(q)||x.m.toLowerCase().includes(q)||x.c.toLowerCase().includes(q))) return;
    (cats[x.c]=cats[x.c]||[]).push(x);
  });
  const catNames=Object.keys(cats);
  if(!catNames.length){ box.innerHTML='<p class="empty">Aucune techno ne correspond à « '+q+' ».</p>'; return; }
  let html="";
  catNames.forEach(cat=>{
    const items=cats[cat];
    // when searching, force open; else use techOpen state (default closed)
    const open = q ? true : !!techOpen[cat];
    html+='<div class="tcat">'
      +'<button class="tcat-head" onclick="toggleTechCat(\''+cat.replace(/'/g,"\\'")+'\')">'
      +'<span>'+cat+' <span class="tcat-count">'+items.length+'</span></span>'
      +'<span class="tcat-arrow">'+(open?"▾":"▸")+'</span></button>'
      +'<div class="tcat-body" style="display:'+(open?"block":"none")+'">'
      +items.map(x=>'<div class="tbubble '+TECH_BRANDCLASS(x.m)+'"><div class="tbubble-head"><span class="tbubble-term">'+x.t+'</span><span class="tbubble-brand">'+x.m+'</span></div><p class="tbubble-desc">'+x.d+'</p></div>').join("")
      +'</div></div>';
  });
  box.innerHTML=html;
}
function toggleTechCat(cat){ techOpen[cat]=!techOpen[cat]; renderTechno(); }
(function initTechno(){
  const s=document.getElementById("techno-search");
  if(s){ s.oninput=renderTechno; renderTechno(); }
})();


window.addEventListener('load',function(){ window.__cwReady=true; });
