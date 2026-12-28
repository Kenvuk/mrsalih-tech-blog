---
title: "Passkeys dos años después: qué cambió, qué se rompió y quién sigue necesitando un gestor de contraseñas"
description: "Las passkeys pasaron de la demo al inicio de sesión por defecto en las grandes plataformas. Las ventajas son reales, pero la recuperación de cuentas, el uso entre ecosistemas y los sistemas heredad..."
pubDate: 2026-12-28
category: Technology
tags: ["Passkeys", "WebAuthn", "FIDO2", "Password Managers", "Authentication", "Security"]
heroImage: /images/articles/passkeys-two-years-later.jpg
heroAlt: "Formas geométricas abstractas de llave y cámara acorazada en neón verde lima, cian y magenta sobre un fondo violeta os"
author: "Mr Salih"
generator: n8n
lang: "es"
translationKey: "2026-12-28-passkeys-two-years-later"
tldr:
  - "Las passkeys sustituyen el secreto compartido por un par de claves ligado a tu dispositivo o a tu gestor de contraseñas, así que no hay contraseña que pescar ni reutilizar."
  - "El mayor cambio práctico es que las grandes plataformas ya piden passkeys por defecto, lo que hace visible la tecnología para los usuarios corrientes."
  - "Las partes difíciles ya no son criptográficas: la recuperación de cuentas, la sincronización entre ecosistemas y el soporte de sistemas antiguos concentran casi toda la fricción."
  - "Un gestor de contraseñas es hoy lo más parecido a una cámara acorazada portátil de passkeys, y elegirlo con cuidado importa más que antes."
  - "Las organizaciones que implantan passkeys deberían planificar la recuperación y las rutas alternativas antes de desactivar las contraseñas."
faq:
  - q: "¿Son las passkeys más seguras que las contraseñas?"
    a: "Sí, en el sentido concreto de que no hay un secreto compartido que robar o adivinar. Una passkey es un par de claves: la mitad privada se queda en tu dispositivo o en tu gestor de contraseñas, y el sitio solo ve la mitad pública. Eso elimina el phishing y el relleno de credenciales como vías de ataque, aunque no elimina la necesidad de proteger tu dispositivo y la recuperación de tu cuenta."
  - q: "¿Qué pasa si pierdo el dispositivo que guarda mi passkey?"
    a: "Depende por completo de dónde viva la passkey. Si está sincronizada mediante una cuenta de plataforma o un gestor de contraseñas, inicias sesión en un dispositivo nuevo y la passkey va contigo. Si está ligada al dispositivo y sin sincronizar, recurres al método de recuperación que ofrezca el servicio, que puede ser un enlace por correo, un código de respaldo o un ticket de soporte."
  - q: "¿Puedo usar la misma passkey en un iPhone y en un portátil con Windows?"
    a: "Cada vez más, pero no es automático. El uso entre plataformas funciona cuando la passkey se guarda en un gestor de contraseñas que corre en ambos sistemas, o cuando las plataformas admiten autenticación entre dispositivos. Las passkeys que viven solo en el llavero de una plataforma tienden a quedarse dentro de ese ecosistema."
  - q: "¿Sustituyen las passkeys a la autenticación multifactor?"
    a: "En la práctica suelen condensar dos factores en un solo paso. Desbloquear el dispositivo o el gestor de contraseñas es el segundo factor, y el desafío criptográfico es el primero. Por eso el inicio de sesión con passkey suele sentirse como un toque único en lugar de una contraseña más un código."
  - q: "¿Por qué algunos sitios siguen pidiendo mi contraseña después de configurar una passkey?"
    a: "Porque las passkeys suelen añadirse junto a las contraseñas en lugar de sustituirlas. Muchos servicios conservan la contraseña como respaldo para la recuperación, para clientes antiguos o para cuentas que aún no han terminado de migrar. Hasta que un servicio retire explícitamente el inicio de sesión con contraseña, espera ver ambas opciones."
  - q: "¿Merece la pena configurar passkeys ahora?"
    a: "Para la mayoría de la gente, sí, en las cuentas que más importan: correo, banca y cualquier cosa que pueda restablecer las demás. Empieza por ahí, guarda tus códigos de recuperación en un lugar al que puedas llegar y no borres tu contraseña hasta haber confirmado que puedes iniciar sesión desde un segundo dispositivo."
sources:
  - title: "Don't implement passkeys. Five Day 2 issues explained"
    url: "https://www.corbado.com/blog/passkey-day-2-problems"
  - title: "What is FIDO2? WebAuthn, CTAP and passkeys explained"
    url: "https://u2secured.com/blog/what-is-fido2"
  - title: "Microsoft is changing how you log in to your accounts"
    url: "https://www.washingtonpost.com/technology/2024/05/02/passkeys-explained-microsoft-xbox-password/"
  - title: "Multi-factor authentication"
    url: "https://en.wikipedia.org/wiki/Multi-factor_authentication"
  - title: "Passkeys, Explained for a Developer"
    url: "https://gist.github.com/david-crespo/0a4e5fcf8cd95d02e2673bcfff25cae4"
---

Las passkeys ya no son una demo. Dos años después de que las grandes plataformas empezaran a pedirlas, se han convertido en una opción de inicio de sesión por defecto en móviles, portátiles y una lista creciente de servicios, y el argumento de seguridad se ha sostenido. Lo que ha cambiado tiene menos que ver con la criptografía y más con la fontanería: dónde vive la clave, cómo se mueve entre dispositivos y qué pasa cuando no lo hace.

La versión corta es que las passkeys funcionan, pero la experiencia sigue siendo desigual. Quienes peor lo pasan no son los que sufren phishing. Son los que configuraron una passkey en un dispositivo, compraron otro y descubrieron que los dos ecosistemas no comparten llavero.

## Qué es realmente una passkey

Una passkey es un par de claves, no una contraseña. Cuando creas una, tu dispositivo genera una clave privada que nunca sale del hardware o de la cámara acorazada que la guarda, y una clave pública que se registra en el servicio. Iniciar sesión es un intercambio de desafío y respuesta: el sitio envía un valor aleatorio, tu dispositivo lo firma y el sitio verifica la firma contra la clave pública que almacenó.

Ese diseño elimina las dos cosas que hacen peligrosas a las contraseñas. No hay un secreto compartido en un servidor que un atacante pueda volcar, y no hay nada que teclear en una página de inicio de sesión falsa, porque la firma está ligada al dominio real. Un sitio de phishing puede copiar el aspecto de un formulario de inicio de sesión, pero no puede hacer que tu dispositivo firme un desafío para un dominio que no controla.

Por debajo, esto es la pila FIDO2: WebAuthn en el navegador y CTAP entre el navegador y el autenticador, tal como se describe en [esta panorámica de FIDO2, WebAuthn y CTAP](https://u2secured.com/blog/what-is-fido2). Lo importante para los usuarios es que el estándar es deliberadamente aburrido. Define la ceremonia, no el almacenamiento. Que la clave privada resida en el enclave seguro de un teléfono, en un token de hardware o en la cámara cifrada de un gestor de contraseñas es una decisión de implementación.

Esa decisión es el origen de casi toda la variación del mundo real. Dos personas pueden decir que usan passkeys y tener experiencias completamente distintas, porque una tiene una cámara sincronizada y la otra una clave ligada a un único portátil. La ceremonia se ve idéntica en ambos casos; las consecuencias divergen en el momento en que un dispositivo se sustituye, se pierde o se restablece.

## Por qué de repente ves avisos de passkeys

El cambio de visibilidad es el giro más claro. Las grandes plataformas empezaron a empujar las passkeys hacia los flujos de cuenta masivos, y coberturas como [la explicación del Washington Post sobre los cambios de inicio de sesión de Microsoft](https://www.washingtonpost.com/technology/2024/05/02/passkeys-explained-microsoft-xbox-password/) captaron el momento en que una cuenta de consumidor, no solo una empresarial, empezó a pedir una passkey.

Cuando el aviso aparece en un flujo de inicio de sesión que la gente ya usa a diario, la adopción deja de ser una decisión de seguridad y pasa a ser un toque. Eso importa más que cualquier documento de estándares. La mayoría de la gente no sale a buscar mejoras de autenticación; acepta la que aparece delante.

Los avisos también cambiaron las expectativas. Quien ha iniciado sesión una vez con una huella dactilar tiende a notar cuando un servicio sigue exigiendo una contraseña y un código de seis dígitos. Esa impaciencia es hoy presión para los equipos de producto y, probablemente, hace más por la adopción que cualquier campaña de concienciación en seguridad.

Hay una cara negativa en el aviso. Una passkey ofrecida antes de que el usuario entienda dónde se guarda puede crear una falsa sensación de seguridad. Si la clave vive solo en un teléfono que está a punto de cambiarse, el usuario ha ganado comodidad y ha perdido una ruta de recuperación que no sabía que necesitaba. El aviso rara vez explica cuál de esos dos resultados acaba de ocurrir, y la página de ajustes de la cuenta donde está la respuesta es un lugar que casi nadie visita.

## Por qué los gestores de contraseñas importan más que nunca

Un gestor de contraseñas solía ser un sitio para guardar cadenas de caracteres. Ahora es a menudo lo más parecido a una cámara acorazada portátil de passkeys, y eso cambia lo que deberías esperar de uno.

El problema de fondo es la gravedad de los ecosistemas. Los llaveros de plataforma son excelentes dentro de sus muros y incómodos fuera de ellos. Una passkey creada en el llavero de un fabricante tiende a funcionar de maravilla en los dispositivos de ese fabricante y a exigir un rodeo en todos los demás. Un gestor de contraseñas que corre en varios sistemas operativos y navegadores puede guardar la misma passkey y presentarla donde inicies sesión, que es la diferencia entre una credencial y una credencial que de verdad puedes usar.

Eso hace que merezca la pena hacerse tres preguntas antes de comprometerse:

- ¿Admite el gestor almacenar passkeys, y en todas las plataformas que usas?
- ¿Puedes exportar o respaldar tu cámara, o quedas atrapado en la nube de un fabricante?
- ¿Cuál es el proceso de recuperación si pierdes el dispositivo que desbloquea la cámara?

Ninguna de estas preguntas es glamurosa. Son las que deciden si una passkey será un activo o un lastre dentro de dos años.

Hay un equilibrio que conviene nombrar. Una cámara sincronizada es cómoda y portátil, pero concentra el riesgo: quien comprometa la credencial maestra de la cámara obtiene las passkeys que contiene. Una clave ligada al dispositivo es más difícil de mover y más difícil de robar. La mayoría de la gente acabará con una mezcla, y está bien siempre que sepa qué cuentas están en cada grupo.

Un hábito útil es escribir esa lista de grupos una sola vez. Correo, banca e identidad laboral en la cámara sincronizada; cuentas de bajo valor en el dispositivo; cualquier cosa que no puedas permitirte perder, duplicada en ambos. La lista lleva cinco minutos y convierte un equilibrio abstracto en una decisión que puedes comprobar más adelante.

## Los dolores de migración que nadie demostró

Aquí es donde toca el periodismo honesto. El núcleo criptográfico de las passkeys ha sido sólido. Los bordes operativos no, y un [análisis de desarrollador sobre los problemas de las passkeys en el día 2](https://www.corbado.com/blog/passkey-day-2-problems) lo dice sin rodeos: hacer que las passkeys funcionen es la parte fácil, y convivir con ellas es donde los equipos se atascan.

Los problemas tienden a agruparse en lugares previsibles:

1. Recuperación de cuentas. Una passkey puede perderse con un dispositivo, y todo servicio necesita una alternativa. Los enlaces por correo y los códigos de respaldo se convierten en el eslabón más débil de una cadena por lo demás fuerte.
2. Flujos entre dispositivos. Iniciar sesión en un dispositivo que no guarda la clave depende de la autenticación entre dispositivos, que se admite de forma desigual y confunde a los usuarios cuando falla en silencio.
3. Clientes heredados. Las apps antiguas, las herramientas de línea de comandos y los sistemas internos suelen dar por hecho que existe un campo de contraseña. Retirarlo rompe cosas que nadie recordaba que estaban conectadas.
4. Cuentas compartidas y de servicio. Las passkeys están pensadas para una persona con un dispositivo. Los equipos que comparten un inicio de sesión, o lo automatizan, encuentran el modelo incómodo.
5. Carga de soporte. Cuando una passkey falla, el usuario no puede leerle un mensaje de error a un agente de soporte. El fallo es opaco, y eso hace lento el diagnóstico.

Ninguna de estas razones invita a abandonar las passkeys. Son razones para dejar de tratar el despliegue de passkeys como un proyecto exclusivamente de seguridad. Es un proyecto de soporte, un proyecto de documentación y, en organizaciones grandes, un proyecto de gestión del cambio.

La secuencia también importa. Los equipos que desactivan las contraseñas el mismo día que activan las passkeys heredan todos estos problemas a la vez, sin alternativa hacia la que dirigir a los usuarios. Los equipos que mantienen ambas en paralelo durante un trimestre obtienen algo más valioso que un lanzamiento limpio: una lista de las cuentas y dispositivos que dependían en silencio del flujo antiguo.

## Dónde se rompe en la práctica

Los fallos con los que la gente se topa de verdad son mundanos. Una passkey creada en un portátil de trabajo no aparece en un móvil personal. Un perfil de navegador que se restableció pierde el acceso a una cámara sincronizada. Un sitio ofrece una passkey y luego sigue pidiendo la contraseña en otro subdominio.

La literatura sobre autenticación multifactor sirve de marco útil aquí: la [entrada de Wikipedia sobre autenticación multifactor](https://en.wikipedia.org/wiki/Multi-factor_authentication) describe los factores como algo que sabes, algo que tienes y algo que eres. Una passkey condensa los dos primeros en un solo gesto, porque la posesión del dispositivo más el desbloqueo hacen el trabajo. Es elegante, y también significa que el dispositivo se convierte en la cuenta.

Esa concentración es el riesgo real. Si tu teléfono es el único lugar donde viven tus passkeys y te lo roban o lo borran, no te enfrentas a una contraseña olvidada. Te enfrentas a un proceso de recuperación, y los procesos de recuperación son donde los atacantes han hecho históricamente su mejor trabajo.

De ahí se sigue una regla práctica: no dejes nunca que un solo dispositivo sea la única vía de entrada a una cuenta que pueda restablecer tus otras cuentas. Primero el correo, luego la banca, luego todo lo demás.

## Qué hacer al respecto

Pasos concretos para esta semana, por orden de rentabilidad:

1. Activa las passkeys en tu cuenta de correo principal. Es la cuenta con más probabilidades de usarse para restablecer las demás, y la mayoría de los grandes proveedores ya lo admiten.
2. Comprueba dónde se guarda la passkey antes de confiar en ella. Si el aviso dice que se guardará en el llavero de una plataforma, entiende que no te seguirá a otro ecosistema.
3. Configura un gestor de contraseñas que admita passkeys en las plataformas que usas de verdad y traslada a él tus cuentas más importantes.
4. Guarda los códigos de respaldo en un lugar al que puedas llegar sin el dispositivo. Una hoja impresa en un cajón gana a una nota en el teléfono que puedes perder.
5. Prueba la recuperación una vez. Inicia sesión desde un segundo dispositivo o una ventana privada y confirma que la ruta alternativa funciona antes de necesitarla.
6. Para cualquier cosa que administres, mantén las contraseñas activas junto a las passkeys hasta que hayas documentado el flujo de recuperación para quienes pierdan un dispositivo.

Nada de esto lleva mucho tiempo. La idea es encontrar los huecos en una tarde tranquila y no el día en que un teléfono acaba en un río.

## La conclusión

Las passkeys se han ganado su lugar. Cierran el phishing y la reutilización de credenciales como ninguna política de contraseñas logró nunca, y que las grandes plataformas ya las pidan significa que los usuarios corrientes obtienen el beneficio sin leer una especificación.

Lo que queda pendiente es la portabilidad y la recuperación. Hasta que compartir entre ecosistemas sea aburrido y la recuperación sea obvia, el dispositivo que llevas encima y la cámara en la que confías importarán tanto como la criptografía. Elige un gestor de contraseñas como elegirías un disco de respaldo: por lo que pasa cuando las cosas van mal, no por cómo se ve cuando no van mal.

Si configuras passkeys esta semana, hazlo primero en tu cuenta de correo, confirma que puedes recuperarla desde un segundo dispositivo y deja la contraseña en su sitio hasta haberlo hecho. Esa es toda la migración en tres pasos, y sigue siendo la parte que más gente se salta.
