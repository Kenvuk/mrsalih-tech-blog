---
title: "Synthèse vocale dans le navigateur : ce que la Web Speech API sait faire, et ce qu'elle ne sait pas"
description: "Tous les navigateurs modernes savent parler. Ce qu'est vraiment SpeechSynthesis, pourquoi la qualité des voix varie tant, et les tâches qu'il remplit bien : relecture, prononciation, écoute mains l..."
pubDate: 2026-12-30
category: Technology
tags: ["Text to Speech", "Web Speech", "Accessibility", "Tools"]
heroImage: 
heroAlt: "Synthèse vocale dans le navigateur : ce que la Web Speech API sait faire et ne sait pas faire"
author: "Mr Salih"
generator: n8n
lang: "fr"
translationKey: "2026-12-30-text-to-speech-in-the-browser"
tldr:
  - "speechSynthesis est intégré aux navigateurs et utilise les voix installées sur l'appareil : aucune clé d'API, aucun envoi."
  - "Les voix locales fonctionnent hors ligne et sonnent robotiques sur les anciens systèmes ; les voix cloud sonnent naturelles mais exigent une connexion."
  - "Les pages ne peuvent pas enregistrer le son synthétisé : la Web Speech API sert à écouter, pas à exporter de l'audio."
  - "Elle lit correctement l'arabe et d'autres langues si l'appareil dispose d'une voix pour cette langue."
faq:
  - q: "Comment faire lire un texte à voix haute par mon navigateur gratuitement ?"
    a: "Ouvrez l'outil Text to Speech de ce site, collez le texte, choisissez une voix et appuyez sur Speak. Les navigateurs exposent le moteur vocal du système d'exploitation via une API appelée SpeechSynthesis ; rien ne s'installe, aucune clé n'est nécessaire et le texte n'est envoyé nulle part par la page."
  - q: "Puis-je enregistrer l'audio au format MP3 ?"
    a: "Pas depuis l'API vocale du navigateur : les pages peuvent lancer et arrêter la parole, mais pas la capturer. Pour produire un fichier audio, il faut un moteur de synthèse vocale qui génère de l'audio, un modèle local ou un service payant, ce qui est un autre outil."
  - q: "Comment lui faire lire l'arabe ou le français ?"
    a: "Choisissez une voix dont le code de langue correspond : ar, fr, es, etc. sont affichés à côté de chaque voix dans la liste. Si aucune voix n'existe pour cette langue, le système d'exploitation n'a pas de pack vocal pour elle ; l'installer ou changer de navigateur règle généralement le problème."
---

Depuis 2013 environ, tous les navigateurs sérieux, sur ordinateur comme sur téléphone, embarquent un synthétiseur vocal accessible par une petite interface JavaScript appelée SpeechSynthesis. On lui passe une chaîne, une voix et quelques nombres (débit, hauteur, volume), et la machine parle. Pas de compte, pas de clé, aucune requête réseau depuis la page. La qualité de ce qu'on entend dépend en revanche entièrement des voix fournies par le système d'exploitation, d'où un éventail qui va du robot des années 1990 à quelque chose de proche d'un lecteur de podcast.

## Deux familles de voix

Les voix locales tournent sur votre appareil via le moteur vocal du système. Windows et macOS en fournissent de correctes depuis des années ; les versions récentes de macOS et Windows 11 disposent de voix naturelles vraiment bonnes. Elles fonctionnent hors ligne et démarrent instantanément. Les voix cloud, comme les voix « Natural » d'Edge ou les voix « Google » de Chrome, sont diffusées depuis les serveurs de l'éditeur : extrêmement humaines, mais elles exigent une connexion et sont proposées à la discrétion de l'éditeur du navigateur. L'outil présenté ici liste ce que votre navigateur expose, indique pour chaque voix si elle est locale ou en ligne, et les regroupe par code de langue (en-US, fr-FR, ar, ja…). Si la liste est courte, c'est que l'appareil manque de packs vocaux.

## Là où c'est vraiment utile

- **Relecture :** entendre son propre texte relu est le moyen le plus rapide de repérer les répétitions et les phrases qui s'effondrent ; l'oreille entend ce que l'œil survole.
- **Entraînement à la prononciation :** choisissez une voix dans la langue cible et ralentissez-la à 0,7×.
- **Accessibilité :** écouter un article, un e-mail ou un document quand lire est difficile ou que les mains sont occupées.
- **Malvoyance :** le système dispose généralement d'un lecteur d'écran, mais une simple boîte coller-et-écouter est souvent plus rapide pour un passage.

## Ce qu'elle ne sait pas faire

L'API joue du son ; elle ne remet pas l'audio à la page. Il n'existe aucun moyen officiel d'enregistrer la parole synthétisée dans un fichier, et c'est précisément la frontière entre la « synthèse vocale » comme outil d'écoute et la TTS comme outil de production audio. Un texte long est transmis comme un seul énoncé, et certains moteurs s'arrêtent au bout de quelques minutes ; l'outil présenté ici découpe le texte en phrases et les met en file d'attente pour contourner ce problème. Certains navigateurs peuvent aussi mettre la parole en pause dans les onglets en arrière-plan.

## Pourquoi un outil local plutôt qu'un site avec compte

Coller un texte dans un site de TTS cloud, c'est envoyer ce texte à ce site. Or on lit à voix haute des brouillons, des e-mails, des notes de cours et des documents confidentiels. Une page qui transmet le texte directement au moteur vocal de l'appareil préserve cette confidentialité et ne coûte rien ; l'outil <a href="/tools/text-to-speech/">Text to Speech</a> de ce site n'est que du HTML statique et un petit script, fonctionne hors ligne avec les voix locales, et utilise toujours la voix que vous choisissez, dans la langue dont dispose l'appareil. Pour vérifier la prononciation d'un texte en arabe, associez-le à l'outil <a href="/tools/arabic-tashkeel/">tashkeel</a> et écoutez avec une voix vocalisée.
