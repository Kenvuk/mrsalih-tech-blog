---
title: "Frais d'egress dans le cloud : pourquoi quitter un fournisseur coûte cher"
description: "Les frais d'egress facturent la sortie de données d'un cloud. Voici comment ils fonctionnent, ce qu'en disent régulateurs et rivaux, et comment les équipes s'organisent."
pubDate: 2026-12-31
category: Technology
tags: ["Cloud Computing", "Egress Fees", "Data Transfer", "AWS", "Cloudflare", "OVHcloud"]
heroImage: /images/articles/cloud-egress-fees-explained.jpg
heroAlt: "Une grue soulève un conteneur maritime d'un quai, une ligne pointillée traçant son trajet vers le large."
author: "Mr Salih"
generator: n8n
lang: "fr"
translationKey: "2026-12-31-cloud-egress-fees-explained"
tldr:
  - "Les frais d'egress sont facturés pour les données qui quittent le réseau d'un fournisseur cloud, au gigaoctet, souvent bien au-dessus du coût réel du transfert."
  - "Ces frais rendent le changement de fournisseur coûteux, ce qui pousse développeurs et régulateurs à s'interroger sur leur caractère anticoncurrentiel."
  - "Certains fournisseurs ont supprimé les frais d'egress sur le stockage objet, et des outils de cache existent pour réduire les données sortant de l'origine."
  - "Les équipes contournent l'egress en mettant en cache en périphérie, en gardant les charges de travail près des données et en modélisant les coûts de transfert avant de choisir un fournisseur."
faq:
  - q: "Qu'est-ce qu'un frais d'egress cloud ?"
    a: "C'est une facturation pour les données qui quittent le réseau d'un fournisseur cloud, généralement au gigaoctet. L'ingress, les données entrantes, est souvent gratuit, tandis que l'egress est mesuré. Le frais couvre le transfert, mais ses détracteurs estiment qu'il est fixé bien au-dessus du coût réel des octets déplacés."
  - q: "Pourquoi les frais d'egress sont-ils jugés anticoncurrentiels ?"
    a: "Parce que sortir des données d'un fournisseur coûte de l'argent, quitter ce fournisseur devient cher, ce qui peut enfermer les clients. Des développeurs l'ont dénoncé directement, et les régulateurs examinent si ces frais rendent le changement plus difficile qu'il ne devrait l'être."
  - q: "Tous les fournisseurs cloud facturent-ils des frais d'egress ?"
    a: "Non. Certains ont supprimé les frais d'egress sur le stockage objet, et d'autres se démarquent par des coûts de transfert plus bas. Les grands fournisseurs mesurent toujours l'egress, si bien que la facture dépend fortement du fournisseur et du service utilisés."
  - q: "Comment réduire ses frais d'egress cloud ?"
    a: "Mettez les données en cache au plus près des utilisateurs pour que moins de requêtes atteignent l'origine, gardez le calcul près des données qu'il lit, et compressez ou regroupez les transferts. Des outils comme le cache en périphérie et les paliers de réserve de cache servent à réduire les données sortant de l'origine."
  - q: "L'egress est-il synonyme de bande passante ?"
    a: "La bande passante est la capacité d'une connexion ; l'egress est la donnée qui quitte le réseau et qui est facturée. Les fournisseurs mesurent l'egress au gigaoctet, si bien que la facture croît avec le volume envoyé, pas avec le débit du tuyau."
sources:
  - title: "Cloud Egress Fees: What They Are and How to Reduce Them"
    url: "https://www.backblaze.com/blog/cloud-101-data-egress-fees-explained/"
  - title: "Reduce origin load, save on cloud egress fees with Cache Reserve"
    url: "https://blog.cloudflare.com/cache-reserve-open-beta/"
  - title: "Ask HN: Aren't high Egress fees clearly anti competitive?"
    url: "https://news.ycombinator.com/item?id=34633657"
  - title: "OVH removes egress fees for Object Storage"
    url: "https://www.ovhcloud.com/en/public-cloud/prices/"
  - title: "Carolina Cloud – One third the cost of AWS for data science workloads"
    url: "https://carolinacloud.io/"
---

Les frais d'egress sont les sommes qu'un fournisseur cloud facture lorsque des données quittent son réseau, et c'est la raison pour laquelle quitter un fournisseur peut coûter plus cher que d'y rester. Ces frais sont mesurés au gigaoctet, souvent fixés bien au-dessus du coût réel du transfert, et ils sont au cœur d'un débat de longue date sur l'enfermement. Ce débat a quitté les forums de développeurs pour gagner les pages tarifaires et l'attention des régulateurs, ce qui justifie de comprendre comment ces frais fonctionnent et comment les équipes s'organisent autour d'eux.

## Ce qu'est réellement un frais d'egress

Tout fournisseur cloud distingue les données qui entrent de celles qui sortent. L'ingress, les données que vous envoyez au fournisseur, est généralement gratuit ou peu coûteux. L'egress, les données qui sortent, est mesuré et facturé. L'asymétrie est volontaire : accepter vos données coûte peu au fournisseur, les récupérer vous coûte de l'argent.

Le frais n'est pas un chiffre unique. Il dépend de la destination des données. Le trafic entre régions d'un même fournisseur est souvent facturé à un tarif, le trafic vers l'internet public à un autre, et le trafic vers un autre fournisseur cloud à un troisième. Une facture peut afficher plusieurs lignes d'egress pour ce qui ressemble à un seul transfert.

Cette tarification selon la destination rend l'egress difficile à appréhender de l'extérieur. Deux charges de travail peuvent déplacer le même nombre de gigaoctets et produire des factures très différentes, parce que l'une garde le trafic à l'intérieur du réseau du fournisseur et l'autre l'envoie sur l'internet ouvert. Le tarif affiché que vous voyez cité est rarement celui que vous payez réellement sur chaque ligne.

L'explication de Backblaze sur les [frais d'egress cloud](https://www.backblaze.com/blog/cloud-101-data-egress-fees-explained/) pose le modèle de base : les fournisseurs facturent les données qui quittent leur réseau, et ces frais peuvent vite s'accumuler pour les charges de travail qui déplacent de gros volumes. L'explication est rédigée par un concurrent, il faut donc la lire en gardant cela en tête, mais les mécanismes décrits correspondent à ce que la plupart des équipes constatent sur leurs factures.

L'effet pratique est qu'une charge de travail peut sembler bon marché en calcul et en stockage tout en devenant coûteuse dès qu'on compte les données qui sortent. Un service qui lit dans une base de données et renvoie des résultats sur internet paie l'egress à chaque réponse. Une sauvegarde qui copie des données vers un autre fournisseur paie l'egress sur toute la copie. Un entraînement qui tire un jeu de données d'une région vers une autre paie le déplacement, avant tout travail utile.

Il est utile de voir l'egress comme une taxe sur l'architecture plutôt que comme une ligne de facture. La facture n'est que l'endroit où l'architecture se manifeste.

## Pourquoi partir coûte cher

Le frais n'est pas qu'un coût de transfert. C'est un coût de changement. Si sortir vos données d'un fournisseur coûte de l'argent, la décision de partir a un prix, et ce prix augmente avec le volume de données stockées. Plus votre empreinte est grande, plus il est cher de s'en aller.

Cette croissance est l'essentiel. Une petite équipe avec quelques téraoctets peut absorber le coût de sortie sans y penser. Une équipe avec des années de données accumulées, de journaux, d'instantanés et d'artefacts de modèles fait face à un montant qui évolue avec tout ce qu'elle a bâti sur le fournisseur. Le frais transforme le volume de stockage en une sorte de gravité.

Les développeurs le disent clairement. Un fil Ask HN intitulé [Aren't high Egress fees clearly anti competitive?](https://news.ycombinator.com/item?id=34633657) a suscité une longue discussion pour savoir si ces frais sont une facturation juste de la bande passante ou un moyen de retenir les clients. Le fil donne un bon aperçu de la façon dont les praticiens abordent le problème : la plainte ne porte pas sur le fait que le transfert ait un coût, mais sur le fait que ce coût est fixé par le fournisseur que l'on cherche à quitter.

L'argument de l'enfermement a une forme simple. Vous choisissez un fournisseur, vous y stockez des données, puis le prix pour déplacer ces données ailleurs est fixé par la même entreprise qui profite de votre présence. Ce n'est pas une dynamique de marché normale, et c'est pourquoi ces frais attirent plus d'examen que les autres facturations cloud.

Il existe une contre-argumentation. Les fournisseurs disent que l'egress couvre des coûts réels : capacité réseau, peering et infrastructure nécessaire pour déplacer des données sur internet. C'est vrai, jusqu'à un certain point. La question est de savoir si le prix reflète ces coûts ou s'il reflète le coût de partir.

Un bon moyen de tester cette question est de se demander ce qui change quand un fournisseur supprime le frais. Si le coût du transfert était purement physique, retirer la facturation sur un service central serait un cadeau coûteux. Si le frais est en partie un coût de changement, le retirer est un geste concurrentiel qui coûte au fournisseur moins qu'il n'y paraît. Le comportement des rivaux est le meilleur indice disponible pour savoir quelle explication est la plus proche de la vérité.

## Ce qu'en disent régulateurs et rivaux

L'examen ne vient pas que des développeurs. Des régulateurs de plusieurs marchés se sont penchés sur les coûts de changement dans le cloud, et les frais d'egress font partie des facturations qui reviennent. L'inquiétude est la même que celle des développeurs : si quitter un fournisseur est cher, la concurrence entre fournisseurs est plus faible qu'elle n'en a l'air.

La réponse des rivaux a été de supprimer le frais là où il est le plus visible. OVHcloud a [supprimé les frais d'egress pour Object Storage](https://www.ovhcloud.com/en/public-cloud/prices/), ce qui répond directement à la critique. Quand un fournisseur supprime le frais sur un service central, il pousse les autres à expliquer pourquoi le leur demeure.

D'autres fournisseurs se positionnent sur le même axe. Carolina Cloud se présente comme [trois fois moins cher qu'AWS pour les charges de travail de science des données](https://carolinacloud.io/), et le coût de transfert fait partie de son argumentaire. L'existence de ces offres compte, car elle montre que le frais est un choix, pas une loi de la physique.

Pour les acheteurs, ces offres servent de référence. Même si vous ne changez pas de fournisseur, le prix publié d'un concurrent vous donne un chiffre concret à apporter en négociation de renouvellement, et il rend la ligne d'egress de votre propre facture plus facile à justifier ou à contester.

Les grands fournisseurs n'ont pas supprimé les frais d'egress partout. Ils mesurent toujours les données qui quittent leurs réseaux, et la facture dépend toujours du volume et de la destination. Le débat est ouvert, et les pages tarifaires sont l'endroit où il se voit.

## Comment les équipes s'organisent autour de l'egress

Le premier réflexe est de réduire les données qui sortent de l'origine. Le cache en périphérie y contribue : si une requête est servie depuis un cache proche de l'utilisateur, l'origine n'envoie pas les octets et la facture d'egress ne grimpe pas. Le [Cache Reserve](https://blog.cloudflare.com/cache-reserve-open-beta/) de Cloudflare est un exemple d'outil conçu pour réduire la charge sur l'origine et économiser sur les frais d'egress. L'idée est simple : garder une copie des données plus près de l'utilisateur pour solliciter l'origine moins souvent.

Le deuxième réflexe est de garder le calcul près des données. Si une tâche lit dans une base de données et écrit ses résultats dans un stockage de la même région, le trafic reste dans le réseau du fournisseur et est facturé au tarif interne, plus bas, voire pas du tout. Déplacer la tâche dans une autre région pour économiser sur le calcul peut coûter plus en egress que ce que cela rapporte.

Le troisième réflexe est de modéliser le coût du transfert avant de choisir un fournisseur. Une charge de travail qui semble bon marché en calcul peut devenir coûteuse une fois l'egress compté. Les équipes qui font cet exercice constatent souvent que l'option la moins chère n'est pas celle qui affiche le prix de calcul le plus bas.

Un exemple chiffré rend l'arbitrage concret. Supposons qu'un service renvoie un gros volume de réponses depuis une seule région et que la plupart de ses utilisateurs soient éloignés. Servir chaque réponse depuis l'origine signifie que chaque octet traverse internet au tarif internet. Ajouter un cache en périphérie fait que la plupart des réponses n'atteignent jamais l'origine, si bien que la ligne d'egress diminue alors que le service n'a pas changé. La même logique vaut pour une tâche par lots : la déplacer à côté de ses données supprime un transfert interrégions qui serait sinon payé à chaque exécution.

Une courte liste de leviers pratiques :

- Mettre en cache en périphérie pour que moins de requêtes atteignent l'origine.
- Garder calcul et stockage dans la même région pour éviter les frais interrégions.
- Compresser et regrouper les transferts pour que moins d'octets sortent.
- Vérifier le tarif d'egress pour chaque destination, pas seulement le chiffre affiché.
- Demander aux fournisseurs ce qu'ils facturent pour sortir des données avant de s'engager.

## Là où cela craque

Concevoir autour de l'egress fonctionne tant que la charge de travail entre dans le schéma. Une sauvegarde qui doit quitter le fournisseur pour des raisons de conformité paie le frais, quel que soit le soin apporté au cache. Un pipeline de données qui lit chez un fournisseur et écrit chez un autre paie des deux côtés. Une migration vers un fournisseur moins cher paie l'egress en sortie, ce qui peut effacer les économies.

Le frais s'accorde aussi mal avec l'autoscaling. Un service qui monte en charge dans une région et lit des données dans une autre paie de l'egress interrégions à chaque requête. La facture croît avec le trafic, soit l'inverse de ce que l'autoscaling est censé faire.

Il y a aussi un problème de mesure. L'egress est souvent enfoui dans une facture aux nombreuses lignes, et les équipes ne savent pas toujours quelle charge de travail en est responsable. Sans étiquetage par charge de travail, le frais est difficile à attribuer et difficile à réduire.

Ce manque de mesure est souvent le vrai obstacle. Une équipe peut convenir en principe que le cache aiderait, mais sans savoir quelle charge de travail génère quelle ligne d'egress, elle ne peut pas dire si le cache vaut la peine d'être construit ni si un changement de région serait rentabilisé. L'attribution transforme une plainte abstraite sur les prix du cloud en une tâche d'ingénierie précise, avec une économie attendue précise.

## Que faire

Cette semaine, prenez votre dernière facture cloud et repérez les lignes d'egress. Séparez-les par destination : internet, interrégions et inter-fournisseurs. Vous obtenez une base de référence et voyez quelle charge de travail en est responsable.

Vérifiez ensuite la couche de cache. Si des requêtes atteignent l'origine alors qu'elles pourraient être servies depuis un cache, c'est de l'egress que vous payez sans raison. Un palier de réserve de cache ou un cache en périphérie est le premier endroit à regarder.

Ensuite, vérifiez le placement des régions. Si le calcul et le stockage sont dans des régions différentes, déplacez l'un des deux. Le tarif de transfert interne est plus bas que le tarif internet, et le changement relève souvent d'une modification de configuration plutôt que d'une réécriture.

Enfin, demandez à votre fournisseur ce qu'il facture pour sortir des données, et comparez avec les alternatives. La réponse fait partie du coût du choix d'un fournisseur, et elle doit être sur la table avant de s'engager, pas après.

## En résumé

Les frais d'egress sont une facturation réelle pour les données qui quittent un fournisseur, et ils constituent aussi un coût de changement qui rend le départ cher. Régulateurs et rivaux l'ont remarqué, et certains fournisseurs ont supprimé le frais sur des services centraux. Les équipes qui modélisent le coût du transfert avant de choisir un fournisseur, puis mettent en cache en périphérie, paient moins et gardent leurs options ouvertes. Le frais est une contrainte de conception, pas une loi immuable, et il vaut la peine de le traiter comme telle.
