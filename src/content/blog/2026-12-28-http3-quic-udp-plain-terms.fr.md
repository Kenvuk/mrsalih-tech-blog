---
title: "HTTP/3 tourne sur UDP : ce que ça a réparé et ce que ça a cassé"
description: "QUIC a fait passer le transport du web de TCP à UDP. Blocage en tête de file et latence de handshake corrigés, mais nouveaux coûts CPU, de débogage et de compatibilité réseau."
pubDate: 2026-12-28
category: Technology
tags: ["HTTP/3", "QUIC", "UDP", "Networking", "Web Performance", "TCP"]
heroImage: /images/articles/http3-quic-udp-plain-terms.jpg
heroAlt: "Flux de paquets géométriques lumineux se divisant en chemins parallèles dans un tunnel sombre, évoquant des flux de do"
author: "Mr Salih"
generator: n8n
lang: "fr"
translationKey: "2026-12-28-http3-quic-udp-plain-terms"
tldr:
  - "HTTP/3 remplace TCP par QUIC, un transport bâti sur UDP qui ajoute fiabilité, contrôle de congestion et chiffrement en espace utilisateur."
  - "Les gains principaux sont des flux indépendants (plus de blocage en tête de file entre requêtes) et moins d'allers-retours pour établir une connexion."
  - "Les coûts sont réels : plus de CPU par connexion, un débogage plus difficile et des réseaux qui traitent UDP comme un trafic suspect."
  - "Les navigateurs et les grands CDN négocient déjà largement HTTP/3, mais c'est une optimisation, pas une réécriture du fonctionnement du web."
faq:
  - q: "HTTP/3 est-il vraiment plus rapide que HTTP/2 ?"
    a: "Sur les réseaux avec pertes ou à forte latence, généralement oui, car un paquet perdu ne bloque que le flux auquel il appartenait. Sur une connexion propre à faible latence, l'écart est souvent faible, car les gains de handshake et l'indépendance des flux comptent surtout quand des paquets sont perdus."
  - q: "Pourquoi utiliser UDP si UDP n'est pas fiable ?"
    a: "UDP n'est qu'une fine enveloppe autour d'IP avec un numéro de port. QUIC construit sa propre fiabilité, son ordonnancement et son contrôle de congestion par-dessus, dans l'application, ce qui lui permet de faire évoluer ces mécanismes sans attendre une mise à jour du système d'exploitation."
  - q: "HTTP/3 casse-t-il les pare-feu et les VPN ?"
    a: "Parfois. Certains réseaux bloquent ou limitent UDP, et certains équipements intermédiaires font des suppositions sur les ports TCP et le timing des paquets. Les clients gèrent cela en revenant à HTTP/2 sur TCP, ce qui explique pourquoi HTTP/3 est généralement proposé comme une option plutôt qu'une exigence."
  - q: "Dois-je modifier mon site pour prendre en charge HTTP/3 ?"
    a: "En général non. Si vous passez par un CDN ou un serveur web moderne, HTTP/3 est typiquement un réglage ou une valeur par défaut. Le code de votre application ne change pas, car le navigateur et le serveur négocient la version du protocole."
  - q: "Pourquoi les navigateurs n'exposent-ils pas simplement UDP brut à JavaScript ?"
    a: "UDP brut dans une page web permettrait à n'importe quel site d'envoyer des paquets arbitraires vers des adresses arbitraires, ce qui constitue une vaste surface d'abus et d'atteinte à la vie privée. WebTransport et WebRTC offrent à la place un accès UDP contrôlé, avec chiffrement et consentement intégrés."
sources:
  - title: "Why HTTP/3 uses UDP protocol under QUIC instead of TCP"
    url: "https://www.gosink.in/why-http-3-uses-udp-protocol-under-quic-instead-tcp/"
  - title: "Cloudflare: HTTP/3 will be enabled on your zone in the next month"
    url: "https://news.ycombinator.com/item?id=24649398"
  - title: "Why can't I send UDP packets from a browser?"
    url: "https://gafferongames.com/post/why_cant_i_send_udp_packets_from_a_browser/"
  - title: "Why can't we have raw UDP in JavaScript?"
    url: "https://www.computerenhance.com/p/no-really-why-cant-we-have-raw-udp"
  - title: "QUIC"
    url: "https://en.wikipedia.org/wiki/QUIC"
---

HTTP/3 est la première version du protocole central du web qui ne tourne pas sur TCP. Elle repose sur QUIC, un protocole de transport bâti au-dessus d'UDP, et elle est déjà négociée par les navigateurs et les grands CDN. Ce basculement a corrigé deux problèmes de longue date, le blocage en tête de file et la lenteur d'établissement des connexions, et il a introduit de nouveaux coûts en CPU, en débogage et en compatibilité réseau.

## Ce que HTTP/3 a réellement changé

En résumé : HTTP/3 conserve la sémantique HTTP (méthodes, en-têtes, codes de statut) et remplace le transport en dessous. Au lieu de TCP, il utilise QUIC, que l'[entrée d'encyclopédie](https://en.wikipedia.org/wiki/QUIC) décrit comme un protocole de transport à usage général, conçu à l'origine chez Google et normalisé par l'IETF.

Le détail crucial, c'est que QUIC n'est pas UDP au sens propre. UDP ne fournit presque rien : un numéro de port, une longueur et une somme de contrôle. Tout ce qui rend une connexion fiable, ordonnée et soumise à un contrôle de congestion est implémenté par QUIC lui-même, en espace utilisateur, par-dessus des datagrammes UDP. C'est la réponse à la question fréquente de savoir [pourquoi HTTP/3 utilise UDP sous QUIC plutôt que TCP](https://www.gosink.in/why-http-3-uses-udp-protocol-under-quic-instead-tcp/) : UDP est la porte de sortie qui permet au transport d'évoluer sans attendre les mises à jour du noyau et du système d'exploitation.

Ce dernier point compte plus qu'il n'y paraît. TCP vit dans le noyau du système d'exploitation. Le modifier suppose de livrer un nouvel OS, et l'internet traîne une longue queue de noyaux anciens. QUIC vit dans le navigateur et dans le processus serveur, qui suivent un calendrier de livraison différent. Une nouvelle idée de contrôle de congestion peut atteindre les utilisateurs en une version de navigateur plutôt qu'en une décennie.

Le chiffrement fait désormais partie du transport, et n'est plus une couche posée par-dessus. Dans QUIC, le handshake et les en-têtes de transport sont protégés par TLS 1.3. Cela élimine une catégorie d'interférences des équipements intermédiaires, mais cela retire aussi une partie de la visibilité dont disposaient les opérateurs réseau.

Il vaut la peine d'être précis sur ce qui a bougé. La fiabilité, l'ordonnancement, le contrôle de flux et le contrôle de congestion ne sont plus des services du noyau qu'un processus demande ; ce sont du code que l'application embarque. Cela laisse aux implémenteurs la place d'expérimenter, et cela signifie aussi que chaque connexion porte le coût de ce code dans le processus qui possède la socket plutôt que dans un chemin partagé du noyau.

## Pourquoi le blocage en tête de file de TCP faisait mal

TCP livre un flux d'octets dans l'ordre. Si un segment est perdu, tout ce qui suit attend dans le tampon de réception jusqu'à l'arrivée de la retransmission, même si ces octets ultérieurs appartiennent à une requête complètement différente. Sur une page qui ouvre de nombreuses connexions parallèles, un seul paquet perdu peut bloquer plusieurs ressources sans rapport entre elles.

HTTP/2 a tenté d'aider en multiplexant de nombreuses requêtes sur une seule connexion TCP. Il a réussi à réduire le nombre de connexions, et il a aggravé ce blocage d'une certaine manière : désormais tous ces flux partageaient un même tuyau ordonné, si bien qu'une seule perte les bloquait tous.

QUIC corrige cela en rendant les flux indépendants au niveau du transport. Chaque flux a son propre ordonnancement. Un paquet perdu transportant des données pour le flux A ne bloque pas le flux B, car les paquets du flux B peuvent être livrés et traités immédiatement. La retransmission n'affecte que le flux qui a perdu des données.

C'est l'amélioration phare, et c'est le plus facile à voir sur les mauvais réseaux. Sur une connexion fibre propre sans perte, HTTP/2 et HTTP/3 se ressemblent. Sur une liaison mobile congestionnée avec quelques pour cent de pertes, la différence se voit dans des pages qui cessent de se figer sur un seul paquet perdu.

Un scénario concret rend la différence tangible. Imaginons une page qui a besoin d'une feuille de style, d'un script et d'une image principale, tous multiplexés sur une seule connexion. En HTTP/2, si le paquet portant la feuille de style est perdu, les octets du script et de l'image qui arrivent ensuite restent non lus dans le tampon de réception TCP, car TCP ne peut pas les remonter dans le désordre. Le navigateur ne peut ni afficher, ni exécuter le script, et il attend. En HTTP/3, la même perte ne retarde que le flux de la feuille de style ; le script et l'image sont livrés et traités pendant que la retransmission est en vol. L'utilisateur voit une page partiellement utilisable plutôt qu'une page figée.

La même logique s'applique à l'intérieur d'une seule grande réponse. Un segment vidéo ou une charge utile JSON volumineuse répartie sur plusieurs flux peut être réassemblé indépendamment, si bien qu'une perte dans une partie ne bloque pas le reste du travail de la connexion. C'est pourquoi le bénéfice s'accumule sur les pages à nombreuses petites ressources, ce qui représente l'essentiel du web moderne.

## Le handshake est devenu plus court

TCP plus TLS prenait autrefois plusieurs allers-retours avant que le premier octet d'une requête HTTP puisse être envoyé. QUIC fusionne le handshake de transport et le handshake cryptographique, si bien qu'une nouvelle connexion nécessite moins d'allers-retours, et qu'une connexion de retour peut souvent envoyer des données dès le premier vol.

Cette économie est faible en millisecondes sur un réseau local rapide et importante sur une connexion mobile longue distance, où chaque aller-retour coûte cher. C'est la raison pour laquelle QUIC a séduit les entreprises qui servent des utilisateurs loin de leurs centres de données.

Cela explique aussi le schéma de déploiement. Quand Cloudflare a annoncé qu'il allait [activer HTTP/3 par défaut sur les zones clients](https://news.ycombinator.com/item?id=24649398), la discussion s'est concentrée sur le caractère invisible du changement pour les propriétaires de sites. La négociation du protocole se fait dans le navigateur et en périphérie, si bien que la plupart des sites en ont profité sans toucher au code applicatif.

Il y a ici un effet de second ordre facile à manquer. Parce que le handshake est plus court, ouvrir une nouvelle connexion coûte moins cher, ce qui change le calcul de la réutilisation des connexions. Un client qui aurait autrefois gardé une seule connexion TCP longue durée ouverte pour éviter le coût du handshake a moins de raisons de le faire, et un client qui se reconnecte après un changement de réseau paie moins cher. Sur mobile, où l'état de la radio et le chemin réseau changent en permanence, cela compte plus que le nombre brut de millisecondes ne le laisse croire.

## Là où ça fait encore mal

UDP n'est pas universellement bien accueilli. Certains réseaux d'entreprise, hôtels et pare-feu anciens bloquent ou limitent UDP parce qu'il est associé aux jeux, aux VPN et aux attaques par amplification. Un client qui tente HTTP/3 sur un tel réseau peut subir des timeouts avant de revenir à TCP, ce qui rend le premier chargement de page plus lent plutôt que plus rapide.

Le coût CPU est le deuxième problème. Traiter QUIC en espace utilisateur coûte plus cher par octet que TCP dans le noyau, et le chiffrement est obligatoire plutôt qu'optionnel. Les serveurs qui gèrent beaucoup de connexions courtes le paient en temps CPU, ce qui explique pourquoi certains opérateurs activent HTTP/3 de façon sélective plutôt que partout.

Le débogage est plus difficile. Les captures de paquets sont chiffrées, si bien que les outils qui lisaient autrefois les en-têtes TCP ne voient plus qu'UDP opaque. Il faut des journaux compatibles QUIC et une exportation des clés pour inspecter le trafic, et beaucoup d'équipes d'exploitation n'ont pas encore acquis ce réflexe.

Il existe aussi un problème plus subtil : les équipements intermédiaires qui supposent un comportement TCP, comme le suivi de connexion et les timeouts NAT, peuvent se comporter bizarrement avec des flux UDP de longue durée. QUIC inclut des mécanismes de keepalive et d'identifiants de connexion pour y faire face, mais le réseau ne coopère pas toujours.

Les conséquences pratiques de ces coûts se déclinent par rôle :

- Les opérateurs réseau perdent la visibilité bon marché qu'ils avaient avec des en-têtes TCP en clair, et doivent compter sur les extrémités pour exporter des clés ou des journaux s'ils ont besoin d'inspecter le trafic.
- Les opérateurs de serveurs paient plus de CPU par octet, ce qui se voit surtout sur les hôtes servant beaucoup de connexions de courte durée.
- Les équipes applicatives héritent d'un protocole qui peut échouer de façons que leurs tableaux de bord actuels ne distinguent pas, car un chemin UDP bloqué et une origine lente se ressemblent vus de l'extérieur.
- Les utilisateurs finaux sur des réseaux restrictifs peuvent subir un premier chargement plus lent quand la tentative QUIC expire avant que le repli TCP n'aboutisse.

Aucune de ces raisons ne justifie d'éviter HTTP/3, mais chacune justifie de l'activer délibérément plutôt que de le supposer gratuit.

## Pourquoi les navigateurs n'exposent pas UDP brut

Une question naturelle est de savoir pourquoi une page web ne peut pas simplement ouvrir une socket UDP directement. La réponse tient à l'abus et au consentement. Une page capable d'envoyer des paquets UDP arbitraires pourrait scanner les réseaux locaux, amplifier des attaques ou contourner les frontières d'origine. La [longue discussion sur les raisons pour lesquelles les navigateurs n'exposent pas UDP brut](https://www.computerenhance.com/p/no-really-why-cant-we-have-raw-udp) parcourt le modèle de menace, et la version courte est que le modèle de sécurité du web repose sur le fait de ne pas donner ce pouvoir à du code non fiable.

Le compromis s'appelle WebTransport, qui offre aux pages un canal fondé sur QUIC avec chiffrement et vérifications d'origine, et WebRTC, qui offre des canaux de données pair à pair avec des contraintes similaires. Les deux sont un accès contrôlé à un comportement de type UDP, pas des sockets bruts. Ce compromis est délibéré, et c'est pourquoi l'[ancienne question de savoir pourquoi on ne peut pas envoyer de paquets UDP depuis un navigateur](https://gafferongames.com/post/why_cant_i_send_udp_packets_from_a_browser/) reste pertinente depuis des années.

La même logique explique pourquoi des outils de maillage réseau comme Tailscale apparaissent dans les discussions sur les [cas d'usage professionnels réels](https://news.ycombinator.com/item?id=28591405) et les [configurations zero-trust](https://news.ycombinator.com/item?id=28586821) : ils ont besoin d'UDP pour le NAT traversal et les chemins directs, et ils consacrent beaucoup d'efforts d'ingénierie aux replis quand UDP est bloqué.

Ce dernier point se généralise. Tout système qui dépend d'UDP pour une connectivité directe doit supposer que le réseau le refusera parfois, et doit embarquer un chemin de repli plus lent mais fiable. HTTP/3 fait la même supposition, ce qui explique pourquoi le repli fait partie de la conception plutôt que d'être une réflexion après coup.

## Que faire concrètement

Si vous exploitez un site web, les étapes pratiques sont modestes. D'abord, vérifiez si votre CDN ou votre serveur propose déjà HTTP/3 et s'il est activé. La plupart des grands fournisseurs le font, et c'est généralement un simple interrupteur.

Ensuite, assurez-vous que votre repli fonctionne. Testez votre site sur un réseau qui bloque UDP, comme certains Wi-Fi d'entreprise, et confirmez qu'il se charge toujours en HTTP/2. Un repli cassé est pire que pas de HTTP/3 du tout.

Troisième étape, mesurez avant et après. Comparez le temps jusqu'au premier octet et le chargement de page sur un profil mobile bridé, pas seulement sur votre connexion de bureau. S'il n'y a pas de gain mesurable, le coût CPU ne vaut peut-être pas la peine.

Quatrième étape, préparez votre chaîne de débogage. Apprenez à exporter les clés QUIC et à lire les fichiers qlog, et assurez-vous que vos outils d'observabilité distinguent le trafic HTTP/3 du trafic HTTP/2.

Enfin, ne réécrivez pas votre application autour de cela. HTTP/3 est une optimisation de transport. Vos routes, votre cache et votre contenu comptent toujours plus que la version du protocole en dessous.

La même recommandation sous forme de liste :

- Confirmez que le protocole est proposé et activé en périphérie ou à l'origine.
- Vérifiez le repli TCP sur un réseau hostile à UDP.
- Mesurez sur un profil mobile bridé, pas seulement sur une liaison de bureau rapide.
- Instrumentez pour QUIC : exportation des clés, qlog et tableaux de bord conscients du protocole.
- Laissez la logique applicative tranquille tant que les chiffres du transport ne justifient pas de changements.

## En conclusion

HTTP/3 sur QUIC est une vraie amélioration pour les réseaux avec pertes et à forte latence, et il est désormais assez répandu pour que la plupart des utilisateurs en profitent sans le savoir. Les coûts sont opérationnels plutôt qu'architecturaux : plus de CPU, un débogage plus difficile et une incompatibilité réseau occasionnelle. Pour la plupart des sites, la bonne démarche consiste à l'activer là où il est proposé, à vérifier le repli TCP et à mesurer plutôt qu'à supposer. Ce n'est pas une réécriture du web, juste un meilleur tuyau sous le même modèle de requête et de réponse.
