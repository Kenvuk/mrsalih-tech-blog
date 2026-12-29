---
title: "Por qué el texto árabe con tashkeel rompe la búsqueda y cómo limpiarlo"
description: "Las harakat son útiles en un Corán o en un libro infantil y un estorbo en una base de datos. Qué hacen el tashkeel, el tatweel y los dígitos mezclados al emparejar texto, y cómo eliminarlos en una..."
pubDate: 2026-12-28
category: Technology
tags: ["Arabic", "Tashkeel", "Search", "Text", "Tools"]
heroImage: /images/articles/remove-arabic-tashkeel-for-search.jpg
heroAlt: "Formas de letras árabes dispuestas sobre tiras de papel rayado con pequeñas marcas diacríticas que se cepillan, con TA"
author: "Mr Salih"
generator: n8n
lang: "es"
translationKey: "2026-12-28-remove-arabic-tashkeel-for-search"
tldr:
  - "El tashkeel (harakat) son marcas de vocalización; una búsqueda de una palabra sin marcas no encuentra la copia vocalizada porque los bytes difieren."
  - "El tatweel, el carácter que estira la letra, rompe el emparejamiento igual de mal que los diacríticos."
  - "Elimina las marcas antes de indexar, crear slugs, hashtags o comparar texto; conserva el original vocalizado para uso religioso o educativo."
  - "La eliminación no es reversible, así que copia primero."
faq:
  - q: "¿Cómo elimino el tashkeel de un texto árabe?"
    a: "Abre el eliminador de tashkeel árabe, pega el texto y la versión limpia aparece al instante en el segundo cuadro. Cópiala con el botón. La eliminación de tatweel está activada por defecto; la normalización de alef y la conversión de dígitos son interruptores opcionales."
  - q: "¿Qué caracteres se eliminan?"
    a: "Fatha, damma, kasra, sukun, shadda, las formas de tanween, el alef volado (U+0670), las marcas de anotación coránica (U+06D6 a U+06ED) y las marcas extendidas (U+0610 a U+061A). Las letras ordinarias y la hamza se mantienen salvo que actives la normalización de alef."
  - q: "¿Qué es el tatweel?"
    a: "El carácter kashida (ـ U+0640) que estira la conexión de una letra. Parece inofensivo, pero hace que el texto sea distinto del mismo texto escrito sin él, así que fallan tanto la búsqueda como la deduplicación."
  - q: "¿Es seguro pegar ahí texto árabe privado?"
    a: "Sí: la conversión son unas cuantas expresiones regulares que se ejecutan en tu navegador. No se sube nada y la página funciona sin conexión una vez cargada."
---

La escritura árabe representa las consonantes con letras completas y, opcionalmente, añade pequeñas marcas arriba y abajo para las vocales breves y la duplicación. Esas marcas, el tashkeel o harakat, son imprescindibles en el Corán, en la poesía y en los libros escolares. En una aplicación web son una fábrica de errores: la misma palabra escrita con y sin harakat son dos cadenas distintas para cualquier índice de búsqueda, cualquier comparación en base de datos y cualquier generador de slugs.

El [eliminador de tashkeel árabe](/tools/arabic-tashkeel/) lo resuelve con un solo pegado.

## Qué es exactamente lo que estorba

Tres cosas rompen el emparejamiento de texto árabe con más frecuencia:

1. **Harakat** (fatha, damma, kasra, sukun, shadda, tanween). Una etiqueta guardada como مُحَمَّد no coincidirá con un usuario que escriba محمد.
2. **Tatweel (ـ)**, la letra que solo estira una conexión por caligrafía. «كتـــاب» y «كتاب» se ven casi iguales y se comparan como cadenas distintas, y copiar desde un PDF suele insertarlo.
3. **Conjuntos de dígitos.** Los árabe-índicos ٠-٩ y las formas extendidas persas aparecen en la entrada del usuario donde los formularios esperan 0-9.

Un cuarto caso, más delicado, es la familia del alef: أ إ آ son grafías distintas, así que reducirlas a ا resulta cómodo para la búsqueda pero cambia la forma de la palabra. La herramienta mantiene ese interruptor desactivado por defecto.

## Una pasada de limpieza, paso a paso

Pega el texto en el primer cuadro. Con los interruptores por defecto elimina los diacríticos y el tatweel mientras escribes e informa de cuántas marcas se han quitado, de modo que un documento grande se puede verificar de un vistazo. Activa la normalización de alef para indexar en búsquedas y la conversión de dígitos cuando una hoja de cálculo o un formulario necesiten dígitos latinos.

Los usos típicos: normalizar nombres de producto y palabras clave antes de construir un índice de búsqueda o una URL, comparar dos copias de un documento traducido, limpiar hashtags, preparar subtítulos o rótulos para procesamiento automático, o simplemente hacer legible un pasaje pegado.

## La única regla que hay que respetar

La eliminación no es reversible: los bytes de las marcas desaparecen. Conserva la versión vocalizada original si hay alguna posibilidad de que la necesites (texto religioso, material didáctico, poesía) y limpia una copia. Si estás construyendo un pipeline de búsqueda, mantén una columna vocalizada y una columna de índice en lugar de sobrescribir el origen.

## Local, rápido y privado

Toda la herramienta son expresiones regulares en JavaScript en la página que ya tienes abierta. Sin subidas, sin peticiones a un servidor, funciona sin conexión. Eso importa en documentos sobre los que la gente tiene cautela, desde memorandos internos hasta mensajes personales.
