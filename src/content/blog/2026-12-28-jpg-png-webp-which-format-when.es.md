---
title: "JPG, PNG o WebP: qué cambia realmente al convertir una foto"
description: "Convertir entre JPG, PNG y WebP es fácil; lo útil es saber cuál elegir. Una guía clara sobre pérdida, transparencia, texto y cuándo gana cada formato."
pubDate: 2026-12-28
category: Web
tags: ["Image Conversion", "JPG", "PNG", "WebP", "Tools"]
heroImage: /images/articles/jpg-png-webp-which-format-when.jpg
heroAlt: "Tres marcos de fotos que atraviesan una puerta giratoria y salen con formas distintas, con CONVERT en la banda."
author: "Mr Salih"
generator: n8n
lang: "es"
translationKey: "2026-12-28-jpg-png-webp-which-format-when"
tldr:
  - "JPEG es pequeño y con pérdida, PNG es sin pérdida y con transparencia, WebP suele ser más pequeño que ambos y mantiene la transparencia."
  - "Convertir un JPEG a PNG no recupera el detalle que el JPEG descartó; solo evita más pérdidas."
  - "JPEG no puede almacenar transparencia. Las zonas transparentes se vuelven blancas al guardar como JPG."
  - "Para formularios de subida, elige el formato que indique el formulario y comprime siempre desde el original maestro."
faq:
  - q: "¿PNG tiene mejor calidad que JPG?"
    a: "PNG es sin pérdida, lo que significa que conserva cada píxel exactamente como lo recibió. Que eso importe depende del origen: una foto que ya se guardó como JPEG ha perdido detalle, y guardarla como PNG no lo recupera. Para logotipos, capturas de pantalla y texto, PNG es claramente más nítido al mismo tamaño."
  - q: "¿Cómo convierto JPG a PNG?"
    a: "Usa el conversor de imágenes de este sitio: arrastra el JPG, elige PNG y descarga el resultado. La conversión se ejecuta en tu navegador, así que no se sube nada y funciona sin conexión una vez cargada la página."
  - q: "¿Por qué mi logotipo transparente se volvió blanco al guardarlo como JPG?"
    a: "JPEG no tiene canal alfa, así que no hay dónde almacenar la transparencia. El conversor rellena los píxeles transparentes con blanco antes de guardar para que el resultado no salga negro ni corrupto. Usa PNG o WebP si la transparencia debe mantenerse."
  - q: "¿Convertir a WebP pierde calidad?"
    a: "WebP tiene un modo con pérdida como JPEG y un modo sin pérdida como PNG. El conversor usa WebP con pérdida a la calidad que elijas, normalmente 90 por ciento, que en pruebas lado a lado se ve igual que el original y pesa mucho menos."
  - q: "¿Debería convertirlo todo a WebP?"
    a: "Para archivos en un sitio web, sí. Para cualquier cosa que vayas a entregar a un formulario, una imprenta o un programa de escritorio antiguo, comprueba primero qué acepta: muchos solo admiten JPG o PNG."
---

Los tres formatos cumplen funciones distintas, y cuando eso queda claro, la pregunta "¿a cuál debería convertir?" se responde sola casi siempre.

## Los tres formatos en un párrafo cada uno

**JPEG** existe porque las fotografías se comprimen bien cuando se permiten pequeñas pérdidas. Divide la imagen en bloques, transforma los números y descarta el detalle que los ojos tienen menos probabilidades de echar de menos. El resultado son archivos diminutos sin transparencia y sin texto nítido en ajustes de baja calidad.

**PNG** conserva cada píxel exactamente. Comprime con un algoritmo distinto que busca patrones repetidos en lugar de descartar datos, así que el arte lineal, las capturas de pantalla y los logotipos salen nítidos. También tiene un canal alfa completo para la transparencia. El precio es el peso: una foto guardada como PNG suele pesar de tres a cinco veces más que la misma foto en JPEG.

**WebP** lo creó Google para cubrir ambos bandos. Tiene compresión con pérdida más pequeña que JPEG y compresión sin pérdida más pequeña que PNG, mantiene la transparencia y todos los navegadores actuales lo leen. Su debilidad es la larga cola de software antiguo que rechaza cualquier cosa que no se llame .jpg.

## Qué puede y qué no puede hacer una conversión

Un conversor cambia el contenedor y la codificación. No puede recuperar lo que un guardado anterior descartó. Convertir un JPEG a PNG te da un archivo sin pérdida que sigue pareciéndose al JPEG del que salió, con un tamaño mayor. Convertir una captura PNG a JPEG emborronará ligeramente el texto salvo que la calidad sea alta.

Por eso merece la pena partir de la mejor copia que tengas. Si tu teléfono guardó la foto como JPEG al 92 por ciento, convierte desde ese archivo original, no desde la copia que ya enviaste por correo y comprimiste una vez.

## Transparencia: la trampa con la que todos tropiezan

Guardar un logotipo con fondo transparente como JPEG y que el fondo salga blanco no es un fallo del conversor, es JPEG. No hay canal alfa que contenga la transparencia, así que la herramienta rellena esos píxeles con blanco. Si necesitas transparencia, elige PNG o WebP. Si un formulario exige JPEG, pon el logotipo sobre el color de fondo que pida el formulario antes de convertir.

## Texto y capturas de pantalla

Las capturas de documentos, mensajes de chat o código casi siempre salen mejor como PNG o WebP. La compresión por bloques de JPEG está ajustada para degradados fotográficos, no para bordes duros de letras, y a tamaños pequeños el texto empieza a mostrar un halo de píxeles. PNG lo mantiene exacto. WebP lo mantiene nítido a aproximadamente la mitad de tamaño.

| Tienes | Necesitas | Elige |
|---|---|---|
| Foto JPG | Un formulario que exige PNG | PNG |
| Captura PNG | Un archivo más pequeño para enviar por correo | JPEG al 85% o WebP |
| Logotipo PNG con transparencia | Conservar la transparencia | PNG o WebP |
| Cualquier imagen | El tamaño más pequeño para la web | WebP |
| Foto HEIC de un iPhone | Un archivo que Windows pueda abrir | JPEG |

## Por qué convertir en el navegador

Un conversor tiene que decodificar la imagen y volver a codificarla, algo que los navegadores actuales hacen rápido. Hacerlo en el dispositivo significa que la imagen nunca cruza una red, el resultado aparece de inmediato y no queda ninguna copia en un servidor. El [conversor de imágenes](/tools/image-converter/) de aquí admite entradas JPG, PNG, WebP, GIF y AVIF por lotes, permite limitar el ancho y empaqueta varios resultados en un ZIP en tu máquina.

Cuando un archivo ya tiene el formato correcto, el siguiente problema suele ser su tamaño: el [compresor de imágenes](/tools/image-compressor/) lo resuelve trabajando hacia atrás desde el límite que pide un formulario. Y si la foto viene de un teléfono, elimina primero sus datos de ubicación con el [eliminador de metadatos](/tools/remove-metadata/).

## Una lista de comprobación breve

1. ¿Necesitas transparencia? PNG o WebP.
2. ¿Necesitas texto nítido? PNG o WebP.
3. ¿Necesitas el archivo más pequeño para un sitio web? WebP.
4. ¿Va a un formulario o a un programa antiguo? JPG o PNG, el que indique.
5. Convierte siempre desde el original maestro y consérvalo.
