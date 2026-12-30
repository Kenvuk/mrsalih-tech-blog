---
title: "Pages PDF en images : quand il faut du JPG, et ce que signifie vraiment le DPI"
description: "Un PDF contient des instructions, pas des pixels. Convertir une page en image implique de choisir une résolution : voici ce que produisent réellement 72, 150 et 300 DPI."
pubDate: 2026-12-30
category: Web
tags: ["PDF", "Images", "DPI", "Tools"]
heroImage: 
heroAlt: ""
author: "Mr Salih"
generator: n8n
lang: "fr"
translationKey: "2026-12-30-pdf-to-images-what-dpi-means"
tldr:
  - "Le PDF est un format d'impression mesuré en points, 72 par pouce, et non une image."
  - "Le DPI fixe le nombre de pixels par point : à 300 DPI, une page A4 fait 2480 × 3508 pixels."
  - "Le JPG convient aux photos et aux pages courantes ; le PNG est plus net pour les petits textes et le dessin au trait."
  - "pdf.js effectue le rendu des pages entièrement dans le navigateur : les PDF confidentiels ne quittent jamais l'appareil."
faq:
  - q: "Comment convertir une page PDF en JPG ?"
    a: "Déposez le PDF dans l'outil PDF to Images, choisissez JPG et une résolution, puis cliquez sur Convert. Chaque page est rendue sur un canvas par pdf.js dans votre navigateur et proposée sous forme de vignette avec un bouton Download ; « Download all » les regroupe dans un ZIP."
  - q: "Quelle résolution choisir pour l'impression ?"
    a: "300 DPI, ce qui donne environ 2480 × 3508 pixels pour un A4. Pour l'écran et le partage, 150 DPI suffit largement et les fichiers sont quatre fois plus légers ; 72 DPI correspond à un pixel par point et ne sert qu'aux aperçus rapides."
  - q: "Puis-je convertir seulement certaines pages ?"
    a: "Oui : saisissez une plage comme 1-3,7 dans le champ Pages. Les pages sont numérotées selon l'ordre du fichier à partir de 1, et non selon le numéro imprimé sur la page."
---

Il existe deux formats que l'on appelle tous deux « le document » et qui ne se comportent pas du tout de la même façon. Un PDF est une description de page : du texte avec des références de polices, des lignes vectorielles, des images intégrées, de la transparence, écrits pour une page mesurée en points, où un pouce vaut 72 points. Un JPG est une grille de pixels colorés. Convertir un PDF en images consiste à demander à un moteur de rendu de lire les instructions de dessin et de les peindre sur une grille de pixels, et la taille de cette grille est la seule vraie décision à prendre.

## Le chiffre qui compte : le DPI

Le DPI, dots per inch, est le facteur d'échelle entre les points et les pixels. À 72 DPI, un point PDF correspond à un pixel et la page s'affiche exactement comme dans une fenêtre zoomée à 100 %. À 150 DPI, chaque point devient environ 2,08 pixels. À 300 DPI, il devient 4,17 pixels, ce qui transforme une page A4 (595 × 842 points) en 2480 × 3508 pixels, une image de qualité impression standard. La taille du fichier croît avec le carré de ce facteur : passer de 150 à 300 DPI multiplie à peu près par quatre le nombre de pixels, il faut donc prévoir des JPEG plus lourds et quelques secondes de plus par page.

## JPG ou PNG

- **JPG** pour presque tout : pages de texte, scans, photos, factures. La compression est avec perte, mais à une qualité de 0,9 la différence est invisible ; les fichiers restent légers.
- **PNG** quand l'exactitude compte : captures d'écran de texte, dessins au trait, schémas, tout ce qui présente des bords nets ou des aplats de couleur. Plus lourd, mais sans artefacts de ringing autour des lettres.

## Quand convertir des pages est le bon choix

Les portails de formulaires qui n'acceptent que des images, les présentations dont il faut une page sous forme d'image, le partage en messagerie (« envoie-moi la page 3 »), les aperçus pour une liste de documents, une page de signature à remplir dans une application qui ne gère que les images. Quand la destination accepte encore le PDF, mieux vaut garder le PDF : le texte reste sélectionnable et recherchable. Si vous avez besoin du sens inverse, plusieurs photos réunies en un seul PDF, l'outil <a href="/tools/image-to-pdf/">Images to PDF</a> s'en charge, et <a href="/tools/pdf-merge-split/">Merge &amp; Split</a> réorganise les pages.

## Confidentialité : le moteur de rendu tourne dans votre onglet

Le moteur qui fait fonctionner l'outil <a href="/tools/pdf-to-images/">PDF to Images</a> de ce site est pdf.js, le moteur de rendu PDF open source de Mozilla utilisé dans Firefox, compilé pour le navigateur. Il lit le fichier sur votre disque, dessine chaque page sur un canvas et confie les pixels à l'encodeur JPEG/PNG de votre navigateur. Rien n'est envoyé sur un serveur, ce qui compte car les PDF que l'on convertit en images sont souvent des relevés bancaires, des contrats et des passeports. Le même outil télécharge les pages une par une ou les regroupe toutes dans un ZIP avec quelques lignes de JavaScript.
