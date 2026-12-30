---
title: "Fichiers ZIP : ce qu'ils contiennent vraiment et quand ils restent utiles"
description: "Un ZIP, c'est un petit catalogue plus des données compressées, et cela n'a pas changé depuis 1989. Ce que DEFLATE compresse bien, ce qu'il ne compresse pas, et pourquoi les outils ZIP locaux sont p..."
pubDate: 2026-12-30
category: Technology
tags: ["ZIP", "Compression", "Files", "Tools"]
heroImage: 
heroAlt: ""
author: "Mr Salih"
generator: n8n
lang: "fr"
translationKey: "2026-12-30-zip-files-explained"
tldr:
  - "Un ZIP est un catalogue d'entrées (nom, taille, somme de contrôle CRC, méthode) suivi des données."
  - "Le texte, le CSV, le JSON et le HTML se compressent à une fraction de leur taille ; le JPEG, le PNG et la vidéo ne rétrécissent presque pas."
  - "La création et l'extraction d'un ZIP ne demandent que du calcul processeur : elles peuvent donc s'exécuter dans l'onglet du navigateur, sans envoi."
  - "Les ZIP protégés par mot de passe demandent un traitement particulier et ne sont pas lus par les outils dans le navigateur."
faq:
  - q: "Comment zipper des fichiers sans rien installer ?"
    a: "Utilisez l'outil ZIP Files de ce site : choisissez Create ZIP, déposez les fichiers, nommez l'archive et téléchargez-la. Ou choisissez Extract ZIP pour ouvrir une archive et télécharger son contenu. Tout s'exécute dans le navigateur avec fflate, une petite bibliothèque de compression JavaScript."
  - q: "Pourquoi un ZIP contenant des photos ne rétrécit-il presque pas ?"
    a: "Les fichiers JPEG et PNG sont déjà compressés. DEFLATE ne peut repérer que des séquences d'octets répétées, et il n'en reste presque aucune dans les données d'image. Vous gagnez au mieux quelques pour cent liés au surcoût du ZIP : l'intérêt du ZIP est de regrouper de nombreux fichiers en un seul, pas de réduire des photos."
  - q: "Y a-t-il une limite de taille ?"
    a: "Aucune limite côté serveur, puisqu'il n'y a pas de serveur : l'archive est construite à partir de fichiers déjà présents sur votre disque, la limite est donc la mémoire que l'onglet du navigateur peut utiliser. Quelques centaines de mégaoctets passent sans problème sur un ordinateur de bureau ; sur mobile, c'est plus serré."
---

Le format ZIP est plus ancien que le World Wide Web et a survécu à tous ses concurrents. Sa conception est presque ennuyeuse à dessein : un répertoire central placé à la fin du fichier liste chaque entrée avec son nom, ses tailles, une somme de contrôle CRC-32 et la méthode de compression ; les données de chaque entrée suivent. Les lecteurs sautent au répertoire, puis se positionnent sur l'entrée voulue. Cette simplicité explique pourquoi chaque système d'exploitation, chaque téléphone et chaque service de stockage en ligne ouvre les ZIP sans y penser.

## Ce que fait vraiment la compression

La méthode courante dans les ZIP est DEFLATE, une combinaison de LZ77 (repérer les séquences d'octets répétées et pointer vers elles) et du codage de Huffman (attribuer des codes plus courts aux symboles fréquents). Les données de type texte, exports CSV, JSON, code source, HTML, journaux, se compressent très bien parce que les motifs se répètent. Les données déjà compressées, photos JPEG, images PNG, vidéo MP4, autres zips, ont par construction une entropie élevée et bougent à peine. C'est pourquoi zipper un dossier de photos ne fait presque rien gagner, alors que zipper un dossier de documents peut le réduire de 80 à 90 %. L'instrument de mesure est le CRC-32 inscrit dans le catalogue : chaque entrée en porte un, ce qui permet de détecter une corruption après transfert.

## Quand le zip reste pertinent

- **Regrouper** des pièces jointes pour un e-mail, un formulaire qui n'accepte qu'un seul fichier ou une livraison à un client.
- **Archiver** un ensemble de documents pour qu'ils restent ensemble et que le nom du dossier soit conservé.
- **Réduire** la taille de données riches en texte avant de les envoyer quelque part.
- **Télécharger plusieurs fichiers** depuis un site qui les propose en une seule archive.

Quand ce n'est pas pertinent : envoyer un seul PDF (compresser le PDF lui-même est rarement utile), ou « compresser des photos » : mieux vaut un compresseur d'images qui réencode les pixels.

## Pourquoi l'exécuter dans le navigateur

Les outils ZIP en ligne fonctionnent tous de la même façon : vous envoyez l'archive, ils vous la renvoient. Cet aller-retour a un coût pour la confidentialité, contrats, factures et scans de pièces d'identité transitent par le serveur d'un inconnu, et une limite pratique : plafonds d'envoi, connexions lentes, attente. La compression n'est que du calcul processeur et de la mémoire, elle peut donc se faire dans l'onglet. L'outil <a href="/tools/zip-files/">ZIP Files</a> utilise fflate, une minuscule bibliothèque en JavaScript pur, pour créer des archives (DEFLATE niveau 6) et lire celles qui existent, en listant chaque entrée avec sa taille et en vous laissant télécharger les fichiers un par un ou tous à la fois. Comme il n'y a pas de serveur, il n'y a pas de limite d'envoi : seule compte la mémoire que votre navigateur accepte d'allouer à la page.

Une réserve : les archives protégées par mot de passe ne peuvent pas être ouvertes ici. Le chiffrement dans les ZIP existe en plusieurs variantes incompatibles et cet outil ne gère jamais les mots de passe.
