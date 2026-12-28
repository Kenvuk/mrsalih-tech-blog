---
title: "Los sitios estáticos son más rápidos que tu aplicación, y no pasa nada"
description: "Por qué un paso de compilación supera a un servidor al publicar, y dónde duele de verdad el intercambio."
pubDate: 2026-12-02
category: Web
tags: ["Astro", "Performance", "Cloudflare"]
heroImage: /images/articles/static-sites-are-faster-than-you-think.jpg
heroAlt: "Diagrama de una canalización de compilación de un sitio estático"
author: "Mr Salih"
generator: n8n
lang: "es"
translationKey: "2026-12-02-static-sites-are-faster-than-you-think"
---

Servir un archivo HTML prerrenderizado es difícil de superar. No hay consulta, no hay renderizado, no hay fallo de caché en una base de datos. La CDN entrega bytes que ya tiene.

## El intercambio honesto

La generación estática no es gratis: traslada el coste del tiempo de petición al tiempo de compilación. Es un buen intercambio para una publicación:

- El contenido cambia unas pocas veces al día, no unos pocos miles de veces por segundo.
- Cada página puede cachearse en el edge de forma indefinida.
- No hay servidor que mantener parcheado, ni entorno de ejecución que explotar.

Es un mal intercambio para paneles y para cualquier cosa personalizada por petición.

## Lo que cuesta

Para un sitio de este tamaño, la respuesta es nada. Los minutos de compilación y el ancho de banda se quedan dentro de los planes gratuitos, y el resultado es una carpeta de archivos que cualquier alojamiento puede servir.
