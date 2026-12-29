---
title: "JPG, PNG ou WebP : ce qui change vraiment quand on convertit une photo"
description: "Convertir entre JPG, PNG et WebP est facile ; savoir lequel choisir, c'est la partie utile. Un guide simple sur la perte, la transparence, le texte et le format qui gagne."
pubDate: 2026-12-28
category: Web
tags: ["Image Conversion", "JPG", "PNG", "WebP", "Tools"]
heroImage: /images/articles/jpg-png-webp-which-format-when.jpg
heroAlt: "Trois cadres photo passant par une porte à tambour et ressortant sous différentes formes, avec CONVERT inscrit sur la "
author: "Mr Salih"
generator: n8n
lang: "fr"
translationKey: "2026-12-28-jpg-png-webp-which-format-when"
tldr:
  - "Le JPEG est léger et avec perte, le PNG est sans perte avec transparence, le WebP est généralement plus léger que les deux tout en conservant la transparence."
  - "Convertir un JPEG en PNG ne récupère pas les détails que le JPEG a jetés ; cela empêche seulement toute perte supplémentaire."
  - "Le JPEG ne peut pas stocker de transparence. Les zones transparentes deviennent blanches quand on enregistre en JPG."
  - "Pour les formulaires d'envoi, choisissez le format que le formulaire demande, et compressez à chaque fois depuis le fichier maître d'origine."
faq:
  - q: "Le PNG est-il de meilleure qualité que le JPG ?"
    a: "Le PNG est sans perte, ce qui signifie qu'il conserve chaque pixel exactement tel qu'il l'a reçu. Savoir si cela compte dépend de la source : une photo déjà enregistrée en JPEG a perdu des détails, et l'enregistrer en PNG ne les fait pas revenir. Pour les logos, les captures d'écran et le texte, le PNG est nettement plus net à taille égale."
  - q: "Comment convertir un JPG en PNG ?"
    a: "Utilisez le convertisseur d'images de ce site : déposez le JPG, choisissez PNG et téléchargez le résultat. La conversion s'exécute dans votre navigateur, donc rien n'est envoyé et cela fonctionne hors ligne une fois la page chargée."
  - q: "Pourquoi mon logo transparent est-il devenu blanc quand je l'ai enregistré en JPG ?"
    a: "Le JPEG n'a pas de canal alpha, il n'y a donc nulle part où stocker la transparence. Le convertisseur remplit les pixels transparents de blanc avant l'enregistrement pour que le résultat ne soit ni noir ni brouillé. Utilisez PNG ou WebP si la transparence doit être conservée."
  - q: "La conversion en WebP fait-elle perdre de la qualité ?"
    a: "Le WebP dispose d'un mode avec perte comme le JPEG et d'un mode sans perte comme le PNG. Le convertisseur utilise le WebP avec perte à la qualité que vous choisissez, généralement 90 pour cent, qui semble identique à la source dans les tests côte à côte et pèse bien moins lourd."
  - q: "Faut-il tout convertir en WebP ?"
    a: "Pour les fichiers d'un site web, oui. Pour tout ce que vous remettez à un formulaire, un imprimeur ou un ancien programme de bureau, vérifiez d'abord ce qu'il accepte : beaucoup ne prennent que du JPG ou du PNG."
---

Les trois formats ont des rôles différents, et une fois que c'est clair, la question « vers lequel convertir » trouve presque toujours sa réponse d'elle-même.

## Les trois formats en un paragraphe chacun

**JPEG** existe parce que les photographies se compressent bien quand on accepte de petites pertes. Il découpe l'image en blocs, transforme les nombres et jette les détails que l'œil risque le moins de remarquer. Le résultat : des fichiers minuscules, sans transparence et sans texte net à faible qualité.

**PNG** conserve chaque pixel exactement. Il compresse avec un autre algorithme qui repère les motifs répétés au lieu de supprimer des données, si bien que les dessins au trait, les captures d'écran et les logos ressortent nets. Il dispose aussi d'un canal alpha complet pour la transparence. Le prix à payer est le poids : une photo enregistrée en PNG est souvent trois à cinq fois plus lourde que la même photo en JPEG.

**WebP** a été conçu par Google pour couvrir les deux camps. Il propose une compression avec perte plus légère que le JPEG et une compression sans perte plus légère que le PNG, conserve la transparence, et tous les navigateurs actuels le lisent. Sa faiblesse, c'est la longue traîne de vieux logiciels qui refusent tout ce qui ne s'appelle pas .jpg.

## Ce que la conversion peut faire et ne peut pas faire

Un convertisseur change le conteneur et l'encodage. Il ne peut pas récupérer ce qu'un enregistrement précédent a jeté. Convertir un JPEG en PNG vous donne un fichier sans perte qui ressemble encore au JPEG d'origine, en plus lourd. Convertir une capture d'écran PNG en JPEG va légèrement brouiller le texte, sauf si la qualité est élevée.

C'est pourquoi il vaut la peine de partir de la meilleure copie dont vous disposez. Si votre téléphone a enregistré la photo en JPEG à 92 pour cent, convertissez depuis ce fichier d'origine, pas depuis la copie que vous avez déjà envoyée par e-mail et compressée une fois.

## La transparence : le piège dans lequel on tombe

Enregistrez un logo sur fond transparent en JPEG et le fond blanc n'est pas un bug du convertisseur, c'est le JPEG. Il n'y a pas de canal alpha pour contenir la transparence, donc l'outil remplit ces pixels de blanc. Si vous avez besoin de transparence, choisissez PNG ou WebP. Si un formulaire impose le JPEG, placez le logo sur la couleur de fond que le formulaire attend avant de convertir.

## Texte et captures d'écran

Les captures d'écran de documents, de messages de discussion ou de code sont presque toujours meilleures en PNG ou en WebP. La compression par blocs du JPEG est réglée pour les dégradés photographiques, pas pour les bords nets des lettres, et à petite taille le texte commence à montrer un halo de pixels. Le PNG le garde exact. Le WebP le garde net pour environ la moitié du poids.

| Vous avez | Vous avez besoin de | Choisissez |
|---|---|---|
| Photo JPG | Un formulaire qui exige du PNG | PNG |
| Capture d'écran PNG | Un fichier plus léger à envoyer par e-mail | JPEG à 85 % ou WebP |
| Logo PNG avec transparence | Conserver la transparence | PNG ou WebP |
| N'importe quelle image | La taille la plus petite pour le web | WebP |
| Photo HEIC d'un iPhone | Un fichier que Windows peut ouvrir | JPEG |

## Pourquoi convertir dans le navigateur

Un convertisseur doit décoder l'image puis l'encoder à nouveau, ce que les navigateurs actuels font rapidement. Le faire sur l'appareil signifie que l'image ne traverse jamais un réseau, que le résultat apparaît immédiatement et qu'aucune copie ne reste sur un serveur. Le [convertisseur d'images](/tools/image-converter/) de ce site prend en charge les entrées JPG, PNG, WebP, GIF et AVIF en lot, permet de plafonner la largeur et regroupe plusieurs résultats dans un seul ZIP sur votre machine.

Une fois qu'un fichier est au bon format, le problème suivant est généralement son poids : le [compresseur d'images](/tools/image-compressor/) le résout en partant à rebours de la limite demandée par un formulaire. Et si la photo vient d'un téléphone, supprimez d'abord ses données de localisation avec le [suppresseur de métadonnées](/tools/remove-metadata/).

## Une courte liste de vérification

1. Besoin de transparence ? PNG ou WebP.
2. Besoin d'un texte net ? PNG ou WebP.
3. Besoin du fichier le plus léger pour un site web ? WebP.
4. À remettre à un formulaire ou à un vieux programme ? JPG ou PNG, selon ce qu'il indique.
5. Convertissez toujours depuis le fichier maître d'origine, et conservez-le.
