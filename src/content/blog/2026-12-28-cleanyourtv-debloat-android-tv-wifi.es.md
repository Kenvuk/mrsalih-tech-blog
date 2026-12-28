---
title: "CleanYourTV desactiva el bloatware de Android TV por Wi-Fi y sin root"
description: "CleanYourTV es una herramienta en Python que desactiva anuncios y bloatware en Android TV y Google TV mediante ADB e instala un lanzador de 609 KB al estilo Apple TV. Sin root, restauración en una..."
pubDate: 2026-12-28
category: Open Source
tags: ["Open Source", "Android TV", "Google TV", "ADB", "Privacy", "Debloat"]
heroImage: /images/articles/cleanyourtv-debloat-android-tv-wifi.jpg
heroAlt: "Ilustración geométrica abstracta de neón de un televisor que se descompone en rectángulos apilados sobre un fondo viol"
author: "Mr Salih"
generator: n8n
lang: "es"
translationKey: "2026-12-28-cleanyourtv-debloat-android-tv-wifi"
tldr:
  - "CleanYourTV se conecta a un Android TV o Google TV por Wi-Fi mediante el puente de depuración de Android, desactiva los paquetes de telemetría y publicidad del fabricante con pm disable-user e instala un pequeño lanzador de reemplazo."
  - "No se desinstala nada, así que un script de restauración de una línea puede deshacer todos los cambios. No hace falta root ni cable."
  - "El repositorio registra 67.158 estrellas, 8.994 forks y 156 issues abiertas, y se creó el 2026-10-17."
  - "El campo de licencia indica NOASSERTION, lo que significa que GitHub no pudo identificar una licencia estándar. Revisa el repositorio antes de redistribuirlo o empaquetarlo."
  - "No funciona en televisores Samsung, LG, Roku, Vizio ni Hisense VIDAA, y no publica ninguna app en ninguna tienda de aplicaciones."
faq:
  - q: "¿Funciona CleanYourTV en televisores Samsung, LG o Roku?"
    a: "No. Se basa en el puente de depuración de Android, que esas plataformas no exponen. El propio README del proyecto remite a los propietarios de equipos Samsung, LG, Roku, Vizio y Hisense VIDAA a una página aparte en cleanyour.tv/not-android para desactivar el rastreo con el mando."
  - q: "¿Necesito hacer root en la televisión o comprar un cable?"
    a: "Ninguna de las dos cosas. Activas la depuración USB en las opciones de desarrollador del televisor, autorizas tu ordenador una vez en la misma red Wi-Fi y el resto es herramienta estándar de Android. El README lo dice sin rodeos: sin root, sin cable y sin desinstalar nada."
  - q: "¿Puedo deshacerlo si algo se rompe?"
    a: "Sí, en principio. Como la herramienta desactiva paquetes con pm disable-user en lugar de desinstalarlos, un script de restauración puede volver a activar cada paso. El repositorio hace una copia de la lista de paquetes instalados y de los ajustes antes de cambiar nada."
  - q: "¿Bajo qué licencia está CleanYourTV?"
    a: "GitHub informa de la licencia como NOASSERTION, lo que significa que no pudo emparejar el archivo de licencia del repositorio con una licencia estándar conocida. Es una advertencia real si piensas hacer un fork, incluirlo en un producto o empaquetarlo dentro de otra app. Lee el archivo de licencia del repositorio antes de hacerlo."
  - q: "¿Necesito un asistente de código para usarlo?"
    a: "No, pero la vía más rápida da por hecho que lo tienes. El inicio rápido en tres pasos del README está escrito para un asistente de código en un ordenador con Python 3, un JDK de la versión 17 a la 22 y las platform tools del SDK de Android. Puedes ejecutar los mismos comandos a mano o usar una de las apps de la comunidad para móviles Android, Mac y Windows."
  - q: "¿Una actualización de firmware volverá a traer los anuncios?"
    a: "Da por hecho que sí. El README mantiene una sección dedicada a qué ocurre tras una actualización de firmware, porque una actualización del sistema puede volver a activar paquetes que desactivaste o restablecer la pantalla de inicio predeterminada. Volver a ejecutar la herramienta suele ser la solución, pero consulta primero las indicaciones del repositorio para tu modelo."
sources:
  - title: "Gathin23/cleanyourtv on GitHub"
    url: "https://github.com/Gathin23/cleanyourtv"
  - title: "CleanYourTV homepage"
    url: "https://cleanyour.tv"
  - title: "CleanMyTV, a community app built from CleanYourTV"
    url: "https://github.com/wingedpanther/cleanmytv"
  - title: "CleanYourQuest, inspired by CleanYourTV"
    url: "https://github.com/nlhomme/cleanyourquest"
---

CleanYourTV es una herramienta en Python que se conecta a un Android TV o Google TV por Wi-Fi, desactiva los paquetes de publicidad y telemetría del fabricante con el propio puente de depuración de Android e instala un pequeño lanzador de reemplazo con estética de Apple TV. No se desinstala nada, no hace falta root y un script de restauración de una línea deshace todos los cambios. Importa ahora porque se ha convertido en una de las utilidades de televisión con más forks de GitHub y porque lo que arregla, una pantalla de inicio que vende espacio publicitario antes de mostrar tus apps, es lo habitual en la mayoría de los televisores que se venden hoy.

## Qué es realmente el repositorio

El proyecto vive en [Gathin23/cleanyourtv](https://github.com/Gathin23/cleanyourtv), con página web en [cleanyour.tv](https://cleanyour.tv). GitHub registra 67.158 estrellas, 8.994 forks y 156 issues abiertas. Se creó el 2026-10-17 y el último push es del 2026-12-27, así que el código avanza a diario.

La propia tarjeta del README asegura compatibilidad con 565 modelos de televisor de 153 marcas, en 36 idiomas, con un lanzador de 609 KB. También afirma haber sido el repositorio número uno en tendencias de la semana del 19 al 25 de octubre de 2026, según trendshift.io. Tómalo como afirmaciones del proyecto y no como cifras auditadas.

Los temas del repositorio dejan ver su perfil: adb, adblock, android-tv, android-tv-launcher, apple-tv, bloatware-removal, debloat, fire-tv, google-tv, launcher, privacy, smart-tv, sony-bravia, tcl. Dos son menos técnicos: claude-code y vibe-coding. El proyecto deja claro que su vía rápida está escrita para un asistente de código.

Hay una página de historia en cleanyour.tv/story que cuenta cómo un arreglo para el televisor de los padres del autor acabó convertido en el proyecto. El README está traducido a más de veinte idiomas, algo poco habitual en una utilidad tan joven, y eso sugiere una base de usuarios genuinamente internacional.

Conviene aclarar una cosa desde el principio: el proyecto no publica ninguna app en ninguna tienda de aplicaciones. El README advierte de que otros dominios que usan el nombre, como cleanyourtv.com y clean-your-tv.net, no están gestionados por el proyecto. Si encuentras una app CleanYourTV en una tienda, no es suya.

## Cómo funciona por dentro

Los televisores Android llegan con el mismo puente de depuración que los móviles Android. Activas la depuración USB en las opciones de desarrollador del televisor, autorizas tu ordenador una vez y, a partir de ahí, las herramientas son depuración estándar de Android por red.

El proceso tiene tres pasos y el README los presenta en una tabla. Primero, hacer copia de la lista de paquetes instalados y de los ajustes. Segundo, desactivar la telemetría, los servicios de publicidad, las filas de contenido y la morralla precargada del fabricante con pm disable-user. Tercero, instalar un pequeño lanzador nativo y convertirlo en la pantalla de inicio predeterminada.

La elección de pm disable-user es la decisión de diseño importante. Marca un paquete como desactivado en lugar de borrarlo, así que el script de restauración puede revertir cada paso. Por eso el README puede prometer sin root, sin cable y sin desinstalar nada, y decirlo de forma literal en los tres casos.

El bloatware cambia según la marca, así que la herramienta no trae una única lista fija. El prompt hace que tu asistente de código descubra qué hay instalado en tu televisor concreto y pregunte antes de tocar nada que puedas usar de verdad. Es un valor por defecto sensato para una herramienta dirigida a gente que no quiere convertir su televisor en un ladrillo.

El inicio rápido da por hecho un ordenador en la misma Wi-Fi que el televisor, con shell, Python 3, un JDK de la versión 17 a la 22 y las platform tools del SDK de Android. Si prefieres no implicar a un asistente de código, el README tiene una sección para hacer los tres pasos a mano con los mismos comandos.

Algunas notas prácticas sobre esa configuración, porque es donde se atascan la mayoría de los primeros intentos:

- El ordenador y el televisor deben estar en la misma red. Una VLAN de invitados o una red Wi-Fi aislada bloqueará el puente de depuración aunque ambos dispositivos tengan acceso a internet.
- El rango de JDK es estrecho a propósito. Un JDK fuera de la versión 17 a la 22 es el motivo más habitual de que las herramientas fallen antes siquiera de llegar a tu televisor.
- El aviso de autorización puntual aparece en el propio televisor, no en tu ordenador. Si lo pasas por alto, la conexión simplemente agota el tiempo y parece un fallo de red.
- El paso de copia de seguridad es lo único que separa una mala decisión de un restablecimiento de fábrica, así que confirma que los archivos existen en tu ordenador antes de aprobar cualquier cambio.

## Para quién es y para quién no

El público principal es alguien con un televisor Android TV o Google TV harto de una pantalla de inicio que abre con filas patrocinadas. Eso abarca mucho hardware Sony Bravia, TCL y Xiaomi, además de los propios dispositivos tipo Chromecast de Google.

También es para quien no quiere instalar nada desde una tienda de aplicaciones. El proyecto no publica a propósito ninguna app de tienda, y las apps de la comunidad a las que remite se describen como gratuitas y de código abierto, creadas por desarrolladores independientes sobre las mismas listas de televisores.

No es para propietarios de Samsung, LG, Roku, Vizio o Hisense VIDAA. Esas plataformas no exponen el puente de depuración de Android, así que la herramienta no puede ejecutarse ahí. El README envía a esos lectores a cleanyour.tv/not-android para encontrar formas de desactivar el rastreo con el mando, que es una respuesta honesta y no un apaño.

No es para quien busque un producto de consumo de un solo clic. El propio planteamiento del README es un prompt para un asistente de código que lleva unos quince minutos, y la vía manual necesita Python, un JDK y las platform tools en un ordenador. Si esa frase te cansa, usa una de las apps de la comunidad.

Tampoco es para los aversos al riesgo. Estás activando la depuración en un televisor y cambiando su pantalla de inicio predeterminada. La vía de restauración es real, pero conviene que te sientas cómodo con eso antes de empezar.

## Los contrapuntos que nadie pone en el cartel

El primer contrapunto es que confías en un prompt para decidir qué cuenta como bloatware. El proyecto lo mitiga preguntando antes de tocar nada que puedas usar, pero el juicio sigue ocurriendo en tu televisor, guiado por la lectura que un modelo hace de una lista de paquetes. Lee lo que propone antes de aprobarlo.

El segundo son las actualizaciones de firmware. Una actualización del sistema puede volver a activar paquetes que desactivaste o restablecer la pantalla de inicio predeterminada. El README mantiene una sección dedicada a qué ocurre tras una actualización de firmware, lo que indica que es algo lo bastante común como para documentarlo.

El tercero es la licencia. GitHub informa de la licencia del repositorio como NOASSERTION, es decir, no pudo emparejar el archivo de licencia con una licencia estándar conocida. Para un debloat personal puede no importar. Para un fork, una app de la comunidad empaquetada o cualquier cosa comercial, importa mucho.

El cuarto es el aspecto de Apple TV. Un lanzador que imita la interfaz de otra empresa es una decisión de diseño, no una opinión legal, y el proyecto se cuida de describirlo como parecido a Apple TV en lugar de afiliado a ella.

El quinto es la escala. Con 156 issues abiertas y pushes casi diarios, es un proyecto que se mueve rápido. Espera asperezas en modelos poco comunes y espera que las listas de paquetes cambien a medida que las marcas publiquen nuevo firmware.

## Qué hacer al respecto

Si quieres probarlo esta semana, este es un orden de operaciones sensato.

1. Confirma que tu equipo es Android TV o Google TV. Si es Samsung, LG, Roku, Vizio o Hisense VIDAA, detente y usa las indicaciones basadas en el mando.
2. Lee el archivo de licencia del repositorio antes de hacer un fork, empaquetar o redistribuir nada. NOASSERTION no es lo mismo que MIT.
3. Haz copia de seguridad primero. La herramienta lo hace como paso uno, pero comprueba que la lista de paquetes y el archivo de ajustes han llegado de verdad a tu ordenador.
4. Usa la vía manual si no quieres que un asistente de código lea tu lista de paquetes. Los comandos están publicados en el README.
5. Aprueba los cambios de uno en uno. Cuando el asistente pregunte si un paquete es algo que usas, responde con sinceridad en lugar de aceptarlo todo.
6. Anota el comando de restauración antes de necesitarlo. Escríbelo en algún sitio donde lo encuentres tras una actualización de firmware.

Si prefieres no tocar una terminal en absoluto, las apps de la comunidad listadas en cleanyour.tv/app son la vía con menos esfuerzo. Están creadas por desarrolladores independientes sobre las mismas listas, así que heredan los mismos contrapuntos, incluida la cuestión de la licencia.

## La cuestión de la licencia y por qué importa aquí

NOASSERTION es la forma que tiene GitHub de decir que miró el archivo de licencia del repositorio y no pudo identificar una licencia estándar. No significa que no haya licencia. Significa que los términos no son reconocibles por máquina y, posiblemente, no son estándar.

Para alguien que hace debloat en su propio televisor, eso es casi académico. Ejecutas la herramienta en local contra hardware que es tuyo y sigues las instrucciones del propio proyecto.

Para quien construya algo encima, el panorama cambia. El README remite a apps de la comunidad hechas por desarrolladores independientes, y hay forks como [cleanmytv](https://github.com/wingedpanther/cleanmytv) y un proyecto inspirado para visores Meta Quest en [cleanyourquest](https://github.com/nlhomme/cleanyourquest). Si vas a distribuir algo de eso, lee el archivo de licencia directamente y pregunta al mantenedor si los términos no están claros.

No es una crítica al proyecto. Muchos repositorios que avanzan rápido empiezan sin una licencia ordenada y la arreglan después. Es simplemente lo único que no puedes deducir del número de estrellas.

## Conclusión

CleanYourTV es una herramienta acotada y bien apuntada: usa el propio puente de depuración de Android para desactivar paquetes de publicidad y telemetría en un televisor, instala un pequeño lanzador de reemplazo y deja detrás una restauración de una línea. El diseño de desactivar en lugar de desinstalar es la razón por la que puede hacer esa promesa con honestidad, y el paso de descubrimiento consciente de la marca es la razón por la que no convierte en ladrillo equipos que nunca ha visto. No es para propietarios de Samsung, LG, Roku, Vizio o Hisense VIDAA, y no es una app de consumo. Si tienes un Android TV o Google TV, te sientes cómodo con una terminal o un asistente de código y quieres que desaparezcan las filas patrocinadas, merece una tarde. Lee primero el archivo de licencia y anota el comando de restauración antes de necesitarlo.
