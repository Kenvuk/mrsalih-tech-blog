---
title: "Páginas de PDF como imágenes: cuándo necesitas JPG y qué significa realmente el DPI"
description: "Un PDF guarda instrucciones, no píxeles. Convertir una página en imagen implica elegir una resolución: esto es lo que producen de verdad 72, 150 y 300 DPI."
pubDate: 2026-12-30
category: Web
tags: ["PDF", "Images", "DPI", "Tools"]
heroImage: 
heroAlt: "Página de PDF renderizada como imagen a distintas resoluciones"
author: "Mr Salih"
generator: n8n
lang: "es"
translationKey: "2026-12-30-pdf-to-images-what-dpi-means"
tldr:
  - "El PDF es un formato de impresión medido en puntos, 72 por pulgada, no una imagen."
  - "El DPI define cuántos píxeles se convierte cada punto: a 300 DPI una página A4 mide 2480 × 3508 píxeles."
  - "JPG va bien para fotos y páginas normales; PNG es más nítido para texto pequeño y dibujos lineales."
  - "pdf.js renderiza las páginas por completo en el navegador, así que los PDF privados nunca salen del dispositivo."
faq:
  - q: "¿Cómo convierto una página de PDF a JPG?"
    a: "Arrastra el PDF a la herramienta PDF to Images, elige JPG y una resolución, y pulsa Convert. pdf.js renderiza cada página en un canvas dentro de tu navegador y la ofrece como miniatura con un botón Download; 'Download all' las empaqueta en un ZIP."
  - q: "¿Qué resolución debo usar para imprimir?"
    a: "300 DPI, que da unos 2480 × 3508 píxeles para A4. Para pantallas y para compartir, 150 DPI es más que suficiente y los archivos pesan cuatro veces menos; 72 DPI equivale a un píxel por punto y solo sirve para vistas previas rápidas."
  - q: "¿Puedo convertir solo determinadas páginas?"
    a: "Sí: escribe un rango como 1-3,7 en el campo Pages. Las páginas se numeran según el orden del archivo empezando por 1, no según el número impreso en ellas."
---

Hay dos formatos a los que se llama "el documento" y que no se comportan en nada igual. Un PDF es una descripción de página: texto con referencias a fuentes, líneas vectoriales, imágenes incrustadas, transparencia, escrito para una página medida en puntos, donde una pulgada son 72 puntos. Un JPG es una rejilla de píxeles de color. Convertir un PDF en imágenes significa pedirle a un renderizador que lea las instrucciones de dibujo y las pinte sobre una rejilla de píxeles, y el tamaño de esa rejilla es la única decisión real que tomas.

## El número que importa: el DPI

El DPI, puntos por pulgada, es el factor de escala entre puntos y píxeles. A 72 DPI, un punto del PDF es un píxel y la página se renderiza exactamente como llenaría una ventana con zoom al 100 %. A 150 DPI, cada punto pasa a ser unos 2,08 píxeles. A 300 DPI son 4,17 píxeles, lo que convierte una página A4 (595 × 842 puntos) en 2480 × 3508 píxeles, una imagen de calidad de impresión estándar. El tamaño del archivo crece con el cuadrado de ese factor: pasar de 150 a 300 DPI supone aproximadamente cuatro veces más píxeles, así que cuenta con JPEG más pesados y unos segundos extra por página.

## JPG o PNG

- **JPG** para casi todo: páginas de texto, escaneos, fotos, facturas. La compresión es con pérdida, pero a calidad 0.9 no se nota; los archivos son pequeños.
- **PNG** cuando la exactitud importa: capturas de texto, dibujos lineales, diagramas, cualquier cosa con bordes nítidos o colores planos. Pesa más, pero no deja artefactos de anillo alrededor de las letras.

## Cuándo convertir páginas es la decisión correcta

Portales de trámites que solo aceptan imágenes, presentaciones de diapositivas que necesitan una página como imagen, compartir por chat ("mándame la página 3"), vistas previas para una lista de documentos, una página de firma que hay que rellenar en una app que solo maneja imágenes. Cuando el destino sigue aceptando PDF, conservar el PDF es mejor: el texto sigue siendo seleccionable y buscable. Si necesitas la dirección contraria, varias fotos en un solo PDF, la <a href="/tools/image-to-pdf/">herramienta Images to PDF</a> lo hace, y <a href="/tools/pdf-merge-split/">Merge &amp; Split</a> reordena las páginas.

## Privacidad: el renderizador se ejecuta en tu pestaña

El motor que renderiza la <a href="/tools/pdf-to-images/">herramienta PDF to Images</a> de este sitio es pdf.js, el renderizador de PDF de código abierto de Mozilla que se usa dentro de Firefox, compilado para el navegador. Lee el archivo de tu disco, dibuja cada página en un canvas y entrega los píxeles al codificador JPEG/PNG del propio navegador. No se sube nada, algo que importa porque los PDF que la gente convierte en imágenes suelen ser extractos bancarios, contratos y pasaportes. La misma herramienta descarga páginas sueltas o las empaqueta todas en un ZIP con unas pocas líneas de JavaScript.
