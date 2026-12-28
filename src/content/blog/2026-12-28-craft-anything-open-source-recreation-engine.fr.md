---
title: "Craft Anything étudie une app, puis un agent en construit votre version en Rust"
description: "Craft Anything est un moteur 100 % Rust sous Apache-2.0 qui inspecte un site, une app ou un jeu et fait reconstruire une copie par un agent. Alpha précoce, et la licence est à vérifier d'abord."
pubDate: 2026-12-28
category: Open Source
tags: ["Open Source", "Rust", "AI Agents", "Licensing", "Developer Tools"]
heroImage: /images/articles/craft-anything-open-source-recreation-engine.jpg
heroAlt: "Un corbeau posé sur une pile de loupes, à côté d'une maquette en carton à moitié montée, d'un mètre ruban et d'un pres"
author: "Mr Salih"
generator: n8n
lang: "fr"
translationKey: "2026-12-28-craft-anything-open-source-recreation-engine"
tldr:
  - "Craft Anything est un moteur 100 % Rust qui inspecte un site web, une app ou un jeu et pilote un agent de codage pour en construire une nouvelle version."
  - "Il embarque 320 outils d'inspection, chacun disponible en commande CLI et en outil MCP, et l'inspection fonctionne sans aucun modèle d'IA."
  - "Le dépôt est sous Apache-2.0 alors que le badge du README annonce MIT ou Apache-2.0 : les termes de licence sont donc à vérifier avant tout usage commercial."
  - "Le projet est étiqueté alpha précoce, avec 734 issues ouvertes et une première version fin octobre 2026."
  - "L'outil compare une build à l'original sur trois largeurs d'écran, mais il ne tranche pas la question de savoir si vous avez le droit de copier la cible."
faq:
  - q: "Que fait concrètement Craft Anything ?"
    a: "Vous le pointez vers un site web, une app de bureau, une app mobile, un jeu ou un fichier, et il inspecte la façon dont cette cible est construite et ce qu'elle fait. Un agent de codage construit ensuite un nouveau projet dans la stack que vous nommez, puis l'outil compare le résultat à l'original et l'affine. Le README décrit quatre étapes : étudier, construire, vérifier, prêt."
  - q: "Craft Anything est-il gratuit et open source ?"
    a: "Le dépôt est public et les métadonnées GitHub indiquent Apache-2.0. Le badge du README annonce MIT ou Apache-2.0, ce qui est un arrangement différent. Lisez les fichiers LICENSE du dépôt avant de livrer quoi que ce soit construit avec."
  - q: "Faut-il un modèle d'IA pour utiliser les outils d'inspection ?"
    a: "Non. Le README précise qu'aucune IA n'est nécessaire pour inspecter, et les 320 outils sont chacun une commande CLI et un outil MCP. L'agent de codage n'entre en scène que lorsque vous lui demandez de construire ou d'affiner un projet."
  - q: "Puis-je m'en servir pour cloner le site ou le jeu de quelqu'un d'autre ?"
    a: "L'outil tentera la chose, mais la licence de la cible est une question distincte à laquelle le logiciel ne répond pas. Reconstruire le gameplay d'un jeu ou la mise en page d'un site peut reproduire une expression protégée par le droit d'auteur. Traitez le résultat comme un point de départ et vérifiez les conditions de l'original."
  - q: "Sur quelles plateformes tourne-t-il ?"
    a: "Les badges du README mentionnent macOS, Windows, Linux, FreeBSD et le web. Il est écrit en Rust et le dépôt décrit le moteur comme clean-room."
  - q: "Quelle est sa stabilité aujourd'hui ?"
    a: "Le badge indique alpha précoce. Le dépôt a été créé le 31 octobre 2026 et compte 734 issues ouvertes pour 11 044 forks : attendez-vous à des aspérités et à une évolution rapide."
sources:
  - title: "Craft Anything: understand how any software works, and craft your own"
    url: "https://github.com/storytold/craft-anything"
  - title: "Show HN: I built a Cargo-like build tool for C/C++"
    url: "https://github.com/randerson112/craft"
  - title: "storytold/craft-anything — README"
    url: "https://github.com/storytold/craft-anything#readme"
---

Craft Anything est un moteur open source qui inspecte un site web, une app ou un jeu, puis confie ses constats à un agent de codage chargé d'en construire une nouvelle version. Il est écrit en Rust pur, publié sous Apache-2.0 sur GitHub et étiqueté alpha précoce. Il compte aujourd'hui parce qu'il transforme « recrée ce truc » en une boucle appuyée sur des preuves : étudier, construire, vérifier, affiner.

## Ce que le dépôt est vraiment

Le projet vit sur [storytold/craft-anything](https://github.com/storytold/craft-anything) et se présente comme « un moteur open source clean-room en Rust pur ». Le pitch en une ligne du README : voir comment n'importe quel site, app ou jeu fonctionne, puis laisser l'IA en construire votre version.

Les chiffres de la page du dépôt : 56 647 étoiles, 11 044 forks, 734 issues ouvertes. Le dépôt a été créé le 31 octobre 2026 et son dernier push date du 28 décembre 2026, autrement dit le code bouge chaque jour. Le langage listé est Rust.

Ces chiffres méritent un mot d'interprétation, car ils n'ont pas la forme habituelle. Un compteur d'étoiles à cinq chiffres pour un dépôt vieux de deux mois signale de l'attention, pas de la stabilité. Le nombre de forks est proportionnellement élevé, ce qui veut généralement dire que les gens essaient de le faire tourner plutôt que de le mettre en favori, et le nombre d'issues ouvertes est élevé en valeur absolue mais faible rapporté aux forks. Lus ensemble, ces trois chiffres décrivent un projet que beaucoup de gens ont ouvert et qu'un plus petit nombre a utilisé assez durement pour ouvrir des tickets.

La marque est ArtCraft. Le dépôt renvoie vers getartcraft.com et une communauté Discord, et le README présente ArtCraft comme « une communauté d'artistes de tous horizons ». Ce cadrage compte pour savoir à qui l'outil s'adresse : des gens qui veulent fabriquer des choses, pas seulement des ingénieurs.

Le README est traduit dans une longue liste de langues, dont le japonais, le chinois simplifié et traditionnel, le coréen, l'espagnol, le français, l'italien, le vietnamien, le portugais, le thaï et le turc. Un projet qui livre quatorze traductions dans ses deux premiers mois optimise sa portée, pas un public étroit de développeurs.

Le moteur est décrit comme clean-room, c'est-à-dire que la reconstruction est produite à partir de l'inspection et du comportement, et non à partir d'un code source copié. C'est une affirmation sur la méthode, pas un bouclier juridique, et j'y reviens.

## Comment fonctionne la boucle en quatre étapes

Le README expose quatre étapes, et l'ordre est la partie intéressante. Vous pointez l'outil vers une cible, vous dites ce que vous voulez, puis vous appuyez sur Start.

1. **Étudier.** L'outil inspecte l'original : ses pages à toutes les largeurs, son code, ses fichiers, sa façon de tourner.
2. **Construire.** Un agent de codage construit un nouveau projet dans le langage, le framework ou le moteur nommé dans votre demande, ou dans un choix par défaut raisonnable.
3. **Vérifier.** La build est comparée à l'original et les écarts sont listés.
4. **Prêt.** Vous ouvrez, jouez ou prévisualisez le résultat, ou vous demandez des modifications et l'outil affine.

C'est à la première étape que se concentre l'essentiel de l'ingénierie. Le README annonce 320 outils, chacun à la fois commande CLI et outil MCP, pour que n'importe quel agent puisse piloter le même moteur que l'application. Il indique aussi clairement qu'aucune IA n'est nécessaire pour inspecter.

Cette dernière phrase mérite d'être décortiquée, car c'est l'affirmation la plus forte du README. Une surface d'outils exposée à la fois en commande CLI et en outil MCP signifie que la même capacité est accessible depuis un terminal, depuis un script ou depuis un agent qui parle le protocole. Cela signifie que la couche d'inspection n'est liée à aucun modèle ni à aucun fournisseur en particulier. Cela signifie aussi que vous pouvez auditer ce que le moteur a trouvé avant toute génération, ce qui fait la différence entre un outil sur lequel on peut raisonner et une boîte noire qui rend un dossier.

La troisième étape est ce qui sépare ce projet d'une fenêtre de chat. Le README indique que chaque build est comparée à l'original, et la légende d'une capture décrit un projet de site web où « la vérification liste ce qui ne correspond pas encore et à quel point chaque page se ressemble ». Les pages sont comparées sur trois largeurs d'écran.

Pour les jeux, la vérification utilise l'auto-test du jeu lui-même. Pour les apps, elle utilise les exécutions de l'app. C'est une comparaison comportementale, pas un diff de pixels, et c'est le bon choix pour tout ce qui a un état.

Un exemple concret rend la distinction tangible. Supposez que vous demandiez la reconstruction d'un petit jeu de navigateur. Un diff de pixels signalerait chaque image où un sprite est décalé d'un pixel, et ne dirait rien sur la possibilité réelle de perdre. Une vérification comportementale lance l'auto-test du jeu, si bien que la liste des écarts ressemble davantage à « la courbe de saut est plus courte » ou « le deuxième niveau ne se charge pas » qu'à un mur de rectangles rouges. La même logique vaut pour une app : une exécution atteint l'état attendu ou non, et le rapport peut nommer cet état.

Le README mentionne aussi une carte d'approbation qui demande confirmation avant d'exécuter une commande, et une vue de plan indiquant combien d'étapes sont faites. Ce sont de petites décisions d'interface qui rendent lisible une longue exécution d'agent.

La lisibilité est justement le point. Un agent qui tourne vingt minutes puis vous tend un dossier est difficile à superviser, parce qu'on ne voit pas où il a dérapé. Une carte d'approbation transforme l'exécution en une suite de décisions que vous pouvez accepter ou refuser, et une vue de plan vous dit où en est cette suite. Aucune des deux fonctionnalités n'améliore le résultat en soi. Toutes deux facilitent l'arrêt d'une exécution partie de travers avant qu'elle n'ait passé une heure à aller plus loin.

## À qui cela s'adresse, et à qui non

Le cadrage du README, ce sont les artistes. Peintres, photographes, cinéastes, illustrateurs, designers, animateurs et amateurs sont nommés explicitement, avec « les gens qui ont pris un crayon la semaine dernière ». Le pitch : vous décrivez ce que vous voulez et l'outil fait l'étude.

Ce public existe. Quelqu'un qui veut un petit jeu dans le style de celui qu'il aime, ou un site portfolio qui se comporte comme un site qu'il admire, dispose désormais d'un chemin qui ne commence pas par l'apprentissage d'un framework.

L'outil vise aussi les développeurs qui veulent une longueur d'avance. L'exemple de demande du README est « Recrée le gameplay de ce jeu en Rust », une formulation de développeur. Choisir la stack de sortie est une option de premier ordre.

À qui cela ne s'adresse pas : à quiconque a besoin d'un produit supporté aujourd'hui. Le badge indique alpha précoce, le dépôt compte 734 issues ouvertes, et le dernier push date du jour où j'écris ces lignes. Aucune page d'accueil n'est listée dans les métadonnées du dépôt.

Cela ne s'adresse pas non plus à qui veut une réponse juridique nette. L'outil inspecte une cible et la reconstruit. Le droit de livrer cette reconstruction dépend de la licence de la cible, de ses conditions d'utilisation et de votre juridiction, et rien de tout cela ne figure dans le dépôt.

## La question de la licence est la première à vérifier

Voici la divergence. Les métadonnées du dépôt GitHub indiquent la licence Apache-2.0. Le badge du README annonce « license: MIT / Apache-2.0 ». Ce ne sont pas les mêmes déclarations.

Apache-2.0 est une licence permissive avec une concession explicite de brevets et une clause de représailles en matière de brevets. MIT est plus courte et ne dit rien des brevets. Un double arrangement MIT ou Apache est courant dans les projets Rust, mais il faut les fichiers LICENSE réels pour le confirmer.

Si vous évaluez le projet pour un usage commercial, ouvrez le dépôt et lisez les fichiers de licence plutôt que le badge. Le badge est le rendu d'une chaîne dans le README ; le fichier, lui, est la concession.

La deuxième question de licence porte sur la sortie. Le moteur est clean-room dans sa méthode, mais ce qu'il étudie a sa propre licence. Reconstruire la mise en page d'un site ou le gameplay d'un jeu peut reproduire une expression protégée par le droit d'auteur même si aucun fichier source n'est copié.

Je traiterais la sortie de Craft Anything comme une reprise de chanson : l'interprétation est à vous, la composition peut ne pas l'être. Vérifiez les conditions de la cible avant de publier, et partez du principe qu'une recréation directe d'un produit commercial est une question juridique, pas technique.

## Où ça casse

Un logiciel en alpha casse à des endroits prévisibles, et les affirmations du README pointent vers eux.

- **La comparaison vaut ce que vaut la vérification.** Des pages comparées sur trois largeurs d'écran attrapent les dérives de mise en page. Elles n'attrapent pas un tunnel de paiement cassé, un piège au clavier ou un formulaire qui perd des données.
- **Les auto-tests peuvent être contournés.** Si l'auto-test d'un jeu est mince, une reconstruction peut passer la vérification tout en sonnant faux. Le README ne décrit pas comment l'auto-test est choisi.
- **L'agent peut divaguer.** Un agent de codage à qui l'on demande de recréer un jeu en Rust fera des choix. La carte d'approbation existe parce que certains de ces choix exécutent des commandes, et la vue de plan existe parce que l'exécution est longue.
- **Inspecter n'est pas comprendre.** 320 outils produisent des preuves. Une preuve a encore besoin d'un lecteur, et quand le lecteur est un modèle, les erreurs du modèle deviennent les erreurs de la build.
- **Le nombre d'issues est le signal.** 734 issues ouvertes pour 11 044 forks, cela fait beaucoup de gens qui ouvrent beaucoup de tickets en moins de deux mois.

Rien de tout cela n'est inhabituel pour un projet aussi jeune. Il vaut la peine de le dire à voix haute, parce que le compteur d'étoiles invite à une autre supposition. 56 647 étoiles en huit semaines, c'est de l'attention, pas de la maturité.

Il existe un mode de défaillance plus subtil à l'étape de vérification, et il mérite d'être nommé. Un rapport de comparaison vous dit à quel point chaque page se ressemble, mais pas quelles différences comptent. Une reconstruction qui correspond à l'original sur trois largeurs peut encore se tromper d'une manière que ces largeurs n'échantillonnent pas, et une reconstruction bien notée en similarité peut se tromper d'une manière qui n'apparaît que lorsqu'on essaie de s'en servir. La vérification réduit l'écart entre la cible et la build. Elle ne le comble pas, et elle ne décide pas quel écart restant vous pouvez supporter.

## Que faire de tout cela

Si vous voulez l'essayer cette semaine, voici l'ordre que je suivrais.

1. Lisez les fichiers LICENSE du dépôt avant d'installer quoi que ce soit. Confirmez si la concession est Apache-2.0 seule ou le double arrangement MIT ou Apache que le badge laisse entendre.
2. Choisissez une cible qui vous appartient ou dont la licence autorise clairement les œuvres dérivées. Un site personnel ou un jeu sous MIT constitue un meilleur premier essai qu'un produit commercial.
3. Lancez d'abord les outils d'inspection seuls. Le README indique qu'aucune IA n'est nécessaire pour inspecter, vous pouvez donc voir ce que le moteur trouve avant de dépenser des tokens sur une build.
4. Choisissez le périmètre le plus petit qui teste quand même la boucle. Une page, un écran, une mécanique. L'étape de vérification est plus utile quand la liste des écarts est assez courte pour être lue.
5. Gardez la carte d'approbation activée. Tout ce qui sort des règles devrait vous demander d'abord, et vous voulez voir ce qu'on vous demande.
6. Surveillez le dépôt plutôt que les étoiles. La date du dernier push et le nombre d'issues en disent plus sur la maturité que le compteur.

Si vous êtes mainteneur et envisagez le projet comme dépendance, épinglez un commit. Un dépôt poussé le jour où vous lisez ces lignes n'est pas une cible stable.

## En résumé

Craft Anything est une approche réelle et inhabituellement bien instrumentée d'un problème que la plupart des outils de codage IA ignorent : vérifier la build par rapport à ce à quoi elle est censée ressembler. Les 320 outils d'inspection et la comparaison de pages sur trois largeurs sont les parties qui valent d'être copiées, et elles fonctionnent sans modèle. Le badge de licence et les métadonnées de licence se contredisent, le projet est en alpha précoce, et l'outil n'a aucun avis sur le droit de reconstruire ce vers quoi vous l'avez pointé. Les artistes et les développeurs qui le traitent comme un premier jet rapide, et qui lisent d'abord les fichiers LICENSE, en tireront de la valeur dès maintenant. Tous les autres devraient attendre que le nombre d'issues baisse.
