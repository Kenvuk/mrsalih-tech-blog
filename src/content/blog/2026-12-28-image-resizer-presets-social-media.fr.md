---
title: "Les tailles d'image que réclament vraiment Instagram, YouTube et les formulaires"
description: "Chaque plateforme exige un nombre de pixels différent. Un tableau clair des tailles qui comptent, quand recadrer, quand ajouter des marges, et pourquoi les petits écarts bloquent les envois."
pubDate: 2026-12-28
category: Web
tags: ["Image Resize", "Instagram", "YouTube", "Social Media", "Tools"]
heroImage: /images/articles/image-resizer-presets-social-media.jpg
heroAlt: "Une grande photo carrée réduite en tirages plus petits de formes différentes, avec le mot RESIZE sur la bande."
author: "Mr Salih"
generator: n8n
lang: "fr"
translationKey: "2026-12-28-image-resizer-presets-social-media"
tldr:
  - "Une publication carrée fait 1080x1080, une story ou un TikTok 1080x1920, une miniature YouTube 1280x720."
  - "Cover recadre le débordement pour ne rien laisser vide ; contain ajoute des marges et ne coupe jamais rien."
  - "Une photo d'identité de 35x45 mm à 300 dpi fait 413x531 pixels."
  - "Les portails d'envoi imposent souvent aussi une limite en Ko : redimensionnez d'abord, compressez ensuite."
faq:
  - q: "Quelle taille pour une publication Instagram ?"
    a: "Une publication carrée du fil fait 1080 par 1080 pixels. Les publications verticales font 1080 par 1350 et les stories ou Reels 1080 par 1920. Instagram redimensionne ce que vous lui donnez, mais partir de ces tailles garde l'image nette et évite les recadrages inattendus."
  - q: "Quelle taille pour une miniature YouTube ?"
    a: "1280 par 720 pixels, en 16:9, et moins de 2 Mo. Le préréglage miniature YouTube du redimensionneur fixe les pixels ; passez le résultat dans le compresseur d'images si le fichier dépasse 2 Mo."
  - q: "Faut-il recadrer ou ajouter des marges lors du redimensionnement ?"
    a: "Recadrez (Cover) quand le sujet remplit le cadre et que la plateforme affiche tout le rectangle. Ajoutez des marges (Contain) quand couper quoi que ce soit serait une erreur, par exemple pour un scan de document ou une photo de groupe. L'ajout de marges place une couleur de fond autour de l'image."
  - q: "Pourquoi ma photo d'identité a-t-elle été refusée ?"
    a: "Souvent à cause d'une confusion de taille : les formulaires en millimètres (35 par 45 mm) demandent 413 par 531 pixels à 300 dpi, ou imposent une plage en Ko. Redimensionnez d'abord aux bons pixels, puis compressez sous la limite en Ko."
---

La plupart des zones d'envoi et des plateformes ne vous donnent le chiffre qu'au moment où elles rejettent le fichier. Voici ceux qui reviennent sans cesse, et comment les atteindre en quelques secondes avec le [redimensionneur d'images](/tools/image-resizer/).

## Le tableau en bref

| Où | Pixels |
|---|---|
| Publication carrée Instagram | 1080 × 1080 |
| Publication verticale Instagram | 1080 × 1350 |
| Story Instagram / Reels / TikTok | 1080 × 1920 |
| Miniature YouTube | 1280 × 720 (moins de 2 Mo) |
| Carte de lien Open Graph / X | 1200 × 630 |
| Bannière X | 1500 × 500 |
| Couverture Facebook | 820 × 312 |
| Bannière LinkedIn | 1584 × 396 |
| Photo d'identité 35×45 mm à 300 dpi | 413 × 531 |
| Fond d'écran HD | 1920 × 1080 |

## Recadrer ou ajouter des marges

Deux nombres ont rarement la même forme que votre photo. Quand une plateforme doit afficher tout le rectangle, la photo doit le remplir : c'est **Cover**, qui agrandit l'image jusqu'à couvrir le cadre et rogne le surplus sur le côté le plus long. Quand rien ne doit être perdu, **Contain** fait tenir toute l'image à l'intérieur et remplit les bandes restantes avec une couleur de votre choix, blanche par défaut.

Une photo verticale jetée dans un recadrage carré perd le haut ou le bas ; une photo horizontale dans un carré perd ses côtés. Regardez l'aperçu avant de télécharger.

## La limite en Ko après la limite en pixels

Une image redimensionnée peut encore être trop lourde. Un JPEG carré de 1080 pixels pris avec un téléphone récent pèse souvent de 400 à 900 Ko, alors que certains portails plafonnent les envois à 200 Ko. Redimensionnez d'abord, puis passez le résultat dans le [compresseur d'images](/tools/image-compressor/) avec la cible en Ko indiquée par le formulaire. Dans cet ordre, on conserve davantage de détails qu'en compressant d'abord.

## Pourquoi redimensionner dans le navigateur

Redimensionner consiste simplement à dessiner l'image décodée sur un canvas à la taille cible, puis à l'encoder à nouveau. Cela prend quelques millisecondes sur votre propre appareil, ne demande aucun envoi, et les photos privées ne quittent jamais la machine. Si vous avez aussi besoin d'un autre format de fichier, le [convertisseur](/tools/image-converter/) s'en charge ; si la photo vient d'un téléphone, retirez sa localisation avec le [suppresseur de métadonnées](/tools/remove-metadata/) avant de la partager.
