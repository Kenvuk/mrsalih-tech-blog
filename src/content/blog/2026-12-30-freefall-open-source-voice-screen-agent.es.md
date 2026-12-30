---
title: "Freefall, un agente de voz para tu escritorio que funciona con cualquier modelo"
description: "Freefall es un agente de voz y pantalla para macOS con licencia MIT, con Windows y Linux en vista previa. Transmite tu pantalla y tu voz, actúa mientras hablas y funciona con cualquier modelo."
pubDate: 2026-12-30
category: Open Source
tags: ["Open Source", "AI Agents", "macOS", "Voice Control", "MIT Licence"]
heroImage: /images/articles/freefall-open-source-voice-screen-agent.jpg
heroAlt: "Un monitor de escritorio recortado en papel con un micrófono a su lado y una flecha en bucle que se convierte en un cu"
author: "Mr Salih"
generator: n8n
lang: "es"
translationKey: "2026-12-30-freefall-open-source-voice-screen-agent"
tldr:
  - "Freefall es un agente de voz y pantalla con licencia MIT para macOS 14+ en Apple silicon, con compilaciones de Windows y Linux en vista previa."
  - "Transmite tu pantalla y tu voz a cualquier modelo que elijas, incluidos OpenAI, Anthropic, Gemini, OpenRouter o un modelo local."
  - "Un modelo de decisión rápido se encarga de los juicios inmediatos mientras un modelo mayor planifica, de modo que puede empezar a actuar antes de que termines de hablar."
  - "El proyecto tiene dos semanas de vida y ya suma 47.564 estrellas, 7.771 forks y 1.914 issues abiertas, una superficie enorme que mantener."
  - "El README advierte sobre sitios y repositorios que imitan al proyecto y pide a los usuarios que verifiquen las descargas con el SHA256SUMS y el SBOM de la release."
faq:
  - q: "¿Qué es Freefall?"
    a: "Freefall es un agente de voz y pantalla de código abierto para el escritorio. Tú haces una petición hablando, él lee tu pantalla y hace clic o escribe para llevarla a cabo. El código está en GitHub bajo licencia MIT, y el proyecto se presenta como una alternativa a OpenAI Skydive."
  - q: "¿Qué sistemas operativos admite Freefall?"
    a: "La versión 0.6.0 se distribuye para macOS, Windows y Linux. En Mac se necesita macOS 14 o posterior en Apple silicon; los Mac con Intel no son compatibles. Windows y Linux se etiquetan como compilaciones de vista previa, y el MSI de Windows aún no está firmado."
  - q: "¿Necesito una clave de API para usar Freefall?"
    a: "No. La ventana de configuración te permite elegir un modelo y pegar su clave, o seleccionar el modo Demo, que no necesita clave. Puedes apuntarlo a OpenAI, Anthropic, Google Gemini, OpenRouter o a un modelo que se ejecute en tu propia máquina."
  - q: "¿Cómo detengo Freefall si empieza a hacer algo que no quiero?"
    a: "Pulsa Esc dos veces. El README indica que así se detiene en cualquier momento. La aplicación vive en la barra de menús, y también puedes abrirla desde Aplicaciones o Spotlight si el icono queda oculto por una barra de menús llena o por el notch de la cámara."
  - q: "¿Es seguro instalar Freefall?"
    a: "Los mantenedores dicen que las únicas descargas oficiales son los archivos de la release en GitHub, el instalador de una línea del sitio de GitHub Pages del proyecto y freefall.run. Cada archivo de la release se compila en CI y viene con SHA256SUMS y un SBOM, y el README pide comprobar cada descarga con ellos."
  - q: "¿Bajo qué licencia se distribuye Freefall?"
    a: "MIT. Eso significa que puedes usar, copiar, modificar y redistribuir el código, incluso en productos comerciales, siempre que conserves el aviso de copyright y el texto de la licencia. La licencia cubre el código, no los modelos a los que lo conectas."
sources:
  - title: "walidboulanouar/freefall on GitHub"
    url: "https://github.com/walidboulanouar/freefall"
  - title: "Freefall releases"
    url: "https://github.com/walidboulanouar/freefall/releases"
  - title: "Freefall issues"
    url: "https://github.com/walidboulanouar/freefall/issues"
  - title: "Freefall website"
    url: "https://freefall.run"
---

Freefall es un agente de voz y pantalla de código abierto para el escritorio, publicado bajo licencia MIT en [walidboulanouar/freefall](https://github.com/walidboulanouar/freefall). Tú haces una petición hablando, él observa tu pantalla y hace clic o escribe para llevarla a cabo. Importa ahora porque el proyecto pasó de crearse el 15 de diciembre de 2026 a tener 47.564 estrellas y la versión 0.6.0 el 30 de diciembre, y porque hace el mismo trabajo que un producto alojado mientras te deja elegir el modelo.

## Qué es Freefall en realidad

Freefall es una aplicación de escritorio que vive en la barra de menús y espera un atajo. El atajo de voz predeterminado es Control+Space, y puedes mantenerlo pulsado en cualquier aplicación y decir lo que quieres. El ejemplo del README es "open Calculator".

La aplicación está escrita en Python, con Swift y SwiftUI para la carcasa de Mac. Los temas del repositorio incluyen MCP, computer-use, desktop-agent y screen-agent junto a macOS, Windows y Linux. La página principal es [freefall.run](https://freefall.run).

La versión 0.6.0 se distribuye para las tres plataformas. En Mac necesita macOS 14 o posterior en Apple silicon, y los Mac con Intel no son compatibles. El MSI de Windows aún no está firmado, y el AppImage de Linux se etiqueta como vista previa.

El proyecto se presenta como "la alternativa de código abierto número 1 a OpenAI Skydive", y su lema es "Talk, it clicks." Ese encuadre te dice contra qué compite: un agente alojado que observa tu pantalla y actúa sobre ella.

Lo que lo separa de un asistente de voz a secas es la pantalla. Freefall lee lo que hay en tu monitor, así que una petición como "haz clic en el segundo correo" tiene algo a lo que apuntar. Un asistente solo de voz necesitaría que le describieras tú la disposición.

Esa diferencia cambia el tipo de petición que puedes hacer. Con una herramienta solo de voz tienes que traducir a palabras lo que ves: el tercer elemento de la lista, el botón junto al cuadro de búsqueda, el campo debajo de la dirección. Con Freefall puedes señalar la pantalla con tu frase en lugar de describirla, porque la pantalla ya forma parte de la entrada. El coste es que esa misma capacidad es la que convierte el acceso a la pantalla en el gran compromiso del que hablamos más adelante en este artículo.

## Cómo funciona en la práctica

El README describe un pipeline más que una única llamada a un modelo. Freefall transmite tu pantalla y tu voz, empieza a actuar mientras todavía hablas y delega los juicios rápidos en un modelo de decisión veloz para que el modelo grande solo planifique.

La división importa para la latencia. Un modelo grande es bueno planificando una tarea de varios pasos y lento decidiendo si un botón está donde crees que está. Un modelo pequeño puede responder a la segunda pregunta a tiempo de ser útil.

Tú eliges el modelo. El README menciona OpenAI, Anthropic, Google Gemini, OpenRouter y un modelo que se ejecute en tu propia máquina. La ventana de primer uso te pide elegir uno y pegar una clave, o elegir el modo Demo, que no necesita clave.

La configuración es una ventana guiada. Aceptas qué se envía y a quién, y después activas los permisos que pide la aplicación. Esos permisos son lo que le permite hacer clic y escribir en tu nombre.

La instalación en Mac es una línea en Terminal: `curl -fsSL https://walidboulanouar.github.io/freefall/install.sh | sh`. El script comprueba el SHA-256 antes de instalar nada y no usa sudo. También hay un DMG en la página de releases, y Homebrew todavía no está publicado.

Desde el código fuente necesitas las Command Line Tools y Python 3.11 o posterior. Es un listón bajo para un proyecto que distribuye una app de Mac con aspecto de firmada, y significa que puedes leer el código antes de ejecutarlo.

Leer el código antes de ejecutarlo vale aquí más de lo que parece. La aplicación recibe pantalla y voz y luego actúa en tu nombre, así que las preguntas interesantes no son solo sobre funciones, sino sobre qué sale de tu máquina y adónde va. El código Python y la pantalla de consentimiento responden a esas preguntas de una forma que un binario cerrado no permite. Si evalúas Freefall para un equipo, el camino práctico es clonarlo, leer el pipeline y decidir si la pantalla de consentimiento coincide con lo que el código envía de verdad.

## Para quién es y quién debería esperar

Freefall encaja con quien ya paga por un modelo y quiere un agente que lo use. Si tienes una clave de OpenAI o Anthropic, o ejecutas un modelo local, la aplicación no añade una segunda suscripción.

También encaja con quien se preocupa por adónde va su pantalla. El README te obliga a aceptar durante la configuración qué se envía y a quién, algo más explícito que la mayoría de los agentes de escritorio. Si lo apuntas a un modelo local, el flujo de pantalla se queda en tu máquina.

Los desarrolladores son un segundo público. La licencia MIT y el código Python hacen razonable leerlo, bifurcarlo o integrarlo. Los temas incluyen MCP, lo que sugiere que el proyecto espera conectarse a servidores de herramientas en lugar de codificar cada acción a mano.

MCP es la parte que conviene vigilar si quieres ampliarlo. Una interfaz de servidor de herramientas significa que el alcance del agente puede crecer añadiendo servidores en lugar de parcheando la aplicación, que es como un proyecto pequeño cubre muchos flujos sin escribir cada integración. También significa que el conjunto de cosas que el agente puede hacer no queda fijado por la versión que instalaste.

Quienes deberían esperar son los usuarios de Mac con Intel, porque no son compatibles. Cualquiera en Windows debe saber que el MSI no está firmado, lo que activará un aviso. Los usuarios de Linux reciben un AppImage etiquetado como vista previa, así que cabe esperar asperezas.

Un cuarto grupo debería esperar: quien necesite un agente probado durante meses contra su flujo de trabajo. Este repositorio tiene quince días. El recuento de issues que viene abajo explica por qué eso importa.

## Los compromisos que aceptas

El acceso a la pantalla es el grande. Un agente que lee tu monitor ve tu correo, tu pestaña del banco y tus mensajes privados. Freefall pide permiso, pero el permiso es un interruptor, no una garantía sobre lo que el proveedor del modelo hace con el flujo.

Actuar mientras hablas es rápido y ligeramente inquietante. El README te indica que pulses Esc dos veces para detenerlo en cualquier momento, un control útil, pero sigues viendo a un agente hacer clic antes de que termines la frase.

La elección de modelo corta en ambos sentidos. Un modelo local mantiene los datos en tu máquina y suele ser más débil planificando. Un modelo de frontera planifica mejor y ve tu pantalla. Estás intercambiando privacidad por capacidad, y la aplicación no decide eso por ti.

El rastreador de issues es el tercer compromiso. En el momento de escribir esto, el repositorio muestra 1.914 issues abiertas frente a 47.564 estrellas y 7.771 forks. Esa proporción es normal en un proyecto que creció en dos semanas, y también significa que los mantenedores van por detrás.

Por último, el nombre está muy concurrido. El README señala que freefall.site, freefall.sh, freefallcheck.com y un repositorio que imita al proyecto no son suyos, y pide no descargar desde ellos. Esa advertencia existe porque ha habido confusión.

En conjunto, estos compromisos apuntan a una costumbre. Decide antes de instalar qué estás dispuesto a dejar que vea el agente, y elige el modelo con esa decisión en mente y no después. Un modelo local para trabajo privado y un modelo alojado para trabajo con mucha planificación es una división razonable, y la aplicación te permite hacerla.

## Licencia, descargas y el problema de los imitadores

Freefall tiene licencia MIT. Puedes usarlo comercialmente, modificarlo y redistribuirlo, siempre que conserves el aviso de copyright y el texto de la licencia. La licencia cubre el código, no los modelos ni las API a los que te conectas.

Las descargas son la parte que hay que hacer bien. El README dice que las únicas fuentes oficiales son los archivos de la release en [la página de releases](https://github.com/walidboulanouar/freefall/releases), el instalador de una línea del sitio de GitHub Pages del proyecto y freefall.run.

Cada archivo de la release se compila en CI y viene con `SHA256SUMS` y un SBOM. El README pide comprobar cada descarga con las sumas de verificación antes de instalar. Es un paso corto y es la diferencia entre ejecutar el proyecto y ejecutar la copia de alguien.

Si encuentras un repositorio o un sitio que use el nombre Freefall y no esté en esa lista, el README pide denunciarlo en [una issue](https://github.com/walidboulanouar/freefall/issues).

La pregunta sobre la licencia que la gente hace de verdad es sobre el modelo. MIT no te concede derechos sobre los modelos de OpenAI o Anthropic. Esos se rigen por tu propia cuenta y sus términos, y Freefall es solo un cliente.

## Qué dicen los números sobre el proyecto

El repositorio se creó el 15 de diciembre de 2026 y su último push fue el 30 de diciembre de 2026. En ese intervalo llegó a 47.564 estrellas y 7.771 forks, con 1.914 issues abiertas.

Las estrellas son una señal de atención, no de calidad. Un proyecto que gana tanta atención en dos semanas atrae usuarios más rápido de lo que atrae mantenedores, y el número de issues abiertas es el resultado visible.

El número de forks es alto en relación con las estrellas, lo que suele significar que la gente intenta cambiar el código, no solo guardarlo. Algunos de esos forks serán experimentos, y otros serán correcciones que nunca llegan al proyecto original.

El ritmo de releases es rápido. La versión 0.6.0 llegó el 30 de diciembre, el mismo día del último push. Las releases rápidas son buenas para las correcciones y difíciles para quien necesita un objetivo estable.

Nada de esto es motivo para evitar el proyecto. Es motivo para leer el rastreador de issues antes de depender de él para un trabajo que no puedas rehacer.

## Qué hacer al respecto

Si quieres probar Freefall esta semana, esta es una secuencia breve.

1. Instálalo desde la página oficial de releases o con el instalador de una línea, y comprueba la descarga con el `SHA256SUMS` de la release antes de abrirla.
2. Empieza en modo Demo, que no necesita clave, y pídele algo inofensivo como abrir Calculator. Fíjate en lo pronto que empieza a hacer clic.
3. Activa los permisos de pantalla y voz solo después de haber leído la pantalla de consentimiento sobre qué se envía y a quién.
4. Aprende el control de parada. Pulsar Esc dos veces detiene al agente, y conviene probarlo una vez a propósito.
5. Si usas un modelo local, apunta Freefall primero a él y compara la calidad de planificación con un modelo alojado antes de decidir.
6. Vigila el rastreador de issues para lo que te vaya surgiendo. Con 1.914 issues abiertas, informar de un error es más útil que una solución alternativa silenciosa.

Si tienes un Mac con Intel, no lo instales. El README dice que los Mac con Intel no son compatibles, y no tiene sentido pelearse con eso.

Si estás en Windows, espera el aviso del MSI sin firmar. Si estás en Linux, trata el AppImage como una vista previa y conserva una instalación funcional a la que volver.

## La conclusión

Freefall es un agente de escritorio real con licencia MIT que hace lo que hacen las alternativas alojadas, y te deja elegir el modelo, que es la parte que merece la pena. También tiene quince días de vida, 1.914 issues abiertas y un README que tiene que advertir sobre descargas que imitan al proyecto. Si ya pagas por un modelo y quieres ver cómo se sienten los agentes de pantalla, instálalo, comprueba la suma de verificación y empieza en modo Demo. Si necesitas algo que funcione sin supervisión en un equipo de trabajo, espera a que baje el número de issues.
