---
title: "Strata es un motor de inferencia local con licencia MIT, y su lista de modelos es la verdadera historia"
description: "Strata es un motor de inferencia en C++ con instalación en un clic, más de 70.000 estrellas y licencia MIT. Ejecuta modelos grandes en GPU de consumo, pero el desbordamiento a RAM tiene un coste real."
pubDate: 2026-12-28
category: Open Source
tags: ["Strata", "Local AI", "Inference Engine", "MIT Licence", "GGUF", "Consumer Hardware"]
heroImage: /images/articles/strata-local-inference-engine-mit-licence.jpg
heroAlt: "Losas translúcidas apiladas en abstracto, con brillo verde lima y cian sobre un fondo violeta oscuro."
author: "Mr Salih"
generator: n8n
lang: "es"
translationKey: "2026-12-28-strata-local-inference-engine-mit-licence"
tldr:
  - "Strata es un motor de inferencia en C++ con licencia MIT de Niko1221 que ejecuta modelos abiertos grandes en hardware de consumo de NVIDIA, AMD, Intel y Apple Silicon."
  - "Incluye instaladores de un clic para Windows, Linux y Mac, sin necesidad de cuenta."
  - "Su función estrella son los paquetes de modelos curados con requisitos explícitos de VRAM y RAM, además de desbordamiento automático a RAM y SSD en tarjetas más pequeñas."
  - "El repositorio tiene 70.390 estrellas y 7.904 forks, pero también 2.544 issues abiertas, una señal de la carga de soporte."
  - "Los modos de desbordamiento permiten que una tarjeta de 6 GiB arranque un modelo, pero no lo hacen rápido; el README lo dice sin rodeos."
faq:
  - q: "¿Qué es Strata?"
    a: "Strata es un motor de inferencia de código abierto escrito en C++ que ejecuta modelos grandes de lenguaje y visión en local en ordenadores de consumo. Ofrece instaladores de un clic para Windows, Linux y Mac y es compatible con hardware de Intel, AMD, Nvidia y Apple. El proyecto está alojado en github.com/Niko1221/Strata bajo licencia MIT."
  - q: "¿Strata es gratuito?"
    a: "Sí. El código tiene licencia MIT, que permite uso comercial, modificación y redistribución siempre que se conserve el aviso de copyright. El README también enlaza a GitHub Sponsors y Buy Me a Coffee para apoyo opcional. Los pesos de los modelos tienen sus propias licencias, así que revisa la ficha de cada modelo antes de usarlo comercialmente."
  - q: "¿Qué hardware necesita Strata?"
    a: "El README indica compatibilidad con gráficas NVIDIA, AMD, Intel Arc y Apple Silicon, con desbordamiento automático a RAM y un pool de VRAM para expertos activos. Algunos paquetes arrancan en una tarjeta gráfica de 6 GiB o en un Mac de 16 GiB, y DeepSeek-V4.1-Flash-1214 aparece como ejecutable en 12 GiB o más. Los paquetes más grandes recomiendan entre 24 GiB y 47 GiB de VRAM y RAM combinadas."
  - q: "¿Strata funciona sin conexión y sin cuenta?"
    a: "El README afirma que no hace falta cuenta y que Strata es gratuito, de código abierto y tuyo para ejecutarlo en tu escritorio o con herramientas de programación. La primera descarga de modelos sí requiere conexión a internet. Después, la inferencia se ejecuta en tu propia máquina."
  - q: "¿Por qué Strata tiene tantas issues abiertas?"
    a: "El repositorio muestra 2.544 issues abiertas frente a 70.390 estrellas y 7.904 forks. Esa proporción es habitual en proyectos de crecimiento rápido que dan soporte a muchas combinaciones de hardware. Significa que conviene buscar en hilos existentes antes de abrir un bug y leer las notas de versión antes de actualizar."
  - q: "¿Strata es lo mismo que la startup de YC llamada Strata?"
    a: "No. Una publicación de lanzamiento en Hacker News describe otra empresa, Strata (YC P25), que ofrece un servidor MCP para gestionar herramientas de IA. El repositorio del que hablamos aquí es Niko1221/Strata, un motor de inferencia local. Los nombres coinciden, así que comprueba la URL antes de descargar nada."
sources:
  - title: "Niko1221/Strata on GitHub"
    url: "https://github.com/Niko1221/Strata"
  - title: "DeepSeek-V4.1-Flash-1214 model card"
    url: "https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214"
  - title: "ISTA-DASLab GSQ-RCO GGUF for DeepSeek-V4.1-Flash-1214"
    url: "https://huggingface.co/ISTA-DASLab/DeepSeek-V4.1-Flash-1214-GSQ-RCO-GGUF"
  - title: "Strata packs for Qwen4-35B-A3B"
    url: "https://huggingface.co/strata-engine/Qwen4-35B-A3B-Strata"
  - title: "Launch HN: Strata (YC P25), a different company with the same name"
    url: "https://news.ycombinator.com/item?id=45347914"
---

Strata es un motor de inferencia en C++ con licencia MIT que ejecuta modelos abiertos grandes en ordenadores de consumo corrientes, con instaladores de un clic para Windows, Linux y Mac y sin necesidad de cuenta. Importa ahora porque el proyecto acumula 70.390 estrellas y 7.904 forks desde su creación el 24 de septiembre de 2026, lo que lo convierte en una de las herramientas de IA local de crecimiento más rápido del año. Lo interesante no es el instalador. Es la lista curada de modelos, que te dice exactamente cuánta memoria necesita cada paquete antes de descargarlo.

## Qué es Strata en realidad

Strata es un repositorio en [github.com/Niko1221/Strata](https://github.com/Niko1221/Strata). El README lo describe como una forma de ejecutar IA potente en tu propio ordenador, para chat, código e imágenes, en local. El proyecto está escrito en C++ y se publica bajo licencia MIT, que permite uso comercial, modificación y redistribución siempre que se conserve el aviso de copyright.

El README presenta Strata como gratuito, de código abierto y tuyo para ejecutarlo, en tu escritorio o con tus herramientas de programación favoritas. Dice explícitamente que no hace falta cuenta. Es un contraste significativo con los asistentes alojados que exigen iniciar sesión y miden tu uso.

El repositorio se creó el 24 de septiembre de 2026 y su último push fue el 25 de diciembre de 2026. En unos tres meses acumuló 70.390 estrellas, 7.904 forks y 2.544 issues abiertas. Esas cifras describen un proyecto con una atención enorme y una carga de soporte a la altura.

El README está traducido a varios idiomas, entre ellos chino simplificado, japonés, alemán, francés, español, portugués, polaco e inglés. También enlaza a GitHub Sponsors y Buy Me a Coffee. Los enlaces de financiación son normales en infraestructura mantenida por voluntarios y no cambian los términos de la licencia.

Una advertencia sobre el nombre. Una publicación de Hacker News describe otra empresa llamada [Strata (YC P25)](https://news.ycombinator.com/item?id=45347914), que vende un servidor MCP para gestionar miles de herramientas de IA. Ese no es este proyecto. Comprueba la URL antes de descargar cualquier cosa llamada Strata.

## Cómo funciona el motor por dentro

El README no publica un documento de arquitectura completo, pero menciona varios mecanismos que explican cómo Strata encaja modelos grandes en máquinas pequeñas. La idea central es cargar los pesos en formatos comprimidos y mover partes del modelo entre memoria de vídeo, memoria del sistema y, si hace falta, un SSD.

Primero, Strata lee archivos GGUF directamente. GGUF es un contenedor habitual para pesos de modelos cuantizados, y el README enumera niveles de cuantización concretos por su nombre, como IQ1_S, IQ2_XXS y UD-Q4_K_XL. Cada nivel intercambia tamaño por calidad, y el README indica tanto los bits por peso como el tamaño de archivo resultante.

Segundo, el motor usa desbordamiento automático a RAM. Cuando un modelo no cabe en la VRAM, partes de él pasan a la memoria del sistema. El README también menciona un pool de VRAM para expertos activos, que mantiene en la tarjeta gráfica los pesos de expertos usados con más frecuencia en modelos de mezcla de expertos. Si lees los dos mecanismos juntos, la intención del diseño queda clara: el pool intenta mantener cerca de las unidades de cómputo las capas que se tocan más a menudo, mientras la ruta de desbordamiento se encarga del resto sin pedirte que lo configures.

Tercero, Strata admite modelos sidecar. La entrada de DeepSeek enumera un drafter DSpark-3 MoE de 7,92 GiB, una tabla Engram y un proyector de visión. La entrada de Muse-Glimmer enumera un drafter DFlash-2 de 1,53 GiB y un modelo de visión de 1,91 GiB. Los drafters son modelos pequeños que proponen tokens para que un modelo mayor los verifique, lo que puede acelerar la generación.

Cuarto, el proyecto distribuye sus propios paquetes de modelos en Hugging Face. La entrada de Qwen4-35B-A3B enumera un paquete Strata Compact de 11,49 GB, un paquete Balanced de 22,64 GB y un paquete Ultra de 28,08 GB, cada uno orientado a un tamaño concreto de tarjeta gráfica. Esos paquetes son conjuntos curados, no nuevas arquitecturas de modelo.

## La lista de modelos es el producto

La mayoría de las herramientas de inferencia local te dicen que busques tú un modelo cuantizado y confíes en que quepa. Strata hace lo contrario. Su README está organizado como un catálogo con requisitos de memoria adjuntos, que es lo más útil que tiene.

Para DeepSeek-V4.1-Flash-1214, el README enumera opciones ISTA-DASLab GSQ-RCO en IQ1_S (1,50 bits por peso, 96,71 GiB), IQ1_M (1,75 bpw, 112,73 GiB) e IQ2_XXS (2,00 bpw, 129,27 GiB). Dice que el modelo se ejecuta directamente desde GGUF en tarjetas gráficas de 12 GiB o más de NVIDIA, AMD, Intel Arc y Apple Silicon, con desbordamiento automático a RAM. La tabla Engram complementaria aparece con 103,0 GiB en IQ4_NL GGUF, o 189,1 GiB en safetensors oficiales MXFP8.

Para Meta Muse-Glimmer 1.5 30B, el README recomienda paquetes ISTA-DASLab GSQ-RCO desde IQ2_XS con 10,23 GiB hasta IQ3_S con 12,52 GiB. También enumera opciones de Unsloth, como NVFP4 con 15,24 GiB, UD-Q4_K_XL con 14,61 GiB y un paquete Meta INT4-Q4_K de 14,61 GiB. El ajuste indicado es para tarjetas gráficas de 11 a 32 GiB, con arranque en tarjetas más pequeñas mediante desbordamiento a RAM.

Para Mistral 5 NemoChonk Nano, el paquete Strata Ultra ocupa 47,22 GiB y el paquete Compact, 35,53 GiB. El README dice que arranca en una tarjeta gráfica de 8 GiB con desbordamiento a RAM o SSD. Para Qwen4-35B-A3B, todos los paquetes arrancan en una tarjeta gráfica de 6 GiB o en un Mac con 16 GiB. Para Tencent Hy4-Flash, los paquetes se llaman SQ-64, SQ-96 y SQ-128, y el número es la RAM del sistema para la que está diseñado el paquete, emparejado con una tarjeta gráfica de 8, 12 o 16 GiB.

Merece la pena detenerse en esa convención de nombres. Un paquete llamado SQ-128 espera 128 GiB de RAM. Si tienes 64 GiB, estás mirando el paquete equivocado, y ninguna cantidad de VRAM lo arreglará.

## Para quién es

Strata está pensado para quienes quieren inferencia local sin montar una cadena de herramientas. El README promete instalación en un clic para Windows, Linux y Mac, y enumera hardware de Intel, AMD, Nvidia y Apple. Esa amplitud es poco habitual, porque la mayoría de los motores locales se centran primero en NVIDIA y tratan a otros fabricantes como algo secundario.

El segundo público son los desarrolladores que quieren usar modelos locales desde herramientas de programación. El README menciona usar Strata con tus herramientas de programación favoritas, y varias entradas de modelos apuntan a cuantizaciones específicas para código, como una opción IQ1_M para programación en la entrada de Qwen3.8-Flash-Next.

El tercer público son quienes tienen hardware mixto. Un usuario con una tarjeta AMD y una CPU modesta puede usar la ruta de desbordamiento. Un usuario de Mac con 16 GiB de memoria unificada puede arrancar un paquete de Qwen4. Una estación de trabajo con 128 GiB de RAM y una tarjeta de 12 GiB puede ejecutar el paquete Hy4-Flash SQ-128, una configuración que resultaría incómoda en muchos motores.

No es para quienes necesitan rendimiento garantizado. El README repite que un modelo arranca en una tarjeta pequeña y va más rápido con más memoria. Arrancar y funcionar bien son afirmaciones distintas, y el proyecto es honesto sobre esa diferencia.

Tampoco es para equipos que necesitan contratos de soporte con el fabricante. Strata es un repositorio comunitario con enlaces de patrocinio, no una empresa con un SLA. Si tu carga de trabajo exige disponibilidad, la inferencia local en un único escritorio es la arquitectura equivocada, sea cual sea el motor.

## Dónde falla

El primer modo de fallo es la aritmética de memoria. El README indica que DeepSeek-V4.1-Flash-1214 se ejecuta en tarjetas gráficas de 12 GiB o más, pero la cuantización más pequeña listada ocupa 96,71 GiB. Eso solo funciona porque la mayor parte del modelo vive en la RAM del sistema o en un SSD. Si tienes una tarjeta de 12 GiB y 32 GiB de RAM, el modelo arrancará y se arrastrará. El README lo dice, pero el titular es fácil de malinterpretar.

El segundo modo de fallo son los archivos complementarios. La entrada de DeepSeek enumera un drafter, una tabla Engram y un proyector de visión. Solo la tabla Engram ocupa 103,0 GiB en IQ4_NL GGUF. Un usuario que solo lea el tamaño del modelo principal se llevará una sorpresa con las descargas extra y la presión de memoria adicional.

El tercer modo de fallo es el volumen de issues. El repositorio muestra 2.544 issues abiertas. Parte de eso es normal en un proyecto con tantas combinaciones de hardware, pero también significa que los informes de errores pueden tardar en recibir respuesta. Busca antes de abrir uno y lee las notas de versión antes de actualizar.

El cuarto modo de fallo es la licencia de los modelos. El código de Strata es MIT, pero los pesos no están cubiertos por esa licencia. El README enlaza a fichas de modelos en Hugging Face de DeepSeek, Meta, Unsloth y otros. Cada una tiene sus propios términos, y algunas restringen el uso comercial. Revisa la ficha del modelo, no la licencia del motor.

Un quinto riesgo, más silencioso, es la cadena de suministro. Los instaladores de un clic son cómodos, pero son binarios. Si vas a desplegar en una máquina de trabajo, verifica las sumas de comprobación y prefiere compilar desde el código fuente cuando el proyecto lo permita. La licencia MIT te autoriza a hacerlo.

## Qué hacer al respecto

Esta es una secuencia práctica para esta semana.

1. Comprueba tu memoria antes de descargar nada. Suma tu VRAM y la RAM del sistema y compáralo con los tamaños de paquete del README. Si el total está por debajo del tamaño del paquete, elige una cuantización menor u otro modelo.
2. Empieza con un paquete pequeño. El paquete Qwen4-35B-A3B Compact de 11,49 GB es una primera prueba razonable en una tarjeta de 12 GiB. Confirma que el instalador funciona y mide tokens por segundo antes de comprometerte con una descarga mayor.
3. Lee la lista de complementos. Si un modelo enumera un drafter, una tabla Engram o un proyector de visión, decide si necesitas esos archivos antes de empezar la descarga.
4. Revisa la ficha del modelo. El motor es MIT, pero los pesos tienen sus propios términos. Mira la página enlazada de Hugging Face para el modelo concreto que piensas usar.
5. Anota la versión que instalaste. Con 2.544 issues abiertas y pushes frecuentes, la deriva de versiones es real. Registrar la etiqueta de la versión facilita los informes de errores y las reversiones.

## Conclusión

Strata es una pieza de infraestructura de código abierto genuinamente útil, y la licencia MIT facilita adoptarla, modificarla y distribuirla. Su mejor idea es el catálogo curado de modelos con requisitos de memoria explícitos, que elimina la mayor parte de las conjeturas en la inferencia local. El intercambio es que los modos de desbordamiento permiten arrancar casi cualquier cosa, y arrancar no es lo mismo que funcionar bien. Lee los tamaños de paquete, comprueba tu RAM y trata las cifras de 12 GiB como mínimos, no como recomendaciones. Si quieres un motor local que puedas inspeccionar y poseer, Strata merece una prueba en una máquina de repuesto esta semana.
