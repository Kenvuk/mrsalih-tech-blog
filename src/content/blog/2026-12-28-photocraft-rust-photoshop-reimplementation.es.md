---
title: "PhotoCraft es una reimplementación temprana de Photoshop en Rust puro que ya lee archivos PSD"
description: "PhotoCraft es una reconstrucción clean-room de Photoshop en Rust puro bajo Apache-2.0. Abre PSD reales, usa un compositor GPU y expone cada acción como comando, pero es alfa temprana con una gran..."
pubDate: 2026-12-28
category: Open Source
tags: ["Open Source", "Rust", "Image Editing", "PSD", "Apache-2.0"]
heroImage: /images/articles/photocraft-rust-photoshop-reimplementation.jpg
heroAlt: "Planos translúcidos apilados con luz de neón abstracta que sugieren capas de imagen sobre un fondo violeta oscuro"
author: "Mr Salih"
generator: n8n
lang: "es"
translationKey: "2026-12-28-photocraft-rust-photoshop-reimplementation"
tldr:
  - "PhotoCraft es una reimplementación clean-room de Photoshop escrita íntegramente en Rust, con licencia Apache-2.0 y alojada en github.com/storytold/photocraft."
  - "Se centra en archivos PSD reales y asegura que al volver a guardar se conserva el render de 307 de los 309 archivos de prueba de psd-tools."
  - "Su compositor funciona sobre wgpu (Metal, Vulkan, DX12, WebGPU), y cada acción de la interfaz es también un comando accesible desde una CLI, un canal JSON o un servidor MCP."
  - "El proyecto se etiqueta como alfa temprana y acumula unos 9.260 issues abiertos frente a 86.331 estrellas, así que conviene tratarlo como un prototipo funcional prometedor."
  - "Está pensado para quienes quieren un editor nativo, sin conexión y programable, y están dispuestos a tolerar asperezas."
faq:
  - q: "¿PhotoCraft es realmente un sustituto de Photoshop?"
    a: "Todavía no. El README lo describe como una reimplementación clean-room de Photoshop en alfa temprana, y el proyecto acumula alrededor de 9.260 issues abiertos. Cubre capas, máscaras, capas de ajuste, estilos de capa, texto, vectores y pinceles, pero los propios mantenedores señalan el estado como alfa temprana."
  - q: "¿Bajo qué licencia se distribuye PhotoCraft?"
    a: "Los metadatos del repositorio indican Apache-2.0, mientras que la insignia del README dice MIT OR Apache-2.0. Se trata de una licencia dual, y conviene confirmar qué términos se aplican a los archivos que uses antes de distribuir cualquier cosa derivada."
  - q: "¿Puede PhotoCraft abrir archivos PSD de Photoshop?"
    a: "Sí, es uno de sus principales argumentos. El README afirma que al volver a guardar se conserva el render de 307 de los 309 archivos de prueba de psd-tools, una afirmación concreta y comprobable más que una frase de marketing."
  - q: "¿Funciona PhotoCraft sin conexión?"
    a: "Sí. Es una aplicación nativa escrita en Rust con un compositor GPU sobre wgpu, y el README la describe como de código abierto, sin conexión y tuya. La aplicación principal no incluye una carcasa Electron ni una vista web integrada."
  - q: "¿Qué significa agent-ready en un editor de imágenes?"
    a: "Cada acción de la interfaz es también un comando, de modo que el mismo motor puede controlarse desde la interfaz, una CLI, un canal de control JSON o un servidor MCP. Eso permite programar ediciones o dejar que un agente de IA opere el editor sin raspar la pantalla."
  - q: "¿En qué plataformas funciona PhotoCraft?"
    a: "Las insignias del README enumeran macOS, Windows, Linux, FreeBSD y Web. El compositor apunta a Metal, Vulkan, DX12 y WebGPU a través de wgpu, así que la lista de plataformas se deriva del backend gráfico y no de ports independientes."
sources:
  - title: "storytold/photocraft on GitHub"
    url: "https://github.com/storytold/photocraft"
  - title: "PhotoCraft on getartcraft.com"
    url: "https://getartcraft.com/apps/photocraft"
  - title: "ArtCraft"
    url: "https://getartcraft.com/"
  - title: "LayerShop on GitHub"
    url: "https://github.com/SlavomirDurej/layershop"
  - title: "PhotoCraft Online"
    url: "https://photocraftonline.org/"
---

PhotoCraft es una reimplementación clean-room de Adobe Photoshop escrita íntegramente en Rust, publicada bajo Apache-2.0 en [storytold/photocraft](https://github.com/storytold/photocraft). Importa ahora porque es uno de los pocos intentos serios de reconstruir un editor de imágenes profesional de forma nativa, sin conexión y programable, y porque su afirmación de compatibilidad con PSD es lo bastante concreta como para comprobarla. La pega es igual de concreta: el proyecto se etiqueta como alfa temprana y acumula unos 9.260 issues abiertos frente a 86.331 estrellas.

## Qué es PhotoCraft en realidad

PhotoCraft se describe en el README como una reimplementación clean-room de código abierto de Adobe Photoshop, reconstruida en Rust puro. La expresión clean-room importa. Significa que el código se escribió desde cero a partir del comportamiento observado, en lugar de portarse desde el código fuente de Adobe, que es la única forma defendible de construir un editor compatible sin tocar código propietario.

El repositorio se creó el 30 de septiembre de 2026 y su último push fue el 28 de diciembre de 2026, así que es un proyecto de unos tres meses. En ese intervalo ha acumulado 86.331 estrellas y 14.880 forks, cifras que hablan más del apetito por una alternativa a Photoshop que de la madurez del código.

La lista de funciones no es pequeña. Capas, máscaras, capas de ajuste, estilos de capa, texto, vectores, pinceles y archivos PSD reales figuran como funcionales. El README contabiliza 19 capas de ajuste, entre ellas Curves con edición por canal, Levels con histograma en vivo, Black and White, Channel Mixer, Gradient Map, Photo Filter, Selective Color y Color Lookup para archivos .cube, .3dl y .look.

Merece la pena detenerse en lo que implica esa lista. Las capas de ajuste son la parte de Photoshop que más clones se saltan, porque exigen un modelo de documento capaz de guardar operaciones no destructivas como objetos de primera clase en lugar de hornear píxeles. Soportar 19 de ellas, incluida la familia de tablas de consulta en la que se apoyan los coloristas, significa que el modelo de documento subyacente hace trabajo real y no se limita a aproximar una pila de capas.

Hay una página de inicio en [getartcraft.com/apps/photocraft](https://getartcraft.com/apps/photocraft), y el proyecto forma parte de un paraguas más amplio llamado ArtCraft, que el README describe como una comunidad de artistas de trabajo digital, generativo, musical y de videojuegos. El icono de la aplicación es un zorro de nueve colas grabado sobre una baldosa azul, y el identificador del paquete es ai.storyteller.photocraft.

El planteamiento honesto es este: PhotoCraft es un prototipo funcional de una idea muy grande, publicado pronto y en público. La propia insignia de estado del README dice alfa temprana, y el número de issues lo respalda.

## Cómo está construido el motor

La decisión de diseño central es que PhotoCraft es 100 % Rust, sin Electron y sin vista web integrada. El README es directo al respecto: un compositor GPU sobre wgpu, teselas copy-on-write, filtros multihilo y sin esperas.

wgpu es la capa de abstracción que permite que un mismo compositor apunte a Metal en macOS, Vulkan en Linux y FreeBSD, DX12 en Windows y WebGPU en el navegador. Esa única elección explica la lista de insignias de plataforma con macOS, Windows, Linux, FreeBSD y Web: los ports siguen al backend gráfico en lugar de existir como bases de código separadas.

Las teselas copy-on-write son el mecanismo que hay detrás de la edición en vivo. Cuando apilas un ajuste Curves sobre una capa, el motor no reescribe los píxeles originales. Registra nuevas versiones de tesela, y por eso el README puede decir que tus píxeles originales nunca cambian y decirlo literalmente.

La consecuencia práctica merece explicarse. Como las ediciones generan nuevas versiones de tesela en lugar de mutar la base, un ajuste se puede activar, reordenar o eliminar sin una pasada destructiva sobre la imagen, y el coste de un cambio escala con las teselas realmente afectadas y no con el tamaño del lienzo. Es el mismo razonamiento que hace que la lista de capas de ajuste no destructivas resulte creíble y no aspiracional.

Los filtros multihilo importan más de lo que parece. Los filtros de imagen son vergonzosamente paralelos, y ejecutarlos entre núcleos es la diferencia entre un deslizador que responde y un deslizador que se atasca. Combinado con un compositor GPU, esta es la arquitectura que debería tener un editor moderno.

La parte más inusual es la capa de comandos. Cada acción es un comando, así que el mismo motor puede controlarse desde la interfaz, una CLI, un canal de control JSON o un servidor MCP. Las capturas del README se renderizaron fuera de pantalla a través de ese canal de control, lo que es una prueba elegante de que la interfaz y la ruta de automatización comparten un mismo camino de código.

Ese último punto merece énfasis porque es donde se desmoronan la mayoría de las historias de automatización. Cuando la ruta de scripting es una implementación separada, se desvía de la interactiva y produce en silencio resultados distintos. Aquí la afirmación es estructural: el mismo comando se ejecuta tanto si una persona hizo clic en un menú como si un script envió JSON, de modo que un trabajo por lotes y una edición manual deberían coincidir. También implica que el servidor MCP no es un envoltorio añadido a última hora, sino un adaptador fino sobre la superficie de comandos existente, que es la única versión de un editor agent-ready con probabilidades de mantenerse sincronizada.

## Soporte PSD y la afirmación de 307 de 309

La cifra más concreta del README es esta: al volver a guardar se conserva el render de 307 de los 309 archivos de prueba de psd-tools. Es un benchmark real contra un corpus de pruebas público, no una promesa vaga de compatibilidad.

También te dice qué sigue roto. Dos archivos de 309 no hacen el round-trip limpiamente. Para un proyecto tan joven es un buen resultado, pero no equivale a fidelidad garantizada en los documentos por capas que un diseñador en activo ha acumulado durante una década.

El round-trip es la prueba que importa. Cualquiera puede abrir un PSD y aplanarlo. Lo difícil es leer capas, máscaras, capas de ajuste y estilos de capa, dejarte editarlos y volver a escribirlos de modo que el archivo siga renderizándose correctamente en Photoshop.

Una forma útil de leer la cifra es como tasa y no como veredicto. Alrededor del 99 por ciento de un corpus público sobrevive a un ciclo de guardado, lo que sugiere que el parser y el escritor manejan bien los casos comunes y que los fallos probablemente se concentran en casos límite. Pero un corpus de pruebas no es una carga de trabajo. Es un conjunto de archivos elegidos por otras personas, y tus documentos llevan las combinaciones inusuales de modos de fusión, máscaras y estilos que hayas acumulado.

Si tu flujo de trabajo depende de devolver archivos a colegas que usan las herramientas de Adobe, prueba tus propios documentos antes de comprometerte. La cifra de 307 es alentadora, pero tus archivos no están en ese corpus.

## Para quién es y quién debería esperar

El público más claro son los desarrolladores y artistas técnicos que quieren un editor nativo, sin conexión y programable. La capa de comandos, el canal de control JSON y el servidor MCP apuntan directamente a quienes prefieren escribir un script a hacer clic en un menú.

Un segundo público es cualquiera que necesite la memoria muscular de Photoshop sin las licencias de Adobe. El README dice que los menús, atajos, paneles y herramientas están donde tus manos los esperan, desde Command-J hasta Shift-Command-D. Si conoces Photoshop, ya conoces PhotoCraft.

Un tercer grupo son quienes se preocupan por el funcionamiento sin conexión y la propiedad local de sus archivos. Una aplicación nativa en Rust sin vista web es una propuesta distinta a la de un editor de navegador, y el README se apoya deliberadamente en esa distinción.

¿Quién debería esperar? Cualquiera que esté en un flujo de producción con plazos. Alfa temprana significa cierres inesperados, funciones ausentes y cambios de comportamiento entre pushes. La cifra de unos 9.260 issues no es un error de redondeo.

Los fotógrafos que hacen correcciones de color sencillas también podrían encontrar la curva de aprendizaje más empinada de lo que necesitan. PhotoCraft se construye en torno al modelo de capas y ajustes de Photoshop, que es potente pero no el camino más simple para un recorte rápido y un retoque de brillo.

Hay un cuarto grupo que merece mención: quienes ya están cómodos con un flujo de trabajo centrado en scripting y tratan el editor como un componente y no como un destino. Para ellos la capa de comandos es el producto, y la interfaz es una superficie de depuración. Es un público más reducido de lo que sugiere el número de estrellas, pero es aquel para el que la arquitectura está realmente optimizada.

## Dónde falla y cuáles son los compromisos

El riesgo obvio es la madurez. Un repositorio creado a finales de septiembre de 2026 y todavía etiquetado como alfa temprana en diciembre avanza rápido, y el software que avanza rápido se rompe. Espera regresiones, diálogos incompletos y funciones que existen pero se comportan mal.

La cola de issues es el segundo riesgo. Con alrededor de 9.260 issues abiertos, el triaje es un problema real. Algunos serán duplicados, otros peticiones de funciones y otros bugs genuinos. Clasificarlos es trabajo que los mantenedores no han terminado.

La licencia requiere una lectura cuidadosa. Los metadatos del repositorio indican Apache-2.0, mientras que la insignia del README dice MIT OR Apache-2.0. La licencia dual es habitual en proyectos Rust y generalmente permisiva, pero si planeas redistribuir PhotoCraft dentro de un producto, confirma qué términos se aplican a los archivos concretos que uses.

También hay un problema de nombres en el ecosistema más amplio. Las búsquedas de PhotoCraft devuelven proyectos sin relación, como una aplicación iOS llamada PhotoCraft AI Photo Editor en la [App Store](https://apps.apple.com/us/app/photocraft-ai-photo-editor/id6756682393), un editor de navegador en [photocraftonline.org](https://photocraftonline.org/) y un proyecto cercano a ComfyUI llamado [LayerShop](https://github.com/SlavomirDurej/layershop). Ninguno de ellos es este repositorio. Comprueba la URL antes de descargar nada.

Un compromiso más: la reimplementación clean-room implica que la compatibilidad se persigue por observación y no por especificación. Cuando Adobe cambia el comportamiento de PSD, PhotoCraft tiene que ponerse al día mediante pruebas, y ese retraso es estructural.

Ese retraso estructural tiene una segunda cara. Como la superficie de compatibilidad se define por lo observado y probado, el proyecto no puede prometer de antemano que una función concreta del formato esté cubierta. Solo puede informar de lo que dice su corpus hoy. Para un usuario, eso significa que la compatibilidad es siempre una instantánea, y la instantánea vale solo hasta la próxima versión.

## Qué hacer al respecto

Si quieres evaluar PhotoCraft esta semana, aquí tienes una secuencia concreta.

1. Clona o descarga desde [el repositorio](https://github.com/storytold/photocraft) y compílalo tú mismo, para saber exactamente qué commit estás ejecutando.
2. Abre tres de tus propios archivos PSD, no el corpus de pruebas, y vuelve a guardar cada uno. Después abre el archivo reguardado en Photoshop u otra herramienta y compara los renders.
3. Prueba una tarea real de principio a fin: un ajuste Curves con máscara sobre una foto, guardado como PSD, reabierto y comprobado.
4. Ejecuta la misma tarea a través de la CLI o del canal de control JSON. Si la ruta de automatización funciona, la afirmación de agent-ready es real para tu caso de uso.
5. Lee los archivos de licencia del repositorio y confirma si Apache-2.0 o la concesión dual MIT o Apache se aplica a lo que planeas distribuir.
6. Echa un vistazo a los issues abiertos de tu plataforma y tus tipos de archivo antes de reportar un bug, porque probablemente alguien ya lo haya hecho.

Si eres desarrollador y tienes tiempo para contribuir, el trabajo de mayor valor probablemente sea el triaje y las pruebas de compatibilidad con PSD, no las funciones nuevas. Los dos archivos que fallan de 309 son un objetivo concreto.

Una nota sobre el paso dos: compara renders en lugar de fiarte de la ausencia de un diálogo de error. Un archivo puede abrirse y guardarse sin quejarse y aun así perder un modo de fusión o una máscara que solo se nota al mirar el resultado. El objetivo del ejercicio es encontrar esa diferencia en tus propios términos, antes de que un plazo la encuentre por ti.

## La conclusión

PhotoCraft es una pieza de ingeniería genuinamente interesante: un editor de imágenes nativo en Rust puro, con composición GPU y sin conexión, que lee archivos PSD reales y expone cada acción como un comando. El resultado de round-trip de 307 de 309 es el tipo de afirmación que merece atención, y la arquitectura wgpu es la base correcta. Pero es alfa temprana, con unos 9.260 issues abiertos y una insignia de licencia que no coincide del todo con los metadatos del repositorio. Pruébalo con tus propios archivos antes de confiarle tu trabajo, y trátalo como un prototipo prometedor más que como un sustituto terminado.
