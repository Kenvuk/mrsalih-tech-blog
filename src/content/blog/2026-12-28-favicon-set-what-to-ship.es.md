---
title: "Un favicon ya son siete archivos: qué publicar para que el icono de tu pestaña deje de verse roto"
description: "Navegadores, iPhone y pantallas de inicio de Android piden cada uno un archivo de icono distinto. Por qué un solo favicon.ico ya no basta y cómo generar todo el conjunto desde una imagen."
pubDate: 2026-12-28
category: Web
tags: ["Favicon", "Web Design", "ICO", "Manifest", "Tools"]
heroImage: /images/articles/favicon-set-what-to-ship.jpg
heroAlt: "Un pequeño icono cuadrado ampliado en una fila de baldosas cada vez más grandes, con FAVICON impreso en la banda."
author: "Mr Salih"
generator: n8n
lang: "es"
translationKey: "2026-12-28-favicon-set-what-to-ship"
tldr:
  - "favicon.ico cubre a los clientes antiguos; los iconos PNG de 16, 32, 48, 180, 192 y 512 cubren navegadores, iOS y Android."
  - "Un web manifest con los iconos de 192 y 512 hace que funcionen los accesos directos en la pantalla de inicio de Android."
  - "Diseña para 16 píxeles: las formas rotundas sobreviven, el texto y los degradados se convierten en un borrón."
  - "Los navegadores cachean los favicons con saña; recarga forzada o una pestaña nueva para ver un reemplazo."
faq:
  - q: "¿Qué archivos contiene un conjunto completo de favicons?"
    a: "Como mínimo favicon.ico (con imágenes de 16, 32 y 48 píxeles dentro), archivos PNG de 16, 32 y 48 píxeles, un apple-touch-icon de 180 píxeles, además de iconos de 192 y 512 píxeles y un site.webmanifest que los referencia. Un SVG que incrusta el PNG ayuda a un renderizado nítido."
  - q: "¿Cómo los genero todos a partir de un solo logotipo?"
    a: "Usa el generador de favicons: suelta una imagen cuadrada de 512 píxeles o más, elige recortar o rellenar y descarga el ZIP. Contiene el ICO, todos los tamaños PNG, el SVG, el manifest y el fragmento de head que debes pegar en tu HTML."
  - q: "¿Por qué mi favicon sigue siendo el antiguo?"
    a: "Los navegadores cachean los favicons de forma agresiva. Tras reemplazar los archivos, recarga forzada (Ctrl+Shift+R) o abre una ventana privada; algunos navegadores solo se actualizan tras un reinicio completo."
  - q: "¿El favicon afecta al SEO?"
    a: "No a los rankings directamente, pero Google muestra el icono del sitio junto a los resultados en la búsqueda móvil y en las pestañas. Un icono claro y un manifest coherente hacen que un sitio parezca cuidado, lo que ayuda al clic."
---

Haz clic derecho en cualquier sitio grande y encontrarás siete u ocho archivos de icono, no uno. No es hinchazón por capricho: cada dispositivo pide un tamaño y una forma distintos, y un sitio que solo publica favicon.ico acaba con un icono estirado en la pantalla de inicio de un iPhone y una baldosa en blanco en Android. El [generador de favicons](/tools/favicon-generator/) construye todo el conjunto a partir de una sola imagen cuadrada.

## El conjunto, y quién lee qué

- **favicon.ico** con imágenes de 16, 32 y 48 píxeles dentro. Los navegadores antiguos y los accesos directos de Windows todavía lo piden.
- **Iconos PNG de 16, 32 y 48** enlazados con `<link rel="icon">`. Los navegadores modernos prefieren estos.
- **apple-touch-icon.png de 180 píxeles.** Acceso directo en la pantalla de inicio de iPhone y iPad, que se muestra tal cual y sin transparencia.
- **Iconos PNG de 192 y 512 píxeles más site.webmanifest.** El aviso de instalación y el icono de la pantalla de inicio de Android salen del manifest.
- **favicon.svg.** Un envoltorio vectorial alrededor del icono nítido; los navegadores que admiten favicons en SVG lo eligen primero.

## Diseña para el tamaño más pequeño

El icono de 16 píxeles es el que la gente ve de verdad más a menudo, sentado en una pestaña con quince vecinos. Ganan las formas rotundas: una letra gruesa, un logotipo sencillo de dos colores, una baldosa sólida. Los trazos finos y el texto pequeño desaparecen. Usa la tira de vista previa del generador para comprobar cómo se ve tu ilustración reducida a 16 y 32 píxeles antes de darla por buena.

## Conectarlo todo

Pega el fragmento de head en todas las páginas y coloca los archivos en la carpeta raíz del sitio. El fragmento apunta a `/favicon.ico`, a los PNG, al icono de Apple touch y a `/site.webmanifest`. El manifest es JSON: nombre, nombre corto, los iconos de 192 y 512, color del tema y color de fondo.

Luego acuérdate de la caché. Los navegadores guardan los iconos durante horas; una recarga forzada o una ventana privada es la única forma honesta de comprobar tu cambio.

## Por qué generar en el navegador

Un generador de favicons lee una imagen y hace el redimensionado para siete tamaños, así que el trabajo ocurre en una fracción de segundo sobre un canvas. Nada, ni siquiera un logotipo sin publicar, necesita salir de tu ordenador, y el ICO y el ZIP se construyen con código ahí mismo, en la página. Si tu imagen de origen necesita redimensionarse primero a un cuadrado, el [redimensionador de imágenes](/tools/image-resizer/) se encarga; el [compresor](/tools/image-compressor/) mantiene ligeros los PNG finales.
