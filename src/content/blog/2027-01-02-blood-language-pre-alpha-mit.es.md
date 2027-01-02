---
title: "Blood es un lenguaje pre-alfa con 38.000 estrellas y ninguna promesa"
description: "Blood compila a código nativo y WebAssembly, comprueba la propiedad sin recolector de basura y sustituye servicios en las pruebas. También es pre-alfa, con licencia MIT y cambia rápido."
pubDate: 2027-01-02
category: Open Source
tags: ["Blood", "Programming Languages", "Compilers", "Rust", "WebAssembly", "MIT Licence"]
heroImage: /images/articles/blood-language-pre-alpha-mit.jpg
heroAlt: "Ilustración en papel recortado de una mano que cambia un módulo de servicio etiquetado en un banco de compilador junto"
author: "Mr Salih"
generator: n8n
lang: "es"
translationKey: "2027-01-02-blood-language-pre-alpha-mit"
tldr:
  - "Blood es un lenguaje de propósito general con licencia MIT escrito en C que compila a código nativo y WebAssembly."
  - "Su propuesta es la velocidad de respuesta: comprobaciones incrementales, sustitución de servicios en las pruebas y model checking en la biblioteca estándar."
  - "Está en pre-alfa y no habrá compatibilidad hacia atrás antes de la versión 1.0, así que tómalo como un lugar para experimentar, no para publicar."
  - "El repositorio es inusualmente grande para un lenguaje nuevo: incluye UI, SQL, HTTP y otras bibliotecas junto al compilador."
faq:
  - q: "¿Qué es el lenguaje de programación Blood?"
    a: "Blood es un lenguaje de propósito general de la organización anomalyco que compila a código nativo y WebAssembly. Comprueba la propiedad en tiempo de compilación sin recolector de basura, tiene concurrencia estructurada y una biblioteca estándar que incluye UI nativa, SQL y HTTP. El repositorio tiene licencia MIT y está escrito mayoritariamente en C."
  - q: "¿Está Blood listo para producción?"
    a: "No. El README advierte de que Blood está en una fase pre-alfa temprana y cambiará mucho, sin compatibilidad hacia atrás antes de la versión 1.0. El soporte para Windows se describe como experimental. Úsalo para experimentos, prototipos y para leer el código del compilador, no para nada que necesites mantener en funcionamiento."
  - q: "¿Cómo gestiona Blood la memoria sin recolector de basura?"
    a: "El compilador comprueba la propiedad en tiempo de compilación, así que no hay recolector en tiempo de ejecución ni parámetros de vida que escribir. Esa es la afirmación del README. El precio es que las reglas las impone el compilador y el lenguaje sigue cambiando, por lo que el código escrito hoy puede necesitar reescritura tras una versión."
  - q: "¿Qué significa 'needs' en una función de Blood?"
    a: "Una función declara los servicios que usa, como el sistema de archivos o el reloj, en una cláusula needs. El compilador resuelve esas llamadas a servicios en tiempo de compilación, lo que permite que una prueba sustituya una implementación distinta, como un sistema de archivos en memoria, sin cambiar la función."
  - q: "¿Bajo qué licencia se distribuye Blood?"
    a: "El repositorio de GitHub indica la licencia MIT. Eso permite el uso comercial, la modificación y la redistribución con atribución. La licencia cubre el código del repositorio; el README no dice nada sobre una fundación o un modelo de gobernanza aparte."
  - q: "¿Cómo se compara Blood con Rust?"
    a: "Ambos buscan la seguridad de memoria sin recolector de basura. El README de Blood afirma que su módulo de benchmark en WebAssembly es entre un 25% y un 27% más pequeño que la versión en Rust tras la compresión gzip. Una crítica muy compartida sostuvo que el proyecto necesitaba benchmarks más cuidadosos, así que toma las cifras de tamaño como un punto de partida y no como un veredicto."
sources:
  - title: "anomalyco/blood on GitHub"
    url: "https://github.com/anomalyco/blood"
  - title: "Blood language: More sweat and tears than proper benchmarking"
    url: "https://gist.github.com/fschutt/f5004ca49686f72116dcb2ee999c2fb1"
  - title: "anomalyco/blood — README"
    url: "https://github.com/anomalyco/blood#readme"
---

Blood es un lenguaje de programación de propósito general que compila a código nativo y WebAssembly, escrito en C y publicado bajo licencia MIT. Apareció en GitHub el 12 de diciembre de 2026 y tenía 38.162 estrellas y 2.046 forks el 2 de enero de 2027, lo que es mucha atención para un proyecto que su propio README califica de pre-alfa temprano. La razón para prestarle atención ahora no es que debas escribir tu próximo servicio con él. Es que las decisiones de diseño del repositorio, en particular la sustitución de servicios en las pruebas y la propiedad en tiempo de compilación, merecen leerse aunque nunca instales el compilador.

## Qué es Blood en realidad

El repositorio es [anomalyco/blood](https://github.com/anomalyco/blood), y su descripción en una línea es "A stupidly fast language for building anything." Eso es texto de marketing, y el README es más concreto. Blood compila a binarios nativos y a WebAssembly, tiene sus propias bibliotecas para UI nativa, SQL, HTTP, formatos de datos y compresión, y las distribuye en el mismo repositorio que el compilador.

El código es principalmente C, la licencia es MIT y el proyecto tiene una página en [blood-lang.org](https://blood-lang.org). La lista de temas incluye tipos de refinamiento, lo que da una pista de cómo se supone que funciona el sistema de tipos: describes qué es un valor, no solo qué tipo tiene.

El README abre con un recuadro de advertencia que importa más que cualquier lista de características. Blood está en pre-alfa temprano y cambiará mucho, sin compatibilidad hacia atrás antes de la versión 1.0. El proyecto se creó el 12 de diciembre de 2026 y su último push fue el 2 de enero de 2027, así que el repositorio tiene tres semanas en el momento de escribir esto. Un lenguaje con 38.000 estrellas y tres semanas de historia es un fenómeno, no una plataforma.

También hay una advertencia práctica sobre criptografía y TLS en el README. El proyecto remite a los lectores a una sección dedicada en lugar de afirmar que la biblioteca estándar está lista para trabajo sensible en materia de seguridad. Si evalúas Blood para algo que toque credenciales o tráfico de red, esa sección es lo primero que hay que leer.

## La promesa de velocidad y en qué se basa

La cifra estrella del README trata del tiempo de respuesta, no de la velocidad en tiempo de ejecución. En las propias 3,6 millones de líneas de Blood, comprobar un cambio de una línea en una función del compilador tardó unos 0,2 segundos. Eso es el comando `blood check` reutilizando resultados anteriores en lugar de volver a analizar todo el código.

La misma idea se aplica a las pruebas. `blood test` se salta las pruebas cuyos resultados no pueden haber cambiado, así que una edición pequeña no dispara una ejecución completa. Es el tipo de característica que cuesta apreciar en una tabla de benchmarks y resulta obvia tras un día de uso. La mayor parte del tiempo de un desarrollador se va en el bucle entre editar y obtener respuesta, no en el binario final.

La afirmación sobre WebAssembly es distinta. El README dice que el módulo de benchmark es entre un 25% y un 27% más pequeño que la versión en Rust tras la compresión gzip. Es una comparación de tamaño sobre un módulo, no una afirmación general sobre el lenguaje.

Una crítica muy compartida, ["Blood language: More sweat and tears than proper benchmarking"](https://gist.github.com/fschutt/f5004ca49686f72116dcb2ee999c2fb1), sostuvo que el proyecto necesitaba mediciones más cuidadosas antes de hacer estas afirmaciones. El gist reunió 693 puntos por sí solo, lo que indica que la comunidad se tomó las cifras lo bastante en serio como para rebatirlas. No he reproducido ninguno de los dos benchmarks, así que la postura honesta es que la cifra de tamaño es una afirmación del propio repositorio del proyecto.

La distinción importa porque las dos afirmaciones fallan de maneras distintas. Un tiempo de comprobación incremental es una propiedad de las herramientas, y depende mucho de cómo esté estructurado un código y de cuánto de él toque un cambio; una sola cifra de 0,2 segundos te dice que el mecanismo existe, no qué debes esperar en tu propio proyecto. El tamaño de un módulo comprimido con gzip es una propiedad de un binario y del código que contiene, y la horquilla entre el 25% y el 27% es en sí misma un recordatorio de que la medición es un rango sobre una muestra. Lee ambas como evidencia de que al proyecto le importa el bucle de edición, y no leas ninguna como una promesa sobre tu carga de trabajo.

## Cómo funcionan las pruebas en Blood

La decisión de diseño más interesante de Blood es que las funciones declaran los servicios que usan. Una función que lee un archivo lo dice en su firma con una cláusula `needs`, y el compilador resuelve esas llamadas a servicios en tiempo de compilación.

Eso hace trivial la sustitución. En el ejemplo del README, `page_size` necesita `std.sys.Fs` para leer un archivo de texto. Una prueba envuelve la llamada en `provide { std.sys.MemFs }`, escribe un valor en un sistema de archivos en memoria y comprueba el resultado. La función bajo prueba no cambia en absoluto.

Esto es inyección de dependencias impuesta por el compilador en lugar de por convención. En la mayoría de los lenguajes pasas un objeto de trait o un mock, y nada impide que una función recurra al reloj real o a la red real a tus espaldas. En Blood, la firma es el contrato. La consecuencia práctica es que una prueba no puede volverse lenta o inestable por accidente a causa de una dependencia no declarada: si una función recurre al sistema de archivos real, el compilador lo dirá antes de que se ejecute la prueba, y el fallo aparece como un error de tipos en lugar de como un timeout en CI.

El repositorio también incluye dos tipos de pruebas menos habituales en lenguajes de propósito general:

- Pruebas basadas en propiedades, en las que una prueba se ejecuta con entradas generadas y el framework reduce un fallo a un ejemplo pequeño. El README muestra un bug de paginación encontrado así, con una entrada fallida de 535 filas reducida a 1 fila.
- Model checking mediante la biblioteca `verify`, que comprueba una condición en todos los estados alcanzables de un modelo finito.

También hay concurrencia estructurada. Las tareas pueden competir, ejecutarse en paralelo o llevar un límite de tiempo, y un ámbito espera a todas sus tareas antes de devolver el control. El ejemplo de carrera del README usa un servicio de tareas determinista para que la prueba no dependa del tiempo real. Esa combinación, tareas deterministas más un servicio declarado, es lo que hace que la concurrencia se pueda probar sin dormir en una suite de pruebas.

## Para quién es

Blood no está pensado para equipos que publican un producto este trimestre. El README lo dice directamente. El público realista son quienes disfrutan leyendo compiladores, quienes quieren un lenguaje con tipos de refinamiento y comprobación de propiedad en el mismo sistema de tipos, y quienes construyen pequeñas herramientas nativas o de WebAssembly donde la biblioteca estándar ya cubre lo que necesitan.

Las bibliotecas incluidas cambian el cálculo. Una biblioteca de UI nativa que dibuja ventanas en la GPU, una capa de SQL, HTTP y formatos de datos viven en el mismo repositorio. La aplicación de lista de tareas del README tiene 59 líneas, lo que es una demostración real de lo que eso aporta. Si quieres una pequeña utilidad de escritorio sin arrastrar un framework, es un caso de uso creíble incluso en pre-alfa.

El soporte de plataformas es desigual. macOS 15 o posterior en Apple Silicon necesita las herramientas de línea de comandos de Xcode. Linux x86-64 necesita glibc 2.27 o posterior, Clang 16 o posterior y una CPU Haswell o Zen o más reciente. Linux arm64 necesita Clang 18 y un chip de la clase de AWS Graviton2 o Raspberry Pi 5. Windows 10 y 11 se describen como experimentales, con una guía de arranque aparte.

La instalación es un script de shell desde el dominio del propio proyecto, que es un patrón normal para lenguajes nuevos y también una razón para leer el script antes de pasarlo a un shell. El README también sugiere pegar un prompt de configuración en un agente de código, lo que dice algo sobre quién espera el proyecto que sean sus primeros usuarios. En conjunto, la matriz de plataformas y la ruta de instalación describen un proyecto que se ha probado en Apple Silicon moderno y en Linux x86-64 reciente, y que todavía no se ha probado mucho en ningún otro sitio.

## Dónde falla

El problema obvio es la política de versiones. Sin compatibilidad hacia atrás antes de la versión 1.0, cada versión puede romper tu código. El proyecto sí incluye un comando de migración, `blood rewrite --to X.Y.Z`, pero el README lo etiqueta como vista previa y pide añadir `--apply` para escribir los cambios de verdad. Una herramienta de migración en vista previa es señal de que los mantenedores saben que este es un punto débil.

El anclaje de la cadena de herramientas existe por la misma razón. Un proyecto puede fijar una versión del compilador, y Blood la descargará, preguntando de forma interactiva o automáticamente con `BLOOD_TOOLCHAIN_AUTO=1`. Los anclajes anteriores a un anclaje mínimo permitido se rechazan salvo que subas el anclaje o definas `BLOOD_TOOLCHAIN` explícitamente. Es mucha maquinaria para un lenguaje de semanas de vida, y existe porque el compilador avanza rápido.

El número de issues merece una segunda mirada. El repositorio muestra 4.001 issues abiertos frente a 2.046 forks. Esa proporción sugiere una avalancha de informes, peticiones de características y preguntas que llegan más rápido de lo que un equipo pequeño puede clasificar. No es prueba de abandono, pero es el aspecto que tiene un proyecto cuando la atención supera la capacidad.

La seguridad es el otro punto débil. El README remite explícitamente a los lectores a una sección de criptografía y TLS en lugar de hacer una afirmación general de seguridad. Trata cualquier código expuesto a la red como algo que debes auditar tú mismo.

Por último, el nombre. Buscar "blood programming language" devuelve mucho ruido, incluido un gist de crítica, una historia sobre hamburguesas vegetales y varios artículos médicos. No es un defecto técnico, pero hace que el proyecto sea más difícil de encontrar y de recomendar a un colega sin un enlace.

## Qué hacer al respecto

Si quieres evaluar Blood esta semana, aquí tienes una secuencia que cuesta una tarde.

1. Lee primero el recuadro de advertencia del README y la sección de criptografía. Si cualquiera de los dos descarta el proyecto para tu caso de uso, detente ahí.
2. Instálalo en macOS o Linux con el script de shell de blood-lang.org, y luego ejecuta `blood new hello` y `blood test` para ver el bucle de respuesta por ti mismo.
3. Copia la prueba de propiedades de paginación del README en `main.blood` y ejecútala con la semilla 0. Ver cómo la entrada se reduce de 535 filas a 1 es la forma más rápida de entender qué ofrece el modelo de pruebas.
4. Reescribe una función pequeña que ya tengas para que declare una cláusula `needs`, y escribe una prueba que proporcione un servicio falso. Si el compilador detecta una llamada a un servicio que olvidaste declarar, habrás aprendido la idea principal.
5. Fija la versión del compilador en todo lo que conserves, y comprueba la ubicación de la caché. Desde la v0.0.23 la caché vive en `~/.cache/blood` en Unix y en `%LOCALAPPDATA%\blood\cache` en Windows, fuera de los directorios de tu proyecto.

No migres código de producción existente. No des por hecho que el soporte de HTTP o TLS de la biblioteca estándar está listo para entradas no confiables. Sí conviene seguir las notas de versión, porque la propia promesa del proyecto es que las cosas cambiarán.

## La conclusión

Blood es un lenguaje con licencia MIT de tres semanas de vida, con 38.162 estrellas, un compilador escrito en C y un modelo de pruebas que sustituye servicios en tiempo de compilación en lugar de simularlos en tiempo de ejecución. Ese modelo de pruebas es la parte que merece la pena copiar, pienses lo que pienses del lenguaje en sí. El proyecto está en pre-alfa sin compatibilidad hacia atrás antes de la versión 1.0, con un objetivo Windows experimental y 4.001 issues abiertos, así que quien necesite estabilidad debería esperar. Quien construya pequeñas herramientas nativas o de WebAssembly y disfrute leyendo código de compiladores tiene un repositorio genuinamente interesante que abrir este mes.
