---
title: "HTTP/3 ya funciona sobre UDP: esto es lo que arregló y lo que rompió"
description: "QUIC trasladó el transporte de la web de TCP a UDP. Eso resolvió el bloqueo de cabeza de línea y la latencia del handshake, y creó problemas nuevos con middleboxes, CPU y depuración."
pubDate: 2026-12-28
category: Technology
tags: ["HTTP/3", "QUIC", "UDP", "Networking", "Web Performance", "TCP"]
heroImage: /images/articles/http3-quic-udp-plain-terms.jpg
heroAlt: "Flujos de paquetes geométricos luminosos que se dividen en rutas paralelas por un túnel oscuro, sugiriendo datos indep"
author: "Mr Salih"
generator: n8n
lang: "es"
translationKey: "2026-12-28-http3-quic-udp-plain-terms"
tldr:
  - "HTTP/3 sustituye TCP por QUIC, un transporte construido sobre UDP que añade fiabilidad, control de congestión y cifrado en espacio de usuario."
  - "Las principales ventajas son flujos independientes (sin bloqueo de cabeza de línea entre peticiones) y menos idas y vueltas para establecer una conexión."
  - "Los costes son reales: más CPU por conexión, depuración más difícil y redes que tratan el UDP como tráfico sospechoso."
  - "Los navegadores y los grandes CDN ya negocian HTTP/3 de forma generalizada, pero es una optimización, no una reescritura de cómo funciona la web."
faq:
  - q: "¿HTTP/3 es realmente más rápido que HTTP/2?"
    a: "En redes con pérdidas o alta latencia, normalmente sí, porque un paquete perdido solo detiene el flujo al que pertenecía. En una conexión limpia y de baja latencia la diferencia suele ser pequeña, ya que el ahorro en el handshake y la independencia de flujos importan sobre todo cuando se están descartando paquetes."
  - q: "¿Por qué usar UDP si UDP no es fiable?"
    a: "UDP es solo una envoltura fina sobre IP con un número de puerto. QUIC construye encima su propia fiabilidad, ordenación y control de congestión, dentro de la aplicación, para poder cambiar esos mecanismos sin esperar actualizaciones del sistema operativo."
  - q: "¿HTTP/3 rompe cortafuegos y VPN?"
    a: "A veces. Algunas redes bloquean o limitan el UDP, y algunos middleboxes hacen suposiciones sobre los puertos TCP y el tiempo entre paquetes. Los clientes lo gestionan volviendo a HTTP/2 sobre TCP, y por eso HTTP/3 suele anunciarse como una opción y no como un requisito."
  - q: "¿Tengo que cambiar mi sitio web para admitir HTTP/3?"
    a: "Normalmente no. Si estás detrás de un CDN o de un servidor web moderno, HTTP/3 suele ser un ajuste o el valor por defecto. El código de tu aplicación no cambia, porque el navegador y el servidor negocian la versión del protocolo."
  - q: "¿Por qué los navegadores no exponen UDP en bruto a JavaScript?"
    a: "El UDP en bruto en una página web permitiría a cualquier sitio enviar paquetes arbitrarios a direcciones arbitrarias, lo que supone una enorme superficie de abuso y de privacidad. WebTransport y WebRTC ofrecen en cambio un acceso controlado a UDP, con cifrado y consentimiento integrados."
sources:
  - title: "Why HTTP/3 uses UDP protocol under QUIC instead of TCP"
    url: "https://www.gosink.in/why-http-3-uses-udp-protocol-under-quic-instead-tcp/"
  - title: "Cloudflare: HTTP/3 will be enabled on your zone in the next month"
    url: "https://news.ycombinator.com/item?id=24649398"
  - title: "Why can't I send UDP packets from a browser?"
    url: "https://gafferongames.com/post/why_cant_i_send_udp_packets_from_a_browser/"
  - title: "Why can't we have raw UDP in JavaScript?"
    url: "https://www.computerenhance.com/p/no-really-why-cant-we-have-raw-udp"
  - title: "QUIC"
    url: "https://en.wikipedia.org/wiki/QUIC"
---

HTTP/3 es la primera versión del protocolo central de la web que no funciona sobre TCP. Funciona sobre QUIC, un protocolo de transporte construido sobre UDP, y ya lo negocian los navegadores y los principales CDN. Ese cambio resolvió dos problemas de larga data, el bloqueo de cabeza de línea y el establecimiento lento de conexiones, e introdujo costes nuevos en CPU, depuración y compatibilidad de red.

## Qué cambió realmente HTTP/3

La versión corta: HTTP/3 mantiene la semántica de HTTP (métodos, cabeceras, códigos de estado) y cambia el transporte que hay debajo. En lugar de TCP, usa QUIC, que la [entrada de enciclopedia](https://en.wikipedia.org/wiki/QUIC) describe como un protocolo de transporte de propósito general diseñado originalmente en Google y estandarizado por el IETF.

El detalle crucial es que QUIC no es UDP en ningún sentido relevante. UDP no ofrece casi nada: un número de puerto, una longitud y una suma de comprobación. Todo lo que hace que una conexión sea fiable, ordenada y con control de congestión lo implementa QUIC por sí mismo, en espacio de usuario, sobre datagramas UDP. Esa es la respuesta a la pregunta habitual de [por qué HTTP/3 usa UDP bajo QUIC en lugar de TCP](https://www.gosink.in/why-http-3-uses-udp-protocol-under-quic-instead-tcp/): UDP es la vía de escape que permite que el transporte evolucione sin esperar actualizaciones del kernel y del sistema operativo.

Ese último punto importa más de lo que parece. TCP vive en el kernel del sistema operativo. Cambiarlo implica distribuir un sistema operativo nuevo, y en internet hay una larga cola de kernels antiguos. QUIC vive en el navegador y en el proceso del servidor, que se publican con otro calendario. Una idea nueva de control de congestión puede llegar a los usuarios en una versión de navegador en lugar de en una década.

El cifrado forma parte ahora del transporte, no es una capa por encima. En QUIC, el handshake y las cabeceras del transporte están protegidos por TLS 1.3. Eso elimina una clase de interferencia de middleboxes, pero también elimina parte de la visibilidad que tenían los operadores de red.

Conviene ser precisos sobre qué se ha movido. La fiabilidad, la ordenación, el control de flujo y el control de congestión ya no son servicios del kernel que un proceso solicita; son código que la aplicación enlaza. Eso da margen a los implementadores para experimentar, y también significa que cada conexión carga con el coste de ese código en el proceso que posee el socket en lugar de en una ruta compartida del kernel.

## Por qué el bloqueo de cabeza de línea de TCP hacía daño

TCP entrega un flujo de bytes en orden. Si se pierde un segmento, todo lo que va detrás espera en el búfer de recepción hasta que llega la retransmisión, aunque esos bytes posteriores pertenezcan a una petición completamente distinta. En una página que abre muchas conexiones en paralelo, un solo paquete perdido puede detener varios recursos que no tienen relación entre sí.

HTTP/2 intentó ayudar multiplexando muchas peticiones sobre una única conexión TCP. Consiguió reducir el número de conexiones, y empeoró este bloqueo en un aspecto: ahora todos esos flujos compartían una única tubería ordenada, así que una sola pérdida los detenía a todos.

QUIC lo resuelve haciendo que los flujos sean independientes en la capa de transporte. Cada flujo tiene su propia ordenación. Un paquete perdido que llevaba datos del flujo A no bloquea al flujo B, porque los paquetes del flujo B se pueden entregar y procesar de inmediato. La retransmisión solo afecta al flujo que perdió datos.

Esta es la mejora más destacada, y es la más fácil de ver en redes malas. En una conexión de fibra limpia y sin pérdidas, HTTP/2 y HTTP/3 se sienten igual. En un enlace móvil congestionado con un pequeño porcentaje de pérdida de paquetes, la diferencia se nota en páginas que dejan de atascarse por un único paquete descartado.

Un escenario concreto hace tangible la diferencia. Imaginemos una página que necesita una hoja de estilos, un script y una imagen principal, todos multiplexados sobre una conexión. Con HTTP/2, si se pierde el paquete que lleva la hoja de estilos, los bytes del script y de la imagen que llegan después se quedan sin leer en el búfer de recepción de TCP, porque TCP no puede entregarlos fuera de orden. El navegador no puede renderizar, no puede ejecutar el script y espera. Con HTTP/3, esa misma pérdida solo retrasa el flujo de la hoja de estilos; el script y la imagen se entregan y se procesan mientras la retransmisión está en vuelo. El usuario ve una página parcialmente utilizable en lugar de una congelada.

La misma lógica se aplica dentro de una única respuesta grande. Un segmento de vídeo o una carga JSON grande dividida en flujos se puede reensamblar de forma independiente, así que una pérdida en una parte no detiene el resto del trabajo de la conexión. Por eso el beneficio se multiplica en páginas con muchos recursos pequeños, que es la mayor parte de la web moderna.

## El handshake se acortó

TCP más TLS solía requerir varias idas y vueltas antes de poder enviar el primer byte de una petición HTTP. QUIC fusiona el handshake de transporte y el criptográfico, así que una conexión nueva necesita menos idas y vueltas, y una conexión que vuelve a menudo puede enviar datos en el primer vuelo.

Ese ahorro es pequeño en milisegundos en una red local rápida y grande en una conexión móvil de larga distancia, donde cada ida y vuelta es cara. Es la razón por la que QUIC resultó atractivo para empresas que sirven a usuarios lejos de sus centros de datos.

También explica el patrón de despliegue. Cuando Cloudflare anunció que [activaría HTTP/3 por defecto en las zonas de sus clientes](https://news.ycombinator.com/item?id=24649398), la discusión se centró en lo invisible que sería el cambio para los propietarios de sitios. La negociación del protocolo ocurre en el navegador y en el edge, así que la mayoría de los sitios obtuvieron el beneficio sin tocar el código de la aplicación.

Hay aquí un efecto de segundo orden que es fácil pasar por alto. Como el handshake es más corto, abrir una conexión nueva es más barato, lo que cambia el cálculo sobre la reutilización de conexiones. Un cliente que antes habría mantenido abierta una única conexión TCP de larga duración para evitar el coste del handshake tiene menos motivos para hacerlo, y un cliente que se reconecta tras un cambio de red paga menos por ello. En móvil, donde el estado de la radio y la ruta de red cambian constantemente, eso importa más de lo que sugiere el recuento bruto de milisegundos.

## Dónde sigue doliendo

El UDP no es bienvenido en todas partes. Algunas redes corporativas, hoteles y cortafuegos antiguos bloquean o limitan la tasa de UDP porque se asocia con juegos, VPN y ataques de amplificación. Un cliente que intenta HTTP/3 en una red así puede sufrir tiempos de espera antes de volver a TCP, lo que hace que la primera carga de página sea más lenta en lugar de más rápida.

El coste de CPU es el segundo problema. Procesar QUIC en espacio de usuario es más caro por byte que TCP en el kernel, y el cifrado es obligatorio en lugar de opcional. Los servidores que atienden muchas conexiones cortas lo pagan en tiempo de CPU, y por eso algunos operadores activan HTTP/3 de forma selectiva en lugar de en todas partes.

La depuración es más difícil. Las capturas de paquetes están cifradas, así que las herramientas que antes leían cabeceras TCP ahora ven UDP opaco. Hace falta registro consciente de QUIC y exportación de claves para inspeccionar el tráfico, y muchos equipos de operaciones todavía no han desarrollado esa destreza.

Hay también un problema más sutil: los middleboxes que asumen el comportamiento de TCP, como el seguimiento de conexiones y los tiempos de espera de NAT, pueden comportarse de forma extraña con flujos UDP de larga duración. QUIC incluye mecanismos de keepalive e identificadores de conexión para hacerles frente, pero la red no siempre colabora.

Las consecuencias prácticas de estos costes se desglosan por rol:

- Los operadores de red pierden la visibilidad barata que tenían con cabeceras TCP en claro, y deben confiar en que los extremos exporten claves o registros si necesitan inspeccionar el tráfico.
- Los operadores de servidores pagan más CPU por byte, algo que se nota sobre todo en hosts que atienden muchas conexiones de corta duración.
- Los equipos de aplicación heredan un protocolo que puede fallar de formas que sus paneles actuales no distinguen, porque una ruta UDP atascada y un origen lento se ven parecidos desde fuera.
- Los usuarios finales en redes restrictivas pueden ver una primera carga más lenta cuando el intento de QUIC agota el tiempo de espera antes de que funcione el retorno a TCP.

Ninguno de estos motivos es razón para evitar HTTP/3, pero cada uno es razón para activarlo de forma deliberada en lugar de dar por hecho que es gratis.

## Por qué los navegadores no exponen UDP en bruto

Una pregunta natural es por qué una página web no puede simplemente abrir un socket UDP directamente. La respuesta es abuso y consentimiento. Una página que pudiera enviar paquetes UDP arbitrarios podría escanear redes locales, amplificar ataques o saltarse los límites de origen. La [larga discusión sobre por qué los navegadores no exponen UDP en bruto](https://www.computerenhance.com/p/no-really-why-cant-we-have-raw-udp) recorre el modelo de amenazas, y la versión corta es que el modelo de seguridad de la web depende de no dar ese poder a código no confiable.

El compromiso es WebTransport, que da a las páginas un canal basado en QUIC con cifrado y comprobaciones de origen, y WebRTC, que ofrece canales de datos entre pares con restricciones similares. Ambos son acceso controlado a un comportamiento parecido al de UDP, no sockets en bruto. Ese intercambio es deliberado, y por eso la [vieja pregunta de por qué no se pueden enviar paquetes UDP desde un navegador](https://gafferongames.com/post/why_cant_i_send_udp_packets_from_a_browser/) ha seguido siendo relevante durante años.

La misma lógica explica por qué herramientas de redes mesh como Tailscale aparecen en discusiones sobre [casos de uso empresariales reales](https://news.ycombinator.com/item?id=28591405) y [configuraciones de confianza cero](https://news.ycombinator.com/item?id=28586821): necesitan UDP para el recorrido de NAT y las rutas directas, y dedican mucho esfuerzo de ingeniería a los mecanismos de retorno cuando se bloquea UDP.

Ese último punto se generaliza. Cualquier sistema que dependa de UDP para la conectividad directa tiene que asumir que la red a veces lo rechazará, y tiene que llevar una ruta de retorno más lenta pero fiable. HTTP/3 hace la misma suposición, y por eso el retorno forma parte del diseño y no es un añadido posterior.

## Qué hacer al respecto

Si gestionas un sitio web, los pasos prácticos son pequeños. Primero, comprueba si tu CDN o servidor ya ofrece HTTP/3 y si está activado. La mayoría de los grandes proveedores lo hacen, y normalmente es un interruptor.

Segundo, asegúrate de que tu retorno funciona. Prueba tu sitio en una red que bloquee UDP, como algunas redes Wi-Fi corporativas, y confirma que sigue cargando sobre HTTP/2. Un retorno roto es peor que no tener HTTP/3.

Tercero, mide antes y después. Compara el tiempo hasta el primer byte y la carga de página en un perfil móvil con limitación de velocidad, no solo en la conexión de tu oficina. Si no hay una ganancia medible, el coste de CPU puede no merecer la pena.

Cuarto, prepara tu pila de depuración. Aprende a exportar claves de QUIC y a leer archivos qlog, y asegúrate de que tus herramientas de observabilidad distinguen el tráfico HTTP/3 del HTTP/2.

Por último, no reescribas tu aplicación en torno a esto. HTTP/3 es una optimización de transporte. Tus rutas, tu caché y tu contenido siguen importando más que la versión del protocolo que hay debajo.

Una versión en forma de lista de comprobación del mismo consejo:

- Confirma que el protocolo se ofrece y está activado en tu edge u origen.
- Verifica el retorno a TCP en una red hostil al UDP.
- Mide en un perfil móvil con limitación de velocidad, no solo en un enlace de oficina rápido.
- Instrumenta para QUIC: exportación de claves, qlog y paneles conscientes del protocolo.
- Deja la lógica de la aplicación en paz hasta que las cifras del transporte justifiquen cambios.

## La conclusión

HTTP/3 sobre QUIC es una mejora real para redes con pérdidas y alta latencia, y ya es lo bastante común como para que la mayoría de los usuarios lo disfruten sin saberlo. Los costes son operativos más que arquitectónicos: más CPU, depuración más difícil e incompatibilidad ocasional con la red. Para la mayoría de los sitios, lo correcto es activarlo donde se ofrezca, verificar el retorno a TCP y medir en lugar de suponer. No es una reescritura de la web, solo una tubería mejor bajo el mismo modelo de petición y respuesta.
