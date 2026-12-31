---
title: "Archivos ZIP: qué contienen de verdad y cuándo siguen siendo útiles"
description: "Un ZIP es un pequeño catálogo más datos comprimidos, y sigue igual desde 1989. Qué comprime bien DEFLATE, qué no, y por qué las herramientas locales de ZIP son más seguras."
pubDate: 2026-12-30
category: Technology
tags: ["ZIP", "Compression", "Files", "Tools"]
heroImage: 
heroAlt: ""
author: "Mr Salih"
generator: n8n
lang: "es"
translationKey: "2026-12-30-zip-files-explained"
tldr:
  - "Un ZIP es un catálogo de entradas (nombre, tamaño, suma de comprobación CRC, método) seguido de los datos."
  - "El texto, CSV, JSON y HTML se comprimen a una fracción; JPEG, PNG y vídeo apenas se reducen."
  - "Crear y extraer ZIP es puro trabajo de CPU, así que puede ejecutarse en la pestaña del navegador sin subir nada."
  - "Los ZIP protegidos con contraseña requieren un tratamiento especial y las herramientas de navegador no los leen."
faq:
  - q: "¿Cómo comprimo archivos en ZIP sin instalar nada?"
    a: "Usa la herramienta ZIP Files de este sitio: elige Create ZIP, suelta los archivos, ponle nombre al archivo comprimido y descárgalo. O elige Extract ZIP para abrir un archivo comprimido y descargar su contenido. Todo se ejecuta en el navegador con fflate, una pequeña biblioteca de compresión en JavaScript."
  - q: "¿Por qué un ZIP con fotos apenas se reduce?"
    a: "Los archivos JPEG y PNG ya están comprimidos. DEFLATE solo puede encontrar secuencias de bytes repetidas, y los datos de imagen casi no tienen ninguna. Como mucho te ahorras el sobrecoste de empaquetado del ZIP, de unos pocos puntos porcentuales: la finalidad del ZIP es agrupar muchos archivos en uno, no reducir fotos."
  - q: "¿Hay un límite de tamaño?"
    a: "No hay límite del lado del servidor, porque no hay servidor: el archivo comprimido se construye a partir de archivos que ya están en tu disco, así que el techo es la memoria que puede usar la pestaña del navegador. Unos cientos de megabytes van bien en un ordenador de sobremesa; en móviles el margen es más ajustado."
---

El formato ZIP es más antiguo que la World Wide Web y ha sobrevivido a todos sus rivales. Su diseño es casi aburrido a propósito: un directorio central al final del archivo enumera cada entrada con su nombre, tamaños, una suma de comprobación CRC-32 y el método de compresión; a continuación van los datos de cada entrada. Los lectores saltan al directorio y luego se desplazan hasta la entrada que necesitan. Esa sencillez explica por qué cualquier sistema operativo, teléfono o unidad en la nube abre ZIP sin pensarlo.

## Qué hace realmente la compresión

El método habitual dentro de los ZIP es DEFLATE, una combinación de LZ77 (buscar secuencias de bytes repetidas y apuntar hacia atrás a ellas) y codificación Huffman (dar códigos más cortos a los símbolos frecuentes). Los datos de tipo texto, como exportaciones CSV, JSON, código fuente, HTML o registros, se comprimen muy bien porque los patrones se repiten. Los datos ya comprimidos, como fotos JPEG, imágenes PNG, vídeo MP4 u otros ZIP, tienen una entropía alta por construcción y apenas se mueven. Por eso comprimir en ZIP una carpeta de fotos ahorra casi nada, mientras que comprimir una carpeta de documentos puede reducirla entre un 80 y un 90 %. El instrumento de medida es el CRC-32 del catálogo: cada entrada lleva uno para poder detectar la corrupción tras la transferencia.

## Cuándo sigue teniendo sentido usar ZIP

- **Agrupar** adjuntos para un correo, un formulario que admite un solo archivo o una entrega a un cliente.
- **Archivar** un conjunto de documentos para que sigan juntos y se conserve el nombre de la carpeta.
- **Reducir** el tamaño de datos con mucho texto antes de enviarlos a algún sitio.
- **Descargar muchos archivos** de un sitio que los ofrece como un único archivo comprimido.

Cuándo no: enviar un solo PDF (comprimir el propio PDF rara vez sirve) o «comprimir fotos»; para eso usa un compresor de imágenes que vuelva a codificar los píxeles.

## Por qué ejecutarlo en el navegador

Las herramientas ZIP en línea funcionan todas igual: subes el archivo comprimido y te lo devuelven. Ese ida y vuelta supone tanto un coste de privacidad (contratos, facturas y escaneos de documentos de identidad pasan por el servidor de un desconocido) como un límite práctico: topes de subida, conexiones lentas, esperas. La compresión es solo CPU y memoria, así que puede ocurrir en la pestaña. La <a href="/tools/zip-files/">herramienta ZIP Files</a> usa fflate, una pequeña biblioteca de JavaScript puro, para crear archivos comprimidos (DEFLATE nivel 6) y leer los existentes, listando cada entrada con sus tamaños y permitiéndote descargar los archivos de uno en uno o todos a la vez. Como no hay servidor, no hay límite de subida: solo la memoria que tu navegador esté dispuesto a dar a la página.

Una advertencia: los archivos comprimidos protegidos con contraseña no se pueden abrir aquí. El cifrado en los ZIP existe en varias variantes incompatibles y esta herramienta nunca maneja contraseñas.
