---
title: "Strata, moteur d'inférence local sous licence MIT, et sa liste de modèles est la vraie histoire"
description: "Strata est un moteur d'inférence C++ avec installation en un clic, plus de 70 000 étoiles et une licence MIT. Il fait tourner de grands modèles sur GPU grand public, mais le débordement RAM a un coût."
pubDate: 2026-12-28
category: Open Source
tags: ["Strata", "Local AI", "Inference Engine", "MIT Licence", "GGUF", "Consumer Hardware"]
heroImage: /images/articles/strata-local-inference-engine-mit-licence.jpg
heroAlt: "Dalles translucides empilées, abstraites, luisant de vert lime et de cyan sur un fond violet sombre."
author: "Salih Howto"
generator: n8n
lang: "fr"
translationKey: "2026-12-28-strata-local-inference-engine-mit-licence"
tldr:
  - "Strata est un moteur d'inférence C++ sous licence MIT, signé Niko1221, qui fait tourner de grands modèles ouverts sur du matériel grand public NVIDIA, AMD, Intel et Apple Silicon."
  - "Il propose des installateurs en un clic pour Windows, Linux et Mac, sans compte requis."
  - "La fonction phare, ce sont des packs de modèles sélectionnés avec des besoins explicites en VRAM et en RAM, plus un débordement automatique vers la RAM et le SSD sur les cartes modestes."
  - "Le dépôt compte 70 390 étoiles et 7 904 forks, mais aussi 2 544 issues ouvertes, un signal sur la charge de support."
  - "Les modes de débordement permettent à une carte de 6 GiB de démarrer un modèle, mais pas de le faire tourner vite ; le README le dit clairement."
faq:
  - q: "Qu'est-ce que Strata ?"
    a: "Strata est un moteur d'inférence open source écrit en C++ qui fait tourner de grands modèles de langage et de vision en local sur des ordinateurs grand public. Il fournit des installateurs en un clic pour Windows, Linux et Mac et prend en charge le matériel Intel, AMD, Nvidia et Apple. Le projet est hébergé sur github.com/Niko1221/Strata sous licence MIT."
  - q: "Strata est-il gratuit ?"
    a: "Oui. Le code est sous licence MIT, ce qui autorise l'usage commercial, la modification et la redistribution tant que la mention de copyright est conservée. Le README renvoie aussi vers GitHub Sponsors et Buy Me a Coffee pour un soutien facultatif. Les poids des modèles ont leurs propres licences : vérifiez la fiche de chaque modèle avant tout usage commercial."
  - q: "De quel matériel Strata a-t-il besoin ?"
    a: "Le README mentionne la prise en charge des cartes NVIDIA, AMD, Intel Arc et Apple Silicon, avec débordement automatique vers la RAM et un pool VRAM pour les experts chauds. Certains packs démarrent sur une carte graphique de 6 GiB ou un Mac de 16 GiB, et DeepSeek-V4.1-Flash-1214 est annoncé sur 12 GiB ou plus. Les packs plus gros recommandent de 24 GiB à 47 GiB de VRAM et de RAM combinées."
  - q: "Strata fonctionne-t-il hors ligne, sans compte ?"
    a: "Le README indique qu'aucun compte n'est nécessaire et que Strata est gratuit, open source et à vous, sur votre bureau ou avec vos outils de développement. Le téléchargement des modèles demande tout de même une connexion Internet la première fois. Ensuite, l'inférence tourne sur votre propre machine."
  - q: "Pourquoi Strata a-t-il autant d'issues ouvertes ?"
    a: "Le dépôt affiche 2 544 issues ouvertes pour 70 390 étoiles et 7 904 forks. Ce ratio est courant pour les projets à croissance rapide qui prennent en charge de nombreuses combinaisons matérielles. Autrement dit, cherchez dans les fils existants avant d'ouvrir un bug et lisez les notes de version avant de mettre à jour."
  - q: "Strata est-il la même chose que la startup YC appelée Strata ?"
    a: "Non. Un post de lancement sur Hacker News décrit une autre société, Strata (YC P25), qui propose un serveur MCP pour gérer des outils d'IA. Le dépôt dont il est question ici est Niko1221/Strata, un moteur d'inférence local. Les noms se recoupent : vérifiez l'URL avant de télécharger quoi que ce soit."
sources:
  - title: "Niko1221/Strata on GitHub"
    url: "https://github.com/Niko1221/Strata"
  - title: "DeepSeek-V4.1-Flash-1214 model card"
    url: "https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214"
  - title: "ISTA-DASLab GSQ-RCO GGUF for DeepSeek-V4.1-Flash-1214"
    url: "https://huggingface.co/ISTA-DASLab/DeepSeek-V4.1-Flash-1214-GSQ-RCO-GGUF"
  - title: "Strata packs for Qwen4-35B-A3B"
    url: "https://huggingface.co/strata-engine/Qwen4-35B-A3B-Strata"
  - title: "Launch HN: Strata (YC P25), a different company with the same name"
    url: "https://news.ycombinator.com/item?id=45347914"
---

Strata est un moteur d'inférence C++ sous licence MIT qui fait tourner de grands modèles ouverts sur des ordinateurs grand public ordinaires, avec des installateurs en un clic pour Windows, Linux et Mac et sans compte requis. Le sujet compte aujourd'hui parce que le projet affiche 70 390 étoiles et 7 904 forks depuis sa création le 24 septembre 2026, ce qui en fait l'un des outils d'IA locale à la croissance la plus rapide de l'année. La partie intéressante n'est pas l'installateur. C'est la liste de modèles sélectionnés, qui indique exactement combien de mémoire chaque pack demande avant le téléchargement.

## Ce qu'est réellement Strata

Strata est un dépôt hébergé sur [github.com/Niko1221/Strata](https://github.com/Niko1221/Strata). Le README le présente comme un moyen de faire tourner une IA puissante sur votre propre ordinateur, en local, pour le chat, le code et l'image. Le projet est écrit en C++ et publié sous licence MIT, qui autorise l'usage commercial, la modification et la redistribution à condition de conserver la mention de copyright.

Le README positionne Strata comme gratuit, open source et à vous, sur votre bureau ou avec vos outils de développement préférés. Il précise explicitement qu'aucun compte n'est nécessaire. C'est un contraste notable avec les assistants hébergés qui exigent une connexion et comptabilisent votre usage.

Le dépôt a été créé le 24 septembre 2026 et sa dernière mise à jour date du 25 décembre 2026. En trois mois environ, il a accumulé 70 390 étoiles, 7 904 forks et 2 544 issues ouvertes. Ces chiffres décrivent un projet qui attire énormément d'attention, avec une charge de support à la hauteur.

Le README est traduit en plusieurs langues, dont le chinois simplifié, le japonais, l'allemand, le français, l'espagnol, le portugais, le polonais et l'anglais. Il renvoie aussi vers GitHub Sponsors et Buy Me a Coffee. Les liens de financement sont normaux pour une infrastructure maintenue par des bénévoles, et ils ne changent rien aux termes de la licence.

Une mise en garde sur le nom. Un post de Hacker News décrit une autre société appelée [Strata (YC P25)](https://news.ycombinator.com/item?id=45347914), qui vend un serveur MCP pour gérer des milliers d'outils d'IA. Ce n'est pas ce projet. Vérifiez l'URL avant de télécharger quoi que ce soit qui s'appelle Strata.

## Comment le moteur fonctionne sous le capot

Le README ne publie pas de document d'architecture complet, mais il nomme plusieurs mécanismes qui expliquent comment Strata fait tenir de grands modèles dans de petites machines. L'idée centrale est de charger les poids dans des formats compressés et de déplacer des parties du modèle entre la mémoire vidéo, la mémoire système et, si nécessaire, un SSD.

D'abord, Strata lit directement les fichiers GGUF. GGUF est un conteneur courant pour les poids de modèles quantifiés, et le README cite des niveaux de quantification précis, comme IQ1_S, IQ2_XXS et UD-Q4_K_XL. Chaque niveau arbitre entre taille et qualité, et le README donne à la fois les bits par poids et la taille de fichier obtenue.

Ensuite, le moteur utilise un débordement automatique vers la RAM. Quand un modèle ne tient pas dans la VRAM, une partie déborde en mémoire système. Le README mentionne aussi un pool VRAM pour les experts chauds, qui garde sur la carte graphique les poids d'experts les plus sollicités dans les modèles mixture-of-experts. Lisez les deux mécanismes ensemble et l'intention de conception est claire : le pool essaie de garder près des unités de calcul les couches les plus souvent touchées, tandis que le débordement gère tout le reste sans vous demander de configuration.

Troisième point, Strata prend en charge les modèles sidecar. L'entrée DeepSeek liste un drafter DSpark-3 MoE de 7,92 GiB, une table Engram et un projecteur de vision. L'entrée Muse-Glimmer liste un drafter DFlash-2 de 1,53 GiB et un modèle de vision de 1,91 GiB. Les drafters sont de petits modèles qui proposent des tokens qu'un modèle plus grand vérifie ensuite, ce qui peut accélérer la génération.

Quatrième point, le projet publie ses propres packs de modèles sur Hugging Face. L'entrée Qwen4-35B-A3B liste un pack Strata Compact de 11,49 GB, un pack Balanced de 22,64 GB et un pack Ultra de 28,08 GB, chacun visant une taille de carte graphique précise. Ces packs sont des ensembles sélectionnés, pas de nouvelles architectures de modèles.

## La liste de modèles, c'est le produit

La plupart des outils d'inférence locale vous disent de trouver vous-même un modèle quantifié et d'espérer qu'il tienne. Strata fait l'inverse. Son README est organisé comme un catalogue avec les besoins en mémoire attachés, et c'est ce qu'il a de plus utile.

Pour DeepSeek-V4.1-Flash-1214, le README liste des options ISTA-DASLab GSQ-RCO en IQ1_S (1,50 bit par poids, 96,71 GiB), IQ1_M (1,75 bpw, 112,73 GiB) et IQ2_XXS (2,00 bpw, 129,27 GiB). Il indique que le modèle tourne directement depuis GGUF sur des cartes graphiques de 12 GiB ou plus, chez NVIDIA, AMD, Intel Arc et Apple Silicon, avec débordement automatique vers la RAM. La table Engram associée est annoncée à 103,0 GiB en GGUF IQ4_NL, ou 189,1 GiB en safetensors MXFP8 officiels.

Pour Meta Muse-Glimmer 1.5 30B, le README recommande des packs ISTA-DASLab GSQ-RCO allant de IQ2_XS à 10,23 GiB jusqu'à IQ3_S à 12,52 GiB. Il liste aussi des options Unsloth, dont NVFP4 à 15,24 GiB, UD-Q4_K_XL à 14,61 GiB, et un pack Meta INT4-Q4_K à 14,61 GiB. La compatibilité annoncée va des cartes graphiques de 11 à 32 GiB, avec un démarrage possible sur des cartes plus modestes grâce au débordement vers la RAM.

Pour Mistral 5 NemoChonk Nano, le pack Strata Ultra pèse 47,22 GiB et le pack Compact 35,53 GiB. Le README indique qu'il démarre sur une carte graphique de 8 GiB avec débordement vers la RAM ou le SSD. Pour Qwen4-35B-A3B, chaque pack démarre sur une carte graphique de 6 GiB ou un Mac de 16 GiB. Pour Tencent Hy4-Flash, les packs s'appellent SQ-64, SQ-96 et SQ-128, et le nombre correspond à la RAM système pour laquelle le pack est conçu, associée à une carte graphique de 8, 12 ou 16 GiB.

Cette convention de nommage mérite qu'on s'y arrête. Un pack appelé SQ-128 attend 128 GiB de RAM. Si vous en avez 64 GiB, ce n'est pas le bon pack, et aucune quantité de VRAM n'y changera rien.

## À qui cela s'adresse

Strata vise les personnes qui veulent de l'inférence locale sans monter une chaîne d'outils. Le README promet une installation en un clic pour Windows, Linux et Mac, et cite le matériel Intel, AMD, Nvidia et Apple. Cette étendue est inhabituelle, car la plupart des moteurs locaux se concentrent d'abord sur NVIDIA et traitent les autres fabricants comme un accessoire.

Le deuxième public, ce sont les développeurs qui veulent utiliser des modèles locaux depuis leurs outils de développement. Le README évoque l'usage de Strata avec vos outils de développement préférés, et plusieurs entrées de modèles renvoient à des quantifications pensées pour le code, comme une option IQ1_M pour le code dans l'entrée Qwen3.8-Flash-Next.

Le troisième public, ce sont les utilisateurs au matériel hétérogène. Un utilisateur avec une carte AMD et un CPU modeste peut passer par le débordement. Un utilisateur Mac avec 16 GiB de mémoire unifiée peut démarrer un pack Qwen4. Un poste de travail avec 128 GiB de RAM et une carte de 12 GiB peut faire tourner le pack Hy4-Flash SQ-128, une configuration qui serait malcommode sur beaucoup de moteurs.

Ce n'est pas pour ceux qui ont besoin d'un débit garanti. Le README répète qu'un modèle démarre sur une petite carte et va plus vite avec plus de mémoire. Démarrer et bien tourner sont deux affirmations différentes, et le projet est honnête sur l'écart.

Ce n'est pas non plus pour les équipes qui ont besoin de contrats de support éditeur. Strata est un dépôt communautaire avec des liens de sponsoring, pas une entreprise avec un SLA. Si votre charge de travail exige une disponibilité garantie, l'inférence locale sur un seul poste est la mauvaise architecture, quel que soit le moteur.

## Là où ça casse

Le premier mode de défaillance, c'est l'arithmétique de la mémoire. Le README annonce DeepSeek-V4.1-Flash-1214 sur des cartes graphiques de 12 GiB ou plus, mais la plus petite quantification listée pèse 96,71 GiB. Cela ne fonctionne que parce que l'essentiel du modèle vit en RAM système ou sur un SSD. Avec une carte de 12 GiB et 32 GiB de RAM, le modèle démarrera et rampera. Le README le dit, mais le titre est facile à mal lire.

Le deuxième mode de défaillance, ce sont les fichiers compagnons. L'entrée DeepSeek liste un drafter, une table Engram et un projecteur de vision. La table Engram seule pèse 103,0 GiB en GGUF IQ4_NL. Un utilisateur qui ne lit que la taille du modèle principal sera surpris par les téléchargements supplémentaires et la pression mémoire en plus.

Le troisième mode de défaillance, c'est le volume d'issues. Le dépôt affiche 2 544 issues ouvertes. Une partie est normale pour un projet avec autant de combinaisons matérielles, mais cela signifie aussi que les rapports de bug peuvent attendre un moment. Cherchez avant d'en ouvrir un, et lisez les notes de version avant de mettre à jour.

Le quatrième mode de défaillance, c'est la licence des modèles. Le code de Strata est sous MIT, mais les poids ne sont pas couverts par cette licence. Le README renvoie vers les fiches de modèles sur Hugging Face pour DeepSeek, Meta, Unsloth et d'autres. Chacune a ses propres conditions, et certaines restreignent l'usage commercial. Vérifiez la fiche du modèle, pas la licence du moteur.

Un cinquième risque, plus discret, est la chaîne d'approvisionnement. Les installateurs en un clic sont pratiques, mais ce sont des binaires. Si vous déployez sur une machine professionnelle, vérifiez les sommes de contrôle et privilégiez la compilation depuis les sources quand le projet le permet. La licence MIT vous y autorise.

## Que faire maintenant

Voici une séquence pratique pour cette semaine.

1. Vérifiez votre mémoire avant de télécharger quoi que ce soit. Additionnez votre VRAM et votre RAM système, puis comparez avec les tailles de packs du README. Si le total est inférieur à la taille du pack, choisissez une quantification plus petite ou un autre modèle.
2. Commencez par un petit pack. Le pack Qwen4-35B-A3B Compact à 11,49 GB est un premier essai raisonnable sur une carte de 12 GiB. Vérifiez que l'installateur fonctionne et mesurez les tokens par seconde avant de vous lancer dans un téléchargement plus gros.
3. Lisez la liste des fichiers compagnons. Si un modèle cite un drafter, une table Engram ou un projecteur de vision, décidez si vous avez besoin de ces fichiers avant de lancer le téléchargement.
4. Vérifiez la fiche du modèle. Le moteur est sous MIT, mais les poids ont leurs propres conditions. Consultez la page Hugging Face liée pour le modèle précis que vous comptez utiliser.
5. Notez la version que vous avez installée. Avec 2 544 issues ouvertes et des mises à jour fréquentes, la dérive de version est réelle. Noter le tag de version facilite les rapports de bug et les retours en arrière.

## En résumé

Strata est une infrastructure open source réellement utile, et la licence MIT facilite son adoption, sa modification et sa distribution. Sa meilleure idée est le catalogue de modèles sélectionnés avec des besoins mémoire explicites, qui élimine l'essentiel des tâtonnements en inférence locale. La contrepartie, c'est que les modes de débordement permettent de démarrer presque n'importe quoi, et démarrer n'est pas la même chose que bien tourner. Lisez les tailles de packs, vérifiez votre RAM, et considérez les promesses de 12 GiB comme des minimums plutôt que des recommandations. Si vous voulez un moteur local que vous pouvez inspecter et posséder, Strata mérite un essai sur une machine de réserve cette semaine.
