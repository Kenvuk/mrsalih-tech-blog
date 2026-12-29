---
title: "Cómo comprimir una foto a un tamaño exacto en kilobytes sin arruinarla"
description: "Los formularios piden 100 KB o 200 KB y la mayoría de los compresores te dejan a ciegas. Así funciona la compresión a tamaño objetivo y cómo bajar del límite con el menor daño."
pubDate: 2026-12-28
category: Web
tags: ["Image Compression", "WebP", "JPEG", "File Size", "Tools"]
heroImage: /images/articles/compress-image-exact-size-kb.jpg
heroAlt: "Una gruesa pila de fotografías prensada por un rodillo de latón hasta convertirse en una sola copia fina, con COMPRESS"
author: "Mr Salih"
generator: n8n
lang: "es"
translationKey: "2026-12-28-compress-image-exact-size-kb"
tldr:
  - "Un compresor a tamaño objetivo busca ajustes de calidad y, cuando hace falta, reduce las dimensiones en píxeles hasta que el archivo cabe en el límite que escribiste."
  - "WebP suele ser entre una cuarta parte y un tercio más pequeño que JPEG con la misma calidad visible."
  - "El mayor ahorro viene del ancho, no del control de calidad. Una foto de 4000 píxeles rara vez necesita seguir midiendo 4000 píxeles de ancho."
  - "Conserva el original. Toda compresión es destructiva en cuanto guardas encima del archivo."
faq:
  - q: "¿Cómo comprimo una imagen a 100 KB?"
    a: "Abre el compresor de imágenes, suelta tu foto, elige Tamaño de archivo objetivo y escribe 100. La herramienta prueba niveles de calidad desde el 92 por ciento hacia abajo y, si la imagen sigue pesando demasiado, reduce su ancho por pasos hasta que el archivo cabe por debajo de 100 KB. Ves el nuevo tamaño y las dimensiones antes de descargar."
  - q: "¿Por qué mi foto se ve borrosa cuando la comprimo mucho?"
    a: "Un JPEG con calidad muy baja descarta el detalle fino en bloques de píxeles, así que los bordes se vuelven pastosos. Un mejor intercambio es mantener la calidad en torno al 80 por ciento y reducir el ancho en píxeles. Una foto de 1600 píxeles de ancho con calidad 80 suele verse mejor que una de 4000 píxeles con calidad 40, y pesa menos."
  - q: "¿Es seguro comprimir fotos en una herramienta del navegador?"
    a: "Es más seguro que subirlas. La página lee el archivo con la propia API de archivos del navegador y lo vuelve a codificar en memoria, así que la imagen nunca sale por la red. No hay copia en el servidor, ni cola, ni cuenta."
  - q: "¿Convertir a WebP rompe algo?"
    a: "Todos los navegadores actuales muestran WebP. Los casos en que falla son formularios antiguos y programas de escritorio que solo aceptan JPG o PNG. Cuando un formulario pide JPEG, elige JPEG en la herramienta. Si no, WebP da el archivo más pequeño."
  - q: "¿Puedo comprimir una captura de pantalla PNG sin convertirla en un JPEG borroso?"
    a: "Sí. Elige WebP como formato de salida: mantiene el texto nítido y la transparencia, y pesa mucho menos que PNG. Recurre a PNG solo cuando necesites píxeles sin pérdida, sabiendo que el archivo seguirá siendo grande."
---

Un portal de pasaportes pide 100 KB. Una solicitud de empleo limita las fotos a 200 KB. Un mercado rechaza todo lo que supere 1 MB. El formulario nunca explica cómo llegar a esa cifra, y el control de calidad de la mayoría de los editores de fotos no te dice qué tamaño tendrá el resultado hasta que ya lo has guardado.

Trabajar desde el límite hacia atrás es más fácil, y eso es lo que hace el [compresor de imágenes](/tools/image-compressor/) de este sitio.

## Qué hace realmente la compresión a tamaño objetivo

El tamaño de archivo de un JPEG o un WebP depende de tres cosas: las dimensiones en píxeles, el ajuste de calidad y lo recargada que esté la imagen. El ruido y la hierba comprimen mal. Una pared lisa se comprime hasta casi nada. Un compresor que solo mueve el control de calidad está adivinando, porque el mismo número de calidad da tamaños muy distintos en dos fotos diferentes.

Por eso la herramienta hace una búsqueda corta. Codifica tu imagen con una calidad del 92 por ciento. Si ya está por debajo de tu límite, listo. Si no, prueba ajustes de calidad entre el 30 y el 92 por ciento y se queda con el mejor que quepa. Si incluso la calidad más baja deja el archivo por encima del límite, reduce la imagen un 20 por ciento y repite.

Una prueba en este sitio concreta la diferencia: un JPEG ruidoso de 1,39 MB, de 1600 por 1000 píxeles, metido en el compresor con un límite de 200 KB salió a 199 KB, 819 por 512 píxeles, calidad 83.

## Por qué reducir las dimensiones gana a machacar la calidad

El ojo humano perdona más una imagen más pequeña que una mal codificada. La compresión JPEG divide la imagen en bloques de 8 por 8 píxeles y descarta detalle dentro de cada bloque. Con calidad 40 esos bloques se ven como manchas alrededor del texto y halos suaves alrededor de ramas y cabello. Con calidad 80 son invisibles, y el archivo sigue siendo pequeño si el ancho es razonable.

Las cámaras de los móviles producen fotos de 4000 píxeles de ancho porque el sensor es grande, no porque ninguna pantalla necesite eso. Para correo, chat y casi cualquier página web, 1600 píxeles de ancho sobran. Ese único cambio suele recortar el archivo un 80 por ciento antes de tocar ningún ajuste de calidad.

## Qué formato elegir

Con la misma calidad visible, WebP suele ser entre un 25 y un 35 por ciento más pequeño que JPEG y conserva la transparencia. JPEG sigue siendo la opción más segura cuando un formulario o un programa antiguo lo exige. PNG no tiene pérdida, lo que va bien para logotipos y capturas de pantalla pero es terrible para fotos: no tiene control de calidad, y un PNG fotográfico puede ser varias veces más grande que el JPEG original.

El compresor usa WebP por defecto y te deja cambiar a JPEG o PNG por lote. Si el portal de destino solo admite JPG, elige JPEG y fija el objetivo en torno al 85 por ciento del límite indicado, porque algunos portales redondean hacia arriba o añaden bytes propios.

## Pasos que cubren la mayoría de los formularios de subida

1. Suelta las imágenes en el compresor.
2. Elige Tamaño de archivo objetivo y escribe el límite en kilobytes.
3. Escoge el formato que acepte el formulario.
4. Opcional: escribe un ancho máximo, por ejemplo 1600, si la foto viene directa del móvil.
5. Comprueba el nuevo tamaño junto a cada archivo y descarga cada uno o todos juntos en un ZIP.

El ZIP también se monta en tu navegador, así que el lote nunca sale de tu equipo.

## El hábito que conviene mantener

Guarda el archivo original en un lugar seguro. La compresión es destructiva: en cuanto guardas encima de una foto a 200 KB, el detalle que quitaste no vuelve. Si tienes que enviar la misma foto a dos sitios con límites distintos, comprime desde la copia maestra cada vez en lugar de comprimir el resultado ya comprimido.

Para saber más sobre cuándo cambiar de formato, consulta la guía de [JPG, PNG y WebP](/blog/2026-12-28-jpg-png-webp-which-format-when/), o abre el [conversor](/tools/image-converter/) y el [eliminador de metadatos](/tools/remove-metadata/).
