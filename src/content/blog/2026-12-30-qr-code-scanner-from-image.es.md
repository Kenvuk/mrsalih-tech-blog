---
title: "Cómo se decodifican los códigos QR y por qué un escáner de imágenes a veces gana a la cámara"
description: "Un código QR no es solo la foto de un enlace: patrones localizadores, corrección de perspectiva y Reed–Solomon. Qué hace el decodificador y cuándo hace falta una captura."
pubDate: 2026-12-30
category: Technology
tags: ["QR Code", "Encoding", "Privacy", "Tools"]
heroImage: 
heroAlt: ""
author: "Mr Salih"
generator: n8n
lang: "es"
translationKey: "2026-12-30-qr-code-scanner-from-image"
tldr:
  - "Un decodificador QR localiza tres cuadrados de esquina, aplana la perspectiva y muestrea una rejilla de módulos."
  - "La corrección de errores Reed–Solomon permite que un código sobreviva a manchas, desenfoque y hasta un 30 por ciento de daño."
  - "Las capturas de pantalla, los PDF y las fotos de códigos no se pueden apuntar a una cámara: un decodificador de imágenes los lee tal cual."
  - "Un enlace escaneado puede llevar a cualquier sitio; lee siempre el destino antes de abrirlo."
faq:
  - q: "¿Cómo leo un código QR desde una captura de pantalla en mi ordenador?"
    a: "Haz la captura, abre la página QR Code Scanner de este sitio y pégala con Ctrl+V (o arrastra o elige el archivo). El texto o enlace decodificado aparece bajo la vista previa, en tu navegador, sin subir nada."
  - q: "¿Por qué un código QR sigue escaneándose aunque esté rayado o borroso?"
    a: "Los códigos QR llevan datos de corrección de errores Reed–Solomon junto con la carga útil. Según el nivel de corrección elegido al crear el código, entre un 7 y un 30 por ciento de los módulos pueden ser ilegibles y el decodificador sigue recuperando el contenido exacto."
  - q: "¿Puede ser peligroso un código QR?"
    a: "El código en sí es solo texto, normalmente una URL. El riesgo está en adónde apunta o en qué te pide hacer. Lee la dirección completa que muestra el escáner antes de abrirla; colocar pegatinas sobre códigos de pago legítimos es una forma conocida de redirigir a la gente."
---

Un código QR parece ruido hasta que un lector lo enfoca, y la forma en que lo consigue es una de las piezas de matemática aplicada más elegantes de la vida cotidiana. Merece la pena saber qué ocurre entre apuntar un móvil a un cuadrado de bloques blancos y negros y ver abrirse una web.

## La estructura: localizadores, rejilla y corrección de errores

Tres cuadrados grandes ocupan tres esquinas de cada código QR. El decodificador busca en la imagen ese patrón característico de proporción uno a uno a tres a lo largo de líneas de píxeles y usa los tres centros para calcular una homografía: una transformación de perspectiva que devuelve el paralelogramo fotografiado a una rejilla plana y cuadrada. La cuarta esquina tiene un cuadrado de alineación más pequeño que ayuda en las versiones grandes. Una vez conocida la rejilla, cada módulo se muestrea como oscuro o claro, lo que da un flujo de bits.

El flujo de bits empieza con indicadores de modo e información de formato que dice cómo se organizan los datos y qué nivel de corrección de errores se usó. Después viene la carga útil, entrelazada con bytes de verificación Reed–Solomon. Esos bytes de verificación son la razón por la que un código sigue funcionando cuando una pegatina tapa una esquina o la cámara del móvil suaviza los bordes: el decodificador resuelve un pequeño sistema que localiza los módulos corruptos y los reconstruye, hasta aproximadamente un 7 por ciento de módulos en el nivel más bajo y cerca de un 30 por ciento en el más alto. Tras la corrección, los datos se desentrelazan y se decodifican: una URL o texto plano, una cadena de red Wi-Fi (`WIFI:T:WPA;S:…`), un número de teléfono, un contacto vCard.

## Cuando la cámara es la herramienta equivocada

Las cámaras de los móviles leen códigos a través del visor, lo que es perfecto para un cartel en una pared e inútil para los casos que surgen en un ordenador: un código en una factura en PDF, una captura que te ha enviado un compañero en un chat, la foto de una entrada que ya hiciste, un código en tu propio monitor para probar. No puedes apuntar una cámara a la misma pantalla en la que trabajas sin ángulos incómodos y reflejos. Un decodificador basado en imágenes se salta la cámara: toma el archivo tal cual, lo dibuja en un canvas, lee los píxeles y decodifica. Eso es exactamente lo que hace el QR Code Scanner de este sitio con jsQR, una biblioteca de JavaScript puro lo bastante pequeña para incluirla.

## El caso invertido y por qué importa

El modo oscuro ha cambiado muchas capturas de pantalla. Muchos códigos QR renderizados en una app son módulos claros sobre fondo oscuro, lo inverso de lo que espera el estándar. Un decodificador simple informa de que no encuentra ningún código. El escáner reintenta con los valores de bit invertidos, lo que cubre esas capturas, y acepta fotos con una cantidad razonable de perspectiva porque la detección de la rejilla está diseñada para ello.

## Lee antes de abrir

Un código QR lleva texto; no lleva confianza. La carga útil podría ser `https://example.com/track?ref=9283` anunciada por una tarjeta de aspecto amigable, y una pegatina con otro código sobre el QR de pago de un restaurante es una de las historias de fraude más habituales de los últimos años. Como el decodificador solo lee datos, la interfaz correcta muestra primero el contenido exacto y ofrece un botón Open junto a la URL que realmente se codificó: sin navegación automática, sin conexión automática a una red Wi-Fi, sin guardar contactos automáticamente.

## La privacidad de la propia imagen

Un código escaneado puede ser personal: una entrada electrónica con el nombre de un pasajero, una factura, un enlace de inicio de sesión de un solo uso, una contraseña de Wi-Fi. Subir esa imagen a un servicio web para averiguar qué dice es ir al revés. Un decodificador en el navegador nunca envía la imagen a ningún sitio; la página es estática y, una vez cargada, puede decodificar sin conexión. Eso también hace que funcione en equipos restringidos donde instalar otra aplicación no es una opción.
