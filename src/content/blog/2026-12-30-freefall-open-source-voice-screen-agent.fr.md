---
title: "Freefall, un agent vocal pour votre bureau qui fonctionne avec n'importe quel modèle"
description: "Freefall est un agent vocal et d'écran sous licence MIT pour macOS, avec Windows et Linux en aperçu. Il diffuse votre écran et votre voix, agit pendant que vous parlez et fonctionne avec n'importe..."
pubDate: 2026-12-30
category: Open Source
tags: ["Open Source", "AI Agents", "macOS", "Voice Control", "MIT Licence"]
heroImage: /images/articles/freefall-open-source-voice-screen-agent.jpg
heroAlt: "Un écran d'ordinateur en papier découpé, un micro à côté et une flèche en boucle qui se transforme en curseur cliquant"
author: "Mr Salih"
generator: n8n
lang: "fr"
translationKey: "2026-12-30-freefall-open-source-voice-screen-agent"
tldr:
  - "Freefall est un agent vocal et d'écran sous licence MIT pour macOS 14+ sur Apple silicon, avec des versions Windows et Linux en aperçu."
  - "Il diffuse votre écran et votre voix vers le modèle de votre choix, y compris OpenAI, Anthropic, Gemini, OpenRouter ou un modèle local."
  - "Un modèle de décision rapide gère les jugements immédiats pendant qu'un modèle plus grand planifie, ce qui lui permet d'agir avant que vous ayez fini de parler."
  - "Le projet a deux semaines et compte déjà 47 564 étoiles, 7 771 forks et 1 914 issues ouvertes, ce qui représente beaucoup de surface à maintenir."
  - "Le README met en garde contre les sites et dépôts qui imitent le projet, et demande de vérifier les téléchargements avec les fichiers SHA256SUMS et SBOM de la release."
faq:
  - q: "Qu'est-ce que Freefall ?"
    a: "Freefall est un agent vocal et d'écran open source pour le bureau. Vous formulez une demande à voix haute, il lit votre écran et clique ou tape pour l'exécuter. Le code est sur GitHub sous licence MIT, et le projet se présente comme une alternative à OpenAI Skydive."
  - q: "Quels systèmes d'exploitation Freefall prend-il en charge ?"
    a: "La version 0.6.0 est disponible pour macOS, Windows et Linux. macOS 14 ou plus récent sur Apple silicon est la configuration Mac prise en charge, et les Mac Intel ne le sont pas. Windows et Linux sont étiquetés comme des versions d'aperçu, et le MSI Windows n'est pas encore signé."
  - q: "Faut-il une clé API pour utiliser Freefall ?"
    a: "Non. La fenêtre de configuration permet de choisir un modèle et d'y coller sa clé, ou de sélectionner le mode Démo, qui n'exige aucune clé. Vous pouvez le pointer vers OpenAI, Anthropic, Google Gemini, OpenRouter ou un modèle tournant sur votre propre machine."
  - q: "Comment arrêter Freefall s'il commence à faire n'importe quoi ?"
    a: "Appuyez deux fois sur Échap. Le README indique que cela l'arrête à tout moment. L'application vit dans la barre des menus, et vous pouvez aussi l'ouvrir depuis Applications ou Spotlight si l'icône est masquée par une barre des menus pleine ou par l'encoche de la caméra."
  - q: "Freefall est-il sûr à installer ?"
    a: "Les mainteneurs indiquent que les seuls téléchargements officiels sont les fichiers de release sur GitHub, l'installateur en une ligne du site GitHub Pages du projet et freefall.run. Chaque fichier de release est construit en CI et livré avec SHA256SUMS et un SBOM, et le README demande de vérifier chaque téléchargement par rapport à eux."
  - q: "Sous quelle licence est publié Freefall ?"
    a: "MIT. Vous pouvez donc utiliser, copier, modifier et redistribuer le code, y compris dans des produits commerciaux, tant que vous conservez la mention de copyright et le texte de la licence. La licence couvre le code, pas les modèles auxquels vous le connectez."
sources:
  - title: "walidboulanouar/freefall on GitHub"
    url: "https://github.com/walidboulanouar/freefall"
  - title: "Freefall releases"
    url: "https://github.com/walidboulanouar/freefall/releases"
  - title: "Freefall issues"
    url: "https://github.com/walidboulanouar/freefall/issues"
  - title: "Freefall website"
    url: "https://freefall.run"
---

Freefall est un agent vocal et d'écran open source pour le bureau, publié sous licence MIT sur [walidboulanouar/freefall](https://github.com/walidboulanouar/freefall). Vous formulez une demande à voix haute, il surveille votre écran et clique ou tape pour l'exécuter. Le sujet compte aujourd'hui parce que le projet est passé de sa création le 15 décembre 2026 à 47 564 étoiles et à la version 0.6.0 le 30 décembre, et parce qu'il fait le même travail qu'un produit hébergé tout en vous laissant choisir le modèle.

## Ce qu'est réellement Freefall

Freefall est une application de bureau qui vit dans votre barre des menus et attend un raccourci. Le raccourci vocal par défaut est Control+Space, et vous pouvez le maintenir dans n'importe quelle application pour dire ce que vous voulez. L'exemple du README est « open Calculator ».

L'application est écrite en Python, avec Swift et SwiftUI pour la coque Mac. Les topics du dépôt listent MCP, computer-use, desktop-agent et screen-agent aux côtés de macOS, Windows et Linux. La page d'accueil est [freefall.run](https://freefall.run).

La version 0.6.0 est disponible pour les trois plateformes. Sur Mac, elle exige macOS 14 ou plus récent sur Apple silicon, et les Mac Intel ne sont pas pris en charge. Le MSI Windows n'est pas encore signé, et l'AppImage Linux est étiquetée aperçu.

Le projet se positionne comme « la première alternative open source à OpenAI Skydive », et son slogan est « Talk, it clicks. » Ce cadrage indique à quoi il s'oppose : un agent hébergé qui regarde votre écran et agit dessus.

Ce qui le distingue d'un simple assistant vocal, c'est l'écran. Freefall lit ce qui s'affiche sur votre écran, si bien qu'une demande comme « clique sur le deuxième e-mail » a quelque chose à désigner. Un assistant uniquement vocal vous obligerait à décrire la mise en page vous-même.

Cette différence change le type de demande que vous pouvez formuler. Avec un outil uniquement vocal, vous devez traduire en mots ce que vous voyez : le troisième élément de la liste, le bouton à côté du champ de recherche, le champ sous l'adresse. Avec Freefall, vous pouvez désigner l'écran avec votre phrase au lieu de le décrire, parce que l'écran fait déjà partie de l'entrée. Le coût, c'est que cette même capacité fait de l'accès à l'écran le compromis central de cet article.

## Comment cela fonctionne en pratique

Le README décrit un pipeline plutôt qu'un appel unique à un modèle. Freefall diffuse votre écran et votre voix, commence à agir pendant que vous parlez encore, et confie les jugements rapides à un modèle de décision rapide pour que le grand modèle ne fasse que planifier.

Cette séparation compte pour la latence. Un grand modèle est bon pour planifier une tâche en plusieurs étapes et lent pour décider si un bouton se trouve là où vous le pensez. Un petit modèle peut répondre à la seconde question à temps pour être utile.

Vous choisissez le modèle. Le README liste OpenAI, Anthropic, Google Gemini, OpenRouter et un modèle tournant sur votre propre machine. La fenêtre de premier lancement vous demande d'en choisir un et d'y coller une clé, ou de choisir le mode Démo, qui n'exige aucune clé.

L'installation est une fenêtre guidée. Vous acceptez ce qui est envoyé et à qui, puis vous activez les autorisations demandées par l'application. Ce sont ces autorisations qui lui permettent de cliquer et de taper à votre place.

Sur Mac, l'installation tient en une ligne dans le Terminal : `curl -fsSL https://walidboulanouar.github.io/freefall/install.sh | sh`. Le script vérifie le SHA-256 avant d'installer quoi que ce soit et n'utilise pas sudo. Il existe aussi un DMG sur la page des releases, et Homebrew n'est pas encore publié.

Depuis les sources, il faut les Command Line Tools et Python 3.11 ou plus récent. C'est un seuil bas pour un projet qui livre une application Mac à l'allure signée, et cela signifie que vous pouvez lire le code avant de l'exécuter.

Lire le code avant de l'exécuter vaut plus qu'il n'y paraît ici. L'application prend en entrée l'écran et la voix, puis agit à votre place, si bien que les questions intéressantes ne portent pas seulement sur les fonctionnalités mais sur ce qui quitte votre machine et où cela va. Le code source Python et l'écran de consentement répondent à ces questions d'une manière qu'un binaire fermé ne permet pas. Si vous évaluez Freefall pour une équipe, la démarche pratique consiste à le cloner, à lire le pipeline et à décider si l'écran de consentement correspond à ce que le code envoie réellement.

## À qui cela s'adresse, et qui doit attendre

Freefall convient à ceux qui paient déjà pour un modèle et veulent un agent qui l'utilise. Si vous avez une clé OpenAI ou Anthropic, ou si vous faites tourner un modèle local, l'application n'ajoute pas un second abonnement.

Il convient aussi à ceux qui se soucient de l'endroit où va leur écran. Le README vous fait accepter pendant la configuration ce qui est envoyé et à qui, ce qui est plus explicite que la plupart des agents de bureau. Si vous le pointez vers un modèle local, le flux d'écran reste sur votre machine.

Les développeurs forment un second public. La licence MIT et le code Python rendent raisonnable de le lire, de le forker ou de l'intégrer. Les topics listent MCP, ce qui suggère que le projet compte se brancher sur des serveurs d'outils plutôt que de coder en dur chaque action.

MCP est l'élément à surveiller si vous voulez l'étendre. Une interface de serveurs d'outils signifie que la portée de l'agent peut grandir en ajoutant des serveurs plutôt qu'en modifiant l'application, ce qui permet à un petit projet de couvrir beaucoup de flux de travail sans écrire chaque intégration lui-même. Cela signifie aussi que l'ensemble de ce que l'agent peut faire n'est pas figé par la version que vous avez installée.

Ceux qui doivent attendre sont les utilisateurs de Mac Intel, car ils ne sont pas pris en charge. Sous Windows, sachez que le MSI n'est pas signé, ce qui déclenchera un avertissement. Les utilisateurs de Linux reçoivent une AppImage étiquetée aperçu, alors attendez-vous à des aspérités.

Un quatrième groupe doit attendre : quiconque a besoin d'un agent testé pendant des mois sur son propre flux de travail. Ce dépôt a quinze jours. Le nombre d'issues ci-dessous explique pourquoi cela compte.

## Les compromis que vous acceptez

L'accès à l'écran est le principal. Un agent qui lit votre affichage voit vos e-mails, votre onglet bancaire et vos messages privés. Freefall demande la permission, mais une permission est un interrupteur, pas une garantie sur ce que le fournisseur du modèle fait du flux.

Agir pendant que vous parlez est rapide et légèrement troublant. Le README vous indique d'appuyer deux fois sur Échap pour l'arrêter à tout moment, ce qui est une commande utile, mais vous regardez tout de même un agent cliquer avant que votre phrase soit terminée.

Le choix du modèle joue dans les deux sens. Un modèle local garde les données sur votre machine et est généralement plus faible en planification. Un modèle de pointe planifie mieux et voit votre écran. Vous échangez de la confidentialité contre de la capacité, et l'application ne tranche pas à votre place.

Le suivi des issues est le troisième compromis. Au moment d'écrire ces lignes, le dépôt affiche 1 914 issues ouvertes pour 47 564 étoiles et 7 771 forks. Ce ratio est normal pour un projet qui a grandi en deux semaines, et il signifie aussi que les mainteneurs sont à la traîne.

Enfin, le nom est encombré. Le README cite freefall.site, freefall.sh, freefallcheck.com et un dépôt qui imite le projet comme n'étant pas les leurs, et indique de ne pas télécharger depuis ces sources. Cet avertissement existe parce que des gens ont été induits en erreur.

Pris ensemble, ces compromis pointent vers une habitude. Décidez avant d'installer ce que vous êtes prêt à laisser l'agent voir, et choisissez le modèle en fonction de cette décision plutôt qu'après. Un modèle local pour le travail privé et un modèle hébergé pour le travail à forte planification est une répartition raisonnable, et l'application vous permet de la faire.

## Licence, téléchargements et le problème des imitations

Freefall est sous licence MIT. Vous pouvez l'utiliser commercialement, le modifier et le redistribuer, à condition de conserver la mention de copyright et le texte de la licence. La licence couvre le code, pas les modèles ni les API auxquels vous le connectez.

Les téléchargements sont la partie à ne pas rater. Le README indique que les seules sources officielles sont les fichiers de release sur [la page des releases](https://github.com/walidboulanouar/freefall/releases), l'installateur en une ligne du site GitHub Pages du projet et freefall.run.

Chaque fichier de release est construit en CI et livré avec `SHA256SUMS` et un SBOM. Le README demande de vérifier chaque téléchargement par rapport aux sommes de contrôle avant d'installer. C'est une étape courte, et c'est la différence entre exécuter le projet et exécuter la copie de quelqu'un d'autre.

Si vous trouvez un dépôt ou un site qui utilise le nom Freefall sans figurer sur cette liste, le README demande de le signaler dans [une issue](https://github.com/walidboulanouar/freefall/issues).

La question de licence que les gens posent vraiment concerne le modèle. La licence MIT ne vous accorde aucun droit sur les modèles d'OpenAI ou d'Anthropic. Ceux-ci sont régis par votre propre compte et leurs conditions, et Freefall n'est qu'un client.

## Ce que les chiffres disent du projet

Le dépôt a été créé le 15 décembre 2026 et son dernier push date du 30 décembre 2026. Dans cet intervalle, il a atteint 47 564 étoiles et 7 771 forks, avec 1 914 issues ouvertes.

Les étoiles sont un signal d'attention, pas de qualité. Un projet qui gagne autant d'attention en deux semaines attire les utilisateurs plus vite qu'il n'attire les mainteneurs, et le nombre d'issues ouvertes en est le résultat visible.

Le nombre de forks est élevé par rapport aux étoiles, ce qui signifie généralement que des gens essaient de modifier le code, pas seulement de le mettre en favori. Certains de ces forks seront des expérimentations, d'autres des correctifs qui n'arriveront jamais en amont.

Le rythme des releases est rapide. La version 0.6.0 est arrivée le 30 décembre, le jour même du dernier push. Des releases rapides sont bonnes pour les correctifs et difficiles pour quiconque a besoin d'une cible stable.

Rien de tout cela n'est une raison d'éviter le projet. C'est une raison de lire le suivi des issues avant de compter dessus pour un travail que vous ne pouvez pas refaire.

## Que faire concrètement

Si vous voulez essayer Freefall cette semaine, voici une courte séquence.

1. Installez depuis la page officielle des releases ou l'installateur en une ligne, puis vérifiez le téléchargement par rapport au `SHA256SUMS` de la release avant de l'ouvrir.
2. Commencez en mode Démo, qui n'exige aucune clé, et demandez-lui quelque chose d'inoffensif comme ouvrir Calculator. Regardez à quel point il commence tôt à cliquer.
3. Activez les autorisations d'écran et de voix seulement après avoir lu l'écran de consentement sur ce qui est envoyé et à qui.
4. Apprenez la commande d'arrêt. Appuyer deux fois sur Échap interrompt l'agent, et vous devriez l'essayer une fois exprès.
5. Si vous utilisez un modèle local, pointez d'abord Freefall vers lui et comparez la qualité de planification avec un modèle hébergé avant de décider.
6. Gardez un œil sur le suivi des issues pour ce que vous rencontrez. Avec 1 914 issues ouvertes, signaler un bug est plus utile qu'un contournement silencieux.

Si vous êtes sur un Mac Intel, ne l'installez pas. Le README indique que les Mac Intel ne sont pas pris en charge, et il n'y a aucun intérêt à lutter contre cela.

Si vous êtes sous Windows, attendez-vous à l'avertissement du MSI non signé. Si vous êtes sous Linux, traitez l'AppImage comme un aperçu et gardez une installation fonctionnelle pour y revenir.

## En résumé

Freefall est un véritable agent de bureau sous licence MIT qui fait ce que font les alternatives hébergées, et il vous laisse choisir le modèle, ce qui est la partie qui compte. Il a aussi quinze jours, 1 914 issues ouvertes et un README obligé de mettre en garde contre les téléchargements qui imitent le projet. Si vous payez déjà pour un modèle et voulez voir ce que donnent les agents d'écran, installez-le, vérifiez la somme de contrôle et commencez en mode Démo. Si vous avez besoin de quelque chose qui tourne sans surveillance sur une machine de travail, attendez que le nombre d'issues baisse.
