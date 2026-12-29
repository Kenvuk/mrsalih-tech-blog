---
title: "Votre téléphone inscrit votre position dans chaque photo. Voici comment la voir et l'effacer"
description: "Les photos de téléphone contiennent des données EXIF : modèle d'appareil, date et souvent les coordonnées GPS exactes. Comment vérifier ce qu'une photo cache et l'effacer sans l'abîmer."
pubDate: 2026-12-28
category: Technology
tags: ["EXIF", "Privacy", "Metadata", "Photos", "Tools"]
heroImage: /images/articles/remove-exif-gps-photo-metadata.jpg
heroAlt: "Une photographie avec de petites étiquettes de bagage épinglées au dos : une punaise de carte, un appareil photo et un"
author: "Mr Salih"
generator: n8n
lang: "fr"
translationKey: "2026-12-28-remove-exif-gps-photo-metadata"
tldr:
  - "Les métadonnées EXIF sont un bloc écrit à côté des pixels : appareil, date, réglages, souvent des coordonnées GPS à quelques mètres près."
  - "Publier le fichier brut partage tout cela. Beaucoup d'applications sociales les suppriment, mais l'e-mail, les liens cloud, les places de marché et les forums ne le font généralement pas."
  - "Pour le JPEG, le PNG et le WebP, les métadonnées peuvent être retirées sans réencoder l'image, sauf quand la photo dépend d'une balise de rotation EXIF."
  - "Vérifiez avant de publier : une photo d'un objet à vendre prise à la maison porte souvent les coordonnées du domicile."
faq:
  - q: "Comment savoir si une photo contient des données de localisation ?"
    a: "Déposez-la dans le suppresseur de métadonnées ci-dessus. Il lit le bloc EXIF grâce à l'API de fichiers de votre navigateur et liste ce qu'il a trouvé : marque et modèle de l'appareil, date et heure, logiciel, et présence ou non de coordonnées GPS. Rien n'est envoyé, vous pouvez donc vérifier des photos privées en toute sécurité."
  - q: "Comment supprimer le GPS d'une photo sur mon téléphone ?"
    a: "Ouvrez l'outil sur le téléphone, choisissez la photo, téléchargez la copie nettoyée, puis partagez cette copie plutôt que l'original. Le fichier obtenu ne contient ni EXIF, ni GPS, ni modèle d'appareil."
  - q: "Supprimer les métadonnées dégrade-t-il la qualité ?"
    a: "Pour un JPEG déjà stocké à l'endroit, les pixels ne sont pas touchés : l'outil retire les segments de métadonnées du fichier et laisse intactes les données d'image compressées. Ce n'est que lorsqu'une photo porte une balise de rotation EXIF qu'il réencode en qualité 95 pour que l'image reste dans le bon sens."
  - q: "Les réseaux sociaux suppriment-ils automatiquement les données de localisation ?"
    a: "Beaucoup des grands réseaux retirent le GPS au moment de l'envoi, mais le fichier que vous leur avez transmis a déjà quitté votre téléphone. Les autres endroits qui reçoivent des fichiers bruts (pièces jointes d'e-mail, liens de stockage cloud, messagerie, petites annonces) conservent généralement ce que l'appareil a écrit."
  - q: "Qu'est-ce que le XMP ?"
    a: "Un format de métadonnées plus récent, écrit par les logiciels de retouche, qui peut se trouver à côté de l'EXIF ou à l'intérieur. Il stocke l'historique des retouches, des notes, des visages et parfois la localisation. L'outil supprime à la fois l'EXIF et le XMP."
---

Prenez une photo avec un téléphone et le fichier contient plus que l'image. Un bloc caché à côté des pixels enregistre l'appareil, l'objectif, l'heure exacte et, dès que l'application photo a accès à la localisation, la latitude et la longitude à plusieurs décimales. Ce bloc s'appelle EXIF, et il voyage avec le fichier partout où il va.

## Ce que contient vraiment un fichier photo

Ouvrez n'importe quelle photo récente de téléphone dans une visionneuse de métadonnées et vous verrez en général : la marque et le modèle de l'appareil, un horodatage à la seconde près, le temps d'exposition, l'ouverture, l'ISO, la focale, le logiciel utilisé pour la retoucher, et une latitude, une longitude et une altitude GPS. Certains téléphones ajoutent un nom de lieu via le XMP. Les captures d'écran n'en portent généralement rien, c'est pourquoi la capture d'une photo n'est pas une copie : elle a de nouveaux pixels.

## Où les données fuient

Les endroits habituels : une annonce sur une place de marché où la photo a été prise à la maison, un message sur un forum, une pièce jointe d'e-mail, un album cloud partagé avec des fichiers bruts, un formulaire qui stocke l'envoi. Les grandes applications sociales retirent souvent le GPS lors de l'envoi, mais cela n'aide pas la copie partie par e-mail, et certaines applications conservent d'autres champs comme le modèle d'appareil.

La solution n'a rien de glamour : avant qu'une photo quitte l'appareil, écrivez-en une copie sans métadonnées et partagez cette copie.

## Retirer les métadonnées sans abîmer la photo

Dans la plupart des formats, les métadonnées occupent des blocs distincts à côté des données d'image. Un JPEG commence par des segments marqueurs : un pour le bloc EXIF de l'appareil, un pour le XMP, parfois un pour l'IPTC et les commentaires. Le PNG stocke du texte dans des chunks nommés, le WebP dans des chunks EXIF et XMP. Retirer ces blocs est une opération au niveau de l'octet : les pixels compressés ne sont pas réencodés, et l'image ne change pas du tout.

Il existe une vraie exception. Les téléphones stockent souvent une photo couchée et comptent sur une balise EXIF appelée Orientation pour l'afficher à l'endroit. Supprimez la balise et la photo bascule sur le côté. Un suppresseur soigneux vérifie d'abord cette balise. Si elle est définie, il décode l'image, applique la rotation et réencode une fois en qualité 95, ce qui donne un fichier à l'endroit et sans métadonnées.

## Essayer

Le [suppresseur de métadonnées](/tools/remove-metadata/) de ce site fait exactement cela, dans l'onglet du navigateur. Il lit le fichier, liste ce qu'il a trouvé comme le modèle d'appareil, l'horodatage et la présence ou non du GPS, et écrit une copie nommée avec le suffixe -clean. Sur un échantillon pris ici, un JPEG avec des champs d'appareil, une date et six balises GPS est ressorti avec le bloc EXIF retiré, sans réencodage nécessaire puisque l'orientation était déjà correcte. Une seconde copie avec la balise de rotation définie a été remise à l'endroit et réencodée à 95 pour cent.

Les chunks texte du PNG et les chunks EXIF et XMP du WebP sont retirés aussi. Tout se passe sur votre appareil ; il n'y a aucune copie serveur à supprimer.

## Supprimer la localisation sur le téléphone lui-même

Les deux grands systèmes mobiles permettent de désactiver la localisation pour l'appareil photo : sur iPhone dans Réglages, Confidentialité et sécurité, Service de localisation, Appareil photo, Jamais ; sur Android dans les autorisations de l'application photo. Cela empêche les futures photos d'obtenir un GPS dès le départ. Cela ne nettoie pas les photos déjà prises et ne retire ni le modèle d'appareil ni l'horodatage. Pour cela, passez la copie que vous comptez partager dans l'outil.

## Une routine raisonnable

1. Avant de publier une photo prise à la maison, faites-en une copie propre avec le [suppresseur](/tools/remove-metadata/).
2. Si le fichier est trop lourd pour un formulaire, réduisez-le avec le [compresseur](/tools/image-compressor/).
3. Si un site demande un format que vous n'avez pas, utilisez le [convertisseur](/tools/image-converter/).
4. Désactivez la localisation de l'appareil photo sur le téléphone, sauf si vous avez vraiment besoin de coordonnées dans vos images.

Rien de tout cela n'est compliqué, cela prend quelques secondes par photo, et cela arrête la fuite accidentelle la plus courante : dire à des inconnus exactement où vous habitez.
