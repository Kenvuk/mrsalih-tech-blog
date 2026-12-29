---
title: "Comment compresser une photo à une taille exacte en kilo-octets sans la dégrader"
description: "Les formulaires d'envoi exigent 100 ou 200 Ko et la plupart des compresseurs vous laissent deviner. Voici comment fonctionne la compression à taille cible et comment passer sous une limite avec le..."
pubDate: 2026-12-28
category: Web
tags: ["Image Compression", "WebP", "JPEG", "File Size", "Tools"]
heroImage: /images/articles/compress-image-exact-size-kb.jpg
heroAlt: "Une épaisse pile de photographies pressée entre deux rouleaux en laiton pour n'en faire qu'un tirage fin, avec la ment"
author: "Mr Salih"
generator: n8n
lang: "fr"
translationKey: "2026-12-28-compress-image-exact-size-kb"
tldr:
  - "Un compresseur à taille cible cherche le bon réglage de qualité et, si nécessaire, réduit les dimensions en pixels jusqu'à ce que le fichier tienne dans la limite saisie."
  - "Le WebP est généralement d'un quart à un tiers plus léger que le JPEG à qualité visuelle égale."
  - "Les plus gros gains viennent de la largeur, pas du curseur de qualité. Une photo de 4000 pixels n'a que rarement besoin de rester large de 4000 pixels."
  - "Conservez l'original. Toute compression est irréversible dès que vous écrasez le fichier."
faq:
  - q: "Comment compresser une image à 100 Ko ?"
    a: "Ouvrez le compresseur d'images, déposez votre photo, choisissez Taille de fichier cible et saisissez 100. L'outil essaie des niveaux de qualité en partant de 92 pour cent et, si l'image reste trop lourde, réduit sa largeur par paliers jusqu'à ce que le fichier passe sous 100 Ko. Vous voyez la nouvelle taille et les nouvelles dimensions avant de télécharger."
  - q: "Pourquoi ma photo devient-elle floue quand je la compresse fort ?"
    a: "Un JPEG à très basse qualité supprime les détails fins par blocs de pixels, si bien que les contours deviennent pâteux. Un meilleur compromis consiste à garder une qualité autour de 80 pour cent et à réduire la largeur en pixels. Une photo large de 1600 pixels à qualité 80 est généralement plus belle qu'une photo de 4000 pixels à qualité 40, et elle est plus légère."
  - q: "Est-il sûr de compresser des photos dans un outil de navigateur ?"
    a: "C'est plus sûr que de les envoyer sur un serveur. La page lit le fichier avec l'API de fichiers du navigateur et le réencode en mémoire, si bien que l'image ne passe jamais par le réseau. Aucune copie serveur, aucune file d'attente et aucun compte."
  - q: "La conversion en WebP casse-t-elle quelque chose ?"
    a: "Tous les navigateurs actuels affichent le WebP. Les cas d'échec sont les vieux formulaires d'envoi et les logiciels de bureau qui n'acceptent que JPG ou PNG. Quand un formulaire demande du JPEG, choisissez JPEG dans l'outil. Sinon, le WebP donne le fichier le plus léger."
  - q: "Puis-je compresser une capture d'écran PNG sans la transformer en JPEG flou ?"
    a: "Oui. Choisissez WebP comme format de sortie : il conserve un texte net et la transparence tout en étant bien plus léger que le PNG. Ne revenez au PNG que si vous avez besoin de pixels sans perte, en sachant que le fichier restera volumineux."
---

Un portail de passeport demande 100 Ko. Une candidature limite les photos à 200 Ko. Une place de marché refuse tout ce qui dépasse 1 Mo. Le formulaire n'explique jamais comment atteindre ce chiffre, et le curseur de qualité de la plupart des éditeurs photo ne vous dit pas quelle taille obtiendra le résultat avant que vous ayez enregistré.

Partir de la limite et remonter est plus simple, et c'est ce que fait le [compresseur d'images](/tools/image-compressor/) de ce site.

## Ce que fait réellement la compression à taille cible

La taille d'un fichier JPEG ou WebP dépend de trois choses : les dimensions en pixels, le réglage de qualité et la complexité de l'image. Le bruit et l'herbe se compressent mal. Un mur uni se compresse presque à rien. Un compresseur qui ne bouge que le curseur de qualité avance à l'aveugle, car un même chiffre de qualité donne des tailles très différentes sur deux photos différentes.

L'outil procède donc à une courte recherche. Il encode votre image à 92 pour cent de qualité. Si c'est déjà sous votre limite, c'est terminé. Sinon, il essaie des réglages de qualité entre 30 et 92 pour cent et garde le meilleur qui tienne. Si même la qualité la plus basse laisse le fichier au-dessus de la limite, il réduit l'image de 20 pour cent et recommence.

Un test réalisé sur ce site rend la différence concrète : un JPEG bruité de 1,39 Mo, 1600 par 1000 pixels, déposé dans le compresseur avec une limite de 200 Ko, en est ressorti à 199 Ko, 819 par 512 pixels, qualité 83.

## Pourquoi réduire les dimensions vaut mieux qu'écraser la qualité

L'œil pardonne plus facilement une image plus petite qu'une image mal encodée. La compression JPEG découpe l'image en blocs de 8 par 8 pixels et supprime les détails à l'intérieur de chaque bloc. À qualité 40, ces blocs se voient sous forme de traînées autour du texte et de halos flous autour des branches et des cheveux. À qualité 80, ils sont invisibles, et le fichier reste léger si la largeur est raisonnable.

Les appareils photo de téléphone produisent des images larges de 4000 pixels parce que le capteur est grand, pas parce qu'un écran en a besoin. Pour l'e-mail, la messagerie et presque toutes les pages web, 1600 pixels de large suffisent. Ce seul changement réduit souvent le fichier de 80 pour cent avant même de toucher au moindre réglage de qualité.

## Quel format choisir

À qualité visuelle égale, le WebP est généralement 25 à 35 pour cent plus léger que le JPEG et conserve la transparence. Le JPEG reste le choix le plus sûr quand un formulaire ou un programme ancien l'exige. Le PNG est sans perte, ce qui est idéal pour les logos et les captures d'écran mais déplorable pour les photos : il n'a pas de réglage de qualité, et un PNG photographique peut être plusieurs fois plus lourd que le JPEG d'origine.

Le compresseur utilise le WebP par défaut et permet de passer au JPEG ou au PNG lot par lot. Si le portail de destination n'accepte que du JPG, choisissez JPEG et fixez la cible à environ 85 pour cent de la limite annoncée, car certains portails arrondissent ou ajoutent des octets de leur côté.

## Les étapes qui couvrent la plupart des formulaires d'envoi

1. Déposez les images dans le compresseur.
2. Choisissez Taille de fichier cible et saisissez la limite en kilo-octets.
3. Sélectionnez le format accepté par le formulaire.
4. Facultatif : saisissez une largeur maximale, par exemple 1600, si la photo sort directement d'un téléphone.
5. Vérifiez la nouvelle taille à côté de chaque fichier, puis téléchargez-les un par un ou tous ensemble dans un ZIP.

Le ZIP est lui aussi assemblé dans votre navigateur, si bien que le lot ne quitte jamais votre machine.

## L'habitude à garder

Conservez le fichier d'origine en lieu sûr. La compression est irréversible : dès que vous écrasez une photo à 200 Ko, les détails supprimés ne reviennent pas. Si vous devez envoyer la même photo à deux endroits avec des limites différentes, compressez à chaque fois depuis la copie maîtresse plutôt que de recompresser le résultat déjà compressé.

Pour en savoir plus sur le passage d'un format à l'autre, consultez le guide [JPG, PNG et WebP](/blog/2026-12-28-jpg-png-webp-which-format-when/), ou ouvrez le [convertisseur](/tools/image-converter/) et le [suppresseur de métadonnées](/tools/remove-metadata/).
