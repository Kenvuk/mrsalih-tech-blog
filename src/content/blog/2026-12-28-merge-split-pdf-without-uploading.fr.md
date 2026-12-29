---
title: "Comment fusionner ou diviser un PDF sans l'envoyer sur un site douteux"
description: "Réunir des PDF et extraire des plages de pages est simple une fois les deux opérations comprises. Pourquoi cela ne demande aucun envoi, et le seul cas non préservé : les signatures."
pubDate: 2026-12-28
category: Web
tags: ["PDF", "Privacy", "Tools", "Merge PDF", "Split PDF"]
heroImage: /images/articles/merge-split-pdf-without-uploading.jpg
heroAlt: "Une pile de documents papier agrafés ensemble dans un dossier, avec des feuilles volantes qui glissent, et PDF inscrit"
author: "Mr Salih"
generator: n8n
lang: "fr"
translationKey: "2026-12-28-merge-split-pdf-without-uploading"
tldr:
  - "La fusion copie les pages de plusieurs PDF dans un nouveau document, dans l'ordre que vous définissez."
  - "La division extrait les pages que vous nommez, comme 1-3,5, dans un seul PDF ou dans un fichier par page au format ZIP."
  - "L'exécuter dans le navigateur signifie que le contrat ou la facture ne repose jamais sur le serveur d'un site gratuit."
  - "Copier des pages modifie les octets, donc les signatures numériques ne correspondent plus ; conservez les originaux signés."
faq:
  - q: "Comment réunir deux PDF en un seul ?"
    a: "Ouvrez l'outil PDF, déposez les deux fichiers dans l'onglet Fusionner, ordonnez-les avec les flèches puis cliquez sur Fusionner et télécharger. Le résultat contient toutes les pages du premier fichier suivies de toutes celles du second."
  - q: "Comment extraire des pages précises d'un PDF ?"
    a: "Dans l'onglet Diviser, déposez le PDF et saisissez la liste de pages, par exemple 1-3,5 ou 8- pour les pages 8 jusqu'à la fin. Choisissez les pages sélectionnées dans un seul PDF pour obtenir un fichier plus court, ou chaque page dans son propre PDF pour recevoir un ZIP de pages individuelles."
  - q: "Un outil de fusion PDF en ligne est-il sûr ?"
    a: "Seulement autant que le site. Les outils par envoi conservent une copie sur leur serveur, au moins temporairement. Cet outil exécute une bibliothèque PDF JavaScript dans votre navigateur : les octets du fichier ne quittent jamais votre appareil et le résultat est écrit en mémoire."
  - q: "Pourquoi mon PDF signé n'est-il plus valide après une fusion ?"
    a: "Une signature numérique couvre les octets exacts du fichier d'origine. Copier des pages dans un nouveau document modifie ces octets, la signature ne correspond donc plus. Laissez les PDF signés intacts et fusionnez les copies non signées."
---

Contrats, factures, relevés bancaires, scans de pièces d'identité. Ils arrivent en PDF et ce sont les derniers fichiers que vous devriez confier à un site dont vous n'avez jamais entendu parler. Fusionner et diviser un PDF est une petite opération locale, et l'[outil de fusion et de division](/tools/pdf-merge-split/) la réalise désormais dans le navigateur.

## Fusionner : un document à partir de plusieurs

Déposez deux fichiers ou plus dans l'onglet Fusionner. Chaque ligne affiche le nombre de pages et la position ; les flèches haut et bas changent l'ordre et la croix retire un fichier. En cliquant sur Fusionner, les pages de chaque fichier sont copiées dans un nouveau document, dans l'ordre affiché, puis téléchargées sous le nom `merged.pdf`.

Usages courants : une lettre de motivation devant un CV, des reçus devant une note de frais, une page signée devant un contrat que vous ne pouvez plus signer, des relevés mensuels réunis en un seul fichier.

## Diviser : extraire ce dont vous avez besoin

L'onglet Diviser prend un PDF et une liste de pages. `1-3,5` sélectionne les pages 1, 2, 3 et 5. Un tiret à la fin, `8-`, signifie de la page 8 jusqu'à la dernière. `all` sélectionne tout, ce qui est utile avec le mode « chaque page dans son propre PDF ».

- **Pages sélectionnées dans un seul PDF** produit un fichier plus court, nommé d'après les pages choisies.
- **Chaque page dans son propre PDF** écrit un fichier par page sélectionnée et les regroupe dans un ZIP, construit localement.

## Ce qu'il ne fera pas

Il ne compresse pas les scans, ne fait pas d'OCR sur les images, ne retire pas les mots de passe et ne modifie pas le texte. Les fichiers protégés par un mot de passe empêchant l'ouverture sont refusés avec un message d'erreur. Et comme indiqué plus haut : les PDF signés ne sont pas préservés, car une signature est liée aux octets d'origine.

## Pourquoi cela a sa place dans le navigateur

Le format PDF est complexe, mais les deux opérations ici se contentent de lire des objets de page et d'en écrire de nouveaux. Une bibliothèque compilée en JavaScript le fait sur votre machine, ce qui supprime entièrement l'étape d'envoi : aucune copie serveur d'un document qui pourrait contenir votre numéro de carte d'identité, aucune file d'attente, aucun compte. La page fonctionne aussi hors ligne une fois chargée.

Si votre PDF est en réalité un tas de scans devenus trop lourds, le [compresseur d'images](/tools/image-compressor/) s'occupe des images et le [convertisseur](/tools/image-converter/) change le format. D'autres outils sont sur la [page des outils](/tools/).
