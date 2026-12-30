---
title: "Comment les QR codes sont décodés, et pourquoi un décodeur d'image bat parfois la caméra"
description: "Un QR code n'est pas qu'une image de lien : motifs de repérage, correction de perspective, correction d'erreurs Reed-Solomon. Ce que fait le décodeur, et quand une capture d'écran s'impose."
pubDate: 2026-12-30
category: Technology
tags: ["QR Code", "Encoding", "Privacy", "Tools"]
heroImage: 
heroAlt: ""
author: "Mr Salih"
generator: n8n
lang: "fr"
translationKey: "2026-12-30-qr-code-scanner-from-image"
tldr:
  - "Un décodeur de QR code repère trois carrés d'angle, redresse la perspective et échantillonne une grille de modules."
  - "La correction d'erreurs Reed-Solomon permet au code de résister aux taches, au flou et à environ 30 % de dégradation."
  - "Captures d'écran, PDF et photos de codes ne peuvent pas être visés par une caméra : un décodeur d'image les lit sur place."
  - "Un lien scanné peut pointer n'importe où ; lisez toujours la destination avant de l'ouvrir."
faq:
  - q: "Comment lire un QR code depuis une capture d'écran sur mon ordinateur ?"
    a: "Faites la capture d'écran, ouvrez la page QR Code Scanner de ce site et collez-la avec Ctrl+V (ou déposez / choisissez le fichier). Le texte ou le lien décodé s'affiche sous l'aperçu, dans votre navigateur, sans aucun envoi."
  - q: "Pourquoi un QR code se scanne-t-il encore après avoir été rayé ou flouté ?"
    a: "Les QR codes embarquent des données de correction d'erreurs Reed-Solomon en plus de la charge utile. Selon le niveau de correction choisi à la création du code, environ 7 à 30 % des modules peuvent être illisibles et le décodeur retrouve quand même le contenu exact."
  - q: "Un QR code peut-il être dangereux ?"
    a: "Le code lui-même n'est que du texte, généralement une URL. Le risque tient à sa destination ou à ce qu'il vous demande de faire. Lisez l'adresse complète affichée par le scanner avant de l'ouvrir ; les autocollants posés sur des codes de paiement légitimes sont un moyen connu de rediriger les gens."
---

Un QR code ressemble à du bruit jusqu'à ce qu'un lecteur le fasse apparaître net, et la façon dont il y parvient est l'une des plus belles pièces de mathématiques appliquées du quotidien. Il vaut la peine de savoir ce qui se passe entre le moment où l'on pointe un téléphone sur un carré de blocs noirs et blancs et celui où un site s'ouvre.

## La structure : repères, grille et correction d'erreurs

Trois grands carrés occupent trois coins de chaque QR code. Le décodeur cherche dans l'image ce motif caractéristique de rapport un-trois-un le long de lignes de pixels, puis utilise les trois centres pour calculer une homographie : une transformation de perspective qui ramène le parallélogramme photographié sur une grille plate et carrée. Le quatrième coin comporte un petit carré d'alignement qui aide sur les grandes versions. Une fois la grille connue, chaque module est échantillonné comme sombre ou clair, ce qui donne un flux de bits.

Le flux de bits commence par des indicateurs de mode et des informations de format qui précisent l'organisation des données et le niveau de correction d'erreurs utilisé. Vient ensuite la charge utile, entrelacée avec des octets de contrôle Reed-Solomon. Ces octets de contrôle expliquent pourquoi un code fonctionne encore quand un autocollant masque un coin ou qu'une caméra de téléphone adoucit les bords : le décodeur résout un petit système qui localise les modules corrompus et les reconstruit, jusqu'à environ 7 % des modules au niveau le plus bas et environ 30 % au niveau le plus élevé. Après correction, les données sont désentrelacées et décodées : une URL ou du texte brut, une chaîne de réseau Wi-Fi (`WIFI:T:WPA;S:…`), un numéro de téléphone, une fiche vCard.

## Quand la caméra est le mauvais outil

Les caméras de téléphone lisent les codes par le viseur, ce qui est parfait pour une affiche au mur et inutile pour les cas qui se présentent sur un ordinateur : un code dans une facture PDF, une capture d'écran envoyée par un collègue dans une conversation, la photo d'un billet déjà prise, un code affiché sur votre propre écran pour tester. On ne peut pas pointer une caméra sur l'écran où l'on travaille sans angles gênants ni reflets. Un décodeur d'image se passe de caméra : il prend le fichier tel quel, le dessine sur un canvas, lit les pixels et décode. C'est exactement ce que fait le QR Code Scanner de ce site avec jsQR, une bibliothèque JavaScript pure assez petite pour être embarquée.

## Le cas inversé, et pourquoi il compte

Le mode sombre a changé beaucoup de captures d'écran. Beaucoup de QR codes affichés dans une application sont des modules clairs sur fond sombre, l'inverse de ce qu'attend la norme. Un décodeur simple répond « aucun code trouvé ». Le scanner réessaie avec les valeurs de bits inversées, ce qui couvre ces captures d'écran, et il accepte les photos présentant une perspective raisonnable car la détection de grille est conçue pour cela.

## Lire avant d'ouvrir

Un QR code transporte du texte ; il ne transporte pas la confiance. La charge utile peut être `https://example.com/track?ref=9283` annoncée par une carte d'apparence amicale, et un autocollant portant un autre code collé sur le QR de paiement d'un restaurant est l'une des histoires de fraude les plus courantes de ces dernières années. Comme le décodeur ne fait que lire des données, la bonne interface affiche d'abord le contenu exact et propose un bouton Ouvrir à côté de l'URL réellement encodée : aucune navigation automatique, aucune connexion automatique à un réseau Wi-Fi, aucun enregistrement automatique de contact.

## La confidentialité de l'image elle-même

Un code scanné peut être personnel : un e-billet avec un nom de passager, une facture, un lien de connexion à usage unique, un mot de passe Wi-Fi. Envoyer cette image à un service web pour savoir ce qu'elle dit est un contresens. Un décodeur intégré au navigateur n'envoie jamais l'image nulle part ; la page est statique et, une fois chargée, elle peut décoder hors ligne. Cela lui permet aussi de fonctionner sur des machines verrouillées où installer une autre application n'est pas une option.
