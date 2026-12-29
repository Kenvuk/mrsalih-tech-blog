---
title: "Software local-first: apps que funcionan sin conexión y sincronizan después"
description: "Las apps local-first guardan tus datos en tu dispositivo y sincronizan cuando pueden. Los CRDT lo hacen posible, pero los conflictos, el almacenamiento y la confianza siguen rompiendo la promesa."
pubDate: 2026-12-29
category: Technology
tags: ["Local-First", "CRDT", "Offline Apps", "Data Ownership", "Sync"]
heroImage: /images/articles/local-first-software-offline-sync-crdt.jpg
heroAlt: "Ilustración en papel recortado de un portátil y un móvil unidos por un bucle de sincronización punteado, con hojas sue"
author: "Mr Salih"
generator: n8n
lang: "es"
translationKey: "2026-12-29-local-first-software-offline-sync-crdt"
tldr:
  - "El software local-first mantiene la copia de trabajo de tus datos en tu dispositivo y sincroniza los cambios más tarde, de modo que la app sigue funcionando sin red."
  - "Los tipos de datos replicados sin conflictos (CRDT) permiten que las réplicas fusionen ediciones sin que un servidor central decida quién gana."
  - "La idea se expuso en un ensayo de Ink and Switch de 2019 que defendía que los usuarios deben ser dueños de sus datos a pesar de la nube."
  - "Los CRDT resuelven los conflictos de fusión, pero no el control de acceso, el crecimiento del almacenamiento ni el problema de confianza de quién opera el servidor de sincronización."
  - "Para equipos pequeños y herramientas personales el modelo encaja bien; para sistemas regulados o de gran escala añade un coste operativo real."
faq:
  - q: "¿Qué significa software local-first?"
    a: "Significa que la copia principal de tus datos vive en tu propio dispositivo y que la app es totalmente utilizable sin conexión de red. Una capa de sincronización reconcilia más tarde tus cambios con otros dispositivos o colaboradores. El término lo popularizó un ensayo de Ink and Switch publicado en 2019."
  - q: "¿Qué es un CRDT en palabras sencillas?"
    a: "Un tipo de datos replicados sin conflictos es una estructura de datos diseñada para que las copias en máquinas distintas se editen de forma independiente y luego se fusionen automáticamente, de modo que todas las copias acaban en el mismo estado. La regla de fusión está integrada en la propia estructura de datos, así que ningún servidor central tiene que elegir un ganador."
  - q: "¿Son las apps local-first lo mismo que las apps offline?"
    a: "No. Una app offline funciona sin red, pero puede que no sincronice en absoluto o que lo haga sobrescribiendo. Local-first añade sincronización entre varios dispositivos y varios usuarios sobre el funcionamiento offline, que es la parte difícil."
  - q: "¿Dónde falla el local-first?"
    a: "El control de acceso es el gran problema: una vez que los datos están en un dispositivo, revocar el acceso de alguien es difícil. El almacenamiento también crece porque los CRDT conservan el historial de ediciones, y alguien tiene que seguir ejecutando y pagando el servidor de sincronización. La resolución de conflictos también puede producir fusiones sorprendentes en textos y listas."
  - q: "¿Necesito un servidor para el software local-first?"
    a: "Normalmente sí, pero mucho más sencillo. El servidor almacena actualizaciones cifradas y las retransmite entre dispositivos; no necesita entender los datos ni resolver conflictos. La sincronización entre pares es posible, pero más difícil de mantener fiable."
  - q: "¿Es el software local-first solo para apps de notas?"
    a: "No. El patrón encaja en cualquier herramienta colaborativa donde las ediciones son pequeñas y la latencia importa: documentos, tableros de tareas, herramientas de diseño, recogida de datos en campo. Encaja mal donde debe imponerse de inmediato un único registro autoritativo, como un libro contable bancario."
sources:
  - title: "Local-first software (Ink and Switch, 2019)"
    url: "https://www.inkandswitch.com/essay/local-first/"
  - title: "Local-first software: you own your data, in spite of the cloud (The Morning Paper)"
    url: "https://blog.acolyer.org/2019/11/20/local-first-software/"
  - title: "The cloud is a prison. Can the local-first software movement set us free? (Wired)"
    url: "https://www.wired.com/story/the-cloud-is-a-prison-can-the-local-first-software-movement-set-us-free/"
  - title: "Local-first software (Wikipedia)"
    url: "https://en.wikipedia.org/wiki/Local-first_software"
---

El software local-first mantiene la copia de trabajo de tus datos en tu propio dispositivo, de modo que la app funciona a plena velocidad sin red y sincroniza los cambios cuando vuelve la conexión. La idea importa ahora porque la mayoría de nuestras herramientas dejan de funcionar en el momento en que el servidor es inalcanzable, y el ensayo de Ink and Switch de 2019 que dio nombre a la categoría defendía que los usuarios deben ser dueños de sus datos a pesar de la nube. La parte difícil no es el funcionamiento offline. Es fusionar ediciones de varios dispositivos sin que un servidor decida quién gana.

## Qué significa realmente local-first

El término viene de un ensayo de Ink and Switch de 2019, publicado como [Local-first software](https://www.inkandswitch.com/essay/local-first/), con el subtítulo "you own your data, in spite of the cloud". Los autores enumeraron siete ideales: respuesta rápida, funcionamiento entre dispositivos, uso offline, colaboración, preservación a largo plazo, privacidad por defecto y control del usuario sobre sus datos. Léelos en conjunto y el punto queda claro. Local-first no es una estrategia de caché añadida a una app web. Es una afirmación sobre dónde vive la copia autoritativa.

Una app web convencional trata el servidor como la fuente de verdad. Tu navegador mantiene una vista temporal y cada pulsación de tecla puede ir y volver antes de contar. Una app local-first invierte eso. Tu dispositivo mantiene una réplica completa, las ediciones se aplican de inmediato y la red se convierte en un proceso en segundo plano que se pone al día más tarde. El artículo de Wired sobre el movimiento, [The cloud is a prison](https://www.wired.com/story/the-cloud-is-a-prison-can-the-local-first-software-movement-set-us-free/), plantea el mismo argumento en términos más directos: cuando el servicio cierra o cambia sus condiciones, tus datos se van con él.

Esa inversión tiene un coste. Una vez que varias réplicas pueden editarse a la vez, necesitas una forma de reconciliarlas. Si dos personas renombran el mismo documento sin conexión, alguien tiene que decidir cómo queda el resultado fusionado. Los enfoques ingenuos, como last-write-wins sobre el archivo completo, destruyen trabajo en silencio. El resto del problema de diseño es cómo fusionar sin perder ediciones.

Ayuda separar dos propiedades que a menudo se confunden. La disponibilidad es la capacidad de seguir trabajando sin conexión. La convergencia es la garantía de que las réplicas que han visto el mismo conjunto de ediciones acaban idénticas. La disponibilidad es fácil: basta con dejar de pedir permiso a la red. La convergencia es la parte que exige un modelo de datos, y es donde se va la mayor parte del esfuerzo de ingeniería.

## La idea del CRDT en palabras sencillas

Un tipo de datos replicados sin conflictos, abreviado normalmente como CRDT, es una estructura de datos construida para que las copias puedan editarse de forma independiente y fusionarse automáticamente. La regla de fusión vive dentro de la estructura de datos. Cada réplica aplica la misma regla al mismo conjunto de actualizaciones y llega al mismo resultado, independientemente del orden en que lleguen las actualizaciones. Ningún coordinador tiene que arbitrar.

Un ejemplo sencillo es un conjunto de solo crecimiento. Cada elemento lleva un identificador único, y fusionar dos conjuntos significa tomar la unión. No se puede eliminar nada, así que nada puede entrar en conflicto. Las apps reales necesitan eliminación, así que los diseñadores añaden lápidas o vectores de versión que registran qué réplica ha visto qué cambio. El artículo de Alexey Klokov sobre [local-first software](https://blog.acolyer.org/2019/11/20/local-first-software/) recorre el mismo compromiso: las estructuras de datos están bien entendidas, pero no son gratis.

El texto es más difícil que los conjuntos. Dos personas escribiendo en el mismo párrafo producen caracteres intercalados, y un CRDT tiene que colocar cada carácter respecto a sus vecinos sin partir una palabra por la mitad. Los CRDT de secuencia modernos lo hacen asignando a cada carácter una posición estable que sobrevive a las inserciones concurrentes. El resultado suele ser legible, ocasionalmente raro y determinista. Todos los dispositivos convergen en la misma rareza.

La propiedad clave es la convergencia. No necesitas saber en qué orden ocurrieron los eventos, solo el conjunto de eventos. Eso es lo que permite que un móvil que ha estado una semana en modo avión se reincorpore y acabe con el mismo documento que un portátil que nunca se desconectó. También es la razón por la que los CRDT resultan atractivos para la sincronización entre pares, donde no existe un orden fiable.

Merece la pena conocer dos familias de diseño. Los CRDT basados en operaciones envían las ediciones individuales y dependen de que la red entregue cada una, lo que mantiene los mensajes pequeños pero exige más al transporte. Los CRDT basados en estado envían todo el estado de una réplica y lo fusionan, lo que tolera entregas con pérdidas o retrasadas a cambio de ancho de banda. La mayoría de los productos en producción se sitúan en algún punto intermedio, enviando resúmenes compactos en lugar de cualquiera de los extremos.

## Cómo funciona la sincronización cuando vuelve la red

La sincronización en un sistema local-first es una reconciliación en segundo plano. Cada dispositivo registra los cambios locales como un registro de operaciones y, cuando aparece una conexión, intercambia esas operaciones con otras réplicas, directamente o a través de un relé. El relé puede ser tonto: almacena actualizaciones opacas y las reenvía. No necesita analizar tu documento ni decidir nada.

Eso supone un cambio significativo. Un backend tradicional es una capa de lógica de negocio que valida cada escritura. Un relé local-first se parece más a una cola de mensajes con almacenamiento. Puedes ejecutarlo tú mismo, usar un servicio alojado o, en principio, prescindir de él y sincronizar entre pares. La [entrada de Wikipedia sobre local-first software](https://en.wikipedia.org/wiki/Local-first_software) describe la categoría en estos términos: los datos viven principalmente en los dispositivos y la sincronización es una preocupación de fondo.

El cifrado encaja de forma natural aquí. Como el relé no necesita leer los datos, las actualizaciones pueden cifrarse en el dispositivo y almacenarse como texto cifrado. Es una historia de privacidad mejor que la de un servidor que guarda texto en claro y promete no mirar. También implica que el relé no puede ayudar con la resolución de conflictos, las comprobaciones de acceso ni la búsqueda.

Un escenario concreto ayuda. Dos personas editan un tablero de tareas compartido en un tren sin cobertura. Una marca una tarea como hecha; la otra la mueve a otra columna. Cuando ambas se reconectan, el CRDT fusiona las dos operaciones: la tarea está hecha y se sitúa en la nueva columna. Un sistema last-write-wins habría conservado un cambio y descartado el otro. Ningún usuario ve un diálogo de conflicto.

Ahora amplía el escenario. Una tercera persona en un portátil renombra el tablero y elimina una columna mientras ambos móviles siguen sin conexión. Cuando los tres se reconectan, la fusión tiene que reconciliar tres historias independientes. El cambio de nombre se aplica, la columna eliminada desaparece junto con sus tareas, y la tarea que se marcó como hecha en la columna movida acaba en la columna superviviente con su marca de completada intacta. Nadie tuvo que estar conectado en el mismo momento y nadie tuvo que elegir un ganador.

## Dónde falla

El control de acceso es el fallo más agudo. Si un colaborador tiene una copia completa en su portátil, revocar su acceso significa pedirle que la borre. No puedes imponerlo. En una app centrada en el servidor, sacar a alguien de un proyecto lo corta de inmediato. Local-first cambia esa garantía por la capacidad offline, y para algunos productos ese intercambio es inaceptable.

El crecimiento del almacenamiento es el segundo problema. Los CRDT conservan el historial para que las réplicas puedan fusionarse correctamente. Un documento de larga vida acumula operaciones y lápidas, y el archivo crece aunque el contenido visible no lo haga. Los equipos lo gestionan con compactación e instantáneas, pero la compactación es sutil: no debes descartar historial que una réplica desconectada todavía necesita.

La resolución de conflictos también puede sorprender a los usuarios. Las fusiones automáticas son deterministas, no necesariamente sensatas. Dos personas que renombran una sección pueden acabar con un título fusionado que ninguno escribió. Las listas y las tablas son peores que la prosa, porque las inserciones concurrentes en la misma posición necesitan una regla de desempate. La app converge, pero el resultado puede parecer un error.

Por último, alguien sigue ejecutando el servidor. Local-first reduce el trabajo del servidor, pero no lo elimina. Necesitas almacenamiento, copias de seguridad y una forma de poner al día un dispositivo nuevo. El ensayo de Ink and Switch es honesto al respecto: los ideales son aspiraciones, y los productos reales se quedan en algún punto por debajo de ellos.

Un quinto problema es más difícil de ver en una demo: el cambio de esquema. Cuando el formato del documento evoluciona, toda réplica offline puede seguir escribiendo la forma antigua. Las migraciones deben diseñarse para que un dispositivo antiguo que se reincorpore más tarde no corrompa el resultado fusionado, lo que normalmente implica versionar las propias operaciones y no solo el archivo.

## Para quién encaja y quién debería esperar

Local-first encaja en herramientas donde las ediciones son pequeñas, la latencia importa y los usuarios trabajan a ráfagas: toma de notas, tableros de tareas, lienzos de diseño, recogida de datos en campo y cualquier cosa que se use en un tren o en un sótano. También encaja en productos donde a los usuarios les importa ser dueños de sus archivos, porque los datos ya están en disco en un formato utilizable.

Encaja mal donde debe imponerse de inmediato un único registro autoritativo. Un libro contable bancario, un recuento de inventario o un sistema de reservas con riesgo de doble reserva necesitan un coordinador. Puedes construirlos sobre CRDT, pero pasarás el tiempo reimponiendo las restricciones que el CRDT estaba diseñado para relajar.

Los entornos regulados son un caso intermedio. Los auditores quieren saber quién cambió qué y cuándo. Los registros de CRDT pueden proporcionarlo, pero la brecha en el control de acceso y la historia del cifrado complican el cumplimiento. Cuenta con revisión legal antes de adoptarlo, no después.

Para equipos pequeños el coste operativo es bajo. Un relé es más sencillo que un backend completo, y el cliente hace más trabajo. Para productos grandes el coste se desplaza a la complejidad del cliente: cada dispositivo ejecuta ahora lógica de fusión, y los errores ahí son difíciles de reproducir porque dependen del orden de las ediciones.

## Qué hacer al respecto

Si estás evaluando local-first para un producto, empieza por el modelo de datos, no por la librería de sincronización.

1. Anota qué operaciones deben ser inmediatamente consistentes y cuáles pueden fusionarse más tarde. Si la lista de las que deben ser inmediatas es larga, local-first probablemente no es lo adecuado.
2. Elige una librería de CRDT que encaje con tus formas de datos y prueba fusiones con ediciones concurrentes realistas antes de comprometerte. Los errores de fusión salen más baratos en un prototipo.
3. Decide dónde se ejecuta el relé y quién lo paga. El autoalojamiento es una opción, pero las copias de seguridad y la gestión de claves son cosa tuya.
4. Diseña explícitamente la historia del acceso. Si la revocación importa, plantea una capa impuesta por el servidor o acepta que no puedes garantizarla.
5. Mide el crecimiento del almacenamiento en un documento de larga vida. Fija una política de compactación desde el principio.

Si eres usuario, la prueba práctica es sencilla. Apaga la red y sigue trabajando durante una hora. Si la app sigue guardando, sincroniza más tarde y te da un archivo que puedes abrir sin el proveedor, tienes la mayor parte del beneficio. Si muestra un indicador de carga, tienes una app web con caché.

## La conclusión

El software local-first es una elección arquitectónica real con una recompensa clara: apps que siguen siendo rápidas y utilizables cuando la red no está. Los CRDT hacen tratable la fusión entre dispositivos sin un árbitro central, y el ensayo de Ink and Switch de 2019 sigue describiendo bien el objetivo. Los costes son el control de acceso, el crecimiento del almacenamiento y el hecho de que alguien sigue ejecutando un servidor. Los equipos que construyen herramientas colaborativas para grupos pequeños deberían mirarlo de cerca; los que imponen una consistencia estricta, no. Quienes más se benefician son los usuarios que quieren que sus archivos sobrevivan al servicio que los creó.

## La conclusión
