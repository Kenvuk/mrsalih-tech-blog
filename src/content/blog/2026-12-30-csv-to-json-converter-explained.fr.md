---
title: "CSV vers JSON et retour : ce qui casse vraiment, et comment l'éviter"
description: "Virgules dans les noms, points-virgules d'Excel français, retours à la ligne entre guillemets, zéros de tête. Un regard pratique sur la conversion des lignes de tableur en objets JSON et inversement."
pubDate: 2026-12-30
category: Web
tags: ["CSV", "JSON", "Data", "Developer Tools"]
heroImage: 
heroAlt: ""
author: "Mr Salih"
generator: n8n
lang: "fr"
translationKey: "2026-12-30-csv-to-json-converter-explained"
tldr:
  - "CSV et JSON portent la même table mais ne s'accordent ni sur les en-têtes, ni sur les guillemets, ni sur les valeurs manquantes, ni sur les types."
  - "Le point-virgule apparaît dans les CSV produits par Excel en français, en arabe et dans d'autres locales, car la virgule y sert de séparateur décimal."
  - "Les champs entre guillemets peuvent contenir des délimiteurs et des retours à la ligne ; un découpage naïf les casse."
  - "La détection automatique des types est pratique mais doit être désactivée pour les numéros de téléphone, les codes postaux et les identifiants à zéros de tête."
faq:
  - q: "Comment convertir un fichier CSV en JSON sans l'envoyer sur un serveur ?"
    a: "Collez le CSV dans le convertisseur CSV vers JSON de ce site ou déposez-y le fichier. L'analyse s'exécute dans l'onglet du navigateur : la première ligne devient les clés, chaque ligne suivante un objet, et le résultat peut être copié ou téléchargé en fichier .json."
  - q: "Pourquoi mon CSV s'est-il ouvert dans une seule colonne dans Excel ?"
    a: "Excel, dans les locales où la virgule est le séparateur décimal, attend des points-virgules entre les colonnes. Le convertisseur détecte le délimiteur dès la première ligne (virgule, point-virgule, tabulation ou barre verticale) et vous laisse le remplacer et choisir le délimiteur du CSV téléchargé."
  - q: "Comment les champs manquants sont-ils gérés lors de la conversion de JSON vers CSV ?"
    a: "L'outil rassemble l'union de toutes les clés de tous les objets, dans l'ordre de leur première apparition, et remplit les valeurs manquantes par une cellule vide. Les colonnes restent ainsi alignées même lorsque les objets JSON n'ont pas exactement la même forme."
---

Les tableurs et les API décrivent la même table : des lignes et des colonnes, des cellules qui contiennent du texte ou des nombres. Pourtant, les formats de fichier qu'ils utilisent ne s'accordent sur presque rien d'autre. Le CSV est une liste plate de lignes avec un délimiteur et aucun type. Le JSON est un texte structuré où chaque valeur porte un nom, et les tableaux d'objets sont la façon dont presque toutes les API web renvoient leurs données. Passer de l'un à l'autre fait partie de ces petites tâches qui semblent triviales jusqu'à ce que le premier fichier contenant une virgule dans un nom de client fasse tout échouer.

## Ce qu'un fichier CSV autorise vraiment

La norme RFC 4180, largement utilisée, décrit les règles habituelles : des champs séparés par un délimiteur, des enregistrements séparés par des retours à la ligne, et un champ contenant le délimiteur, un guillemet ou un retour à la ligne qui doit être entouré de guillemets doubles, les guillemets internes étant doublés. C'est sur cette dernière règle que les convertisseurs naïfs échouent. `"Rahali, Salih"` est une seule cellule, pas deux. Une cellule peut même s'étendre sur trois lignes, comme une adresse saisie avec des retours à la ligne, et rester une valeur unique. Un vrai analyseur est une petite machine à états : entre guillemets, un délimiteur est du texte ; hors guillemets, il sépare ; deux guillemets consécutifs dans un champ entre guillemets valent un seul guillemet littéral.

## Le problème du point-virgule

Ouvrez un fichier séparé par des virgules dans Excel avec une locale française ou arabe, et toute la ligne atterrit dans la colonne A. La raison est historique : dans ces locales, la virgule est le séparateur décimal (`3,14`), si bien que le séparateur de liste est devenu le point-virgule. Excel écrit donc ses CSV avec des points-virgules, et beaucoup d'exports publics ou bancaires font de même. Un convertisseur qui suppose des virgules produit une seule colonne inutilisable. Détecter le délimiteur en parcourant la première ligne hors guillemets à la recherche de virgules, de points-virgules, de tabulations et de barres verticales, puis vous laisser forcer ce choix, permet de gérer les deux mondes.

## Du CSV vers le JSON

Avec une ligne d'en-tête, la conversion est directe : chaque ligne suivante devient un objet dont les clés viennent de l'en-tête, et les valeurs restent des chaînes sauf si vous demandez la détection des types. Celle-ci transforme `42` en nombre, `3.5` en décimal, `true` et `false` en booléens et les cellules vides en null. Elle laisse aussi, à juste titre, `007`, `+212600000000` et `75001` en texte : ce sont des identifiants, pas des quantités, et les arrondir ou supprimer leurs zéros les corromprait. Sans en-tête, les lignes deviennent des tableaux de valeurs, ce qu'attendent généralement les carnets de machine learning et les bibliothèques de graphiques.

## Du JSON vers le CSV

Le retour comporte une subtilité : les objets JSON n'ont pas besoin d'avoir la même forme. Une ligne peut avoir une clé `email` et la suivante non. Le convertisseur parcourt chaque objet, prend l'union des clés dans l'ordre de leur découverte et écrit une cellule vide partout où une clé manque, afin que les colonnes ne glissent jamais. Les valeurs contenant le délimiteur, des guillemets ou des retours à la ligne sont mises entre guillemets ; les objets et tableaux imbriqués sont sérialisés en JSON à l'intérieur de la cellule pour que rien ne soit perdu en silence.

## Confidentialité et lieu d'exécution

Les exports sont rarement anonymes. Ils contiennent des noms, des adresses e-mail, des numéros de téléphone, des références de commande et des prix. L'outil CSV vers JSON présenté ici est une page statique : l'analyse, la conversion, l'aperçu et le téléchargement se déroulent tous dans l'onglet du navigateur. Rien n'est envoyé, aucun fichier n'est stocké, et une fois la page chargée elle fonctionne hors ligne. Pour un export client, c'est la différence entre une tâche ordinaire et un incident de protection des données.
