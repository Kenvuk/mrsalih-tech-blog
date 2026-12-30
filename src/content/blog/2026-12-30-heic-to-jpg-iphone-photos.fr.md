---
title: "Pourquoi vos photos iPhone sont en HEIC, et pourquoi le JPG reste le choix sûr"
description: "Le HEIF avec HEVC divise par deux le poids des photos, mais casse les envois, les visionneuses Windows et les éditeurs anciens. Ce qu'est vraiment le HEIC, quand convertir, et comment garder la ple..."
pubDate: 2026-12-30
category: Technology
tags: ["HEIC", "JPEG", "iPhone", "Images", "Tools"]
heroImage: 
heroAlt: ""
author: "Mr Salih"
generator: n8n
lang: "fr"
translationKey: "2026-12-30-heic-to-jpg-iphone-photos"
tldr:
  - "Le HEIC est du HEIF compressé en HEVC ; les iPhone l'utilisent car il divise environ par deux la taille des fichiers par rapport au JPG."
  - "Windows a besoin d'un codec supplémentaire, de nombreux formulaires web le refusent et les éditeurs anciens ne savent pas l'ouvrir."
  - "Convertir en JPG conserve exactement les dimensions en pixels ; une qualité de 0,92 est visuellement sans perte pour les photos."
  - "La conversion peut se faire dans le navigateur avec libheif compilé en WebAssembly, sans aucun envoi."
faq:
  - q: "Le HEIC est-il meilleur que le JPG ?"
    a: "Techniquement oui, pour le stockage : à qualité visuelle égale, un HEIC pèse environ la moitié d'un JPEG, et il peut stocker la profondeur, le HDR et des séquences d'images. La compatibilité est son point faible : le JPEG est accepté par pratiquement tous les appareils, formulaires et imprimantes, alors que le HEIC exige la prise en charge du HEVC, absente de nombreuses installations Windows, versions d'Android et applications web."
  - q: "Convertir un HEIC en JPG réduit-il la résolution ?"
    a: "Non. Le HEIC est décodé à ses pixels d'origine puis réencodé aux mêmes largeur et hauteur. Seule la compression change : avec le curseur de qualité à 0,92, la perte est invisible en visionnage normal ; à 0,7, le fichier est plus léger mais les textures fines s'adoucissent légèrement."
  - q: "Puis-je garder le HEIC sur l'iPhone et partager quand même du JPG ?"
    a: "Oui : Réglages → Appareil photo → Formats → Le plus compatible fait enregistrer directement du JPEG par le téléphone. Le revers de la médaille : vous perdez l'avantage de stockage et certaines fonctions comme les cartes de profondeur. Convertir à la demande, pour les photos que vous envoyez réellement, est le compromis habituel."
---

Chaque photo prise par un iPhone depuis 2017 est un fichier HEIC. Elle ressemble à une image ordinaire jusqu'à ce que vous tentiez de l'utiliser sur un appareil non Apple : Photos sous Windows réclame un codec payant, un formulaire d'envoi indique que le type de fichier n'est pas autorisé, un vieux Photoshop refuse de l'ouvrir et un collègue sous Android voit une vignette vide. La photo est parfaitement correcte. C'est le conteneur qui pose problème.

## Ce qu'est réellement le HEIC

Le HEIC n'est pas tant un nouveau format d'image qu'une boîte. Le HEIF, High Efficiency Image File Format, est un conteneur capable de renfermer des images fixes, des séquences d'images, des cartes de profondeur et des métadonnées. À l'intérieur de cette boîte, les pixels proprement dits sont compressés en HEVC, le même codec que celui utilisé pour la vidéo 4K sur les téléphones. D'où la légèreté du fichier : à qualité perçue égale, le HEVC a besoin d'environ la moitié des bits de la compression JPEG de 1992. C'est une véritable avancée technique, et c'est pourquoi Apple et de nombreux appareils photo Android l'utilisent par défaut.

Le prix à payer, c'est qu'il faut un vrai décodeur HEVC pour le lire. Les appareils Apple en intègrent un dans le système. Windows exige le paquet HEVC Video Extensions, et un navigateur ne peut pas afficher de HEIC dans une balise `<img>`. Le JPEG, à l'inverse, est décodé par absolument tout ce qui a été fabriqué ces trente dernières années.

## Quand il faut convertir

- **Envoyer à quelqu'un qui n'est pas sur du matériel Apple** : un JPG s'ouvre toujours.
- **Déposer sur des formulaires, des annonces, des portails, chez un imprimeur** : beaucoup n'acceptent que le JPG ou le PNG.
- **Retoucher dans un outil antérieur au HEIF** : la plupart des anciennes versions de Photoshop/Lightroom, et quantité d'éditeurs web.
- **Joindre à un e-mail ou à un CMS** : beaucoup de clients de messagerie bloquent encore les `.heic`.

Quand il n'est pas nécessaire de convertir : au sein de votre propre écosystème Apple, le HEIC est plus léger et conserve des données supplémentaires. Activer Réglages → Appareil photo → Formats → Le plus compatible fait enregistrer directement du JPEG par l'appareil si cela convient mieux à votre flux de travail.

## Ce que fait la conversion, et ce qu'elle ne fait pas

Une bonne conversion décode le HEIC jusqu'aux pixels en pleine résolution avec un vrai décodeur HEVC (libheif), puis les encode en JPEG à la qualité que vous choisissez. Les dimensions en pixels ne changent pas : une photo iPhone de 4032 × 3024 devient un JPG de 4032 × 3024. À 0,92, la différence est invisible ; à 0,7, on commence à voir un adoucissement dans le feuillage et les cheveux, ce qui convient quand la destination est une messagerie qui recompresse de toute façon. Un rare HEIC doté de transparence reçoit un fond blanc, car le JPEG n'a pas de canal alpha.

## Convertir sans envoyer vos photos

La plupart des convertisseurs en ligne rapides reçoivent la photo, avec votre visage, votre logement et les coordonnées GPS que certains appareils inscrivent encore dans les métadonnées. Le navigateur est désormais capable de faire tout le travail en local : les versions WebAssembly de libheif décodent le HEIC à une vitesse proche du natif, directement dans l'onglet. L'outil <a href="/tools/heic-to-jpg/">HEIC to JPG</a> de ce site fait exactement cela, photo par photo, et n'envoie jamais un seul octet. Si vous avez aussi besoin d'une taille précise pour un formulaire, convertissez d'abord, puis passez par l'<a href="/tools/image-resizer/">Image Resizer</a> et l'<a href="/tools/image-compressor/">Image Compressor</a>.
