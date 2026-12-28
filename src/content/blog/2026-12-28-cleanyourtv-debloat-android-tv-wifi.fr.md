---
title: "CleanYourTV désactive le bloat d'Android TV en Wi-Fi, sans root"
description: "CleanYourTV est un outil Python qui désactive pubs et bloatware sur Android TV et Google TV via ADB, puis installe un launcher façon Apple TV de 609 Ko. Sans root, restauration en une ligne, licenc..."
pubDate: 2026-12-28
category: Open Source
tags: ["Open Source", "Android TV", "Google TV", "ADB", "Privacy", "Debloat"]
heroImage: /images/articles/cleanyourtv-debloat-android-tv-wifi.jpg
heroAlt: "Illustration géométrique néon abstraite d'un téléviseur qui se fragmente en rectangles empilés sur fond violet sombre"
author: "Salih Howto"
generator: n8n
lang: "fr"
translationKey: "2026-12-28-cleanyourtv-debloat-android-tv-wifi"
tldr:
  - "CleanYourTV se connecte à un Android TV ou Google TV en Wi-Fi via le pont de débogage Android, désactive les paquets de télémétrie et de publicité du fabricant avec pm disable-user, et installe un petit launcher de remplacement."
  - "Rien n'est désinstallé, donc un script de restauration en une ligne peut annuler chaque modification. Ni root ni câble ne sont nécessaires."
  - "Le dépôt affiche 67 158 étoiles, 8 994 forks et 156 issues ouvertes, et a été créé le 2026-10-17."
  - "Le champ de licence indique NOASSERTION, ce qui signifie que GitHub n'a pas pu identifier une licence standard. Vérifiez le dépôt avant de le redistribuer ou de l'intégrer."
  - "Il ne fonctionne pas sur les téléviseurs Samsung, LG, Roku, Vizio ou Hisense VIDAA, et il ne publie aucune application dans un magasin d'applications."
faq:
  - q: "CleanYourTV fonctionne-t-il sur les téléviseurs Samsung, LG ou Roku ?"
    a: "Non. Il repose sur le pont de débogage Android, que ces plateformes n'exposent pas. Le README du projet renvoie les propriétaires de téléviseurs Samsung, LG, Roku, Vizio et Hisense VIDAA vers une page distincte, cleanyour.tv/not-android, pour désactiver le suivi avec la télécommande."
  - q: "Faut-il rooter son téléviseur ou acheter un câble ?"
    a: "Ni l'un ni l'autre. Vous activez le débogage USB dans les options pour développeurs du téléviseur, autorisez votre ordinateur une fois sur le même réseau Wi-Fi, et le reste relève de l'outillage Android standard. Le README indique clairement qu'il n'y a ni root, ni câble, et que rien n'est désinstallé."
  - q: "Puis-je annuler si quelque chose casse ?"
    a: "Oui, en principe. Comme l'outil désactive les paquets avec pm disable-user plutôt que de les désinstaller, un script de restauration peut réactiver chaque étape. Le dépôt sauvegarde la liste des paquets installés et les réglages avant toute modification."
  - q: "Sous quelle licence est publié CleanYourTV ?"
    a: "GitHub indique la licence comme NOASSERTION, ce qui signifie qu'il n'a pas pu associer le fichier de licence du dépôt à une licence standard connue. C'est un vrai point de vigilance si vous prévoyez de forker le projet, de l'intégrer à un produit ou de le regrouper dans une autre application. Lisez le fichier de licence du dépôt avant de le faire."
  - q: "Faut-il un assistant de code pour l'utiliser ?"
    a: "Non, mais le chemin le plus rapide en suppose un. Le démarrage rapide en trois étapes du README est écrit pour un assistant de code sur un ordinateur disposant de Python 3, d'un JDK de 17 à 22 et des outils de plateforme du SDK Android. Vous pouvez exécuter les mêmes commandes à la main, ou utiliser l'une des applications communautaires pour téléphones Android, Mac et Windows."
  - q: "Une mise à jour du firmware va-t-elle ramener les publicités ?"
    a: "Partez du principe que oui. Le README consacre une section dédiée à ce qui se passe après une mise à jour du firmware, car une mise à jour système peut réactiver des paquets désactivés ou réinitialiser l'écran d'accueil par défaut. Relancer l'outil est la solution habituelle, mais consultez d'abord les conseils du dépôt pour votre modèle."
sources:
  - title: "Gathin23/cleanyourtv on GitHub"
    url: "https://github.com/Gathin23/cleanyourtv"
  - title: "CleanYourTV homepage"
    url: "https://cleanyour.tv"
  - title: "CleanMyTV, a community app built from CleanYourTV"
    url: "https://github.com/wingedpanther/cleanmytv"
  - title: "CleanYourQuest, inspired by CleanYourTV"
    url: "https://github.com/nlhomme/cleanyourquest"
---

CleanYourTV est un outil Python qui se connecte à un Android TV ou Google TV en Wi-Fi, désactive les paquets publicitaires et de télémétrie du fabricant avec le pont de débogage d'Android, et installe un petit launcher de remplacement inspiré d'Apple TV. Rien n'est désinstallé, aucun root n'est nécessaire, et un script de restauration en une ligne annule chaque modification. Le sujet compte aujourd'hui parce que le projet est devenu l'un des utilitaires TV les plus forkés de GitHub, et parce que le problème qu'il corrige, un écran d'accueil qui vend de l'espace publicitaire avant d'afficher vos applications, est la norme sur la plupart des téléviseurs vendus actuellement.

## Ce qu'est réellement le dépôt

Le projet se trouve sur [Gathin23/cleanyourtv](https://github.com/Gathin23/cleanyourtv), avec un site à l'adresse [cleanyour.tv](https://cleanyour.tv). GitHub affiche 67 158 étoiles, 8 994 forks et 156 issues ouvertes. Il a été créé le 2026-10-17 et son dernier push date du 2026-12-27, ce qui signifie que le code évolue chaque jour.

La carte du README revendique la prise en charge de 565 modèles de téléviseurs dans 153 marques, en 36 langues, avec un launcher de 609 Ko. Elle revendique aussi la première place des dépôts tendance de la semaine du 19 au 25 octobre 2026, via trendshift.io. À prendre comme des affirmations du projet, pas comme des chiffres audités.

Les topics du dépôt donnent la mesure du projet : adb, adblock, android-tv, android-tv-launcher, apple-tv, bloatware-removal, debloat, fire-tv, google-tv, launcher, privacy, smart-tv, sony-bravia, tcl. Deux d'entre eux sont moins techniques : claude-code et vibe-coding. Le projet indique explicitement que son chemin rapide est écrit pour un assistant de code.

Une page d'histoire sur cleanyour.tv/story raconte comment un dépannage sur le téléviseur des parents de l'auteur est devenu ce projet. Le README est traduit en plus de vingt langues, ce qui est inhabituel pour un utilitaire aussi jeune et suggère une base d'utilisateurs réellement internationale.

Un point à clarifier d'emblée : le projet ne publie aucune application dans un magasin d'applications. Le README prévient que d'autres domaines utilisant le nom, comme cleanyourtv.com et clean-your-tv.net, ne sont pas gérés par le projet. Si vous trouvez une application CleanYourTV dans un magasin, ce n'est pas la leur.

## Comment cela fonctionne sous le capot

Les téléviseurs Android embarquent le même pont de débogage que les téléphones Android. Vous activez le débogage USB dans les options pour développeurs du téléviseur, autorisez votre ordinateur une fois, et à partir de là l'outillage relève du débogage Android ordinaire sur le réseau.

Le processus comporte trois étapes, présentées dans un tableau du README. D'abord, sauvegarder la liste des paquets installés et les réglages. Ensuite, désactiver la télémétrie du fabricant, les services publicitaires, les rangées de contenu et les logiciels préinstallés inutiles avec pm disable-user. Enfin, installer un petit launcher natif et en faire l'écran d'accueil par défaut.

Le choix de pm disable-user est la décision de conception importante. Il marque un paquet comme désactivé au lieu de le supprimer, ce qui permet au script de restauration d'inverser chaque étape. C'est pourquoi le README peut promettre ni root, ni câble, et rien de désinstallé, en le prenant au pied de la lettre.

Le bloat varie selon les marques, donc l'outil ne livre pas une liste unique codée en dur. Le prompt demande à votre assistant de code de découvrir ce qui est installé sur votre téléviseur précis et de poser la question avant de toucher à quoi que ce soit que vous pourriez réellement utiliser. C'est un réglage par défaut sensé pour un outil destiné à des gens qui ne veulent pas briquer un téléviseur.

Le démarrage rapide suppose un ordinateur sur le même Wi-Fi que le téléviseur, avec un shell, Python 3, un JDK de 17 à 22 et les outils de plateforme du SDK Android. Si vous préférez éviter un assistant de code, le README contient une section pour réaliser les trois étapes à la main avec les mêmes commandes.

Quelques remarques pratiques sur cette configuration, car c'est là que la plupart des premières tentatives calent :

- L'ordinateur et le téléviseur doivent être sur le même réseau. Un VLAN invité ou un réseau Wi-Fi isolé bloquera le pont de débogage même si les deux appareils ont accès à Internet.
- La plage de JDK est étroite à dessein. Un JDK hors de 17 à 22 est la raison la plus fréquente d'un échec de l'outillage avant même d'atteindre votre téléviseur.
- L'invite d'autorisation unique s'affiche sur le téléviseur lui-même, pas sur votre ordinateur. Si vous la manquez, la connexion expire simplement et ressemble à une panne réseau.
- L'étape de sauvegarde est la seule chose qui sépare une mauvaise décision d'une réinitialisation d'usine, alors vérifiez que les fichiers existent sur votre ordinateur avant d'approuver la moindre modification.

## À qui cela s'adresse, et à qui non

Le public principal, c'est quelqu'un qui possède un téléviseur Android TV ou Google TV et qui en a assez d'un écran d'accueil qui commence par des rangées sponsorisées. Cela couvre beaucoup de matériel Sony Bravia, TCL et Xiaomi, ainsi que les appareils de type Chromecast de Google.

Cela s'adresse aussi à ceux qui ne veulent rien installer depuis un magasin d'applications. Le projet ne livre volontairement aucune application en magasin, et les applications communautaires qu'il mentionne sont décrites comme gratuites et open source, développées par des indépendants sur les mêmes listes de téléviseurs.

Cela ne s'adresse pas aux propriétaires de Samsung, LG, Roku, Vizio ou Hisense VIDAA. Ces plateformes n'exposent pas le pont de débogage Android, donc l'outil ne peut pas y fonctionner. Le README renvoie ces lecteurs vers cleanyour.tv/not-android pour des méthodes de désactivation du suivi à la télécommande, ce qui est une réponse honnête plutôt qu'un contournement.

Cela ne s'adresse pas non plus à ceux qui veulent un produit grand public en un clic. La présentation du README est celle d'un prompt pour un assistant de code qui prend environ quinze minutes, et le chemin manuel exige Python, un JDK et les outils de plateforme sur un ordinateur. Si cette phrase vous fatigue, utilisez plutôt l'une des applications communautaires.

Cela ne s'adresse pas non plus aux plus prudents. Vous activez le débogage sur un téléviseur et modifiez son écran d'accueil par défaut. Le chemin de restauration est réel, mais il faut être à l'aise avec cela avant de commencer.

## Les compromis que personne ne met sur la bannière

Le premier compromis, c'est que vous faites confiance à un prompt pour décider ce qui compte comme bloat. Le projet limite le risque en posant la question avant de toucher à quoi que ce soit que vous pourriez utiliser, mais le jugement se fait quand même sur votre téléviseur, à partir de la lecture d'une liste de paquets par un modèle. Lisez ce qu'il propose avant d'approuver.

Le deuxième, ce sont les mises à jour du firmware. Une mise à jour système peut réactiver des paquets désactivés ou réinitialiser l'écran d'accueil par défaut. Le README consacre une section dédiée à ce qui se passe après une mise à jour du firmware, ce qui indique que le cas est assez courant pour être documenté.

Le troisième, c'est la licence. GitHub indique la licence du dépôt comme NOASSERTION, ce qui signifie qu'il n'a pas pu associer le fichier de licence à une licence standard connue. Pour un débloat personnel, cela peut ne pas compter. Pour un fork, une application communautaire regroupée ou quoi que ce soit de commercial, cela compte beaucoup.

Le quatrième, c'est l'apparence Apple TV. Un launcher qui imite l'interface d'une autre entreprise est un choix de design, pas un avis juridique, et le projet prend soin de le décrire comme ressemblant à Apple TV plutôt que comme affilié à Apple.

Le cinquième, c'est l'échelle. Avec 156 issues ouvertes et des push quasi quotidiens, c'est un projet qui bouge vite. Attendez-vous à des aspérités sur les modèles moins courants, et à des listes de paquets qui changent au fil des nouveaux firmwares des marques.

## Que faire de tout cela

Si vous voulez l'essayer cette semaine, voici un ordre d'opérations raisonnable.

1. Vérifiez que votre téléviseur est bien Android TV ou Google TV. S'il s'agit de Samsung, LG, Roku, Vizio ou Hisense VIDAA, arrêtez-vous et utilisez plutôt les conseils à la télécommande.
2. Lisez le fichier de licence du dépôt avant de forker, de regrouper ou de redistribuer quoi que ce soit. NOASSERTION n'est pas la même chose que MIT.
3. Sauvegardez d'abord. L'outil le fait en étape un, mais vérifiez que la liste des paquets et le fichier de réglages sont bien arrivés sur votre ordinateur.
4. Utilisez le chemin manuel si vous ne voulez pas qu'un assistant de code lise votre liste de paquets. Les commandes sont publiées dans le README.
5. Approuvez les modifications une par une. Quand l'assistant demande si un paquet est quelque chose que vous utilisez, répondez honnêtement plutôt que d'accepter tout en bloc.
6. Notez la commande de restauration avant d'en avoir besoin. Écrivez-la quelque part où vous la retrouverez après une mise à jour du firmware.

Si vous préférez ne pas toucher du tout à un terminal, les applications communautaires listées sur cleanyour.tv/app sont la voie la moins exigeante. Elles sont développées par des indépendants sur les mêmes listes, donc elles héritent des mêmes compromis, y compris la question de la licence.

## La question de la licence, et pourquoi elle compte ici

NOASSERTION est la façon dont GitHub dit qu'il a examiné le fichier de licence du dépôt et n'a pas pu identifier une licence standard. Cela ne veut pas dire qu'il n'y a pas de licence. Cela veut dire que les conditions ne sont pas reconnaissables par une machine, et peut-être pas standard.

Pour une personne qui débloat son propre téléviseur, c'est surtout théorique. Vous exécutez l'outil en local sur du matériel que vous possédez, et vous suivez les instructions du projet.

Pour quiconque construit par-dessus, le tableau change. Le README mentionne des applications communautaires réalisées par des indépendants, et il existe des forks comme [cleanmytv](https://github.com/wingedpanther/cleanmytv) et un projet inspiré pour les casques Meta Quest sur [cleanyourquest](https://github.com/nlhomme/cleanyourquest). Si vous diffusez l'un de ces projets, lisez directement le fichier de licence et demandez au mainteneur si les conditions ne sont pas claires.

Ce n'est pas une critique du projet. Beaucoup de dépôts qui bougent vite démarrent sans licence bien rangée et la corrigent plus tard. C'est simplement la seule chose que vous ne pouvez pas déduire du nombre d'étoiles.

## En résumé

CleanYourTV est un outil étroit et bien ciblé : il utilise le pont de débogage d'Android pour désactiver les paquets publicitaires et de télémétrie d'un téléviseur, installe un petit launcher de remplacement, et laisse derrière lui une restauration en une ligne. La conception qui désactive plutôt que désinstalle est la raison pour laquelle il peut tenir cette promesse honnêtement, et l'étape de découverte adaptée à la marque est la raison pour laquelle il ne brique pas des téléviseurs qu'il n'a jamais vus. Il n'est pas destiné aux propriétaires de Samsung, LG, Roku, Vizio ou Hisense VIDAA, et ce n'est pas une application grand public. Si vous possédez un Android TV ou Google TV, que vous êtes à l'aise avec un terminal ou un assistant de code, et que vous voulez voir disparaître les rangées sponsorisées, cela vaut une soirée. Lisez d'abord le fichier de licence, et notez la commande de restauration avant d'en avoir besoin.
