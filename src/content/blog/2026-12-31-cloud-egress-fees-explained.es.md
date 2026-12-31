---
title: "Tarifas de salida en la nube: por qué cambiar de proveedor cuesta dinero"
description: "Las tarifas de salida cobran por sacar datos de una nube. Así funcionan, qué han dicho reguladores y rivales, y cómo diseñan los equipos para esquivarlas."
pubDate: 2026-12-31
category: Technology
tags: ["Cloud Computing", "Egress Fees", "Data Transfer", "AWS", "Cloudflare", "OVHcloud"]
heroImage: /images/articles/cloud-egress-fees-explained.jpg
heroAlt: "Una grúa retira un contenedor de un muelle, con una línea de puntos que traza su salida hacia el mar."
author: "Mr Salih"
generator: n8n
lang: "es"
translationKey: "2026-12-31-cloud-egress-fees-explained"
tldr:
  - "Las tarifas de salida son cargos por datos que abandonan la red de un proveedor de nube, se facturan por gigabyte y suelen superar con creces el coste de la transferencia en sí."
  - "Las tarifas encarecen el cambio de proveedor, y por eso desarrolladores y reguladores se han preguntado si son anticompetitivas."
  - "Algunos proveedores han eliminado los cargos de salida en almacenamiento de objetos, y existen herramientas de caché pensadas para reducir cuántos datos salen del origen."
  - "Los equipos diseñan para esquivar la salida con caché en el borde, cargas de trabajo cerca de los datos y modelado de costes de transferencia antes de elegir proveedor."
faq:
  - q: "¿Qué es una tarifa de salida en la nube?"
    a: "Es un cargo por los datos que abandonan la red de un proveedor de nube, normalmente facturado por gigabyte. La entrada, los datos que llegan, suele ser gratuita, mientras que la salida se mide. La tarifa cubre la transferencia, pero sus críticos dicen que se fija muy por encima del coste de mover los bytes."
  - q: "¿Por qué se consideran anticompetitivas las tarifas de salida?"
    a: "Porque sacar datos de un proveedor cuesta dinero, abandonarlo resulta caro y eso puede atrapar a los clientes. Los desarrolladores lo han planteado directamente, y los reguladores han examinado si las tarifas dificultan el cambio más de lo debido."
  - q: "¿Todos los proveedores de nube cobran tarifas de salida?"
    a: "No. Algunos proveedores han eliminado los cargos de salida en almacenamiento de objetos, y otros se promocionan por sus menores costes de transferencia. Los grandes proveedores siguen midiendo la salida, así que la factura depende mucho del proveedor y del servicio que uses."
  - q: "¿Cómo puedo reducir las tarifas de salida en la nube?"
    a: "Cachea los datos cerca de los usuarios para que menos peticiones lleguen al origen, mantén el cómputo cerca de los datos que lee y comprime o agrupa las transferencias. Existen herramientas como la caché en el borde y los niveles de reserva de caché para reducir cuántos datos salen del origen."
  - q: "¿Es lo mismo salida que ancho de banda?"
    a: "El ancho de banda es la capacidad de una conexión; la salida son los datos que abandonan la red y se facturan. Los proveedores miden la salida por gigabyte, así que la factura crece según cuántos datos envías, no según la velocidad del enlace."
sources:
  - title: "Cloud Egress Fees: What They Are and How to Reduce Them"
    url: "https://www.backblaze.com/blog/cloud-101-data-egress-fees-explained/"
  - title: "Reduce origin load, save on cloud egress fees with Cache Reserve"
    url: "https://blog.cloudflare.com/cache-reserve-open-beta/"
  - title: "Ask HN: Aren't high Egress fees clearly anti competitive?"
    url: "https://news.ycombinator.com/item?id=34633657"
  - title: "OVH removes egress fees for Object Storage"
    url: "https://www.ovhcloud.com/en/public-cloud/prices/"
  - title: "Carolina Cloud – One third the cost of AWS for data science workloads"
    url: "https://carolinacloud.io/"
---

Las tarifas de salida son los cargos que un proveedor de nube factura cuando los datos abandonan su red, y son la razón por la que salir de un proveedor puede costar más que quedarse. Se miden por gigabyte, suelen fijarse muy por encima del coste de la transferencia en sí y están en el centro de una discusión de larga data sobre el bloqueo del cliente. Esa discusión ha pasado de los foros de desarrolladores a las páginas de precios y a la atención de los reguladores, así que conviene entender cómo funcionan los cargos y cómo diseñan los equipos para esquivarlos.

## Qué es exactamente una tarifa de salida

Todo proveedor de nube separa los datos que entran de los que salen. La entrada, los datos que envías al proveedor, suele ser gratuita o barata. La salida, los datos que se van, se mide y se factura. La asimetría es deliberada: al proveedor le cuesta poco aceptar tus datos y a ti te cuesta dinero recuperarlos.

La tarifa no es un único número. Depende de adónde van los datos. El tráfico entre regiones dentro del mismo proveedor suele cobrarse a una tarifa, el tráfico hacia internet pública a otra y el tráfico hacia otro proveedor de nube a una tercera. Una factura puede mostrar varias líneas de salida por lo que parece una sola transferencia.

Ese precio según el destino es lo que hace difícil razonar sobre la salida desde fuera. Dos cargas de trabajo pueden mover el mismo número de gigabytes y generar facturas muy distintas, porque una mantiene el tráfico dentro de la red del proveedor y la otra lo envía por internet abierta. La tarifa principal que ves citada rara vez es la que pagas de verdad en todas las líneas.

La explicación de Backblaze sobre [cloud egress fees](https://www.backblaze.com/blog/cloud-101-data-egress-fees-explained/) expone el modelo básico: los proveedores cobran por los datos que abandonan su red, y los cargos pueden dispararse en cargas de trabajo que mueven grandes volúmenes. La explicación la escribe un competidor, así que conviene leerla con eso en mente, pero la mecánica que describe coincide con lo que la mayoría de los equipos ve en sus facturas.

El efecto práctico es que una carga de trabajo puede parecer barata en cómputo y almacenamiento y seguir siendo cara cuando cuentas los datos que salen. Un servicio que lee de una base de datos y sirve resultados a internet paga salida en cada respuesta. Un trabajo de copia de seguridad que copia datos a otro proveedor paga salida por toda la copia. Un trabajo de entrenamiento que lleva un conjunto de datos de una región a otra paga por el traslado, antes de que haya ocurrido ningún trabajo útil.

Ayuda pensar en la salida como un impuesto sobre la arquitectura más que como una línea de la factura. La factura es solo donde se manifiesta la arquitectura.

## Por qué salir cuesta dinero

La tarifa no es solo un coste de transferencia. Es un coste de cambio. Si sacar tus datos de un proveedor cuesta dinero, la decisión de irse lleva un precio asociado, y ese precio crece con la cantidad de datos que tienes almacenados. Cuanto mayor es tu huella, más caro es marcharse.

Ese crecimiento es lo importante. Un equipo pequeño con unos pocos terabytes puede absorber el coste de salida sin pensarlo mucho. Un equipo con años de datos acumulados, registros, instantáneas y artefactos de modelos se enfrenta a una cifra que escala con todo lo que ha construido sobre el proveedor. La tarifa convierte el volumen de almacenamiento en una especie de gravedad.

Los desarrolladores lo han dicho sin rodeos. Un hilo de Ask HN titulado [Aren't high Egress fees clearly anti competitive?](https://news.ycombinator.com/item?id=34633657) generó una larga discusión sobre si las tarifas son un cargo justo por ancho de banda o una forma de retener a los clientes. El hilo es una buena instantánea de cómo hablan los profesionales del problema: la queja no es que la transferencia tenga un coste, sino que ese coste lo fija el proveedor del que intentas salir.

El argumento del bloqueo tiene una forma sencilla. Eliges un proveedor, almacenas datos allí y luego el precio de mover esos datos a otro sitio lo fija la misma empresa que se beneficia de que te quedes. Esa no es una dinámica de mercado normal, y por eso las tarifas atraen más escrutinio que otros cargos de la nube.

Hay un contraargumento. Los proveedores dicen que la salida cubre costes reales: capacidad de red, interconexión y la infraestructura para mover datos por internet. Eso es cierto hasta cierto punto. La pregunta es si el precio refleja esos costes o si refleja el coste de irse.

Una forma útil de poner a prueba esa pregunta es ver qué cambia cuando un proveedor elimina la tarifa. Si el coste de transferencia fuera puramente físico, quitar el cargo en un servicio central sería un regalo caro. Si el cargo es en parte un coste de cambio, quitarlo es una jugada competitiva que le cuesta al proveedor menos de lo que parece. El comportamiento de los rivales es la mejor evidencia disponible sobre qué explicación se acerca más a la verdad.

## Qué han dicho reguladores y rivales

El escrutinio no viene solo de los desarrolladores. Los reguladores de varios mercados han examinado los costes de cambio en la nube, y las tarifas de salida son uno de los cargos que aparecen. La preocupación es la misma que plantean los desarrolladores: si salir de un proveedor es caro, la competencia entre proveedores es más débil de lo que parece.

La respuesta de los rivales ha sido eliminar el cargo donde más se ve. OVHcloud ha [eliminado las tarifas de salida para Object Storage](https://www.ovhcloud.com/en/public-cloud/prices/), lo que es una respuesta directa a la queja. Cuando un proveedor quita la tarifa en un servicio central, presiona a los demás para que expliquen por qué la suya sigue ahí.

Otros proveedores se promocionan en el mismo eje. Carolina Cloud se presenta como [un tercio del coste de AWS para cargas de trabajo de ciencia de datos](https://carolinacloud.io/), y el coste de transferencia forma parte de esa propuesta. La existencia de estas ofertas importa porque demuestra que la tarifa es una elección, no una ley de la física.

Para los compradores, estas ofertas son una referencia. Aunque no cambies, el precio publicado de un competidor te da una cifra concreta para llevar a una conversación de renovación, y hace que la línea de salida de tu propia factura sea más fácil de justificar o de cuestionar.

Los grandes proveedores no han eliminado los cargos de salida de forma general. Siguen midiendo los datos que abandonan sus redes, y la factura sigue dependiendo del volumen y del destino. La discusión sigue viva, y las páginas de precios son donde se nota.

## Cómo diseñan los equipos para esquivar la salida

El primer movimiento es reducir cuántos datos salen del origen. La caché en el borde lo consigue: si una petición se sirve desde una caché cercana al usuario, el origen no envía los bytes y la factura de salida no crece. [Cache Reserve](https://blog.cloudflare.com/cache-reserve-open-beta/) de Cloudflare es un ejemplo de herramienta creada para reducir la carga del origen y ahorrar en tarifas de salida. La idea es sencilla: mantener una copia de los datos más cerca del usuario para que se pregunte menos al origen.

El segundo movimiento es mantener el cómputo cerca de los datos. Si un trabajo lee de una base de datos y escribe resultados en almacenamiento de la misma región, el tráfico se queda dentro de la red del proveedor y se cobra a la tarifa interna más baja, o no se cobra. Mover el trabajo a otra región para ahorrar en cómputo puede costar más en salida de lo que ahorra.

El tercer movimiento es modelar el coste de transferencia antes de elegir proveedor. Una carga de trabajo que parece barata en cómputo puede resultar cara cuando se cuenta la salida. Los equipos que hacen esto descubren a menudo que la opción más barata no es la que tiene el precio de cómputo más bajo.

Un ejemplo concreto aclara el compromiso. Supongamos que un servicio sirve un gran volumen de respuestas desde una sola región y que la mayoría de sus usuarios están lejos. Servir cada respuesta desde el origen significa que cada byte cruza internet a la tarifa de internet. Añadir una caché en el borde hace que la mayoría de las respuestas no lleguen nunca al origen, así que la línea de salida se reduce aunque el servicio no haya cambiado. La misma lógica se aplica a un trabajo por lotes: mover el trabajo para que esté junto a sus datos elimina una transferencia entre regiones que, de otro modo, se pagaría en cada ejecución.

Una lista breve de palancas prácticas:

- Cachea en el borde para que menos peticiones lleguen al origen.
- Mantén cómputo y almacenamiento en la misma región para evitar cargos entre regiones.
- Comprime y agrupa las transferencias para que salgan menos bytes.
- Comprueba la tarifa de salida de cada destino, no solo la cifra principal.
- Pregunta a los proveedores cuánto cobran por sacar datos antes de comprometerte.

## Dónde falla

Diseñar para esquivar la salida funciona hasta que la carga de trabajo no encaja en el patrón. Una copia de seguridad que debe salir del proveedor por motivos de cumplimiento paga la tarifa por mucho que caches. Un flujo de datos que lee de un proveedor y escribe en otro paga por ambos lados. Una migración a un proveedor más barato paga salida al salir, lo que puede borrar el ahorro.

La tarifa también se lleva mal con el escalado automático. Un servicio que escala en una región y lee datos de otra paga salida entre regiones en cada petición. La factura crece con el tráfico, que es lo contrario de lo que se supone que debe hacer el escalado automático.

También hay un problema de medición. La salida suele quedar enterrada en una factura con muchas otras líneas, y los equipos no siempre saben qué carga de trabajo es la responsable. Sin etiquetado por carga de trabajo, la tarifa es difícil de atribuir y difícil de reducir.

Esa brecha de medición suele ser el verdadero obstáculo. Un equipo puede estar de acuerdo en principio en que la caché ayudaría, pero sin saber qué carga de trabajo genera qué línea de salida, no puede decir si merece la pena construir la caché o si un cambio de región se pagaría solo. La atribución convierte una queja abstracta sobre los precios de la nube en una tarea de ingeniería concreta con un ahorro esperado concreto.

## Qué hacer al respecto

Esta semana, coge tu última factura de nube y busca las líneas de salida. Sepáralas por destino: internet, entre regiones y entre proveedores. Eso te da una línea base y muestra qué carga de trabajo es la responsable.

Después revisa la capa de caché. Si las peticiones llegan al origen cuando podrían servirse desde una caché, esa es salida que pagas sin motivo. Un nivel de reserva de caché o una caché en el borde es el primer sitio donde mirar.

Luego revisa la ubicación de las regiones. Si el cómputo y el almacenamiento están en regiones distintas, mueve uno de los dos. La tarifa de transferencia interna es más baja que la de internet, y el cambio suele ser una edición de configuración más que una reescritura.

Por último, pregunta a tu proveedor cuánto cobra por sacar datos y compáralo con las alternativas. La respuesta forma parte del coste de elegir proveedor, y debería estar sobre la mesa antes de comprometerte, no después.

## La conclusión

Las tarifas de salida son un cargo real por los datos que abandonan un proveedor, y también un coste de cambio que encarece irse. Reguladores y rivales se han dado cuenta, y algunos proveedores han eliminado la tarifa en servicios centrales. Los equipos que modelan el coste de transferencia antes de elegir proveedor, y cachean en el borde después, pagan menos y mantienen abiertas sus opciones. La tarifa es una restricción de diseño, no una ley fija, y merece tratarse como tal.
