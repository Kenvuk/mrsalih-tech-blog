---
title: "Passkeys après deux ans : ce qui a changé, ce qui a cassé, et qui a encore besoin d'un gestionnaire de mots de passe"
description: "Les passkeys sont passées de la démo à la connexion par défaut sur les grandes plateformes. Les gains sont réels, mais la récupération de compte, le partage entre écosystèmes et les systèmes hérité..."
pubDate: 2026-12-28
category: Technology
tags: ["Passkeys", "WebAuthn", "FIDO2", "Password Managers", "Authentication", "Security"]
heroImage: /images/articles/passkeys-two-years-later.jpg
heroAlt: "Formes géométriques néon abstraites évoquant une clé et un coffre, lumineuses en vert citron, cyan et magenta sur fond"
author: "Mr Salih"
generator: n8n
lang: "fr"
translationKey: "2026-12-28-passkeys-two-years-later"
tldr:
  - "Les passkeys remplacent le secret partagé par une paire de clés liée à votre appareil ou à votre gestionnaire de mots de passe : il n'y a plus de mot de passe à hameçonner ni à réutiliser."
  - "Le changement pratique le plus visible est que les grandes plateformes proposent désormais les passkeys par défaut, ce qui rend la technologie visible pour le grand public."
  - "Les difficultés ne sont plus cryptographiques : la récupération de compte, la synchronisation entre écosystèmes et la prise en charge des anciens systèmes causent l'essentiel des frictions."
  - "Un gestionnaire de mots de passe est aujourd'hui ce qui ressemble le plus à un coffre de passkeys portable, et bien le choisir compte davantage qu'avant."
  - "Les organisations qui déploient des passkeys devraient prévoir les parcours de récupération et de repli avant de désactiver les mots de passe."
faq:
  - q: "Les passkeys sont-elles plus sûres que les mots de passe ?"
    a: "Oui, au sens précis où il n'y a aucun secret partagé à voler ou à deviner. Une passkey est une paire de clés : la moitié privée reste sur votre appareil ou dans votre gestionnaire de mots de passe, et le site ne voit jamais que la moitié publique. Cela élimine le hameçonnage et le bourrage d'identifiants comme vecteurs d'attaque, sans pour autant supprimer le besoin de protéger votre appareil et la récupération de votre compte."
  - q: "Que se passe-t-il si je perds l'appareil qui contient ma passkey ?"
    a: "Tout dépend de l'endroit où vit la passkey. Si elle est synchronisée via un compte de plateforme ou un gestionnaire de mots de passe, vous vous connectez sur un nouvel appareil et la passkey vous suit. Si elle est liée à l'appareil et non synchronisée, vous retombez sur la méthode de récupération proposée par le service : lien par e-mail, code de secours ou ticket au support."
  - q: "Puis-je utiliser la même passkey sur un iPhone et un ordinateur portable Windows ?"
    a: "De plus en plus, oui, mais ce n'est pas automatique. L'usage multiplateforme fonctionne quand la passkey est stockée dans un gestionnaire de mots de passe présent sur les deux systèmes, ou quand les plateformes prennent en charge l'authentification entre appareils. Les passkeys qui vivent uniquement dans le trousseau d'une plateforme ont tendance à rester dans cet écosystème."
  - q: "Les passkeys remplacent-elles l'authentification multifacteur ?"
    a: "En pratique, elles regroupent souvent deux facteurs en une seule étape. Déverrouiller l'appareil ou le gestionnaire de mots de passe constitue le second facteur, et le défi cryptographique le premier. C'est pourquoi la connexion par passkey ressemble généralement à un simple appui plutôt qu'à un mot de passe suivi d'un code."
  - q: "Pourquoi certains sites demandent-ils encore mon mot de passe après avoir configuré une passkey ?"
    a: "Parce que les passkeys sont généralement ajoutées à côté des mots de passe plutôt qu'à leur place. De nombreux services conservent le mot de passe comme solution de repli pour la récupération, pour les anciens clients ou pour les comptes qui n'ont pas fini de migrer. Tant qu'un service n'a pas explicitement retiré la connexion par mot de passe, attendez-vous à voir les deux options."
  - q: "Vaut-il la peine de configurer des passkeys maintenant ?"
    a: "Pour la plupart des gens, oui, sur les comptes les plus importants : e-mail, banque et tout ce qui peut réinitialiser les autres. Commencez par là, gardez vos codes de récupération à portée de main, et ne supprimez pas votre mot de passe avant d'avoir vérifié que vous pouvez vous connecter depuis un second appareil."
sources:
  - title: "Don't implement passkeys. Five Day 2 issues explained"
    url: "https://www.corbado.com/blog/passkey-day-2-problems"
  - title: "What is FIDO2? WebAuthn, CTAP and passkeys explained"
    url: "https://u2secured.com/blog/what-is-fido2"
  - title: "Microsoft is changing how you log in to your accounts"
    url: "https://www.washingtonpost.com/technology/2024/05/02/passkeys-explained-microsoft-xbox-password/"
  - title: "Multi-factor authentication"
    url: "https://en.wikipedia.org/wiki/Multi-factor_authentication"
  - title: "Passkeys, Explained for a Developer"
    url: "https://gist.github.com/david-crespo/0a4e5fcf8cd95d02e2673bcfff25cae4"
---

Les passkeys ne sont plus une démonstration. Deux ans après que les grandes plateformes ont commencé à les proposer, elles sont devenues une option de connexion par défaut sur les téléphones, les ordinateurs portables et une liste croissante de services, et l'argument sécuritaire a tenu. Ce qui a changé relève moins de la cryptographie que de la plomberie : où vit la clé, comment elle passe d'un appareil à l'autre, et ce qui se passe quand elle ne passe pas.

En résumé, les passkeys fonctionnent, mais l'expérience reste inégale. Ceux qui souffrent le plus ne sont pas les victimes de hameçonnage. Ce sont ceux qui ont configuré une passkey sur un appareil, en ont acheté un autre, et ont découvert que les deux écosystèmes ne partagent pas de trousseau.

## Ce qu'est réellement une passkey

Une passkey est une paire de clés, pas un mot de passe. Quand vous en créez une, votre appareil génère une clé privée qui ne quitte jamais le matériel ou le coffre qui la contient, et une clé publique qui est enregistrée auprès du service. La connexion est un échange défi-réponse : le site envoie une valeur aléatoire, votre appareil la signe, et le site vérifie la signature à l'aide de la clé publique qu'il a stockée.

Cette conception élimine les deux choses qui rendent les mots de passe dangereux. Il n'y a aucun secret partagé posé sur un serveur qu'un attaquant pourrait exfiltrer, et rien à taper dans une fausse page de connexion, puisque la signature est liée au vrai domaine. Un site d'hameçonnage peut copier l'apparence d'un formulaire de connexion, mais il ne peut pas faire signer à votre appareil un défi pour un domaine qu'il ne contrôle pas.

Sous le capot, c'est la pile FIDO2 : WebAuthn dans le navigateur et CTAP entre le navigateur et l'authentificateur, comme le décrit [cette présentation de FIDO2, WebAuthn et CTAP](https://u2secured.com/blog/what-is-fido2). Ce qui compte pour les utilisateurs, c'est que la norme est volontairement ennuyeuse. Elle définit la cérémonie, pas le stockage. Que la clé privée réside dans l'enclave sécurisée d'un téléphone, dans un jeton matériel ou dans le coffre chiffré d'un gestionnaire de mots de passe relève du choix d'implémentation.

C'est de ce choix que vient l'essentiel des variations réelles. Deux personnes peuvent toutes deux dire qu'elles utilisent des passkeys et vivre des expériences complètement différentes, parce que l'une a un coffre synchronisé et l'autre une clé liée à un seul ordinateur portable. La cérémonie est identique dans les deux cas ; les conséquences divergent dès qu'un appareil est remplacé, perdu ou réinitialisé.

## Pourquoi vous voyez soudain des invites de passkey

Le changement de visibilité est le plus net. Les grandes plateformes ont commencé à pousser les passkeys dans les parcours de compte grand public, et des articles comme [l'explication du Washington Post sur les changements de connexion chez Microsoft](https://www.washingtonpost.com/technology/2024/05/02/passkeys-explained-microsoft-xbox-password/) ont saisi le moment où un compte de consommateur, et pas seulement un compte d'entreprise, a commencé à demander une passkey.

Dès que l'invite apparaît dans un parcours de connexion que les gens utilisent déjà tous les jours, l'adoption cesse d'être une décision de sécurité pour devenir un appui. Cela compte plus que n'importe quel document de norme. La plupart des gens ne vont pas chercher des mises à niveau d'authentification ; ils acceptent celle qui se présente devant eux.

Les invites ont aussi changé les attentes. Les utilisateurs qui se sont connectés une fois avec une empreinte digitale remarquent désormais quand un service exige encore un mot de passe et un code à six chiffres. Cette impatience pèse maintenant sur les équipes produit, et elle fait sans doute plus pour l'adoption que n'importe quelle campagne de sensibilisation à la sécurité.

L'invite a aussi un revers. Une passkey proposée avant que l'utilisateur comprenne où elle est stockée peut créer un faux sentiment de sécurité. Si la clé ne vit que sur un téléphone sur le point d'être revendu, l'utilisateur a gagné en confort et perdu un parcours de récupération dont il ignorait avoir besoin. L'invite explique rarement laquelle de ces deux issues vient de se produire, et la page de paramètres du compte où se trouve la réponse est un endroit que la plupart des gens ne visitent jamais.

## Pourquoi les gestionnaires de mots de passe comptent plus que jamais

Un gestionnaire de mots de passe servait autrefois à conserver des chaînes de caractères. C'est désormais souvent ce qui ressemble le plus à un coffre de passkeys portable, et cela change ce qu'il faut en attendre.

Le problème central est la gravité des écosystèmes. Les trousseaux de plateforme sont excellents à l'intérieur de leurs murs et maladroits à l'extérieur. Une passkey créée dans le trousseau d'un fournisseur fonctionne en général à merveille sur les appareils de ce fournisseur et exige un contournement partout ailleurs. Un gestionnaire de mots de passe qui tourne sur plusieurs systèmes d'exploitation et navigateurs peut contenir la même passkey et la présenter partout où vous vous connectez, ce qui fait la différence entre un identifiant et un identifiant réellement utilisable.

Trois questions valent donc la peine avant de s'engager :

- Le gestionnaire prend-il en charge le stockage des passkeys, et sur toutes les plateformes que vous utilisez ?
- Pouvez-vous exporter ou sauvegarder votre coffre, ou êtes-vous enfermé dans le cloud d'un seul fournisseur ?
- Quel est le processus de récupération si vous perdez l'appareil qui déverrouille le coffre ?

Aucune de ces questions n'est glamour. Ce sont celles qui décideront si une passkey est un atout ou un boulet dans deux ans.

Il y a un compromis qu'il vaut la peine de nommer. Un coffre synchronisé est pratique et portable, mais il concentre le risque : quiconque compromet l'identifiant maître du coffre obtient les passkeys qu'il contient. Une clé liée à l'appareil est plus difficile à déplacer et plus difficile à voler. La plupart des gens finiront avec un mélange, et c'est très bien tant qu'ils savent quels comptes se trouvent dans quel panier.

Une habitude utile consiste à écrire cette liste une bonne fois pour toutes. E-mail, banque et identité professionnelle dans le coffre synchronisé ; comptes de faible valeur sur l'appareil ; tout ce que vous ne pouvez pas vous permettre de perdre dupliqué dans les deux. La liste prend cinq minutes et transforme un compromis abstrait en décision que vous pourrez réellement vérifier plus tard.

## Les maux de tête de migration que personne n'a démontrés

C'est ici que se situe le reportage honnête. Le cœur cryptographique des passkeys a été solide. Les bords opérationnels ne l'ont pas été, et un [billet de développeur sur les problèmes de passkeys au jour 2](https://www.corbado.com/blog/passkey-day-2-problems) le dit sans détour : faire fonctionner les passkeys est la partie facile, et vivre avec elles est là où les équipes se bloquent.

Les problèmes ont tendance à se regrouper à des endroits prévisibles :

1. La récupération de compte. Une passkey peut disparaître avec un appareil, et chaque service a besoin d'un repli. Les liens par e-mail et les codes de secours deviennent le maillon faible d'une chaîne par ailleurs solide.
2. Les parcours entre appareils. Se connecter sur un appareil qui ne détient pas la clé dépend de l'authentification entre appareils, prise en charge de façon inégale et déroutante pour les utilisateurs quand elle échoue en silence.
3. Les clients hérités. Les vieilles applications, les outils en ligne de commande et les systèmes internes supposent souvent qu'un champ mot de passe existe. Le retirer casse des choses dont plus personne ne se souvenait qu'elles étaient connectées.
4. Les comptes partagés et de service. Les passkeys sont conçues autour d'une personne dotée d'un appareil. Les équipes qui partagent une connexion, ou l'automatisent, trouvent le modèle malcommode.
5. La charge du support. Quand une passkey échoue, l'utilisateur ne peut pas lire un message d'erreur à un agent du support. L'échec est opaque, ce qui ralentit le diagnostic.

Aucune de ces raisons ne justifie d'abandonner les passkeys. Ce sont des raisons d'arrêter de traiter le déploiement des passkeys comme un projet de sécurité seul. C'est un projet de support, un projet de documentation et, dans les grandes organisations, un projet de conduite du changement.

L'ordre des étapes compte aussi. Les équipes qui désactivent les mots de passe le jour même où elles activent les passkeys héritent de tous ces problèmes d'un coup, sans repli vers lequel orienter les utilisateurs. Celles qui font tourner les deux en parallèle pendant un trimestre obtiennent quelque chose de plus précieux qu'un lancement propre : une liste des comptes et des appareils qui dépendaient discrètement de l'ancien parcours.

## Où ça casse en pratique

Les échecs que les utilisateurs rencontrent vraiment sont banals. Une passkey créée sur un ordinateur portable professionnel n'apparaît pas sur un téléphone personnel. Un profil de navigateur réinitialisé perd l'accès à un coffre synchronisé. Un site propose une passkey, puis redemande quand même le mot de passe sur un autre sous-domaine.

La littérature sur l'authentification multifacteur offre un cadre utile ici : [l'article Wikipédia sur l'authentification multifacteur](https://en.wikipedia.org/wiki/Multi-factor_authentication) décrit les facteurs comme quelque chose que l'on sait, quelque chose que l'on possède et quelque chose que l'on est. Une passkey regroupe les deux premiers en un seul geste, puisque la possession de l'appareil plus son déverrouillage font le travail. C'est élégant, et cela signifie aussi que l'appareil devient le compte.

Cette concentration est le vrai risque. Si votre téléphone est le seul endroit où vivent vos passkeys et qu'il est volé ou effacé, vous n'avez pas affaire à un mot de passe oublié. Vous avez affaire à un processus de récupération, et c'est historiquement là que les attaquants font leur meilleur travail.

Une règle pratique en découle : ne laissez jamais un seul appareil être la seule voie d'accès à un compte capable de réinitialiser vos autres comptes. D'abord l'e-mail, ensuite la banque, puis tout le reste.

## Que faire concrètement

Des étapes concrètes pour cette semaine, par ordre de rendement :

1. Activez les passkeys sur votre compte e-mail principal. C'est le compte le plus susceptible de servir à réinitialiser tous les autres, et la plupart des grands fournisseurs le prennent désormais en charge.
2. Vérifiez où la passkey est stockée avant de compter sur elle. Si l'invite indique qu'elle sera enregistrée dans un trousseau de plateforme, comprenez qu'elle ne vous suivra pas dans un autre écosystème.
3. Configurez un gestionnaire de mots de passe qui prend en charge les passkeys sur les plateformes que vous utilisez réellement, et déplacez-y vos comptes les plus importants.
4. Conservez les codes de secours à un endroit accessible sans l'appareil. Une feuille imprimée dans un tiroir vaut mieux qu'une note sur le téléphone que vous risquez de perdre.
5. Testez la récupération une fois. Connectez-vous depuis un second appareil ou une fenêtre privée et vérifiez que le parcours de repli fonctionne avant d'en avoir besoin.
6. Pour tout ce que vous administrez, gardez les mots de passe activés en parallèle des passkeys jusqu'à avoir documenté le parcours de récupération pour les personnes qui perdent un appareil.

Rien de tout cela ne prend longtemps. L'idée est de repérer les failles un après-midi tranquille plutôt que le jour où un téléphone tombe dans une rivière.

## En conclusion

Les passkeys ont gagné leur place. Elles ferment la porte au hameçonnage et à la réutilisation d'identifiants d'une manière qu'aucune politique de mots de passe n'a jamais réussi à obtenir, et le fait que les grandes plateformes les proposent désormais signifie que les utilisateurs ordinaires en profitent sans lire une spécification.

Ce qui reste inachevé, c'est la portabilité et la récupération. Tant que le partage entre écosystèmes ne sera pas ennuyeux et que la récupération ne sera pas évidente, l'appareil que vous tenez et le coffre auquel vous faites confiance compteront autant que la cryptographie. Choisissez un gestionnaire de mots de passe comme vous choisiriez un disque de sauvegarde : pour ce qui se passe quand tout va mal, pas pour son allure quand tout va bien.

Si vous configurez des passkeys cette semaine, faites-le d'abord sur votre compte e-mail, vérifiez que vous pouvez le récupérer depuis un second appareil, et laissez le mot de passe en place jusqu'à ce que ce soit fait. C'est toute la migration en trois étapes, et c'est encore la partie que la plupart des gens sautent.
