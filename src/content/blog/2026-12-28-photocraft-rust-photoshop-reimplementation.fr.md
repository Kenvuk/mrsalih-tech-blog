---
title: "PhotoCraft, une réimplémentation précoce de Photoshop en Rust pur, lit déjà les PSD"
description: "PhotoCraft est une reconstruction clean-room de Photoshop en Rust pur sous Apache-2.0. Il ouvre de vrais fichiers PSD, embarque un compositeur GPU et expose chaque action en commande, mais reste en..."
pubDate: 2026-12-28
category: Open Source
tags: ["Open Source", "Rust", "Image Editing", "PSD", "Apache-2.0"]
heroImage: /images/articles/photocraft-rust-photoshop-reimplementation.jpg
heroAlt: "Plans translucides empilés éclairés de néon abstrait, évoquant des calques d'image sur fond violet sombre"
author: "Salih Howto"
generator: n8n
lang: "fr"
translationKey: "2026-12-28-photocraft-rust-photoshop-reimplementation"
tldr:
  - "PhotoCraft est une réimplémentation clean-room de Photoshop entièrement écrite en Rust, sous licence Apache-2.0 et hébergée sur github.com/storytold/photocraft."
  - "Il cible les vrais fichiers PSD et affirme qu'une réenregistrement conserve le rendu de 307 des 309 fichiers de test de psd-tools."
  - "Son compositeur tourne sur wgpu (Metal, Vulkan, DX12, WebGPU), et chaque action de l'interface est aussi une commande accessible depuis une CLI, un canal JSON ou un serveur MCP."
  - "Le projet se qualifie lui-même d'alpha précoce et compte environ 9 260 tickets ouverts pour 86 331 étoiles : à considérer comme un prototype prometteur."
  - "Il s'adresse à ceux qui veulent un éditeur natif, hors ligne et scriptable, et qui acceptent des aspérités."
faq:
  - q: "PhotoCraft remplace-t-il vraiment Photoshop ?"
    a: "Pas encore. Le README le décrit comme une réimplémentation clean-room de Photoshop en alpha précoce, et le projet compte environ 9 260 tickets ouverts. Il couvre les calques, masques, calques de réglage, styles de calque, texte, vecteurs et pinceaux, mais les mainteneurs eux-mêmes signalent le statut d'alpha précoce."
  - q: "Sous quelle licence est publié PhotoCraft ?"
    a: "Les métadonnées du dépôt indiquent Apache-2.0, tandis que le badge du README affiche MIT OR Apache-2.0. Il s'agit d'une double licence : vérifiez quelles conditions s'appliquent aux fichiers que vous utilisez avant de distribuer quoi que ce soit qui en dérive."
  - q: "PhotoCraft peut-il ouvrir des fichiers PSD de Photoshop ?"
    a: "Oui, c'est l'un de ses principaux arguments. Le README indique qu'un réenregistrement conserve le rendu de 307 des 309 fichiers de test de psd-tools, une affirmation concrète et vérifiable plutôt qu'un argument marketing."
  - q: "PhotoCraft fonctionne-t-il hors ligne ?"
    a: "Oui. C'est une application native écrite en Rust avec un compositeur GPU sur wgpu, et le README la décrit comme open source, hors ligne et à vous. L'application principale n'embarque ni coque Electron ni vue web."
  - q: "Que signifie agent-ready pour un éditeur d'images ?"
    a: "Chaque action de l'interface est aussi une commande : le même moteur peut donc être piloté depuis l'interface, une CLI, un canal de contrôle JSON ou un serveur MCP. On peut ainsi scripter des retouches ou laisser un agent IA opérer l'éditeur sans scraping d'écran."
  - q: "Sur quelles plateformes tourne PhotoCraft ?"
    a: "Les badges du README listent macOS, Windows, Linux, FreeBSD et le Web. Le compositeur cible Metal, Vulkan, DX12 et WebGPU via wgpu : la liste des plateformes découle donc du backend graphique plutôt que de ports séparés."
sources:
  - title: "storytold/photocraft on GitHub"
    url: "https://github.com/storytold/photocraft"
  - title: "PhotoCraft on getartcraft.com"
    url: "https://getartcraft.com/apps/photocraft"
  - title: "ArtCraft"
    url: "https://getartcraft.com/"
  - title: "LayerShop on GitHub"
    url: "https://github.com/SlavomirDurej/layershop"
  - title: "PhotoCraft Online"
    url: "https://photocraftonline.org/"
---

PhotoCraft est une réimplémentation clean-room d'Adobe Photoshop entièrement écrite en Rust, publiée sous Apache-2.0 sur [storytold/photocraft](https://github.com/storytold/photocraft). Il compte aujourd'hui parce qu'il s'agit de l'une des rares tentatives sérieuses de reconstruire un éditeur d'images professionnel natif, hors ligne et scriptable, et parce que son affirmation de compatibilité PSD est assez précise pour être vérifiée. Le revers est tout aussi précis : le projet se qualifie d'alpha précoce et compte environ 9 260 tickets ouverts pour 86 331 étoiles.

## Ce qu'est réellement PhotoCraft

PhotoCraft se décrit dans son README comme une réimplémentation clean-room open source d'Adobe Photoshop, reconstruite en Rust pur. Le terme clean-room compte. Il signifie que le code a été écrit de zéro à partir du comportement observé, et non porté depuis les sources d'Adobe, seule manière défendable de bâtir un éditeur compatible sans toucher à du code propriétaire.

Le dépôt a été créé le 30 septembre 2026 et son dernier push date du 28 décembre 2026 : le projet a donc environ trois mois. En si peu de temps, il a accumulé 86 331 étoiles et 14 880 forks, des chiffres qui en disent plus sur l'appétit pour une alternative à Photoshop que sur la maturité du code.

La liste des fonctionnalités n'est pas mince. Calques, masques, calques de réglage, styles de calque, texte, vecteurs, pinceaux et vrais fichiers PSD sont tous annoncés comme fonctionnels. Le README compte 19 calques de réglage, dont Courbes avec édition par canal, Niveaux avec histogramme en direct, Noir et blanc, Mélangeur de couches, Mappage de dégradé, Filtre photo, Couleur sélective et Recherche de couleur pour les fichiers .cube, .3dl et .look.

Il vaut la peine de s'arrêter sur ce que cette liste implique. Les calques de réglage sont la partie de Photoshop que la plupart des clones évitent, car ils exigent un modèle de document capable de porter des opérations non destructives comme objets de premier ordre plutôt que de cuire les pixels. En prendre en charge 19, y compris la famille des tables de correspondance sur laquelle reposent les étalonneurs, signifie que le modèle de document sous-jacent fait un vrai travail au lieu d'approximer une pile de calques.

Il existe une page d'accueil sur [getartcraft.com/apps/photocraft](https://getartcraft.com/apps/photocraft), et le projet s'inscrit dans une entité plus large nommée ArtCraft, que le README décrit comme une communauté d'artistes couvrant le numérique, la génération, la musique et le jeu. L'icône de l'application est un renard à neuf queues gravé sur une tuile bleue, et l'identifiant du paquet est ai.storyteller.photocraft.

Le cadrage honnête est celui-ci : PhotoCraft est un prototype fonctionnel d'une très grande idée, publié tôt et en public. Le badge de statut du README indique lui-même alpha précoce, et le nombre de tickets le confirme.

## Comment le moteur est assemblé

La décision de conception centrale est que PhotoCraft est 100 % Rust, sans Electron ni vue web embarquée. Le README est direct : un compositeur GPU sur wgpu, des tuiles copy-on-write, des filtres multithread, et aucune attente.

wgpu est la couche d'abstraction qui permet à un même compositeur de cibler Metal sur macOS, Vulkan sur Linux et FreeBSD, DX12 sur Windows et WebGPU dans le navigateur. Ce choix unique explique la liste de badges macOS, Windows, Linux, FreeBSD et Web : les plateformes suivent le backend graphique au lieu d'exister comme des bases de code séparées.

Les tuiles copy-on-write sont le mécanisme derrière l'édition en direct. Quand vous empilez un réglage Courbes au-dessus d'un calque, le moteur ne réécrit pas les pixels d'origine. Il suit de nouvelles versions de tuiles, ce qui explique pourquoi le README peut affirmer que vos pixels d'origine ne changent jamais, au sens littéral.

La conséquence pratique mérite d'être explicitée. Comme les retouches produisent de nouvelles versions de tuiles plutôt que de muter la base, un réglage peut être activé, réordonné ou supprimé sans passe destructive sur l'image, et le coût d'une modification dépend des tuiles réellement touchées plutôt que de la taille du canevas. C'est le même raisonnement qui rend la liste des calques de réglage non destructifs crédible plutôt qu'aspirationnelle.

Les filtres multithread comptent plus qu'ils n'en ont l'air. Les filtres d'image sont massivement parallèles, et les répartir sur plusieurs cœurs fait la différence entre un curseur qui répond et un curseur qui saccade. Associés à un compositeur GPU, c'est l'architecture qu'un éditeur moderne devrait avoir.

La partie la plus inhabituelle est la couche de commandes. Chaque action est une commande, si bien que le même moteur peut être piloté depuis l'interface, une CLI, un canal de contrôle JSON ou un serveur MCP. Les captures d'écran du README ont été rendues hors écran via ce canal de contrôle, ce qui prouve joliment que l'interface et le chemin d'automatisation partagent un seul chemin de code.

Ce dernier point mérite d'être souligné, car c'est là que la plupart des promesses d'automatisation s'effondrent. Quand le chemin de script est une implémentation séparée, il dérive de l'interactif et produit discrètement des résultats différents. Ici, l'affirmation est structurelle : la même commande s'exécute qu'un humain ait cliqué dans un menu ou qu'un script ait envoyé du JSON, si bien qu'un traitement par lot et une retouche manuelle devraient concorder. Cela signifie aussi que le serveur MCP n'est pas un greffon rapporté mais un mince adaptateur au-dessus de la surface de commandes existante, seule version d'un éditeur agent-ready qui a des chances de rester synchronisée.

## La prise en charge PSD et l'affirmation des 307 sur 309

Le chiffre le plus concret du README est celui-ci : un réenregistrement conserve le rendu de 307 des 309 fichiers de test de psd-tools. C'est un vrai banc d'essai sur un corpus public, pas une vague promesse de compatibilité.

Cela indique aussi ce qui reste cassé. Deux fichiers sur 309 ne font pas l'aller-retour proprement. Pour un projet aussi jeune, c'est un bon résultat, mais ce n'est pas la même chose qu'une fidélité garantie sur les documents en calques qu'un designer en activité a accumulés pendant dix ans.

L'aller-retour est le bon test à surveiller. N'importe qui peut ouvrir un PSD et l'aplatir. Le plus dur est de lire calques, masques, calques de réglage et styles de calque, de vous laisser les modifier, puis de les réécrire pour que le fichier s'affiche toujours correctement dans Photoshop.

Une bonne façon de lire ce chiffre est de le prendre comme un taux plutôt qu'un verdict. Environ 99 % d'un corpus public survit à un cycle d'enregistrement, ce qui suggère que le parseur et l'écrivain gèrent bien les cas courants et que les échecs se concentrent probablement sur des cas limites. Mais un corpus de test n'est pas une charge de travail. C'est un ensemble de fichiers choisis par d'autres, et vos documents portent toutes les combinaisons inhabituelles de modes de fusion, de masques et de styles que vous avez accumulées.

Si votre flux de travail dépend du renvoi de fichiers à des collègues sur les outils d'Adobe, testez vos propres documents avant de vous engager. Le chiffre de 307 est encourageant, mais vos fichiers ne sont pas dans ce corpus.

## Pour qui c'est fait, et qui doit attendre

Le public le plus clair est celui des développeurs et des artistes techniques qui veulent un éditeur natif, hors ligne et scriptable. La couche de commandes, le canal de contrôle JSON et le serveur MCP visent précisément ceux qui préfèrent écrire un script plutôt que cliquer dans un menu.

Un deuxième public est quiconque a besoin des réflexes de Photoshop sans les licences d'Adobe. Le README indique que menus, raccourcis, panneaux et outils sont là où vos mains les attendent, de Command-J à Shift-Command-D. Si vous connaissez Photoshop, vous connaissez déjà PhotoCraft.

Un troisième groupe est celui des personnes attachées au fonctionnement hors ligne et à la propriété locale de leurs fichiers. Une application Rust native sans vue web est une autre proposition qu'un éditeur dans le navigateur, et le README s'appuie délibérément sur cette distinction.

Qui doit attendre ? Toute personne dans une chaîne de production avec des échéances. Alpha précoce signifie plantages, fonctionnalités manquantes et changements de comportement entre deux push. Le nombre d'environ 9 260 tickets n'est pas une erreur d'arrondi.

Les photographes qui font de simples corrections colorimétriques pourraient aussi trouver la courbe d'apprentissage plus raide que nécessaire. PhotoCraft est construit autour du modèle de calques et de réglages de Photoshop, puissant mais pas le chemin le plus simple pour un recadrage rapide et un coup de luminosité.

Il existe un quatrième groupe à nommer : ceux qui sont déjà à l'aise avec un flux de travail orienté script et qui traitent l'éditeur comme un composant plutôt qu'une destination. Pour eux, la couche de commandes est le produit, et l'interface un terrain de débogage. C'est un public plus étroit que ne le suggère le nombre d'étoiles, mais c'est celui pour lequel l'architecture est réellement optimisée.

## Où ça casse et quels sont les compromis

Le risque évident est la maturité. Un dépôt créé fin septembre 2026 et toujours étiqueté alpha précoce en décembre évolue vite, et un logiciel qui évolue vite casse. Attendez-vous à des régressions, des boîtes de dialogue incomplètes et des fonctionnalités qui existent mais se comportent mal.

La file de tickets est le deuxième risque. Avec environ 9 260 tickets ouverts, le tri est un vrai problème. Certains seront des doublons, d'autres des demandes de fonctionnalités, d'autres de vrais bugs. Les trier est un travail que les mainteneurs n'ont pas terminé.

La licence demande une lecture attentive. Les métadonnées du dépôt indiquent Apache-2.0, tandis que le badge du README affiche MIT OR Apache-2.0. La double licence est courante dans les projets Rust et généralement permissive, mais si vous prévoyez de redistribuer PhotoCraft dans un produit, vérifiez quelles conditions s'appliquent aux fichiers précis que vous utilisez.

Il y a aussi un problème de nom dans l'écosystème au sens large. Les résultats de recherche pour PhotoCraft font remonter des projets sans rapport, dont une application iOS appelée PhotoCraft AI Photo Editor sur l'[App Store](https://apps.apple.com/us/app/photocraft-ai-photo-editor/id6756682393), un éditeur dans le navigateur sur [photocraftonline.org](https://photocraftonline.org/), et un projet proche de ComfyUI nommé [LayerShop](https://github.com/SlavomirDurej/layershop). Aucun d'eux n'est ce dépôt. Vérifiez l'URL avant de télécharger quoi que ce soit.

Un compromis de plus : la réimplémentation clean-room signifie que la compatibilité est poursuivie par l'observation, pas par la spécification. Quand Adobe change le comportement du PSD, PhotoCraft doit rattraper par les tests, et ce décalage est structurel.

Ce décalage structurel a un second tranchant. Comme la surface de compatibilité est définie par ce qui a été observé et testé, le projet ne peut pas promettre à l'avance qu'une fonctionnalité donnée du format est prise en charge. Il ne peut que rapporter ce que son corpus dit aujourd'hui. Pour l'utilisateur, cela signifie que la compatibilité est toujours un instantané, et que cet instantané ne vaut que ce que vaut la prochaine version.

## Que faire de tout cela

Si vous voulez évaluer PhotoCraft cette semaine, voici une séquence concrète.

1. Clonez ou téléchargez depuis [le dépôt](https://github.com/storytold/photocraft) et compilez-le vous-même, pour savoir exactement quel commit vous exécutez.
2. Ouvrez trois de vos propres fichiers PSD, pas le corpus de test, et réenregistrez chacun. Puis ouvrez le fichier réenregistré dans Photoshop ou un autre outil et comparez les rendus.
3. Essayez une vraie tâche de bout en bout : un réglage Courbes masqué sur une photo, enregistré en PSD, rouvert et vérifié.
4. Pilotez la même tâche via la CLI ou le canal de contrôle JSON. Si le chemin d'automatisation fonctionne, l'affirmation agent-ready est réelle pour votre cas d'usage.
5. Lisez les fichiers de licence du dépôt et confirmez si Apache-2.0 ou la double licence MIT-or-Apache s'applique à ce que vous prévoyez de distribuer.
6. Parcourez les tickets ouverts pour votre plateforme et vos types de fichiers avant de signaler un bug, car quelqu'un l'a probablement déjà fait.

Si vous êtes développeur et avez du temps à consacrer, le travail le plus utile est probablement le tri et les tests de compatibilité PSD, pas les nouvelles fonctionnalités. Les deux fichiers en échec sur 309 sont une cible concrète.

Une remarque sur l'étape deux : comparez les rendus plutôt que de vous fier à l'absence de boîte d'erreur. Un fichier peut s'ouvrir et s'enregistrer sans se plaindre tout en perdant un mode de fusion ou un masque qui ne se voit qu'en regardant le résultat. Le but de l'exercice est de trouver cette différence selon vos propres critères, avant qu'une échéance ne la trouve pour vous.

## En résumé

PhotoCraft est un morceau d'ingénierie réellement intéressant : un éditeur d'images hors ligne, en Rust pur, composé sur GPU, qui lit de vrais fichiers PSD et expose chaque action comme une commande. Le résultat d'aller-retour de 307 sur 309 est le genre d'affirmation qui mérite attention, et l'architecture wgpu est la bonne fondation. Mais c'est un alpha précoce, avec environ 9 260 tickets ouverts et un badge de licence qui ne correspond pas tout à fait aux métadonnées du dépôt. Essayez-le sur vos propres fichiers avant de lui confier votre travail, et traitez-le comme un prototype prometteur plutôt qu'un remplaçant abouti.
