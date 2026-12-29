---
title: "Tu móvil escribe tu ubicación en cada foto: así puedes verla y eliminarla"
description: "Las fotos de móvil llevan datos EXIF: modelo de cámara, fecha y a menudo coordenadas GPS exactas. Cómo comprobar qué oculta una foto y quitarlo sin dañar la imagen."
pubDate: 2026-12-28
category: Technology
tags: ["EXIF", "Privacy", "Metadata", "Photos", "Tools"]
heroImage: /images/articles/remove-exif-gps-photo-metadata.jpg
heroAlt: "Una fotografía con pequeñas etiquetas de equipaje prendidas al dorso: un pin de mapa, una cámara y un papel con la fec"
author: "Mr Salih"
generator: n8n
lang: "es"
translationKey: "2026-12-28-remove-exif-gps-photo-metadata"
tldr:
  - "Los metadatos EXIF son un bloque escrito junto a los píxeles: dispositivo, fecha, ajustes y, a menudo, coordenadas GPS con precisión de varios metros."
  - "Publicar el archivo original comparte todo eso. Muchas apps sociales lo eliminan, pero el correo, los enlaces a la nube, los mercados y los foros normalmente no."
  - "En JPEG, PNG y WebP los metadatos se pueden quitar sin recodificar la imagen, salvo cuando la foto depende de una etiqueta EXIF de rotación."
  - "Compruébalo antes de publicar: una foto de un artículo en venta tomada en casa suele llevar las coordenadas de casa."
faq:
  - q: "¿Cómo sé si una foto tiene datos de ubicación?"
    a: "Arrástrala al eliminador de metadatos de arriba. Lee el bloque EXIF con la API de archivos de tu navegador y muestra lo que encuentra: marca y modelo de cámara, fecha y hora, software y si hay coordenadas GPS. No se sube nada, así que puedes revisar fotos privadas con tranquilidad."
  - q: "¿Cómo quito el GPS de una foto en el móvil?"
    a: "Abre la herramienta en el móvil, elige la foto, descarga la copia limpia y comparte esa copia en lugar del original. El resultado no tiene EXIF, ni GPS, ni modelo de dispositivo."
  - q: "¿Quitar los metadatos reduce la calidad?"
    a: "En un JPEG que ya está guardado en posición vertical los píxeles no se tocan: la herramienta corta los segmentos de metadatos del archivo y deja intactos los datos comprimidos de la imagen. Solo cuando una foto lleva una etiqueta EXIF de rotación se recodifica a calidad 95 para que la imagen quede derecha."
  - q: "¿Las redes sociales eliminan los datos de ubicación automáticamente?"
    a: "Muchas de las grandes eliminan el GPS al subir la foto, pero el archivo que les enviaste ya salió de tu móvil. Otros lugares que reciben archivos originales (adjuntos de correo, enlaces de almacenamiento en la nube, mensajería, anuncios clasificados) suelen conservar lo que escribió la cámara."
  - q: "¿Qué es XMP?"
    a: "Un formato de metadatos más reciente, escrito por software de edición, que puede ir junto al EXIF o dentro de él. Guarda el historial de edición, valoraciones, rostros y a veces la ubicación. La herramienta elimina tanto EXIF como XMP."
---

Haz una foto con el móvil y el archivo contiene más que la imagen. Un bloque oculto junto a los píxeles registra el dispositivo, el objetivo, la hora exacta y, siempre que la app de cámara tenga permiso de ubicación, la latitud y la longitud con varios decimales. Ese bloque se llama EXIF y viaja con el archivo allá donde vaya.

## Qué contiene de verdad un archivo de foto

Abre cualquier foto reciente de móvil en un visor de metadatos y normalmente verás: marca y modelo de cámara, una marca de tiempo con precisión de segundos, tiempo de exposición, apertura, ISO, distancia focal, el software usado para editarla y una latitud, longitud y altitud GPS. Algunos móviles añaden un nombre de lugar mediante XMP. Las capturas de pantalla suelen no llevar nada de esto, y por eso una captura de una foto no es una copia: tiene píxeles nuevos.

## Dónde se filtran los datos

Los sitios habituales: un anuncio en un mercado donde la foto se tomó en casa, una publicación en un foro, un adjunto de correo, un álbum compartido en la nube con archivos originales, un formulario que guarda lo que se sube. Las apps sociales más grandes suelen eliminar el GPS al subir la foto, pero eso no ayuda a la copia que salió por correo, y algunas apps conservan otros campos como el modelo del dispositivo.

La solución no tiene glamour: antes de que una foto salga del dispositivo, escribe una copia sin metadatos y comparte esa copia.

## Quitar metadatos sin dañar la foto

En la mayoría de formatos los metadatos van en bloques separados junto a los datos de imagen. Un JPEG empieza con segmentos marcadores: uno para el bloque EXIF de la cámara, otro para XMP y a veces otro para IPTC y comentarios. PNG guarda texto en chunks con nombre, y WebP en chunks EXIF y XMP. Cortar esos bloques es una operación a nivel de bytes: los píxeles comprimidos no se recodifican y la imagen no cambia en absoluto.

Hay una excepción real. Los móviles suelen guardar la foto de lado y confiar en una etiqueta EXIF llamada Orientation para mostrarla derecha. Si borras la etiqueta, la foto se gira sobre su lado. Un eliminador cuidadoso comprueba primero esa etiqueta. Si está activada, decodifica la imagen, aplica la rotación y la recodifica una vez a calidad 95, dejando un archivo derecho y sin metadatos.

## Probarlo

El [eliminador de metadatos](/tools/remove-metadata/) de este sitio hace exactamente eso, dentro de la pestaña del navegador. Lee el archivo, muestra lo que ha encontrado, como el modelo de cámara, la marca de tiempo y si hay GPS, y escribe una copia con el sufijo -clean. En una muestra tomada aquí, un JPEG con campos de cámara, una fecha y seis etiquetas GPS volvió con el bloque EXIF eliminado, sin necesidad de recodificar porque la orientación ya era vertical. Una segunda copia con la etiqueta de rotación activada se giró de nuevo a vertical y se recodificó al 95 por ciento.

Los chunks de texto de PNG y los chunks EXIF y XMP de WebP también se eliminan. Todo ocurre en tu dispositivo; no hay ninguna copia en servidor que borrar.

## Quitar la ubicación en el propio móvil

Los dos grandes sistemas de móvil permiten desactivar la ubicación para la cámara: en iPhone, en Ajustes, Privacidad y seguridad, Localización, Cámara, Nunca; en Android, en los permisos de la app de cámara. Eso evita que las fotos futuras lleven GPS desde el principio. No limpia las fotos ya tomadas ni elimina el modelo de cámara o la marca de tiempo. Para eso, pasa por la herramienta la copia que piensas compartir.

## Una rutina razonable

1. Antes de publicar una foto tomada en casa, haz una copia limpia con el [eliminador](/tools/remove-metadata/).
2. Si el archivo es demasiado grande para un formulario, redúcelo con el [compresor](/tools/image-compressor/).
3. Si un sitio pide un formato que no tienes, usa el [convertidor](/tools/image-converter/).
4. Desactiva la ubicación de la cámara en el móvil salvo que de verdad necesites coordenadas en tus fotos.

Nada de esto es complicado, lleva unos segundos por foto y frena la filtración accidental más común: decirle a desconocidos exactamente dónde vives.
