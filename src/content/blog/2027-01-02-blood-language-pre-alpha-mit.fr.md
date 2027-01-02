---
title: "Blood, un langage pré-alpha à 38 000 étoiles et sans promesses"
description: "Blood compile vers le natif et WebAssembly, vérifie la propriété sans ramasse-miettes et remplace les services dans les tests. Pré-alpha, sous licence MIT, et en évolution rapide."
pubDate: 2027-01-02
category: Open Source
tags: ["Blood", "Programming Languages", "Compilers", "Rust", "WebAssembly", "MIT Licence"]
heroImage: /images/articles/blood-language-pre-alpha-mit.jpg
heroAlt: "Illustration en papier découpé d'une main échangeant un module de service étiqueté sur un établi de compilateur, près "
author: "Mr Salih"
generator: n8n
lang: "fr"
translationKey: "2027-01-02-blood-language-pre-alpha-mit"
tldr:
  - "Blood est un langage généraliste sous licence MIT, écrit en C, qui compile vers le code natif et WebAssembly."
  - "Son argument est la vitesse de retour : vérifications incrémentales, remplacement de services dans les tests et model checking dans la bibliothèque standard."
  - "Il est en pré-alpha, sans compatibilité ascendante avant la 1.0 : à considérer comme un terrain d'expérimentation, pas comme une plateforme de production."
  - "Le dépôt est inhabituellement volumineux pour un nouveau langage, puisqu'il regroupe l'interface, SQL, HTTP et d'autres bibliothèques avec le compilateur."
faq:
  - q: "Qu'est-ce que le langage de programmation Blood ?"
    a: "Blood est un langage généraliste de l'organisation anomalyco qui compile vers le code natif et WebAssembly. Il propose une vérification de la propriété à la compilation sans ramasse-miettes, une concurrence structurée et une bibliothèque standard incluant interface native, SQL et HTTP. Le dépôt est sous licence MIT et écrit majoritairement en C."
  - q: "Blood est-il prêt pour la production ?"
    a: "Non. Le README avertit que Blood est en pré-alpha précoce et qu'il va beaucoup changer, sans compatibilité ascendante avant la 1.0. Le support de Windows est décrit comme expérimental. À utiliser pour des expérimentations, des prototypes et la lecture du code source du compilateur, pas pour quoi que ce soit qui doit continuer à tourner."
  - q: "Comment Blood gère-t-il la mémoire sans ramasse-miettes ?"
    a: "Le compilateur vérifie la propriété à la compilation : pas de collecteur à l'exécution et pas de paramètres de durée de vie à écrire. C'est ce qu'affirme le README. En contrepartie, les règles sont imposées par le compilateur et le langage évolue encore, si bien que du code écrit aujourd'hui devra peut-être être réécrit après une version."
  - q: "Que signifie « needs » dans une fonction Blood ?"
    a: "Une fonction déclare les services qu'elle utilise, comme le système de fichiers ou l'horloge, dans une clause needs. Le compilateur résout ces appels de service à la compilation, ce qui permet à un test de substituer une autre implémentation, par exemple un système de fichiers en mémoire, sans modifier la fonction."
  - q: "Sous quelle licence est distribué Blood ?"
    a: "Le dépôt GitHub indique la licence MIT. Elle autorise l'usage commercial, la modification et la redistribution avec attribution. La licence couvre le code du dépôt ; le README ne dit rien d'une fondation ou d'un modèle de gouvernance distinct."
  - q: "Comment Blood se compare-t-il à Rust ?"
    a: "Les deux visent la sûreté mémoire sans ramasse-miettes. Le README de Blood affirme que son module de benchmark WebAssembly est 25 % à 27 % plus petit que la version Rust après compression gzip. Une critique largement partagée estimait que le projet avait besoin de benchmarks plus rigoureux : à considérer comme un point de départ, pas comme un verdict."
sources:
  - title: "anomalyco/blood on GitHub"
    url: "https://github.com/anomalyco/blood"
  - title: "Blood language: More sweat and tears than proper benchmarking"
    url: "https://gist.github.com/fschutt/f5004ca49686f72116dcb2ee999c2fb1"
  - title: "anomalyco/blood — README"
    url: "https://github.com/anomalyco/blood#readme"
---

Blood est un langage de programmation généraliste qui compile vers le code natif et WebAssembly, écrit en C et publié sous licence MIT. Il est apparu sur GitHub le 12 décembre 2026 et comptait 38 162 étoiles et 2 046 forks au 2 janvier 2027, ce qui représente beaucoup d'attention pour un projet que son propre README qualifie de pré-alpha précoce. La raison de s'y intéresser aujourd'hui n'est pas que vous devriez écrire votre prochain service avec. C'est que les choix de conception du dépôt, en particulier le remplacement de services dans les tests et la vérification de la propriété à la compilation, valent la lecture même si vous n'installez jamais le compilateur.

## Ce qu'est réellement Blood

Le dépôt est [anomalyco/blood](https://github.com/anomalyco/blood), et sa description en une ligne est « A stupidly fast language for building anything. » C'est de la communication, et le README est plus précis. Blood compile vers des binaires natifs et vers WebAssembly, dispose de ses propres bibliothèques pour l'interface native, SQL, HTTP, les formats de données et la compression, et les livre dans le même dépôt que le compilateur.

Le code est principalement en C, la licence est MIT, et le projet a un site à [blood-lang.org](https://blood-lang.org). La liste des topics mentionne les types de raffinement, ce qui donne une idée du fonctionnement attendu du système de types : on décrit ce qu'est une valeur, pas seulement le type qu'elle possède.

Le README s'ouvre sur un encadré d'avertissement qui compte plus que n'importe quelle liste de fonctionnalités. Blood est en pré-alpha précoce et va beaucoup changer, sans compatibilité ascendante avant la 1.0. Le projet a été créé le 12 décembre 2026 et son dernier push date du 2 janvier 2027 : le dépôt a donc trois semaines au moment de l'écriture. Un langage avec 38 000 étoiles et trois semaines d'histoire est un phénomène, pas une plateforme.

Le README contient aussi un avertissement pratique sur la cryptographie et TLS. Le projet renvoie les lecteurs vers une section dédiée plutôt que d'affirmer que la bibliothèque standard est prête pour des usages sensibles en matière de sécurité. Si vous évaluez Blood pour quoi que ce soit qui touche à des identifiants ou à du trafic réseau, cette section est la première à lire.

## L'argument de vitesse et ce sur quoi il repose

Le chiffre phare du README concerne le temps de retour, pas la vitesse d'exécution. Dans les 3,6 millions de lignes de Blood lui-même, la vérification d'une modification d'une ligne dans une fonction du compilateur a pris environ 0,2 seconde. C'est la commande `blood check` qui réutilise des résultats antérieurs au lieu de réanalyser tout le code.

La même idée s'applique aux tests. `blood test` ignore les tests dont le résultat ne peut pas avoir changé, si bien qu'une petite modification ne déclenche pas une exécution complète. C'est le genre de fonctionnalité difficile à apprécier dans un tableau de benchmarks et évidente après une journée d'usage. L'essentiel du temps d'un développeur se passe dans la boucle entre la modification et la réponse, pas dans le binaire final.

L'argument WebAssembly est différent. Le README indique que le module de benchmark est 25 % à 27 % plus petit que la version Rust après compression gzip. C'est une comparaison de taille sur un module, pas une affirmation générale sur le langage.

Une critique largement partagée, [« Blood language: More sweat and tears than proper benchmarking »](https://gist.github.com/fschutt/f5004ca49686f72116dcb2ee999c2fb1), estimait que le projet avait besoin de mesures plus rigoureuses avant d'avancer ces chiffres. Le gist a récolté 693 points à lui seul, ce qui montre que la communauté a pris les chiffres assez au sérieux pour réagir. Je n'ai reproduit aucun des deux benchmarks : la position honnête est donc que le chiffre de taille est une affirmation issue du dépôt du projet lui-même.

La distinction compte parce que les deux affirmations échouent de façons différentes. Un temps de vérification incrémentale est une propriété de l'outillage, et il dépend fortement de la structure d'un code et de la part qu'une modification touche ; un chiffre unique de 0,2 seconde indique que le mécanisme existe, pas ce qu'il faut attendre sur votre propre projet. La taille d'un module compressé en gzip est une propriété d'un binaire et du code qu'il contient, et l'écart entre 25 % et 27 % rappelle à lui seul qu'il s'agit d'une fourchette sur un échantillon. À lire tous les deux comme la preuve que le projet se soucie de la boucle d'édition, et aucun des deux comme une promesse sur votre charge de travail.

## Comment fonctionnent les tests dans Blood

Le choix de conception le plus intéressant de Blood est que les fonctions déclarent les services qu'elles utilisent. Une fonction qui lit un fichier l'indique dans sa signature avec une clause `needs`, et le compilateur résout ces appels de service à la compilation.

Cela rend le remplacement trivial. Dans l'exemple du README, `page_size` a besoin de `std.sys.Fs` pour lire un fichier texte. Un test enveloppe l'appel dans `provide { std.sys.MemFs }`, écrit une valeur dans un système de fichiers en mémoire et vérifie le résultat. La fonction testée ne change pas du tout.

C'est de l'injection de dépendances imposée par le compilateur plutôt que par convention. Dans la plupart des langages, on passe un objet de trait ou un mock, et rien n'empêche une fonction d'aller chercher la vraie horloge ou le vrai réseau en douce. Dans Blood, la signature est le contrat. Conséquence pratique : un test ne peut pas devenir lent ou instable par accident à cause d'une dépendance non déclarée. Si une fonction va chercher le vrai système de fichiers, le compilateur le dira avant l'exécution du test, et l'échec apparaîtra comme une erreur de type plutôt que comme un timeout en CI.

Le dépôt inclut aussi deux formes de test moins courantes dans les langages généralistes :

- Le test basé sur les propriétés, où un test s'exécute avec des entrées générées et où le framework réduit un échec à un petit exemple. Le README montre un bug de pagination trouvé ainsi, avec une entrée en échec de 535 lignes réduite à 1 ligne.
- Le model checking via la bibliothèque `verify`, qui teste une condition dans chaque état atteignable d'un modèle fini.

Il y a aussi la concurrence structurée. Les tâches peuvent s'affronter, s'exécuter en parallèle ou porter une limite de temps, et une portée attend toutes ses tâches avant de rendre la main. L'exemple de course du README utilise un service de tâches déterministe pour que le test ne dépende pas du timing réel. Cette combinaison, tâches déterministes plus service déclaré, est ce qui rend la concurrence testable sans dormir dans une suite de tests.

## À qui cela s'adresse

Blood ne vise pas les équipes qui livrent un produit ce trimestre. Le README le dit directement. Le public réaliste, ce sont les gens qui aiment lire des compilateurs, ceux qui veulent un langage réunissant types de raffinement et vérification de la propriété dans un même système de types, et ceux qui construisent de petits outils natifs ou WebAssembly pour lesquels la bibliothèque standard couvre déjà les besoins.

Les bibliothèques intégrées changent la donne. Une bibliothèque d'interface native qui dessine des fenêtres sur le GPU, une couche SQL, HTTP et des formats de données vivent tous dans le même dépôt. L'application de liste du README fait 59 lignes, ce qui montre concrètement ce que cela apporte. Si vous voulez un petit utilitaire de bureau sans tirer un framework, c'est un cas d'usage crédible même en pré-alpha.

Le support des plateformes est inégal. macOS 15 et ultérieur sur Apple Silicon demande les outils en ligne de commande de Xcode. Linux x86-64 demande glibc 2.27 ou ultérieur, Clang 16 ou ultérieur, et un processeur Haswell ou Zen ou plus récent. Linux arm64 demande Clang 18 et une puce de classe AWS Graviton2 ou Raspberry Pi 5. Windows 10 et 11 sont décrits comme expérimentaux, avec un guide d'amorçage distinct.

L'installation se fait par un script shell depuis le domaine du projet, ce qui est un schéma courant pour les nouveaux langages et aussi une raison de lire le script avant de le passer à un shell. Le README suggère également de coller une invite de configuration dans un agent de codage, ce qui en dit long sur les premiers utilisateurs attendus. Au total, la matrice de plateformes et le chemin d'installation décrivent un projet éprouvé sur Apple Silicon récent et Linux x86-64 récent, et encore peu éprouvé ailleurs.

## Là où ça casse

Le problème évident est la politique de versions. L'absence de compatibilité ascendante avant la 1.0 signifie que chaque version peut casser votre code. Le projet fournit bien une commande de migration, `blood rewrite --to X.Y.Z`, mais le README la qualifie d'aperçu et demande d'ajouter `--apply` pour écrire réellement les changements. Un outil de migration en aperçu est le signe que les mainteneurs savent qu'il s'agit d'un point faible.

L'épinglage de la chaîne d'outils existe pour la même raison. Un projet peut épingler une version du compilateur, et Blood la téléchargera, en demandant de façon interactive ou automatiquement avec `BLOOD_TOOLCHAIN_AUTO=1`. Les épinglages antérieurs à un épinglage de checkout minimal autorisé sont refusés, sauf si vous relevez l'épinglage ou définissez `BLOOD_TOOLCHAIN` explicitement. C'est beaucoup de mécanique pour un langage qui a quelques semaines, et elle existe parce que le compilateur bouge vite.

Le nombre de tickets mérite un second regard. Le dépôt affiche 4 001 tickets ouverts pour 2 046 forks. Ce ratio suggère un afflux de rapports, de demandes de fonctionnalités et de questions qui arrive plus vite qu'une petite équipe ne peut les trier. Ce n'est pas une preuve de négligence, mais c'est à quoi ressemble un projet quand l'attention dépasse la capacité.

La sécurité est l'autre point faible. Le README renvoie explicitement les lecteurs vers une section sur la cryptographie et TLS plutôt que d'avancer une garantie générale de sûreté. Considérez tout code exposé au réseau comme à auditer vous-même.

Enfin, le nom. Chercher « blood programming language » renvoie beaucoup de bruit, dont un gist de critique, un article sur un burger végétal et plusieurs articles médicaux. Ce n'est pas un défaut technique, mais cela rend le projet plus difficile à trouver et à recommander à un collègue sans lien.

## Que faire de tout cela

Si vous voulez évaluer Blood cette semaine, voici une séquence qui coûte un après-midi.

1. Lisez d'abord l'encadré d'avertissement du README et la section sur la cryptographie. Si l'un des deux exclut le projet pour votre cas d'usage, arrêtez-vous là.
2. Installez sur macOS ou Linux avec le script shell de blood-lang.org, puis lancez `blood new hello` et `blood test` pour voir la boucle de retour par vous-même.
3. Copiez le test de propriété de pagination du README dans `main.blood` et exécutez-le avec la graine 0. Voir l'entrée se réduire de 535 lignes à 1 est le moyen le plus rapide de comprendre ce qu'offre le modèle de test.
4. Réécrivez une petite fonction que vous possédez déjà pour qu'elle déclare une clause `needs`, et écrivez un test qui fournit un faux service. Si le compilateur attrape un appel de service que vous avez oublié de déclarer, vous avez compris l'idée principale.
5. Épinglez la version du compilateur dans tout ce que vous conservez, et vérifiez l'emplacement du cache. Depuis la v0.0.23, le cache se trouve dans `~/.cache/blood` sous Unix et `%LOCALAPPDATA%\blood\cache` sous Windows, hors de vos répertoires de projet.

Ne migrez pas de code de production existant. Ne partez pas du principe que le support HTTP ou TLS de la bibliothèque standard est prêt pour des entrées non fiables. Gardez un œil sur les notes de version, car la promesse du projet lui-même est que les choses vont changer.

## En résumé

Blood est un langage sous licence MIT vieux de trois semaines, avec 38 162 étoiles, un compilateur écrit en C et un modèle de test qui remplace les services à la compilation au lieu de les simuler à l'exécution. Ce modèle de test est la partie à reprendre, quoi que vous pensiez du langage lui-même. Le projet est en pré-alpha, sans compatibilité ascendante avant la 1.0, avec une cible Windows expérimentale et 4 001 tickets ouverts : quiconque a besoin de stabilité doit attendre. Quiconque construit de petits outils natifs ou WebAssembly et aime lire du code de compilateur a un dépôt réellement intéressant à ouvrir ce mois-ci.
