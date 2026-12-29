---
title: "Los tamaños de imagen que Instagram, YouTube y los formularios piden de verdad"
description: "Cada plataforma quiere un número distinto de píxeles. Una tabla clara con los tamaños que importan, cuándo recortar, cuándo rellenar y por qué las diferencias mínimas rompen las subidas."
pubDate: 2026-12-28
category: Web
tags: ["Image Resize", "Instagram", "YouTube", "Social Media", "Tools"]
heroImage: /images/articles/image-resizer-presets-social-media.jpg
heroAlt: "Una foto cuadrada grande recortada en copias más pequeñas de distintos formatos, con la palabra RESIZE en la banda."
author: "Mr Salih"
generator: n8n
lang: "es"
translationKey: "2026-12-28-image-resizer-presets-social-media"
tldr:
  - "Una publicación cuadrada mide 1080x1080, una historia o TikTok 1080x1920 y una miniatura de YouTube 1280x720."
  - "Cover recorta el sobrante para que no quede nada vacío; contain rellena la foto y nunca corta nada."
  - "Una foto de carné de 35x45 mm a 300 ppp son 413x531 píxeles."
  - "Los portales de subida suelen imponer además un límite en KB: redimensiona primero y comprime después."
faq:
  - q: "¿Qué tamaño tiene una publicación de Instagram?"
    a: "Una publicación cuadrada del feed mide 1080 por 1080 píxeles. Las publicaciones verticales son de 1080 por 1350 y las historias o Reels de 1080 por 1920. Instagram escala lo que le envíes, pero partir de estos tamaños mantiene la imagen nítida y evita recortes inesperados."
  - q: "¿Qué tamaño tiene una miniatura de YouTube?"
    a: "1280 por 720 píxeles, 16:9 y menos de 2 MB. El preajuste de miniatura de YouTube del redimensionador fija los píxeles; pasa el resultado por el compresor de imágenes si el archivo pesa más de 2 MB."
  - q: "¿Debo recortar o rellenar al redimensionar?"
    a: "Recorta (Cover) cuando el sujeto llena el encuadre y la plataforma muestra el rectángulo completo. Rellena (Contain) cuando cortar cualquier parte sería un error, por ejemplo en un escaneo de documento o una foto de grupo. El relleno añade un color de fondo alrededor de la imagen."
  - q: "¿Por qué me han rechazado la foto de carné?"
    a: "Normalmente por una confusión de tamaños: los formularios en milímetros (35 por 45 mm) necesitan 413 por 531 píxeles a 300 ppp, o piden un rango en KB. Redimensiona primero a los píxeles y luego comprime por debajo del límite en KB."
---

La mayoría de los formularios de subida y las plataformas no te dicen la cifra hasta que rechazan el archivo. Aquí están las que aparecen una y otra vez, y cómo llegar a ellas en unos segundos con el [redimensionador de imágenes](/tools/image-resizer/).

## La tabla rápida

| Dónde | Píxeles |
|---|---|
| Publicación cuadrada de Instagram | 1080 × 1080 |
| Publicación vertical de Instagram | 1080 × 1350 |
| Historia de Instagram / Reels / TikTok | 1080 × 1920 |
| Miniatura de YouTube | 1280 × 720 (menos de 2 MB) |
| Tarjeta de enlace Open Graph / X | 1200 × 630 |
| Cabecera de X | 1500 × 500 |
| Portada de Facebook | 820 × 312 |
| Banner de LinkedIn | 1584 × 396 |
| Foto de carné 35×45 mm a 300 ppp | 413 × 531 |
| Fondo de pantalla HD | 1920 × 1080 |

## Recortar o rellenar

Dos números rara vez tienen la misma forma que tu foto. Cuando una plataforma debe mostrar el rectángulo completo, la foto tiene que llenarlo: eso es **Cover**, que escala la imagen hasta cubrir el marco y recorta el sobrante del lado más largo. Cuando no se puede perder nada, **Contain** encaja la imagen entera dentro y rellena las franjas que sobran con un color que elijas, blanco por defecto.

Una foto vertical metida en un recorte cuadrado pierde la parte de arriba o la de abajo; una foto horizontal en un cuadrado pierde los lados. Mira la vista previa antes de descargar.

## El límite en KB después del límite en píxeles

Una imagen redimensionada puede seguir pesando demasiado. Un JPEG cuadrado de 1080 píxeles hecho con un móvil reciente suele ocupar entre 400 y 900 KB, mientras que algunos portales limitan las subidas a 200 KB. Redimensiona primero y luego pasa el resultado por el [compresor de imágenes](/tools/image-compressor/) con el objetivo en KB que indique el formulario. Hacerlo en ese orden conserva más detalle que comprimir antes.

## Por qué redimensionar en el navegador

Redimensionar no es más que dibujar la imagen decodificada sobre un lienzo del tamaño de destino y volver a codificarla. Eso se ejecuta en milisegundos en tu propio dispositivo, no necesita subida y las fotos privadas nunca salen de la máquina. Si además necesitas otro formato de archivo, el [conversor](/tools/image-converter/) se encarga de ello; si la foto viene de un móvil, elimina su ubicación con el [eliminador de metadatos](/tools/remove-metadata/) antes de compartirla.
