---
title: "Logiciels local-first : des applis qui marchent hors ligne et se synchronisent plus tard"
description: "Les applis local-first gardent vos données sur votre appareil et se synchronisent quand elles peuvent. Les CRDT le permettent, mais conflits, stockage et confiance fragilisent la promesse."
pubDate: 2026-12-29
category: Technology
tags: ["Local-First", "CRDT", "Offline Apps", "Data Ownership", "Sync"]
heroImage: /images/articles/local-first-software-offline-sync-crdt.jpg
heroAlt: "Illustration en papier découpé d'un ordinateur portable et d'un téléphone reliés par une boucle de synchronisation en "
author: "Mr Salih"
generator: n8n
lang: "fr"
translationKey: "2026-12-29-local-first-software-offline-sync-crdt"
tldr:
  - "Un logiciel local-first conserve la copie de travail de vos données sur votre appareil et synchronise les modifications plus tard, si bien que l'appli fonctionne sans réseau."
  - "Les types de données répliquées sans conflit (CRDT) permettent aux réplicas de fusionner les modifications sans qu'un serveur central désigne un vainqueur."
  - "L'idée a été exposée dans un essai d'Ink and Switch de 2019, qui plaidait pour que les utilisateurs possèdent leurs données malgré le cloud."
  - "Les CRDT résolvent les conflits de fusion, mais pas le contrôle d'accès, la croissance du stockage ni le problème de confiance lié à l'exploitant du serveur de synchronisation."
  - "Pour les petites équipes et les outils personnels, le modèle convient bien ; pour les systèmes réglementés ou à grande échelle, il ajoute un coût opérationnel réel."
faq:
  - q: "Que signifie logiciel local-first ?"
    a: "Cela signifie que la copie principale de vos données vit sur votre propre appareil et que l'appli reste pleinement utilisable sans connexion réseau. Une couche de synchronisation réconcilie ensuite vos modifications avec d'autres appareils ou collaborateurs. Le terme a été popularisé par un essai d'Ink and Switch publié en 2019."
  - q: "Qu'est-ce qu'un CRDT, en termes simples ?"
    a: "Un type de données répliquées sans conflit est une structure de données conçue pour que les copies présentes sur différentes machines puissent être modifiées indépendamment puis fusionnées automatiquement, chaque copie aboutissant au même état. La règle de fusion est intégrée à la structure de données elle-même, si bien qu'aucun serveur central n'a à désigner un vainqueur."
  - q: "Les applis local-first sont-elles identiques aux applis hors ligne ?"
    a: "Non. Une appli hors ligne fonctionne sans réseau mais peut ne pas se synchroniser du tout, ou se synchroniser en écrasant les données. Le local-first ajoute la synchronisation multi-appareils et multi-utilisateurs par-dessus le fonctionnement hors ligne, et c'est là que réside la difficulté."
  - q: "Où le local-first montre-t-il ses limites ?"
    a: "Le contrôle d'accès est le point le plus délicat : une fois les données sur un appareil, révoquer l'accès de quelqu'un est difficile. Le stockage croît aussi, car les CRDT conservent l'historique des modifications, et il faut bien que quelqu'un exploite et paie le serveur de synchronisation. La résolution des conflits peut également produire des fusions surprenantes dans les textes et les listes."
  - q: "Faut-il un serveur pour un logiciel local-first ?"
    a: "En général oui, mais un serveur bien plus simple. Il stocke des mises à jour chiffrées et les relaie entre appareils ; il n'a pas besoin de comprendre les données ni de résoudre les conflits. La synchronisation pair-à-pair est possible, mais plus difficile à rendre fiable."
  - q: "Le local-first est-il réservé aux applis de prise de notes ?"
    a: "Non. Le modèle convient à tout outil collaboratif où les modifications sont petites et où la latence compte : documents, tableaux de tâches, outils de design, collecte de données sur le terrain. Il convient mal là où un enregistrement unique faisant autorité doit être imposé immédiatement, comme un registre bancaire."
sources:
  - title: "Local-first software (Ink and Switch, 2019)"
    url: "https://www.inkandswitch.com/essay/local-first/"
  - title: "Local-first software: you own your data, in spite of the cloud (The Morning Paper)"
    url: "https://blog.acolyer.org/2019/11/20/local-first-software/"
  - title: "The cloud is a prison. Can the local-first software movement set us free? (Wired)"
    url: "https://www.wired.com/story/the-cloud-is-a-prison-can-the-local-first-software-movement-set-us-free/"
  - title: "Local-first software (Wikipedia)"
    url: "https://en.wikipedia.org/wiki/Local-first_software"
---

Un logiciel local-first conserve la copie de travail de vos données sur votre propre appareil, si bien que l'appli tourne à pleine vitesse sans réseau et synchronise les modifications dès qu'une connexion revient. L'idée compte aujourd'hui parce que la plupart de nos outils cessent de fonctionner dès que le serveur est injoignable, et l'essai d'Ink and Switch de 2019 qui a nommé la catégorie plaidait pour que les utilisateurs possèdent leurs données malgré le cloud. Le plus difficile n'est pas le fonctionnement hors ligne. C'est de fusionner les modifications de plusieurs appareils sans qu'un serveur désigne un vainqueur.

## Ce que signifie vraiment local-first

Le terme vient d'un essai d'Ink and Switch de 2019, publié sous le titre [Local-first software](https://www.inkandswitch.com/essay/local-first/), avec le sous-titre « you own your data, in spite of the cloud ». Les auteurs énuméraient sept idéaux : réactivité, usage sur plusieurs appareils, fonctionnement hors ligne, collaboration, préservation à long terme, confidentialité par défaut et contrôle des données par l'utilisateur. Lus ensemble, le propos est clair. Le local-first n'est pas une stratégie de cache greffée sur une appli web. C'est une affirmation sur l'endroit où vit la copie faisant autorité.

Une appli web classique traite le serveur comme la source de vérité. Votre navigateur n'en détient qu'une vue temporaire, et chaque frappe peut faire un aller-retour avant d'être prise en compte. Une appli local-first inverse cela. Votre appareil détient un réplica complet, les modifications s'appliquent immédiatement, et le réseau devient un processus d'arrière-plan qui rattrape son retard plus tard. L'article de Wired sur le mouvement, [The cloud is a prison](https://www.wired.com/story/the-cloud-is-a-prison-can-the-local-first-software-movement-set-us-free/), formule le même argument plus crûment : quand le service ferme ou change ses conditions, vos données s'en vont avec lui.

Cette inversion a un coût. Dès que plusieurs réplicas peuvent être modifiés en même temps, il faut un moyen de les réconcilier. Si deux personnes renomment le même document hors ligne, quelqu'un doit décider à quoi ressemble le résultat fusionné. Les approches naïves, comme le dernier écrivain gagne sur le fichier entier, détruisent silencieusement du travail. Tout le reste du problème de conception consiste à fusionner sans perdre de modifications.

Il est utile de séparer deux propriétés que l'on confond souvent. La disponibilité est la capacité à continuer de travailler sans connexion. La convergence est la garantie que des réplicas ayant vu le même ensemble de modifications aboutissent à un état identique. La disponibilité est facile : il suffit de cesser de demander la permission au réseau. La convergence est la partie qui exige un modèle de données, et c'est là que part l'essentiel de l'effort d'ingénierie.

## L'idée du CRDT en termes simples

Un type de données répliquées sans conflit, généralement abrégé en CRDT, est une structure de données conçue pour que les copies puissent être modifiées indépendamment et fusionnées automatiquement. La règle de fusion vit à l'intérieur de la structure de données. Chaque réplica applique la même règle au même ensemble de mises à jour et aboutit au même résultat, quel que soit l'ordre d'arrivée des mises à jour. Aucun coordinateur n'a à arbitrer.

Un exemple simple est l'ensemble à croissance seule. Chaque élément porte un identifiant unique, et fusionner deux ensembles revient à prendre leur union. Rien ne peut être retiré, donc rien ne peut entrer en conflit. Les applis réelles ont besoin de suppression, si bien que les concepteurs ajoutent des pierres tombales ou des vecteurs de version qui enregistrent quel réplica a vu quelle modification. L'article d'Alexey Klokov sur le [local-first software](https://blog.acolyer.org/2019/11/20/local-first-software/) parcourt le même compromis : les structures de données sont bien comprises, mais elles ne sont pas gratuites.

Le texte est plus difficile que les ensembles. Deux personnes qui tapent dans le même paragraphe produisent des caractères entrelacés, et un CRDT doit placer chaque caractère par rapport à ses voisins sans couper un mot en deux. Les CRDT de séquence modernes y parviennent en attribuant à chaque caractère une position stable qui survit aux insertions concurrentes. Le résultat est généralement lisible, parfois étrange, et déterministe. Tous les appareils convergent vers la même étrangeté.

La propriété clé est la convergence. Vous n'avez pas besoin de connaître l'ordre des événements, seulement l'ensemble des événements. C'est ce qui permet à un téléphone resté une semaine en mode avion de revenir et d'aboutir au même document qu'un ordinateur portable qui n'a jamais été déconnecté. C'est aussi pourquoi les CRDT sont séduisants pour la synchronisation pair-à-pair, où aucun ordre fiable n'existe.

Deux familles de conception méritent d'être connues. Les CRDT à base d'opérations envoient les modifications individuelles et comptent sur le réseau pour livrer chacune d'elles, ce qui garde les messages petits mais exige davantage du transport. Les CRDT à base d'état envoient un état de réplica complet et le fusionnent, ce qui tolère une livraison avec pertes ou retard au prix de la bande passante. La plupart des produits commercialisés se situent entre les deux, en envoyant des résumés compacts plutôt que l'un des extrêmes.

## Comment fonctionne la synchronisation au retour du réseau

La synchronisation dans un système local-first est une réconciliation en arrière-plan. Chaque appareil enregistre les modifications locales sous forme de journal d'opérations et, dès qu'une connexion apparaît, les échange avec d'autres réplicas, directement ou via un relais. Le relais peut être bête : il stocke des mises à jour opaques et les transmet. Il n'a pas besoin d'analyser votre document ni de décider quoi que ce soit.

C'est un changement notable. Un backend traditionnel est une couche de logique métier qui valide chaque écriture. Un relais local-first ressemble davantage à une file de messages avec stockage. Vous pouvez l'héberger vous-même, utiliser un service hébergé ou, en principe, vous en passer et synchroniser en pair-à-pair. L'[entrée Wikipédia sur le local-first software](https://en.wikipedia.org/wiki/Local-first_software) décrit la catégorie en ces termes : les données vivent d'abord sur les appareils, et la synchronisation est une préoccupation d'arrière-plan.

Le chiffrement s'intègre naturellement ici. Comme le relais n'a pas besoin de lire les données, les mises à jour peuvent être chiffrées sur l'appareil et stockées sous forme de texte chiffré. C'est une meilleure histoire de confidentialité qu'un serveur qui détient du texte en clair et promet de ne pas regarder. Cela signifie aussi que le relais ne peut pas aider à résoudre les conflits, à vérifier les accès ou à effectuer des recherches.

Un scénario concret aide à comprendre. Deux personnes modifient un tableau de tâches partagé dans un train sans réseau. L'une marque une tâche comme terminée ; l'autre la déplace dans une autre colonne. Quand les deux se reconnectent, le CRDT fusionne les deux opérations : la tâche est terminée et elle se trouve dans la nouvelle colonne. Un système en dernier écrivain gagne aurait conservé une modification et perdu l'autre. Aucun des deux utilisateurs ne voit de boîte de dialogue de conflit.

Étendons maintenant le scénario. Une troisième personne, sur un ordinateur portable, renomme le tableau et supprime une colonne pendant que les deux téléphones sont encore hors ligne. Quand les trois se reconnectent, la fusion doit réconcilier trois histoires indépendantes. Le renommage s'applique, la colonne supprimée disparaît avec ses tâches, et la tâche marquée comme terminée dans la colonne déplacée se retrouve dans la colonne survivante avec son indicateur d'achèvement intact. Personne n'a eu besoin d'être en ligne au même moment, et personne n'a eu à désigner un vainqueur.

## Où cela casse

Le contrôle d'accès est la défaillance la plus nette. Si un collaborateur détient une copie complète sur son ordinateur portable, révoquer son accès revient à lui demander de la supprimer. Vous ne pouvez pas l'imposer. Dans une appli centrée sur le serveur, retirer quelqu'un d'un projet le coupe immédiatement. Le local-first échange cette garantie contre la capacité hors ligne, et pour certains produits cet échange est inacceptable.

La croissance du stockage est le deuxième problème. Les CRDT conservent l'historique pour que les réplicas puissent fusionner correctement. Un document de longue durée accumule des opérations et des pierres tombales, et le fichier grossit même quand le contenu visible ne change pas. Les équipes gèrent cela avec la compaction et des instantanés, mais la compaction est délicate : il ne faut pas jeter l'historique dont un réplica déconnecté a encore besoin.

La résolution des conflits peut aussi surprendre les utilisateurs. Les fusions automatiques sont déterministes, pas nécessairement sensées. Deux personnes qui renomment une section peuvent aboutir à un titre fusionné que ni l'une ni l'autre n'a écrit. Les listes et les tableaux sont pires que la prose, car des insertions concurrentes à la même position exigent une règle de départage. L'appli converge, mais le résultat peut ressembler à un bug.

Enfin, quelqu'un exploite toujours le serveur. Le local-first réduit le travail du serveur mais ne le supprime pas. Il faut du stockage, des sauvegardes et un moyen de mettre un nouvel appareil à niveau. L'essai d'Ink and Switch est honnête sur ce point : les idéaux sont des aspirations, et les produits réels restent en deçà.

Un cinquième problème est plus difficile à voir dans une démo : l'évolution du schéma. Quand le format du document évolue, chaque réplica hors ligne peut encore écrire l'ancienne forme. Les migrations doivent être conçues pour qu'un vieil appareil qui se reconnecte plus tard ne corrompe pas le résultat fusionné, ce qui implique généralement de versionner les opérations elles-mêmes plutôt que le seul fichier.

## À qui cela convient et qui doit attendre

Le local-first convient aux outils où les modifications sont petites, où la latence compte et où les utilisateurs travaillent par rafales : prise de notes, tableaux de tâches, canevas de design, collecte de données sur le terrain, et tout ce qui s'utilise dans un train ou dans une cave. Il convient aussi aux produits où les utilisateurs tiennent à posséder leurs fichiers, car les données sont déjà sur le disque dans un format exploitable.

Il convient mal là où un enregistrement unique faisant autorité doit être imposé immédiatement. Un registre bancaire, un inventaire ou un système de réservation exposé au double booking a besoin d'un coordinateur. On peut construire cela sur des CRDT, mais on passera son temps à réimposer les contraintes que le CRDT était conçu pour assouplir.

Les environnements réglementés constituent un cas intermédiaire. Les auditeurs veulent savoir qui a modifié quoi et quand. Les journaux CRDT peuvent le fournir, mais la faille du contrôle d'accès et l'histoire du chiffrement compliquent la conformité. Attendez-vous à une revue juridique avant l'adoption, pas après.

Pour les petites équipes, le coût opérationnel est faible. Un relais est plus simple qu'un backend complet, et le client fait davantage de travail. Pour les grands produits, le coût se déplace vers la complexité du client : chaque appareil exécute désormais une logique de fusion, et les bugs à cet endroit sont difficiles à reproduire car ils dépendent de l'ordre des modifications.

## Que faire concrètement

Si vous évaluez le local-first pour un produit, commencez par le modèle de données, pas par la bibliothèque de synchronisation.

1. Notez quelles opérations doivent être immédiatement cohérentes et lesquelles peuvent fusionner plus tard. Si la liste des éléments devant être immédiats est longue, le local-first est probablement un mauvais choix.
2. Choisissez une bibliothèque CRDT adaptée à vos formes de données et testez les fusions avec des modifications concurrentes réalistes avant de vous engager. Les bugs de fusion coûtent moins cher à trouver dans un prototype.
3. Décidez où tourne le relais et qui le paie. L'auto-hébergement est une option, mais les sauvegardes et la gestion des clés vous incombent.
4. Concevez explicitement l'histoire des accès. Si la révocation compte, prévoyez une couche imposée par le serveur ou acceptez de ne pas pouvoir la garantir.
5. Mesurez la croissance du stockage sur un document de longue durée. Fixez tôt une politique de compaction.

Si vous êtes utilisateur, le test pratique est simple. Coupez le réseau et continuez de travailler pendant une heure. Si l'appli enregistre toujours, se synchronise plus tard et vous donne un fichier que vous pouvez ouvrir sans l'éditeur, vous en avez l'essentiel du bénéfice. Si elle affiche un indicateur de chargement, vous avez une appli web avec un cache.

## En résumé

Le logiciel local-first est un vrai choix d'architecture avec un bénéfice clair : des applis qui restent rapides et utilisables quand le réseau ne suit pas. Les CRDT rendent la fusion multi-appareils tractable sans arbitre central, et l'essai d'Ink and Switch de 2019 décrit toujours bien la cible. Les coûts sont le contrôle d'accès, la croissance du stockage et le fait que quelqu'un exploite encore un serveur. Les équipes qui construisent des outils collaboratifs pour de petits groupes devraient y regarder de près ; celles qui imposent une cohérence stricte ne le devraient pas. Les premiers bénéficiaires sont les utilisateurs qui veulent que leurs fichiers survivent au service qui les a créés.

## En résumé
