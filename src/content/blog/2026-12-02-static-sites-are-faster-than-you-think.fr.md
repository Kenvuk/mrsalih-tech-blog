---
title: "Les sites statiques sont plus rapides que votre application, et c'est très bien ainsi"
description: "Pourquoi une étape de build bat un serveur pour publier, et où le compromis fait vraiment mal."
pubDate: 2026-12-02
category: Web
tags: ["Astro", "Performance", "Cloudflare"]
heroImage: "/images/articles/static-sites-are-faster-than-you-think.jpg"
heroAlt: "Schéma d'une chaîne de build de site statique"
author: "Mr Salih"
generator: n8n
lang: "fr"
translationKey: "2026-12-02-static-sites-are-faster-than-you-think"
---

Servir un fichier HTML pré-rendu est difficile à battre. Pas de requête, pas de rendu, pas de cache manqué sur une base de données. Le CDN transmet des octets qu'il possède déjà.

## Le compromis honnête

La génération statique n'est pas gratuite : elle déplace le coût du temps de requête vers le temps de build. C'est un bon compromis pour une publication :

- Le contenu change quelques fois par jour, pas quelques milliers de fois par seconde.
- Chaque page peut être mise en cache à la périphérie indéfiniment.
- Il n'y a aucun serveur à maintenir à jour, aucun runtime à exploiter.

C'est un mauvais compromis pour les tableaux de bord et tout ce qui est personnalisé à chaque requête.

## Ce que cela coûte

Pour un site de cette taille, la réponse est rien. Les minutes de build et la bande passante restent dans les offres gratuites, et le résultat est un dossier de fichiers que n'importe quel hébergeur peut servir.
