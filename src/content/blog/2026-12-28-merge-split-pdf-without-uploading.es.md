---
title: "Cómo unir o dividir un PDF sin subirlo a una web cualquiera"
description: "Unir PDF y extraer rangos de páginas es sencillo si conoces las dos operaciones. Por qué no suele hacer falta subir nada y el único caso que no se conserva: las firmas."
pubDate: 2026-12-28
category: Web
tags: ["PDF", "Privacy", "Tools", "Merge PDF", "Split PDF"]
heroImage: /images/articles/merge-split-pdf-without-uploading.jpg
heroAlt: "Una pila de documentos en papel sujetos con un clip en una carpeta, con hojas sueltas deslizándose, y la palabra PDF e"
author: "Mr Salih"
generator: n8n
lang: "es"
translationKey: "2026-12-28-merge-split-pdf-without-uploading"
tldr:
  - "Unir copia las páginas de varios PDF en un documento nuevo en el orden que indiques."
  - "Dividir extrae las páginas que señalas, como 1-3,5, en un PDF o en un archivo por página dentro de un ZIP."
  - "Ejecutarlo en el navegador implica que el contrato o la factura nunca se alojan en el servidor de una web gratuita."
  - "Copiar páginas cambia los bytes, así que las firmas digitales dejan de coincidir; conserva los originales firmados."
faq:
  - q: "¿Cómo combino dos PDF en uno?"
    a: "Abre la herramienta de PDF, arrastra ambos archivos a la pestaña Unir, ordénalos con las flechas y pulsa Unir y descargar. El resultado contiene todas las páginas del primer archivo seguidas de todas las del segundo."
  - q: "¿Cómo extraigo páginas concretas de un PDF?"
    a: "En la pestaña Dividir, arrastra el PDF y escribe la lista de páginas, por ejemplo 1-3,5 o 8- para las páginas de la 8 hasta el final. Elige páginas seleccionadas en un PDF para obtener un único archivo más corto, o cada página como su propio PDF para recibir un ZIP con páginas sueltas."
  - q: "¿Es seguro un unidor de PDF online?"
    a: "Solo es tan seguro como la web. Las herramientas basadas en subida guardan una copia en su servidor, al menos temporalmente. Esta herramienta ejecuta una biblioteca de PDF en JavaScript dentro de tu navegador, así que los bytes del archivo nunca salen de tu dispositivo y el resultado se escribe en memoria."
  - q: "¿Por qué mi PDF firmado deja de ser válido después de unirlo?"
    a: "Una firma digital cubre los bytes exactos del archivo original. Copiar páginas a un documento nuevo cambia esos bytes, así que la firma ya no coincide. Deja intactos los PDF firmados y une las copias sin firmar."
---

Contratos, facturas, extractos bancarios, escaneos del DNI. Llegan en PDF y son los últimos archivos que deberías entregar a una web de la que nunca has oído hablar. Unir y dividir un PDF es una operación local pequeña, y la [herramienta para unir y dividir](/tools/pdf-merge-split/) ya lo hace en el navegador.

## Unir: un documento a partir de varios

Arrastra dos o más archivos a la pestaña Unir. Cada fila muestra el número de páginas y la posición; las flechas arriba y abajo cambian el orden y la cruz elimina un archivo. Al pulsar Unir se copian las páginas de cada archivo en un documento nuevo, en el orden mostrado, y se descarga como `merged.pdf`.

Usos habituales: una carta de presentación delante de un CV, recibos delante de un formulario de gastos, una página firmada delante de un contrato que no puedes volver a firmar, extractos mensuales reunidos en uno solo.

## Dividir: sacar lo que necesitas

La pestaña Dividir toma un PDF y una lista de páginas. `1-3,5` selecciona las páginas 1, 2, 3 y 5. Un guion al final, `8-`, significa de la página 8 hasta la última. `all` selecciona todo, lo que resulta útil con el modo "cada página como su propio PDF".

- **Páginas seleccionadas en un PDF** genera un único archivo más corto, con el nombre de las páginas que elegiste.
- **Cada página como su propio PDF** escribe un archivo por cada página seleccionada y los empaqueta en un ZIP creado localmente.

## Lo que no hará

No comprime escaneos, no aplica OCR a imágenes, no quita contraseñas ni edita el texto. Los archivos con una contraseña que impide abrirlos se rechazan con un mensaje de error. Y, como se ha dicho antes: los PDF firmados no se conservan, porque una firma está ligada a los bytes originales.

## Por qué esto pertenece al navegador

El formato PDF es complicado, pero estas dos operaciones solo leen objetos de página y escriben otros nuevos. Una biblioteca compilada a JavaScript hace eso en tu máquina, lo que elimina por completo el paso de subida: ninguna copia en un servidor de un documento que podría incluir tu número de DNI, ninguna cola, ninguna cuenta. La página también funciona sin conexión una vez cargada.

Si tu PDF es en realidad un montón de escaneos que acabaron pesando demasiado, el [compresor de imágenes](/tools/image-compressor/) se encarga de las imágenes y el [conversor](/tools/image-converter/) cambia el formato. Hay más herramientas en la [página de herramientas](/tools/).
