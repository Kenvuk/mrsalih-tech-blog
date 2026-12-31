---
title: "Texto a voz en el navegador: qué puede y qué no puede hacer la Web Speech API"
description: "Todos los navegadores modernos saben hablar. Qué es realmente SpeechSynthesis, por qué la calidad de las voces varía tanto y para qué tareas sirve bien."
pubDate: 2026-12-30
category: Technology
tags: ["Text to Speech", "Web Speech", "Accessibility", "Tools"]
heroImage: 
heroAlt: ""
author: "Mr Salih"
generator: n8n
lang: "es"
translationKey: "2026-12-30-text-to-speech-in-the-browser"
tldr:
  - "speechSynthesis viene integrado en los navegadores y usa las voces instaladas en el dispositivo: sin clave de API y sin subir nada."
  - "Las voces locales funcionan sin conexión y suenan robóticas en sistemas antiguos; las voces en la nube suenan naturales pero necesitan conexión."
  - "Las páginas no pueden grabar el sonido sintetizado, así que la Web Speech API sirve para escuchar, no para exportar audio."
  - "Lee correctamente el árabe y otros idiomas si el dispositivo tiene una voz para ese idioma."
faq:
  - q: "¿Cómo consigo que mi navegador lea texto en voz alta gratis?"
    a: "Abre la herramienta Texto a voz de este sitio, pega el texto, elige una voz y pulsa Hablar. Los navegadores exponen el motor de voz del sistema operativo mediante una API llamada SpeechSynthesis; no hay que instalar nada, no se necesita ninguna clave y la página no envía el texto a ningún sitio."
  - q: "¿Puedo guardar el audio como MP3?"
    a: "No desde la API de voz del navegador: las páginas pueden iniciar y detener la locución, pero no capturarla. Para generar un archivo de audio necesitas un motor de texto a voz que renderice audio, un modelo local o un servicio de pago, que es otra herramienta."
  - q: "¿Cómo hago que lea árabe o francés?"
    a: "Elige una voz cuyo código de idioma coincida: ar, fr, es y demás aparecen junto a cada voz en la lista. Si no existe ninguna voz para ese idioma, el sistema operativo no tiene paquete de voz para él; instalar uno o cambiar de navegador suele resolverlo."
---

Todo navegador de escritorio y de móvil mínimamente serio desde 2013 incluye un sintetizador de voz accesible mediante una pequeña interfaz de JavaScript llamada SpeechSynthesis. Le pasas una cadena, una voz y unos cuantos números (velocidad, tono, volumen) y la máquina habla. Sin cuenta, sin clave, sin petición de red desde la página. La calidad de lo que oyes, eso sí, depende por completo de las voces que ofrece el sistema operativo, y por eso la experiencia va del robot de los años noventa a algo cercano a un narrador de pódcast.

## Dos tipos de voces

Las voces locales se ejecutan en tu dispositivo a través del motor de voz del sistema operativo. Windows y macOS llevan años incluyendo voces decentes; las versiones recientes de macOS y Windows 11 tienen voces naturales realmente buenas. Funcionan sin conexión y arrancan al instante. Las voces en la nube, como las voces "Natural" de Edge o las voces "Google" de Chrome, se transmiten desde los servidores del fabricante: suenan extremadamente humanas, pero necesitan conexión y se ofrecen a criterio del fabricante del navegador. La herramienta de este sitio lista lo que expone tu navegador, marca cada voz como local o en línea y las agrupa por código de idioma (en-US, fr-FR, ar, ja…). Si la lista es corta, al dispositivo le faltan paquetes de voz.

## Dónde resulta realmente útil

- **Corrección de textos:** escuchar tu propio texto leído en voz alta es la forma más rápida de detectar repeticiones y frases que se desmoronan; el oído capta lo que la vista pasa por alto.
- **Práctica de pronunciación:** elige una voz del idioma de destino y bájala a 0,7×.
- **Accesibilidad:** escuchar un artículo, un correo o un documento cuando leer cuesta o tienes las manos ocupadas.
- **Baja visión:** el sistema operativo suele tener un lector de pantalla, pero una sencilla caja de pegar y escuchar suele ser más rápida para un pasaje concreto.

## Lo que no puede hacer

La API reproduce sonido; no entrega el audio a la página. No hay forma oficial de grabar la voz sintetizada en un archivo, y esa es la frontera entre el "texto a voz" como herramienta de escucha y el TTS como herramienta de producción de audio. El texto largo se pasa como una sola locución, y algunos motores se detienen a los pocos minutos; la herramienta de este sitio divide el texto en fragmentos del tamaño de una frase y los encola para sortearlo. Algunos navegadores también pueden pausar la locución en pestañas en segundo plano.

## Por qué una herramienta local y no una web con cuenta

Pegar texto en una web de TTS en la nube significa que el texto va a esa web. La gente lee en voz alta borradores, correos, apuntes de estudio y documentos confidenciales. Una página que entrega el texto directamente al motor de voz del propio dispositivo mantiene esa privacidad y no cuesta nada; la <a href="/tools/text-to-speech/">herramienta Texto a voz</a> de este sitio es HTML estático más un pequeño script, funciona sin conexión con voces locales y elige siempre la voz que tú selecciones, en el idioma que tenga el dispositivo. Si necesitas comprobar cómo se pronuncia un texto en árabe, combínala con la <a href="/tools/arabic-tashkeel/">herramienta de tashkeel</a> y escucha con una voz vocalizada.
