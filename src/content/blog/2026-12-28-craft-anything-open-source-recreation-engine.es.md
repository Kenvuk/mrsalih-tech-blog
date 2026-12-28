---
title: "Craft Anything estudia una app y luego un agente construye tu propia versión en Rust"
description: "Craft Anything es un motor en Rust puro bajo Apache-2.0 que inspecciona una web, app o juego y hace que un agente de código lo reconstruya. Está en alfa temprana y la licencia es lo primero que hay..."
pubDate: 2026-12-28
category: Open Source
tags: ["Open Source", "Rust", "AI Agents", "Licensing", "Developer Tools"]
heroImage: /images/articles/craft-anything-open-source-recreation-engine.jpg
heroAlt: "Un cuervo sobre una pila de lupas junto a una maqueta de cartón a medio construir, una cinta métrica y un portapapeles"
author: "Mr Salih"
generator: n8n
lang: "es"
translationKey: "2026-12-28-craft-anything-open-source-recreation-engine"
tldr:
  - "Craft Anything es un motor 100 por cien Rust que inspecciona una web, app o juego y guía a un agente de código para construir una nueva versión."
  - "Incluye 320 herramientas de inspección, cada una como comando CLI y herramienta MCP, y la inspección funciona sin ningún modelo de IA."
  - "El repositorio es Apache-2.0 mientras la insignia del README dice MIT o Apache-2.0, así que conviene revisar los términos de licencia antes de un uso comercial."
  - "Está etiquetado como alfa temprana, con 734 issues abiertos y una primera versión a finales de octubre de 2026."
  - "La herramienta compara una compilación con el original en tres anchos de pantalla, pero no resuelve si tienes permiso para copiar el objetivo."
faq:
  - q: "¿Qué hace exactamente Craft Anything?"
    a: "Le indicas una web, una app de escritorio, una app móvil, un juego o un archivo, y examina cómo está construido ese objetivo y qué hace. Después, un agente de código crea un proyecto nuevo en el stack que indiques, y la herramienta compara el resultado con el original y lo refina. El README describe cuatro pasos: estudiar, construir, comprobar y listo."
  - q: "¿Craft Anything es gratuito y de código abierto?"
    a: "El repositorio es público y los metadatos de GitHub indican Apache-2.0. La insignia del README dice MIT o Apache-2.0, que es un acuerdo distinto. Lee los archivos LICENSE del repositorio antes de publicar cualquier cosa construida con él."
  - q: "¿Necesito un modelo de IA para usar las herramientas de inspección?"
    a: "No. El README dice que no hace falta IA para inspeccionar, y las 320 herramientas son cada una un comando CLI y una herramienta MCP. El agente de código solo entra en juego cuando le pides que construya o refine un proyecto."
  - q: "¿Puedo usarlo para clonar la web o el juego de otra persona?"
    a: "La herramienta lo intentará, pero la licencia del objetivo es una cuestión aparte que el software no responde. Reconstruir la jugabilidad de un juego o el diseño de una web puede reproducir expresión protegida por derechos de autor. Trata el resultado como un punto de partida y revisa los términos del original."
  - q: "¿En qué plataformas funciona?"
    a: "Las insignias del README indican macOS, Windows, Linux, FreeBSD y la web. Está escrito en Rust y el repositorio describe el motor como clean-room."
  - q: "¿Qué estabilidad tiene ahora mismo?"
    a: "La insignia dice alfa temprana. El repositorio se creó el 31 de octubre de 2026 y tiene 734 issues abiertos frente a 11.044 forks, así que cabe esperar asperezas y mucho movimiento."
sources:
  - title: "Craft Anything: understand how any software works, and craft your own"
    url: "https://github.com/storytold/craft-anything"
  - title: "Show HN: I built a Cargo-like build tool for C/C++"
    url: "https://github.com/randerson112/craft"
  - title: "storytold/craft-anything — README"
    url: "https://github.com/storytold/craft-anything#readme"
---

Craft Anything es un motor de código abierto que inspecciona una web, una app o un juego y luego entrega los hallazgos a un agente de código que construye una nueva versión. Está escrito en Rust puro, se publica bajo Apache-2.0 en GitHub y está etiquetado como alfa temprana. Importa ahora porque convierte "recrea esto" de un prompt vago en un bucle con evidencias: estudiar, construir, comprobar, refinar.

## Qué es realmente el repositorio

El proyecto vive en [storytold/craft-anything](https://github.com/storytold/craft-anything) y se describe como "un motor de código abierto y clean-room en Rust puro". La presentación en una línea del README es que puedes ver cómo funciona cualquier web, app o juego y luego hacer que la IA construya tu propia versión.

Según las cifras de la página del repositorio: 56.647 estrellas, 11.044 forks y 734 issues abiertos. Se creó el 31 de octubre de 2026 y el último push fue el 28 de diciembre de 2026, así que el código se mueve a diario. El lenguaje indicado es Rust.

Esas cifras merecen una interpretación, porque no tienen la forma habitual. Un recuento de estrellas de cinco cifras en un repositorio de dos meses es una señal de atención, no de estabilidad. El número de forks es proporcionalmente alto, lo que suele significar que la gente intenta ejecutarlo en lugar de limitarse a guardarlo. Y el número de issues abiertos es alto en términos absolutos, pero bajo en relación con los forks. Leídas en conjunto, las tres cifras describen un proyecto que mucha gente ha abierto y que un número menor ha usado lo bastante a fondo como para abrir incidencias.

La marca es ArtCraft. El repositorio apunta a getartcraft.com y a una comunidad de Discord, y el README presenta ArtCraft como "una comunidad de artistas de todo tipo". Ese enfoque importa para saber a quién va dirigida la herramienta: a gente que quiere hacer cosas, no solo a ingenieros.

El README está traducido a una larga lista de idiomas, entre ellos japonés, chino simplificado y tradicional, coreano, español, francés, italiano, vietnamita, portugués, tailandés y turco. Un proyecto que publica catorce traducciones en sus dos primeros meses está optimizando para el alcance, no para un público estrecho de desarrolladores.

El motor se describe como clean-room, es decir, la reconstrucción se produce a partir de la inspección y el comportamiento, no de código fuente copiado. Es una afirmación sobre el método, no un escudo legal, y volveré sobre ello.

## Cómo funciona el bucle de cuatro pasos

El README expone cuatro pasos, y el orden es lo interesante. Apuntas la herramienta a un objetivo, dices qué quieres y pulsas Start.

1. **Estudiar.** La herramienta inspecciona el original: sus páginas en todos los anchos, su código, sus archivos, cómo se ejecuta.
2. **Construir.** Un agente de código crea un proyecto nuevo en el lenguaje, framework o motor que indique tu petición, o en un valor por defecto razonable.
3. **Comprobar.** La compilación se compara con el original y se listan las discrepancias.
4. **Listo.** Abres, juegas o previsualizas el resultado, o pides cambios y lo refina.

El paso uno es donde está la mayor parte de la ingeniería. El README anuncia 320 herramientas, cada una como comando CLI y como herramienta MCP, de modo que cualquier agente puede manejar el mismo motor que usa la app. También afirma sin rodeos que no hace falta IA para inspeccionar.

Esa última frase merece desarrollarse, porque es la afirmación más fuerte del README. Una superficie de herramientas expuesta tanto como comando CLI como herramienta MCP significa que la misma capacidad es accesible desde una terminal, desde un script o desde un agente que habla el protocolo. Significa que la capa de inspección no está atada a un modelo o proveedor concreto. También significa que puedes auditar lo que encontró el motor antes de que se genere nada, que es la diferencia entre una herramienta sobre la que puedes razonar y una caja negra que devuelve una carpeta.

El paso tres es lo que separa esto de una ventana de chat. El README dice que cada compilación se compara con el original, y el pie de la captura describe un proyecto web en el que "la comprobación lista lo que aún no coincide y cuánto se parecen las páginas". Las páginas se comparan en tres anchos de pantalla.

En los juegos, la comprobación usa el propio self-test del juego. En las apps, usa las ejecuciones de la app. Es una comparación de comportamiento, no un diff de píxeles, y es la elección correcta para cualquier cosa con estado.

Un ejemplo concreto aclara la distinción. Supón que pides reconstruir un pequeño juego de navegador. Un diff de píxeles marcaría cada fotograma en el que un sprite está desplazado un píxel, y no diría nada sobre si el jugador puede perder de verdad. Una comprobación de comportamiento ejecuta el self-test del propio juego, así que la lista de discrepancias se lee más como "el arco de salto es más corto" o "el segundo nivel no carga" que como un muro de rectángulos rojos. La misma lógica vale para una app: una ejecución llega al estado que debería o no llega, y el informe puede nombrar el estado.

El README también menciona una tarjeta de aprobación que pregunta antes de ejecutar un comando y una vista de plan que muestra cuántos pasos están hechos. Son pequeñas decisiones de interfaz que hacen legible una ejecución larga del agente.

La legibilidad es el punto. Un agente que se ejecuta durante veinte minutos y luego te entrega una carpeta es difícil de supervisar, porque no puedes saber dónde se equivocó. Una tarjeta de aprobación convierte la ejecución en una secuencia de decisiones que puedes aceptar o rechazar, y una vista de plan te dice por dónde va la secuencia. Ninguna de las dos funciones mejora la salida por sí sola. Ambas facilitan detener una ejecución que se ha desviado antes de que pase una hora yendo más lejos.

## Para quién es y para quién no

El enfoque del propio README son los artistas. Se nombran explícitamente pintores, fotógrafos, cineastas, ilustradores, diseñadores, animadores y aficionados, junto con "gente que cogió un lápiz la semana pasada". La propuesta es que describas lo que quieres y la herramienta hace el estudio.

Ese público existe. Alguien que quiere un pequeño juego al estilo de uno que le encanta, o un sitio de portafolio que se comporte como uno que admira, tiene ahora un camino que no empieza por aprender un framework.

También va dirigido a desarrolladores que quieren un punto de partida. La petición de ejemplo del README es "Recreate this game's gameplay in Rust", que es la forma de hablar de un desarrollador. Elegir el stack de salida es una opción de primera clase.

Para quién no es: para cualquiera que necesite un producto con soporte hoy. La insignia dice alfa temprana, el repositorio tiene 734 issues abiertos y el último push es el mismo día en que escribo esto. No hay página de inicio listada en los metadatos del repositorio.

Tampoco es para quien quiera una respuesta legal limpia. La herramienta inspeccionará un objetivo y lo reconstruirá. Si puedes publicar esa reconstrucción depende de la licencia del objetivo, de sus términos de servicio y de tu jurisdicción, y nada de eso está en el repositorio.

## La cuestión de la licencia es lo primero que hay que comprobar

Aquí está la discrepancia. Los metadatos del repositorio de GitHub indican la licencia Apache-2.0. La insignia del README dice "license: MIT / Apache-2.0". No son la misma afirmación.

Apache-2.0 es una licencia permisiva con una concesión explícita de patentes y una cláusula de represalia por patentes. MIT es más corta y no dice nada sobre patentes. Un acuerdo dual MIT o Apache es habitual en proyectos Rust, pero hace falta ver los archivos LICENSE reales para confirmarlo.

Si lo estás evaluando para trabajo comercial, abre el repositorio y lee los archivos de licencia en lugar de la insignia. La insignia es la representación de una cadena en el README; el archivo es la concesión.

La segunda cuestión de licencia es sobre la salida. El motor es clean-room en su método, pero lo que estudia tiene su propia licencia. Reconstruir el diseño de una web o la jugabilidad de un juego puede reproducir expresión protegida por derechos de autor aunque no se copie ningún archivo fuente.

Yo trataría la salida de Craft Anything como trato una versión de una canción: la interpretación es tuya, la composición puede que no. Revisa los términos del objetivo antes de publicar y asume que una recreación directa de un producto comercial es una cuestión legal, no técnica.

## Dónde falla

El software en alfa falla en sitios predecibles, y las propias afirmaciones del README apuntan a ellos.

- **La comparación es tan buena como la comprobación.** Las páginas en tres anchos de pantalla detectan desviaciones de maquetación. No detectan un flujo de pago roto, una trampa de teclado o un formulario que pierde datos.
- **Los self-tests se pueden falsear.** Si el self-test de un juego es débil, una reconstrucción puede pasar la comprobación y aun así sentirse mal. El README no describe cómo se elige el self-test.
- **El agente puede divagar.** Un agente de código al que se le pide recrear un juego en Rust tomará decisiones. La tarjeta de aprobación existe porque algunas de esas decisiones ejecutan comandos, y la vista de plan existe porque la ejecución es larga.
- **Inspeccionar no es entender.** 320 herramientas producen evidencias. Las evidencias siguen necesitando un lector, y cuando el lector es un modelo, los errores del modelo se convierten en errores de la compilación.
- **El número de issues es la señal.** 734 issues abiertos frente a 11.044 forks son mucha gente abriendo muchos informes en menos de dos meses.

Nada de esto es raro en un proyecto tan joven. Merece decirse en voz alta porque el número de estrellas invita a una suposición distinta. 56.647 estrellas en ocho semanas son atención, no madurez.

Hay un modo de fallo más sutil en el paso de comprobación que merece nombrarse. Un informe de comparación te dice cuánto se parece cada página, pero no te dice qué diferencias importan. Una reconstrucción que coincide con el original en tres anchos puede seguir estando mal de formas que esos anchos no muestrean, y una reconstrucción que puntúa bien en similitud puede estar mal de formas que solo aparecen cuando alguien intenta usarla. La comprobación reduce la brecha entre el objetivo y la compilación. No la cierra, y no decide qué brecha restante puedes tolerar.

## Qué hacer al respecto

Si quieres probarlo esta semana, este es el orden que yo seguiría.

1. Lee los archivos LICENSE del repositorio antes de instalar nada. Confirma si la concesión es solo Apache-2.0 o el acuerdo dual MIT o Apache que implica la insignia.
2. Elige un objetivo que sea tuyo o que tenga una licencia que permita claramente obras derivadas. Un sitio personal o un juego con licencia MIT son una mejor primera prueba que un producto comercial.
3. Ejecuta primero las herramientas de inspección por su cuenta. El README dice que no hace falta IA para inspeccionar, así que puedes ver qué encuentra el motor antes de gastar tokens en una compilación.
4. Elige el alcance más pequeño que siga probando el bucle. Una página, una pantalla, una mecánica. El paso de comprobación es más útil cuando la lista de discrepancias es lo bastante corta para leerla.
5. Mantén activada la tarjeta de aprobación. Todo lo que quede fuera de las reglas debería preguntarte primero, y quieres ver qué te está preguntando.
6. Vigila el repositorio más que las estrellas. La fecha del último push y el número de issues te dicen más sobre la madurez que el contador.

Si eres un mantenedor que se lo plantea como dependencia, fija un commit. Un repositorio con un push del mismo día en que lo lees no es un objetivo estable.

## La conclusión

Craft Anything es una propuesta real y excepcionalmente bien instrumentada para un problema que la mayoría de las herramientas de código con IA se saltan: comprobar la compilación contra aquello a lo que pretende parecerse. Las 320 herramientas de inspección y la comparación de páginas en tres anchos son las partes que merece la pena copiar, y funcionan sin modelo. La insignia de licencia y los metadatos de licencia no coinciden, el proyecto está en alfa temprana y la herramienta no opina sobre si tienes permiso para reconstruir aquello a lo que la apuntaste. Los artistas y desarrolladores que la traten como un primer borrador rápido, y que lean primero los archivos LICENSE, obtendrán valor de ella ahora. El resto debería esperar a que baje el número de issues.
