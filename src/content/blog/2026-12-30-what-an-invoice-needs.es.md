---
title: "Qué necesita realmente una factura y cómo hacerla sin cuenta"
description: "Nombre y dirección de ambas partes, número único, fechas, líneas con cantidad y precio, impuestos y total. Y después, la línea que muchas herramientas difuminan: PDF sin marca de agua ni registro."
pubDate: 2026-12-30
category: Business
tags: ["Invoice", "Freelance", "PDF", "Tools"]
heroImage: 
heroAlt: "Factura en PDF generada desde el navegador sin registro ni marca de agua"
author: "Mr Salih"
generator: n8n
lang: "es"
translationKey: "2026-12-30-what-an-invoice-needs"
tldr:
  - "Una factura necesita emisor, destinatario, número único, fecha de emisión y de vencimiento, cantidades desglosadas, precios unitarios, impuestos y total."
  - "El impuesto se aplica al subtotal con descuento; muéstralo como una línea propia si estás sujeto a IVA."
  - "Numera las facturas en una sola secuencia sin huecos: los auditores lo esperan."
  - "Guarda como PDF directamente desde el diálogo de impresión del navegador; sin registro y sin marca de agua en el documento."
faq:
  - q: "¿Cómo genero una factura sin pagar por un software?"
    a: "Rellena el Generador de facturas de este sitio: emisor, destinatario, número, fechas, líneas, impuestos y descuento. La vista previa se actualiza en vivo. Pulsa Imprimir / Guardar como PDF y elige Guardar como PDF en el diálogo de impresión de tu navegador: gratis, sin cuenta y sin marca de agua."
  - q: "¿Qué debe incluir una factura legalmente válida?"
    a: "Como mínimo: nombre y dirección de ambas partes, un número de factura secuencial, fecha de emisión (y de vencimiento si hay plazo de crédito), descripción, cantidad y precio unitario de cada concepto, el total a pagar y el importe del impuesto con tu número de IVA cuando corresponda. Algunos países añaden menciones obligatorias: consulta con tu asesor fiscal la redacción exacta que te aplica."
  - q: "¿Cómo numero las facturas?"
    a: "Una sola secuencia que no se repita ni salte: INV-2026-001, 002, 003. Después de enviar una, vuelve a abrir la herramienta, incrementa el número, cambia las fechas y guárdala como el siguiente PDF. El borrador del navegador conserva el resto de tus datos."
---

Una factura es un documento breve que tiene que sobrevivir al escritorio de un contable y, de vez en cuando, al de un inspector de Hacienda. Todo lo que contiene responde a dos preguntas: a quién se le debe el dinero y por qué. Acertar con el formato a la primera evita el ida y vuelta de "¿me la puedes reemitir con el número de IVA?".

## Las partes, en orden

1. **Encabezado y número.** La palabra Factura, un número único (INV-2026-001), la fecha de emisión y la fecha de vencimiento. Los números deben seguir una sola secuencia sin huecos ni duplicados: así se auditan los libros.
2. **Emisor.** Tu nombre o el de tu estudio, dirección completa, correo electrónico. Añade tu número fiscal (VAT / ICE / SIRET, el que use tu país) si lo tienes.
3. **Destinatario.** La razón social del cliente, su dirección y, a ser posible, un contacto del departamento de contabilidad.
4. **La tabla.** Una fila por cada cosa suministrada: descripción, cantidad, precio unitario, importe. Los conceptos deben ser reconocibles un año después: "Trabajo de diseño — abril" funciona mejor que "servicios".
5. **Totales.** Subtotal de los importes de las líneas. Si aplicas un descuento, muéstralo como una línea propia en negativo. Después, el impuesto sobre el subtotal con descuento y, por último, el total general en la moneda con dos decimales.
6. **Notas.** Condiciones de pago (vencimiento a 14 días), datos bancarios o un enlace de pago, una línea de agradecimiento.

## La aritmética que las herramientas hacen mal

El impuesto tiene un orden de operaciones. Aplica primero cualquier descuento al subtotal y después el impuesto a la cantidad que queda, no el impuesto al subtotal previo al descuento. Las cantidades pueden llevar decimales cuando se facturan horas, así que los importes de cada línea deben redondearse a dos decimales antes de sumarlos, o los totales se desvían por céntimos. El <a href="/tools/invoice-generator/">Generador de facturas</a> de este sitio calcula en vivo el importe de cada línea, el subtotal, el descuento, el impuesto y el total, muestra cada línea por separado y permite elegir entre ocho monedas (USD, EUR, GBP, MAD, AED, SAR, CAD, AUD).

## Hacer el PDF sin cuenta

Las herramientas comerciales de facturación regalan la primera factura y luego piden una suscripción y estampan una línea "hecho con" en tu documento. La alternativa es el propio motor de impresión del navegador: la página abre una vista de impresión limpia de la factura y el destino "Guardar como PDF" del diálogo de impresión produce un PDF a plena calidad en tu disco. Sin marca de agua, sin límite de páginas y sin cuenta. Como el PDF se genera en local, los datos de la factura nunca cruzan la red: la herramienta guarda el borrador solo en el localStorage de este navegador, así que cerrar la pestaña no pierde nada y la siguiente factura parte de tus datos guardados. Recuerda tratar la herramienta como un rellenador de formularios: las menciones legales varían según el país, así que comprueba la redacción exacta que exige tu jurisdicción.
