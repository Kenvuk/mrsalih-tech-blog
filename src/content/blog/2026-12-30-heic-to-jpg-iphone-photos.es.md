---
title: "Por qué tus fotos del iPhone son HEIC y por qué el JPG sigue siendo la apuesta segura"
description: "HEIF con HEVC reduce a la mitad el tamaño de las fotos y rompe subidas, visores de Windows y editores antiguos. Qué es realmente el HEIC, cuándo convertir y cómo conservar la resolución completa."
pubDate: 2026-12-30
category: Technology
tags: ["HEIC", "JPEG", "iPhone", "Images", "Tools"]
heroImage: 
heroAlt: ""
author: "Mr Salih"
generator: n8n
lang: "es"
translationKey: "2026-12-30-heic-to-jpg-iphone-photos"
tldr:
  - "HEIC es HEIF con compresión HEVC; los iPhone lo usan porque reduce a la mitad el tamaño del archivo frente al JPG."
  - "Windows necesita un códec adicional, muchos formularios web lo rechazan y los editores antiguos no pueden abrirlo."
  - "Convertir a JPG conserva las dimensiones exactas en píxeles; la calidad 0.92 es visualmente sin pérdida para fotos."
  - "La conversión puede hacerse en el navegador con libheif compilado a WebAssembly, sin subir nada."
faq:
  - q: "¿Es mejor el HEIC que el JPG?"
    a: "Técnicamente sí para el almacenamiento: a la misma calidad visual, un HEIC ocupa aproximadamente la mitad que un JPEG y puede guardar profundidad, HDR y secuencias de imágenes. La compatibilidad es donde pierde: el JPEG lo aceptan prácticamente todos los dispositivos, formularios e impresoras, mientras que el HEIC necesita soporte HEVC, que falta en muchas instalaciones de Windows, versiones de Android y aplicaciones web."
  - q: "¿Convertir HEIC a JPG reduce la resolución?"
    a: "No. El HEIC se decodifica a todos sus píxeles y se vuelve a codificar con el mismo ancho y alto. Solo cambia la compresión: con el deslizador de calidad en 0.92 la pérdida es invisible en una visualización normal; en 0.7 el archivo es más pequeño, pero la textura fina se suaviza ligeramente."
  - q: "¿Puedo mantener HEIC en el iPhone y compartir JPG igualmente?"
    a: "Sí: Ajustes → Cámara → Formatos → Más compatible hace que el teléfono capture JPEG directamente. La contrapartida es que pierdes la ventaja de almacenamiento y algunas funciones como los mapas de profundidad. Convertir bajo demanda, solo las fotos que realmente envías, suele ser el punto intermedio habitual."
---

Toda foto tomada con un iPhone desde 2017 es un archivo HEIC. Parece una imagen normal hasta que intentas hacer algo con ella en un dispositivo que no es de Apple: Fotos de Windows pide un códec de pago, un formulario de subida dice que el tipo de archivo no está permitido, un Photoshop antiguo se niega a abrirlo y un compañero con Android ve una miniatura en blanco. La foto está perfectamente bien. El problema es el contenedor.

## Qué es realmente el HEIC

El HEIC no es tanto un nuevo tipo de formato de imagen como una caja. HEIF, High Efficiency Image File Format, es un contenedor que puede guardar imágenes fijas, secuencias de imágenes, mapas de profundidad y metadatos. Dentro de la caja, los píxeles reales se comprimen con HEVC, el mismo códec que se usa para vídeo 4K en los teléfonos. Por eso el archivo es pequeño: a la misma calidad percibida, HEVC necesita aproximadamente la mitad de bits que la compresión JPEG de 1992. Es una victoria de ingeniería genuina, y por eso Apple y muchas cámaras Android lo usan por defecto.

El coste es que leerlo requiere un decodificador HEVC real. Los dispositivos de Apple lo llevan en el sistema. Windows necesita el paquete HEVC Video Extensions, y un navegador no puede mostrar HEIC en una etiqueta `<img>` en absoluto. El JPEG, en cambio, lo decodifica literalmente todo lo fabricado en los últimos treinta años.

## Cuándo deberías convertir

- **Enviar a alguien que no está en hardware de Apple**: un JPG siempre se abre.
- **Subir a formularios, anuncios, portales, tiendas de impresión**: muchos solo aceptan JPG o PNG.
- **Editar en una herramienta anterior a HEIF**: la mayoría de versiones antiguas de Photoshop/Lightroom y muchos editores web.
- **Adjuntar a un correo o a un CMS**: muchos clientes de correo todavía se atascan con `.heic`.

Cuándo no hace falta: dentro de tu propio ecosistema Apple, el HEIC es más pequeño y conserva datos extra. Activar Ajustes → Cámara → Formatos → Más compatible hace que la cámara guarde JPEG directamente si eso encaja mejor con tu flujo de trabajo.

## Qué hace la conversión y qué no

La conversión correcta decodifica el HEIC a píxeles de resolución completa con un decodificador HEVC real (libheif) y luego los codifica a JPEG con la calidad que elijas. Las dimensiones en píxeles no cambian: una foto de iPhone de 4032 × 3024 se convierte en un JPG de 4032 × 3024. En 0.92 la diferencia es invisible; en 0.7 empiezas a notar suavidad en el follaje y el pelo, lo cual está bien cuando el destino es una app de chat que recomprime de todos modos. Un HEIC poco frecuente con transparencia recibe blanco detrás, ya que el JPEG no tiene canal alfa.

## Convertir sin subir tus fotos

La mayoría de los conversores online rápidos reciben la foto, incluida tu cara, tu casa y las coordenadas GPS que algunas cámaras todavía escriben en los metadatos. El navegador ya es capaz de hacer todo el trabajo en local: las compilaciones de libheif en WebAssembly decodifican HEIC a una velocidad casi nativa dentro de la pestaña. La <a href="/tools/heic-to-jpg/">herramienta HEIC a JPG</a> de este sitio hace exactamente eso, foto a foto, y nunca envía un solo byte. Si además necesitas un tamaño concreto para un formulario, convierte primero y luego usa el <a href="/tools/image-resizer/">Image Resizer</a> y el <a href="/tools/image-compressor/">Image Compressor</a>.
