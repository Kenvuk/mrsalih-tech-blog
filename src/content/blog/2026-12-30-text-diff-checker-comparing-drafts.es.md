---
title: "Comparar dos textos sin subirlos: cómo funcionan realmente los diffs por líneas"
description: "Qué hace una herramienta de diff con dos versiones de un texto, por qué las inserciones no rompen la comparación, cuándo ignorar espacios y por qué los borradores y contratos deben quedarse en tu e..."
pubDate: 2026-12-30
category: Web
tags: ["Text Diff", "Editing", "Developer Tools", "Privacy"]
heroImage: 
heroAlt: ""
author: "Mr Salih"
generator: n8n
lang: "es"
translationKey: "2026-12-30-text-diff-checker-comparing-drafts"
tldr:
  - "Un diff por líneas divide ambos textos en líneas e indica qué se añadió, se eliminó o quedó sin cambios."
  - "La coincidencia por subsecuencia común más larga evita que un párrafo nuevo haga parecer cambiado el resto del archivo."
  - "Ignorar espacios e ignorar mayúsculas afectan solo a la comparación, no al texto que ves."
  - "Comparar texto en local mantiene contratos, borradores y configuraciones fuera de un servidor de terceros."
faq:
  - q: "¿Cómo comparo dos versiones de un texto?"
    a: "Pega la versión antigua a la izquierda y la nueva a la derecha del Text Diff Checker y pulsa Comparar. Cada línea se marca como sin cambios, añadida o eliminada, con números de línea para ambos lados, y una línea de estado las cuenta."
  - q: "¿Una nueva sangría aparece como un cambio?"
    a: "Por defecto sí, porque los caracteres son distintos. Activa Ignorar espacios para reducir las secuencias de espacios y tabulaciones antes de comparar, y las líneas con nueva sangría dejan de aparecer como cambios; la salida sigue mostrándolas tal como las escribiste."
  - q: "¿Por qué un solo párrafo insertado no marca como cambiado todo lo que viene después?"
    a: "La comparación usa coincidencia por subsecuencia común más larga, no igualdad posición por posición. Encuentra la secuencia más larga de líneas idénticas que se pueden emparejar en orden e informa solo del hueco como añadido, de modo que el resto del documento vuelve a alinearse."
---

Dos versiones del mismo documento casi nunca son distintas en todas partes. Son distintas en tres sitios: una frase reescrita aquí, un párrafo añadido allá, una cláusula eliminada al final. Encontrar esos tres sitios a ojo es lento y, peor aún, es el tipo de lentitud que hace que la gente se salte la comparación. Una herramienta de diff lo convierte en un vistazo: líneas sin cambios en gris, añadidos en verde, eliminaciones en rojo.

## La idea que hay detrás de un diff por líneas

La herramienta corta ambos textos en líneas y plantea una pequeña pregunta de optimización: ¿cuál es la secuencia más larga de líneas que aparece en el mismo orden en ambos textos? Esa secuencia es el núcleo común: todo lo que no está en ella es lo que cambió. El algoritmo clásico la responde con una tabla: para cada par de posiciones guarda la longitud del sufijo común más largo que empieza ahí y luego recorre la tabla desde arriba produciendo el guion de edición.

Como la coincidencia depende del orden y no de la posición, insertar un párrafo no desplaza el significado de cada línea que viene debajo. El bloque insertado se marca como añadido y la siguiente línea idéntica vuelve a encajar en su sitio. Esa es la propiedad que hace legibles los diffs, y la razón por la que la salida se parece a `git diff` y no a un resaltado de cada línea que bajó una posición.

## Las eliminaciones van antes que los añadidos

Dentro de un bloque cambiado la convención es primero las eliminaciones y después los añadidos. Una línea editada en su sitio aparece, por tanto, como una línea roja seguida inmediatamente de una verde: la frase antigua y su sustituta. Así lo presentan los archivos de parche y todas las herramientas de revisión de código, y permite recorrer un bloque largo con rapidez: busca el par rojo/verde para ver dónde se reescribió una idea.

## Espacios, mayúsculas y el límite de tamaño

Dos opciones cubren la mayoría de las discrepancias que no son reales: Ignorar espacios reduce las secuencias de espacios y tabulaciones, lo que elimina el ruido de las nuevas sangrías y de los espacios finales; Ignorar mayúsculas trata `Hello` y `hello` como iguales. Ambas normalizan solo para la comparación: las filas siguen mostrando tus caracteres originales, así que nunca pierdes la grafía que escribiste.

La coincidencia exacta necesita una tabla de líneas × líneas. Eso es instantáneo hasta unas dos mil líneas por lado y crece de forma cuadrática a partir de ahí, así que la herramienta limita ahí la comparación exacta y recurre a un recorrido posición por posición, avisándote de que lo ha hecho. Para repositorios completos, una herramienta de terminal es la elección adecuada; para un borrador de artículo, un contrato o un archivo de configuración, nunca es la limitación.

## Por qué la comparación debe quedarse en tu dispositivo

Los textos que la gente compara son privados más veces de las que parece: un contrato que alguien envió, una declaración de intenciones, un archivo de configuración con credenciales, código fuente bajo un NDA. Enviar ambas versiones a un servicio web significa que ese servicio ahora las tiene. El Text Diff Checker de este sitio es una página estática: la comparación se ejecuta en la pestaña del navegador, no se transmite nada después de cargar la página y sigue funcionando sin conexión. Copia el informe de `+`/`−` en un mensaje o un ticket cuando necesites compartir el resultado.

## Dónde ayuda en la práctica

Los autores lo usan para ver exactamente qué cambió un editor en un borrador que creían conocer. Los traductores comparan dos revisiones de un pasaje. Los desarrolladores revisan un parche sin clonar un repositorio. Y cualquiera que reciba una versión "revisada" de un acuerdo que ya firmó puede confirmar en diez segundos si el cambio es una coma o una cláusula.
