---
title: "Un favicon, c'est désormais sept fichiers : ce qu'il faut livrer pour que l'icône de votre onglet cesse d'être cassée"
description: "Navigateurs, iPhone et écrans d'accueil Android réclament chacun un fichier d'icône différent. Pourquoi un seul favicon.ico ne suffit plus, et comment générer toute la série depuis une seule image."
pubDate: 2026-12-28
category: Web
tags: ["Favicon", "Web Design", "ICO", "Manifest", "Tools"]
heroImage: /images/articles/favicon-set-what-to-ship.jpg
heroAlt: "Une petite icône carrée agrandie en une rangée de tuiles de plus en plus grandes, avec FAVICON inscrit sur la bande."
author: "Mr Salih"
generator: n8n
lang: "fr"
translationKey: "2026-12-28-favicon-set-what-to-ship"
tldr:
  - "favicon.ico couvre les vieux clients ; les icônes PNG en 16, 32, 48, 180, 192 et 512 couvrent navigateurs, iOS et Android."
  - "Un web manifest avec les icônes 192 et 512 fait fonctionner les raccourcis sur l'écran d'accueil Android."
  - "Concevez pour 16 pixels : les formes épaisses survivent, le texte et les dégradés deviennent de la bouillie."
  - "Les navigateurs mettent les favicons en cache avec acharnement ; rechargez en forçant ou ouvrez un nouvel onglet pour voir un remplacement."
faq:
  - q: "Quels fichiers contient un jeu de favicons complet ?"
    a: "Au minimum favicon.ico (avec des images de 16, 32 et 48 pixels à l'intérieur), des fichiers PNG en 16, 32 et 48 pixels, un apple-touch-icon de 180 pixels, plus des icônes de 192 et 512 pixels et un site.webmanifest qui les référence. Un SVG qui embarque les PNG aide à un rendu net."
  - q: "Comment les générer tous à partir d'un seul logo ?"
    a: "Utilisez le générateur de favicon : déposez une image carrée de 512 pixels ou plus, choisissez recadrage ou marge, et téléchargez le ZIP. Il contient l'ICO, toutes les tailles de PNG, le SVG, le manifest et l'extrait de head à coller dans votre HTML."
  - q: "Pourquoi mon favicon est-il toujours l'ancien ?"
    a: "Les navigateurs mettent les favicons en cache agressivement. Après avoir remplacé les fichiers, rechargez en forçant (Ctrl+Shift+R) ou ouvrez une fenêtre privée ; certains navigateurs ne rafraîchissent qu'après un redémarrage complet."
  - q: "Le favicon a-t-il un effet sur le SEO ?"
    a: "Pas sur le classement directement, mais Google affiche l'icône du site à côté des résultats dans la recherche mobile et dans les onglets. Une icône claire et un manifest cohérent donnent à un site l'air entretenu, ce qui aide au taux de clic."
---

Faites un clic droit sur n'importe quel grand site et vous y trouverez sept ou huit fichiers d'icône, pas un seul. Ce n'est pas de l'embonpoint gratuit : chaque appareil réclame une taille et une forme différentes, et un site qui ne livre que favicon.ico finit avec une icône étirée sur l'écran d'accueil d'un iPhone et une tuile vide sur Android. Le [générateur de favicon](/tools/favicon-generator/) construit toute la série à partir d'une seule image carrée.

## La série, et qui lit quoi

- **favicon.ico** avec des images de 16, 32 et 48 pixels à l'intérieur. Les vieux navigateurs et les raccourcis Windows le réclament encore.
- **Icônes PNG en 16, 32 et 48** liées avec `<link rel="icon">`. Les navigateurs modernes préfèrent celles-ci.
- **apple-touch-icon.png en 180 pixels.** Raccourci sur l'écran d'accueil iPhone et iPad, affiché tel quel, sans transparence.
- **Icônes PNG de 192 et 512 pixels plus site.webmanifest.** L'invite d'installation et l'icône d'écran d'accueil d'Android viennent du manifest.
- **favicon.svg.** Une enveloppe vectorielle autour de l'icône nette ; les navigateurs qui prennent en charge les favicons en SVG la choisissent en premier.

## Concevoir pour la plus petite taille

L'icône de 16 pixels est celle que les gens voient le plus, posée dans un onglet avec quinze voisines. Les formes épaisses gagnent : une lettre grasse, un logo simple à deux couleurs, une tuile pleine. Les filets fins et les petits textes disparaissent. Servez-vous de la bande d'aperçu du générateur pour vérifier le rendu de votre visuel réduit à 16 et 32 pixels avant de valider.

## Le branchement

Collez l'extrait de head sur chaque page et placez les fichiers à la racine du site. L'extrait pointe vers `/favicon.ico`, les PNG, l'icône Apple touch et `/site.webmanifest`. Le manifest est du JSON : nom, nom court, les icônes 192 et 512, couleur de thème et couleur de fond.

Pensez ensuite au cache. Les navigateurs gardent les icônes pendant des heures ; un rechargement forcé ou une fenêtre privée est le seul moyen honnête de vérifier votre changement.

## Pourquoi générer dans le navigateur

Un générateur de favicon lit une image et enchaîne les redimensionnements pour sept tailles, si bien que le travail se fait en une fraction de seconde sur un canvas. Rien, pas même un logo non encore dévoilé, n'a besoin de quitter votre ordinateur, et l'ICO comme le ZIP sont construits par du code directement dans la page. Si votre image source doit d'abord être ramenée à un carré, le [redimensionneur d'image](/tools/image-resizer/) s'en charge ; le [compresseur](/tools/image-compressor/) garde les PNG finaux légers.
