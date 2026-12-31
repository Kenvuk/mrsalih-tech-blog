---
title: "Comparer deux textes sans les envoyer : comment fonctionne vraiment un diff ligne à ligne"
description: "Ce que fait un outil de diff avec deux versions d'un texte, pourquoi une insertion ne casse pas la comparaison, quand ignorer les espaces, et pourquoi brouillons et contrats restent sur votre machine."
pubDate: 2026-12-30
category: Web
tags: ["Text Diff", "Editing", "Developer Tools", "Privacy"]
heroImage: 
heroAlt: "Comparaison de deux versions d'un texte ligne par ligne, avec lignes ajoutées en vert et supprimées en rouge"
author: "Mr Salih"
generator: n8n
lang: "fr"
translationKey: "2026-12-30-text-diff-checker-comparing-drafts"
tldr:
  - "Un diff ligne à ligne découpe les deux textes en lignes et signale ce qui a été ajouté, supprimé ou laissé inchangé."
  - "L'appariement par plus longue sous-séquence commune évite qu'un nouveau paragraphe fasse apparaître tout le reste du fichier comme modifié."
  - "Ignorer les espaces et ignorer la casse n'affectent que la comparaison, pas le texte affiché."
  - "Comparer un texte en local garde contrats, brouillons et configurations hors d'un serveur tiers."
faq:
  - q: "Comment comparer deux versions d'un texte ?"
    a: "Collez l'ancienne version à gauche et la nouvelle à droite du Text Diff Checker, puis cliquez sur Comparer. Chaque ligne est marquée comme inchangée, ajoutée ou supprimée, avec les numéros de ligne des deux côtés, et une ligne d'état les compte."
  - q: "Une réindentation apparaît-elle comme une modification ?"
    a: "Par défaut oui, car les caractères diffèrent. Activez Ignore whitespace pour regrouper les suites d'espaces et de tabulations avant la comparaison : les lignes réindentées cessent d'apparaître comme modifiées, mais le résultat les affiche toujours telles que vous les avez saisies."
  - q: "Pourquoi un seul paragraphe inséré ne marque-t-il pas tout ce qui suit comme modifié ?"
    a: "La comparaison utilise l'appariement par plus longue sous-séquence commune, et non une égalité position par position. Elle trouve la plus longue suite de lignes identiques appariables dans l'ordre et ne signale que l'écart comme ajout, si bien que le reste du document se réaligne."
---

Deux versions d'un même document ne diffèrent presque jamais partout. Elles diffèrent en trois endroits : une phrase réécrite ici, un paragraphe ajouté là, une clause supprimée à la fin. Repérer ces trois endroits à l'œil est lent, et pire, c'est le genre de lenteur qui pousse à sauter la comparaison. Un outil de diff en fait un coup d'œil : lignes inchangées en gris, ajouts en vert, suppressions en rouge.

## L'idée derrière un diff ligne à ligne

L'outil découpe les deux textes en lignes et pose une petite question d'optimisation : quelle est la plus longue suite de lignes qui apparaît dans le même ordre dans les deux textes ? Cette suite est le socle commun, et tout ce qui n'en fait pas partie est ce qui a changé. L'algorithme classique y répond avec un tableau : pour chaque paire de positions, il stocke la longueur du plus long suffixe commun qui commence là, puis parcourt le tableau depuis le haut pour produire le script d'édition.

Comme l'appariement repose sur l'ordre et non sur la position, insérer un paragraphe ne décale pas le sens de toutes les lignes qui suivent. Le bloc inséré est marqué comme ajouté et la ligne identique suivante se remet aussitôt en place. C'est cette propriété qui rend les diffs lisibles, et c'est la raison pour laquelle le résultat ressemble à `git diff` plutôt qu'à une mise en évidence de chaque ligne descendue d'un cran.

## Les suppressions avant les ajouts

À l'intérieur d'un bloc modifié, la convention veut que les suppressions viennent d'abord, puis les ajouts. Une ligne modifiée sur place apparaît donc comme une ligne rouge immédiatement suivie d'une ligne verte : l'ancienne phrase et son remplacement. C'est ainsi que sont présentés les fichiers de patch et tous les outils de revue de code, et cela permet de parcourir rapidement un long bloc : cherchez la paire rouge/vert pour voir où une idée a été réécrite.

## Espaces, casse et limite de taille

Deux options couvrent la plupart des désaccords qui n'en sont pas : Ignore whitespace regroupe les suites d'espaces et de tabulations, ce qui élimine le bruit des réindentations et des espaces en fin de ligne ; Ignore case traite `Hello` et `hello` comme égaux. Les deux ne normalisent que pour la comparaison : les lignes affichent toujours vos caractères d'origine, vous ne perdez donc jamais l'orthographe que vous avez saisie.

Un appariement exact exige un tableau de lignes × lignes. C'est instantané jusqu'à environ deux mille lignes de chaque côté, puis la taille croît quadratiquement : l'outil plafonne donc la comparaison exacte à ce niveau et bascule sur une passe position par position, en vous le signalant. Pour des dépôts entiers, un outil en terminal est le bon choix ; pour un brouillon d'article, un contrat ou un fichier de configuration, ce n'est jamais la contrainte.

## Pourquoi la comparaison doit rester sur votre appareil

Les textes que l'on compare sont privés plus souvent qu'on ne le croit : un contrat reçu, une lettre de motivation, un fichier de configuration avec des identifiants, du code sous NDA. Envoyer les deux versions à un service web revient à lui confier ces textes. Le Text Diff Checker de ce site est une page statique : la comparaison s'exécute dans l'onglet du navigateur, rien n'est transmis après le chargement de la page, et il continue de fonctionner hors ligne. Copiez le rapport `+`/`−` dans un message ou un ticket quand vous devez partager le résultat.

## Là où il sert en pratique

Les auteurs s'en servent pour voir exactement ce qu'un éditeur a changé dans un brouillon qu'ils croyaient connaître. Les traducteurs comparent deux révisions d'un passage. Les développeurs relisent un patch sans cloner de dépôt. Et quiconque reçoit une version « révisée » d'un accord déjà signé peut vérifier en dix secondes si la modification est une virgule ou une clause.
