---
title: "Pourquoi le texte arabe avec tashkeel casse la recherche, et comment le nettoyer"
description: "Les harakat sont utiles dans un Coran ou un livre pour enfants, et gênants dans une base de données. Ce que le tashkeel, le tatweel et les chiffres mélangés font au matching, et comment les retirer..."
pubDate: 2026-12-28
category: Technology
tags: ["Arabic", "Tashkeel", "Search", "Text", "Tools"]
heroImage: /images/articles/remove-arabic-tashkeel-for-search.jpg
heroAlt: "Des formes de lettres arabes disposées sur des bandes de papier ligné, avec de petites marques diacritiques qu'on bala"
author: "Mr Salih"
generator: n8n
lang: "fr"
translationKey: "2026-12-28-remove-arabic-tashkeel-for-search"
tldr:
  - "Le tashkeel (harakat) désigne les marques de vocalisation ; une recherche sur un mot simple ne trouve pas la copie vocalisée, car les octets diffèrent."
  - "Le tatweel, le caractère qui étire la liaison entre lettres, casse le matching tout autant que les diacritiques."
  - "Retirez les marques avant l'indexation, la création de slugs, de hashtags ou la comparaison de textes ; conservez l'original vocalisé pour un usage religieux ou pédagogique."
  - "La suppression n'est pas réversible : copiez d'abord."
faq:
  - q: "Comment retirer le tashkeel d'un texte arabe ?"
    a: "Ouvrez le Arabic tashkeel remover, collez le texte, et la version nettoyée apparaît immédiatement dans le second champ. Copiez-la avec le bouton. La suppression du tatweel est activée par défaut ; la normalisation de l'alef et la conversion des chiffres sont des options."
  - q: "Quels caractères sont supprimés ?"
    a: "La fatha, la damma, la kasra, le sukun, la shadda, les formes de tanween, l'alef suscrit (U+0670), les marques d'annotation coranique (U+06D6 à U+06ED) et les marques étendues (U+0610 à U+061A). Les lettres ordinaires et le hamza restent, sauf si vous activez la normalisation de l'alef."
  - q: "Qu'est-ce que le tatweel ?"
    a: "Le caractère kashida (ـ U+0640) qui étire la liaison d'une lettre. Il paraît inoffensif, mais il rend le texte différent du même texte tapé sans lui : la recherche et la déduplication échouent toutes les deux."
  - q: "Est-il sûr d'y coller un texte arabe privé ?"
    a: "Oui : la conversion est une poignée d'expressions régulières exécutées dans votre navigateur. Rien n'est envoyé, et la page fonctionne hors ligne une fois chargée."
---

L'écriture arabe note les consonnes avec des lettres complètes et ajoute éventuellement de petites marques au-dessus et au-dessous pour les voyelles brèves et le redoublement. Ces marques, le tashkeel ou harakat, sont indispensables dans le Coran, en poésie et dans les manuels scolaires. Dans une application web, elles génèrent des bugs : le même mot écrit avec et sans harakat constitue deux chaînes différentes pour tout index de recherche, toute comparaison en base de données et tout générateur de slug.

Le [Arabic tashkeel remover](/tools/arabic-tashkeel/) règle cela en un seul collage.

## Ce qui gêne exactement

Trois éléments cassent le plus souvent le matching du texte arabe :

1. **Les harakat** (fatha, damma, kasra, sukun, shadda, tanween). Une étiquette stockée sous la forme مُحَمَّد ne correspondra pas à un utilisateur qui tape محمد.
2. **Le tatweel (ـ)**, la lettre qui ne fait qu'étirer une liaison à des fins calligraphiques. «كتـــاب» et «كتاب» se ressemblent presque, mais se comparent comme des chaînes différentes, et un copier-coller depuis un PDF l'insère souvent.
3. **Les jeux de chiffres.** Les chiffres arabo-indiens ٠-٩ et les formes étendues persanes apparaissent dans les saisies utilisateur là où les formulaires attendent 0-9.

Un quatrième cas, plus délicat, est la famille de l'alef : أ إ آ sont des graphies distinctes, donc les ramener à ا est pratique pour la recherche mais modifie la forme du mot. L'outil laisse cette option désactivée par défaut.

## Une passe de nettoyage, étape par étape

Collez le texte dans le premier champ. Avec les options par défaut, l'outil retire les diacritiques et le tatweel au fil de la saisie et indique combien de marques ont été supprimées, ce qui permet de vérifier un gros document d'un coup d'œil. Activez la normalisation de l'alef pour l'indexation de recherche, et la conversion des chiffres quand un tableur ou un formulaire exige des chiffres latins.

Les usages typiques : normaliser des noms de produits et des mots-clés avant de construire un index de recherche ou une URL, comparer deux copies d'un document traduit, nettoyer des hashtags, préparer des sous-titres ou des légendes pour un traitement automatique, ou simplement rendre lisible un passage collé.

## La seule règle à respecter

La suppression n'est pas réversible : les octets des marques ont disparu. Conservez la version vocalisée d'origine si vous risquez d'en avoir besoin (texte religieux, matériel pédagogique, poésie), et nettoyez une copie. Si vous construisez un pipeline de recherche, gardez une colonne vocalisée et une colonne d'index plutôt que d'écraser la source.

## Local, rapide, privé

L'outil entier tient en des expressions régulières JavaScript dans la page que vous avez déjà ouverte. Aucun envoi, aucune requête vers un serveur, fonctionne hors ligne. C'est important pour les documents que les gens manipulent avec prudence, des notes internes aux messages personnels.
