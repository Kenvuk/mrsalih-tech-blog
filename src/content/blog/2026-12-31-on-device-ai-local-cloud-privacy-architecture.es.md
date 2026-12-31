---
title: "IA en el dispositivo en 2026: qué se ejecuta en local, qué sigue necesitando la nube y por qué la privacidad cambia el"
description: "Los modelos pequeños ya funcionan en móviles, portátiles y robots. Esto es lo que funciona sin conexión, dónde gana la nube y cómo la privacidad reconfigura la arquitectura."
pubDate: 2026-12-31
category: AI
tags: ["On-Device AI", "Privacy", "Edge Computing", "Mobile AI", "Robotics"]
heroImage: /images/articles/on-device-ai-local-cloud-privacy-architecture.jpg
heroAlt: "Un móvil y un pequeño brazo robótico conectados a un chip local, con una nube detrás de una línea discontinua."
author: "Mr Salih"
generator: n8n
lang: "es"
translationKey: "2026-12-31-on-device-ai-local-cloud-privacy-architecture"
tldr:
  - "La IA en el dispositivo ya resuelve tareas acotadas como voz, visión y modelos de lenguaje pequeños en móviles y portátiles."
  - "Los modelos en la nube siguen siendo necesarios para contexto amplio, razonamiento pesado y cualquier tarea que requiera un modelo de frontera."
  - "Las normas de privacidad empujan el procesamiento de datos al dispositivo, lo que cambia el despliegue, las actualizaciones y la evaluación."
  - "Herramientas como ExecuTorch y las alianzas con fabricantes hacen práctica la inferencia local, aunque sigue fragmentada."
faq:
  - q: "¿Puede un móvil ejecutar un modelo de lenguaje grande sin conexión?"
    a: "Sí, pero solo modelos pequeños. Los modelos cuantizados de unos pocos miles de millones de parámetros pueden ejecutarse en móviles modernos, aunque los límites de velocidad y memoria implican que no obtendrás la calidad de un modelo de frontera. Los modelos más grandes siguen necesitando la nube o un clúster."
  - q: "¿Qué tipos de tareas de IA funcionan mejor en el dispositivo?"
    a: "Tareas con entradas cortas y salidas claras: reconocimiento de voz, clasificación de imágenes, resumen de texto, traducción y asistentes sencillos. Se benefician de una baja latencia y no necesitan un viaje de ida y vuelta a la red."
  - q: "¿Por qué la privacidad cambia la arquitectura?"
    a: "Cuando los datos no pueden salir del dispositivo, no puedes depender de un servidor para la inferencia, el registro ni las actualizaciones del modelo. Eso obliga a inferencia local, almacenamiento en el dispositivo y un proceso distinto de actualización y evaluación."
  - q: "¿La IA en el dispositivo es siempre más privada?"
    a: "Reduce los datos que salen del dispositivo, pero los registros locales, las descargas de modelos y la telemetría todavía pueden filtrar información. La privacidad depende de lo que la aplicación almacena y envía, no solo de dónde se ejecuta la inferencia."
  - q: "¿Qué herramientas existen para ejecutar modelos en dispositivos?"
    a: "ExecuTorch de PyTorch es una opción para el despliegue en móviles y sistemas embebidos. Fabricantes como Qualcomm y Apple también ofrecen sus propios entornos de ejecución y vías de distribución de modelos."
sources:
  - title: "Gemini Robotics On-Device brings AI to local robotic devices"
    url: "https://deepmind.google/discover/blog/gemini-robotics-on-device-brings-ai-to-local-robotic-devices/"
  - title: "Speeding up PyTorch inference on Apple devices with AI-generated Metal kernels"
    url: "https://gimletlabs.ai/blog/ai-generated-metal-kernels"
  - title: "ExecuTorch: On-device AI across mobile, embedded and edge for PyTorch"
    url: "https://github.com/pytorch/executorch"
  - title: "Qualcomm works with Meta to enable on-device AI applications using Llama 2"
    url: "https://www.qualcomm.com/news/releases/2023/07/qualcomm-works-with-meta-to-enable-on-device-ai-applications-usi"
  - title: "How to Run Llama 3 405B on Home Devices? Build AI Cluster"
    url: "https://b4rtaz.medium.com/how-to-run-llama-3-405b-on-home-devices-build-ai-cluster-ad0d5ad3473b"
  - title: "Apple Can Create Smaller On-Device AI Models from Google's Gemini"
    url: "https://www.macrumors.com/2026/03/25/apple-google-gemini-distill-models/"
---

La IA en el dispositivo en 2026 es real, pero acotada. Los móviles, los portátiles y los robots ya pueden ejecutar modelos pequeños para voz, visión y tareas de texto breve sin conexión de red, mientras que el razonamiento complejo y el trabajo con contexto largo siguen dependiendo de servidores en la nube. Esta división importa porque los requisitos de privacidad deciden cada vez más dónde se realiza la inferencia, y esa decisión cambia cómo se construye, se actualiza y se prueba el software.

## Qué se ejecuta realmente en local ahora

La pila local se ha asentado en unas pocas categorías claras. El reconocimiento de voz, la clasificación de imágenes, la traducción y la generación de texto breve funcionan en móviles y portátiles con una latencia aceptable. Estas tareas tienen entradas y salidas pequeñas, así que un modelo cuantizado cabe en memoria y termina en un tiempo razonable.

La robótica es el ejemplo más claro de inferencia local que llega al hardware. [Gemini Robotics On-Device](https://deepmind.google/discover/blog/gemini-robotics-on-device-brings-ai-to-local-robotic-devices/) de Google DeepMind lleva la IA a dispositivos robóticos locales, algo importante porque un robot no puede esperar un viaje de ida y vuelta a la red para decidir cómo moverse. La misma lógica se aplica a cámaras, dispositivos vestibles y sistemas de automoción.

En el terreno del software, [ExecuTorch](https://github.com/pytorch/executorch) ofrece a los desarrolladores de PyTorch una vía para la IA en el dispositivo en móviles, sistemas embebidos y dispositivos de borde. No es un modelo; es un entorno de ejecución y una cadena de exportación que permite a los desarrolladores tomar un modelo entrenado y ejecutarlo donde están los datos. Ese es el trabajo poco vistoso que hace práctica la IA local.

El trabajo de rendimiento también ocurre a nivel de kernel. Gimlet Labs describe cómo [acelerar la inferencia de PyTorch en dispositivos Apple con kernels Metal generados por IA](https://gimletlabs.ai/blog/ai-generated-metal-kernels), lo que demuestra que la inferencia local es ya un problema de optimización, no solo de tamaño del modelo. Conseguir que un modelo se ejecute es un paso; conseguir que se ejecute lo bastante rápido en un móvil es otro.

Lo que no se ejecuta en local es igual de importante. Los modelos grandes con contexto largo, razonamiento en varios pasos y conocimiento amplio del mundo siguen necesitando cómputo en la nube. El nivel local se ocupa de las tareas rápidas, privadas y acotadas; el nivel de nube se ocupa del trabajo pesado.

Una forma útil de pensar en el nivel local es como un conjunto de restricciones y no como un conjunto de funciones. Toda tarea local debe cumplir tres condiciones a la vez: la entrada es lo bastante pequeña para caber junto al modelo en memoria, la salida es lo bastante corta para generarse dentro de un presupuesto de latencia que el usuario tolere, y el listón de calidad es lo bastante estrecho para que un modelo pequeño lo supere. La transcripción de voz, la clasificación de imágenes y la traducción cumplen las tres. La respuesta a preguntas abiertas, la síntesis de documentos y la planificación en varios pasos fallan al menos en una, normalmente en la primera y en la tercera.

## Dónde sigue ganando la nube

Los modelos en la nube siguen ganando en capacidad. Un modelo de frontera con una ventana de contexto amplia puede retener más de una conversación, razonar entre documentos y manejar peticiones ambiguas de formas que un modelo local pequeño no puede. Si tu producto necesita ese nivel de calidad, la nube sigue siendo la opción por defecto.

El contexto largo es un cuello de botella concreto. La memoria local es limitada, y un modelo que cabe en memoria puede aun así tener problemas con entradas largas. Los servidores en la nube tienen la memoria y el cómputo para procesar documentos grandes, por eso el análisis de documentos y la revisión de código suelen quedarse en remoto.

El razonamiento pesado es otra brecha. La planificación en varios pasos, el uso de herramientas y los flujos de trabajo tipo agente se benefician de modelos más grandes y de más cómputo por petición. Ejecutarlos en local agotaría la batería y daría peores resultados, así que la arquitectura suele mantener la capa de razonamiento en la nube.

Las actualizaciones de modelos son más fáciles en la nube. Un modelo del lado del servidor se puede sustituir sin publicar una nueva versión de la aplicación. Los modelos en el dispositivo requieren descarga, almacenamiento y gestión de versiones, lo que añade trabajo operativo. Ese es un coste real, no una nota al pie.

También hay un techo de hardware. El [trabajo de Qualcomm con Meta para habilitar aplicaciones de IA en el dispositivo con Llama 2](https://www.qualcomm.com/news/releases/2023/07/qualcomm-works-with-meta-to-enable-on-device-ai-applications-usi) muestra el interés de los fabricantes por modelos locales de la clase Llama, pero el anuncio trata de habilitar aplicaciones en hardware concreto, no de sustituir la inferencia en la nube para toda carga de trabajo. El nivel local es un complemento.

La brecha de capacidad no es un único número, es una forma. Los modelos en la nube se degradan con suavidad ante entradas difíciles: siguen produciendo algo útil cuando una petición es ambigua o un documento es largo. Los modelos locales pequeños tienden a fallar de forma más abrupta, produciendo respuestas seguras pero superficiales en cuanto la tarea sale de su estrecha distribución de entrenamiento. Esa diferencia en el modo de fallo importa más que las puntuaciones de los benchmarks, porque determina si una función se puede confiar sin que una persona revise la salida.

## Por qué la privacidad cambia la arquitectura

Los requisitos de privacidad cambian adónde pueden ir los datos, y eso cambia toda la cadena. Si los datos del usuario no pueden salir del dispositivo, no puedes enviarlos a un servidor para inferencia, registro o evaluación. El modelo tiene que ejecutarse en local, y la aplicación también tiene que almacenar y procesar los datos en local.

Ese cambio afecta al despliegue. Un modelo en la nube se puede actualizar de forma centralizada; un modelo local tiene que descargarse y versionarse en cada dispositivo. Afecta a las pruebas, porque no puedes inspeccionar registros del servidor para depurar una salida defectuosa. Afecta a la evaluación, porque necesitas métricas en el dispositivo en lugar de un panel central.

También afecta al diseño de funciones. Un asistente local que no puede llamar a la nube debe ser honesto sobre lo que puede hacer. Puede resumir una nota, reconocer una foto o transcribir voz, pero no puede responder a una pregunta amplia que necesita un modelo grande. Los equipos de producto tienen que diseñar en torno a esos límites en lugar de esconderlos.

La privacidad no es automática. Un modelo local puede seguir escribiendo registros, enviando telemetría o descargando actualizaciones que revelen patrones de uso. La arquitectura debe auditarse de extremo a extremo: qué se almacena, qué se envía y qué se conserva. Ejecutar la inferencia en local es una parte de eso, no la respuesta completa.

El resultado práctico es un diseño híbrido. Los datos sensibles se quedan en local, y las tareas no sensibles o pesadas van a la nube con límites claros. Ese límite es ahora una decisión de producto, no solo un detalle de ingeniería.

Escenario concreto: una aplicación de servicio técnico de campo que permite a los técnicos fotografiar equipos y dictar notas. La foto y el dictado se quedan en el dispositivo, donde un modelo de visión clasifica el equipo y un modelo de voz transcribe la nota. La transcripción se almacena en local y nunca se sube. Cuando el técnico pide un resumen de las últimas cinco visitas, esa petición va a la nube, pero solo después de que la aplicación elimine los detalles identificativos y envíe una versión redactada. El límite es visible en la interfaz, está documentado para los usuarios y se prueba como un componente propio.

## El panorama de herramientas y hardware

Las herramientas han mejorado, pero siguen fragmentadas. ExecuTorch da a los desarrolladores de PyTorch una vía hacia móviles y sistemas embebidos, mientras que Apple y Qualcomm ofrecen sus propios entornos de ejecución y soporte de hardware. Un equipo que publica IA local multiplataforma a menudo acaba manteniendo más de una vía de despliegue.

El hardware importa más que antes. La inferencia local depende de la memoria, los límites térmicos y la batería, así que el mismo modelo puede comportarse de forma distinta en dos móviles. Eso convierte las pruebas en dispositivos en una parte de primera clase del proceso de publicación y no en una idea de última hora.

Las alianzas con fabricantes están dando forma al nivel local. Qualcomm y Meta trabajaron en habilitar aplicaciones de Llama 2 en el dispositivo, y se ha informado de que Apple puede [crear modelos de IA más pequeños en el dispositivo a partir de Gemini de Google](https://www.macrumors.com/2026/03/25/apple-google-gemini-distill-models/) destilando modelos más grandes en otros más pequeños. La destilación es el puente: tomar un modelo capaz en la nube y comprimirlo en algo que quepa en un dispositivo.

Ese puente tiene límites. Un modelo destilado es más pequeño y más rápido, pero no es el mismo modelo. La calidad cae en las tareas difíciles, y la brecha es mayor justo donde los modelos en la nube son más fuertes. Los equipos deben medir esa brecha con sus propios datos antes de prometer paridad local.

Para los aficionados, el techo es más alto de lo esperado, pero sigue siendo un techo. Una guía sobre [ejecutar Llama 3 405B en dispositivos domésticos](https://b4rtaz.medium.com/how-to-run-llama-3-405b-on-home-devices-build-ai-cluster-ad0d5ad3473b) describe cómo montar un clúster de IA, lo que demuestra que los modelos grandes pueden ejecutarse en local con hardware suficiente. No es un escenario de móvil, pero aclara el compromiso: la capacidad local escala con el hardware que estés dispuesto a comprar y mantener.

La fragmentación tiene un coste directo. Un equipo multiplataforma puede necesitar una vía de exportación para Android, otra para iOS y una tercera para objetivos embebidos, cada una con su propio soporte de cuantización y cobertura de operadores. Cuando un modelo usa una operación que un entorno de ejecución no admite, la solución es cambiar el modelo o recurrir a la nube, y ambas opciones deben decidirse antes del lanzamiento y no después de una prueba fallida.

## Dónde falla

La IA local falla primero en la memoria. Un modelo que cabe en memoria en un portátil puede no caber en un móvil, y un modelo que cabe puede seguir siendo lento bajo carga térmica. Los límites de memoria son la razón más común por la que se recorta una función local.

Falla en segundo lugar en la calidad. Los modelos pequeños son buenos en tareas acotadas y flojos en razonamiento abierto. Si un producto promete un asistente general en el dispositivo, los usuarios notarán la diferencia enseguida. Ajustar las expectativas forma parte del trabajo de ingeniería.

Falla en tercer lugar en las actualizaciones. Publicar un modelo dentro de una aplicación implica revisión de la tienda de aplicaciones, tamaño de descarga y desfases de versión. Publicar un modelo como descarga implica gestión de almacenamiento y planes de reversión. Ninguna de las dos vías es gratuita, y los equipos suelen subestimar el coste operativo.

Falla en cuarto lugar en la evaluación. Los equipos de nube pueden registrar entradas y salidas de forma centralizada; los equipos locales no, por diseño. Eso dificulta la depuración y exige nueva instrumentación que respete la privacidad. Tienes que medir la calidad sin recopilar los datos que facilitarían esa medición.

Por último, falla en la confianza. Un modelo local que envía telemetría o descarga actualizaciones todavía puede sorprender a los usuarios. Las afirmaciones de privacidad deben coincidir con el flujo real de datos, y eso requiere documentación y pruebas, no solo una frase de marketing.

## Qué hacer al respecto

Empieza clasificando tus tareas. Enumera cada función de IA y marca si necesita contexto largo, razonamiento pesado o conocimiento amplio. Esas van a la nube. Las tareas cortas, privadas y sensibles a la latencia son candidatas a la inferencia local.

1. Elige una tarea local y publícala de principio a fin. La transcripción de voz o la clasificación de imágenes son buenas primeras candidatas porque la entrada y la salida son pequeñas y el listón de calidad está claro.
2. Elige un entorno de ejecución que encaje con tu plataforma. ExecuTorch es un punto de partida razonable para equipos de PyTorch; los entornos de los fabricantes pueden ser mejores si apuntas a hardware concreto.
3. Mide en dispositivos reales. Prueba memoria, latencia y batería en los móviles y portátiles que tus usuarios tienen de verdad, no solo en una máquina de desarrollo.
4. Diseña el límite de forma explícita. Decide qué se queda en el dispositivo y qué va a la nube, y documéntalo para los usuarios.
5. Planifica las actualizaciones de modelos antes del lanzamiento. Decide si los modelos se incluyen en la aplicación o se descargan por separado, y construye una vía de reversión.
6. Audita el flujo de datos. Revisa los registros, la telemetría y los mecanismos de actualización, porque la inferencia local por sí sola no garantiza la privacidad.

## La conclusión

La IA en el dispositivo en 2026 es un nivel práctico para tareas acotadas, privadas y sensibles a la latencia, no un sustituto de los modelos en la nube. La arquitectura es ahora una decisión de privacidad: los datos sensibles se quedan en local, el razonamiento pesado se queda en remoto, y el límite entre ambos debe diseñarse y documentarse. Los equipos que traten la inferencia local como una casilla que marcar se toparán con problemas de memoria, calidad y actualizaciones; los equipos que planifiquen la división obtendrán funciones más rápidas y privadas sin prometer de más. Los usuarios más afectados son quienes manejan datos sensibles en móviles, portátiles y robots, donde un viaje de ida y vuelta a la red es a la vez un riesgo de privacidad y un coste de latencia.
