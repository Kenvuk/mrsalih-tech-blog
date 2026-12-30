---
title: "CSV a JSON y vuelta: qué se rompe de verdad y cómo evitarlo"
description: "Comas dentro de nombres, puntos y coma del Excel francés, saltos de línea entrecomillados, ceros a la izquierda. Una mirada práctica a convertir filas de hoja de cálculo en objetos JSON y viceversa."
pubDate: 2026-12-30
category: Web
tags: ["CSV", "JSON", "Data", "Developer Tools"]
heroImage: 
heroAlt: ""
author: "Mr Salih"
generator: n8n
lang: "es"
translationKey: "2026-12-30-csv-to-json-converter-explained"
tldr:
  - "CSV y JSON transportan la misma tabla, pero discrepan en encabezados, entrecomillado, valores ausentes y tipos."
  - "Los puntos y coma aparecen en CSV escritos por Excel en francés, árabe y otros idiomas porque la coma es el separador decimal."
  - "Los campos entrecomillados pueden contener delimitadores y saltos de línea; un split ingenuo los rompe."
  - "Adivinar tipos es cómodo, pero debería desactivarse para teléfonos, códigos postales e identificadores con ceros a la izquierda."
faq:
  - q: "¿Cómo convierto un archivo CSV a JSON sin subirlo?"
    a: "Pega el CSV en el conversor de CSV a JSON de este sitio o arrastra el archivo hasta él. El análisis se ejecuta en la pestaña del navegador: la primera fila se convierte en las claves, cada fila siguiente en un objeto, y el resultado se puede copiar o descargar como archivo .json."
  - q: "¿Por qué mi CSV se abrió en una sola columna en Excel?"
    a: "Excel, en los idiomas que usan la coma como separador decimal, espera puntos y coma entre columnas. El conversor detecta el delimitador en la primera línea (coma, punto y coma, tabulador o barra vertical) y te permite cambiarlo y elegir el delimitador del CSV descargado."
  - q: "¿Cómo se tratan los campos ausentes al convertir JSON a CSV?"
    a: "La herramienta reúne la unión de todas las claves de todos los objetos en el orden en que aparecen por primera vez y rellena los valores ausentes con una celda vacía. Así las columnas quedan alineadas aunque los objetos JSON tengan formas ligeramente distintas."
---

Las hojas de cálculo y las API describen la misma tabla: filas y columnas, celdas que contienen texto o números. Sin embargo, los formatos de archivo que usan no se ponen de acuerdo en casi nada más. CSV es una lista plana de líneas con un delimitador y sin tipos. JSON es texto estructurado donde cada valor tiene un nombre, y los arrays de objetos son la forma en que casi todas las API web devuelven datos. Pasar de uno a otro es una de esas tareas pequeñas que parecen triviales hasta que el primer archivo con una coma en el nombre de un cliente lo rompe.

## Qué permite realmente un archivo CSV

La RFC 4180, ampliamente utilizada, describe las reglas habituales: campos separados por un delimitador, registros separados por saltos de línea, y un campo que contiene el delimitador, una comilla o un salto de línea debe ir entre comillas dobles, con las comillas internas duplicadas. Esa última regla es donde fallan los conversores ingenuos. `"Rahali, Salih"` es una celda, no dos. Una celda puede incluso abarcar tres líneas, como una dirección escrita con saltos de línea, y seguir siendo un único valor. Un analizador de verdad es una pequeña máquina de estados: dentro de las comillas un delimitador es texto, fuera de ellas separa; dos comillas consecutivas dentro de un campo entrecomillado equivalen a una comilla literal.

## El problema del punto y coma

Abre un archivo separado por comas en Excel con un idioma francés o árabe y toda la línea cae en la columna A. La razón es histórica: en esos idiomas la coma es el separador decimal (`3,14`), así que el separador de listas pasó a ser el punto y coma. Excel escribe CSV con puntos y coma allí, y muchas exportaciones de administraciones públicas y bancos hacen lo mismo. Un conversor que da por hecho la coma produce una sola columna inservible. Detectar el delimitador recorriendo la primera línea fuera de las comillas en busca de comas, puntos y coma, tabuladores y barras verticales, y luego dejar que elijas tú, resuelve ambos mundos.

## De CSV a JSON

Con una fila de encabezado, la conversión es directa: cada fila siguiente se convierte en un objeto cuyas claves salen del encabezado, y los valores son cadenas salvo que actives la adivinación de tipos. Adivinar convierte `42` en un número, `3.5` en un decimal, `true` y `false` en booleanos y las celdas vacías en null. También, correctamente, deja `007`, `+212600000000` y `75001` como texto: son identificadores, no cantidades, y redondearlos o quitarles los ceros los corrompería. Sin encabezado, las filas se convierten en arrays de valores, que es lo que suelen esperar los cuadernos de machine learning y las bibliotecas de gráficos.

## De JSON de vuelta a CSV

El viaje de vuelta tiene una sutileza: los objetos JSON no tienen por qué compartir forma. Una fila puede tener una clave `email` y la siguiente no. El conversor recorre todos los objetos, toma la unión de claves en el orden en que se descubren y escribe una celda vacía donde falte una clave, de modo que las columnas nunca se desplazan. Los valores que contienen el delimitador, comillas o saltos de línea se entrecomillan; los objetos y arrays anidados se serializan como JSON dentro de la celda para que nada se descarte en silencio.

## Privacidad y dónde se ejecuta esto

Las exportaciones rara vez son anónimas. Contienen nombres, correos, teléfonos, referencias de pedido y precios. La herramienta de CSV a JSON de este sitio es una página estática: el análisis, la conversión, la vista previa y la descarga ocurren en la pestaña del navegador. No se sube nada, no se almacena ningún archivo y, tras la primera carga, la página funciona sin conexión. Para una exportación de clientes, esa es la diferencia entre una tarea normal y un incidente de protección de datos.
