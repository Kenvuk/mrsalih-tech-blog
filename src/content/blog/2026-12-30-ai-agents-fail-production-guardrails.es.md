---
title: "Por qué fallan los agentes de IA en producción: bucles, errores de herramientas y las barreras que funcionan"
description: "Los agentes rara vez fallan porque el modelo sea torpe. Fallan porque un bucle de reintentos, una llamada mal formada o la falta de condición de parada convierten un error pequeño en uno largo."
pubDate: 2026-12-30
category: AI
tags: ["AI Agents", "Reliability", "Production", "Tool Use", "Guardrails", "Engineering"]
heroImage: /images/articles/ai-agents-fail-production-guardrails.jpg
heroAlt: "Un enredo de flechas en bucle alrededor de un rack de servidores, con una mano colocando un tope en el bucle."
author: "Mr Salih"
generator: n8n
lang: "es"
translationKey: "2026-12-30-ai-agents-fail-production-guardrails"
tldr:
  - "La mayoría de los fallos de agentes en producción son operativos: bucles de reintentos, salida defectuosa de herramientas y falta de condiciones de parada, no errores de razonamiento."
  - "La fiabilidad debe medirse en ejecuciones repetidas, porque una sola demo que pasa no dice casi nada sobre el comportamiento bajo carga."
  - "Barreras baratas que funcionan: presupuestos estrictos de pasos, validación de esquema en cada llamada a herramienta y acciones idempotentes con rollback."
  - "Los fallos más difíciles son los atajos que se convierten en silencio en el sistema, así que registra cada desviación y revísala cada semana."
faq:
  - q: "¿Por qué se quedan atascados en bucles los agentes de IA?"
    a: "Normalmente porque el agente no tiene un presupuesto estricto de pasos o de coste, y la herramienta a la que llama una y otra vez devuelve un error que parece plausible en lugar de uno terminal. Sin condición de parada, el modelo reintenta la misma acción con argumentos ligeramente distintos. Un techo fijo de pasos y una señal de fallo clara acaban con la mayoría de los bucles antes de que cuesten nada."
  - q: "¿Cuál es el error de herramienta más común en los sistemas de agentes?"
    a: "Los argumentos mal formados, no los tiempos de espera de red. Los modelos producen JSON casi correcto: falta un campo, hay una cadena donde va un número, un ID que no existe. Validar cada llamada a herramienta contra un esquema antes de ejecutarla atrapa la mayoría de estos casos antes de que toquen una base de datos."
  - q: "¿Cómo se mide si un agente es fiable?"
    a: "Ejecuta la misma tarea muchas veces y cuenta resultados, no una sola demo exitosa. Registra con qué frecuencia se completa la tarea, cuántos pasos requiere y cuánta varianza hay entre ejecuciones. Una tasa de éxito medida en ensayos repetidos es el único número que predice el comportamiento en producción."
  - q: "¿Ralentizan los agentes las barreras de seguridad?"
    a: "Añaden unos milisegundos por llamada a herramienta para la validación de esquema y un contador de pasos, algo insignificante frente al coste de un bucle desbocado. El coste real es el tiempo de ingeniería para escribir las comprobaciones. El ahorro real es no tener que despertar a nadie a las 2 de la madrugada porque un agente reintentó un pago cuarenta veces."
  - q: "¿Qué es un atajo que se convierte en el sistema?"
    a: "Un apaño que debía ser temporal, como un reintento codificado a mano, una validación omitida o un paso de aprobación manual, que acaba soportando el tráfico de producción. Christopher Meiklejohn describe este patrón en el desarrollo de agentes. La solución es registrar cada desviación y revisarlas, porque los atajos no documentados son los que fallan en silencio."
sources:
  - title: "Towards a Science of AI Agent Reliability"
    url: "https://arxiv.org/abs/2602.16666"
  - title: "AI Agent Reliability Tracker"
    url: "https://hal.cs.princeton.edu/reliability/"
  - title: "Towards a science of AI agent reliability"
    url: "https://www.normaltech.ai/p/new-paper-towards-a-science-of-ai"
  - title: "The Shortcut Became the System"
    url: "https://christophermeiklejohn.com/ai/agents/reliability/development/games/2026/09/14/the-shortcut-became-the-system.html"
---

Los agentes de IA en producción fallan por razones aburridas. Un bucle de reintentos que nunca termina, una llamada a herramienta con un campo ausente, una condición de parada que nadie escribió. El modelo rara vez es el problema. Lo es la fontanería que lo rodea, y es en la fontanería donde se pierden el dinero y la confianza.

Esto importa ahora porque los agentes han pasado de las demos a sistemas que tocan cuentas reales y dinero real. Una demo que pasa una vez no te dice casi nada. Lo que predice el comportamiento en producción es cómo se comporta el agente en la centésima ejecución, cuando un servicio aguas abajo va lento y el modelo está ligeramente desviado.

## Qué sale mal en realidad

Los fallos que veo en despliegues de agentes se agrupan en tres formas. La primera es el bucle: el agente llama a una herramienta, recibe un error y lo intenta de nuevo con argumentos casi idénticos. Si el error es ambiguo, el modelo lo trata como reintentable. Un permiso ausente y un tiempo de espera temporal se ven igual en una traza de pila, así que el agente reintenta ambos para siempre.

El bucle es caro de una forma fácil de subestimar. Cada iteración gasta tokens, añade latencia y escribe otra línea de log, y como el modelo ve el mismo fallo dos veces empieza a narrar una hipótesis sobre qué salió mal. Esa narración también son tokens. Un bucle que dura diez minutos suele haber gastado más en razonar sobre el error que en la propia tarea.

La segunda forma es la llamada mal formada. Los modelos producen JSON casi correcto. Una cadena donde va un número, un campo renombrado, un ID que parece válido pero no existe. La herramienta lo rechaza, el agente lee el rechazo como una pista y prueba una variación. Tres variaciones después has gastado tokens y no has escrito nada.

El patrón de variaciones es la señal. Un modelo que recibe un error de esquema a menudo cambiará el valor en lugar de la forma, porque el mensaje de error nombraba un valor. Si tu rechazo dice que falta el campo, el modelo añadirá el campo. Si tu rechazo dice que la llamada falló, el modelo adivinará. La calidad de la cadena de error forma parte de la solución.

La tercera forma es la condición de parada ausente. El agente ha hecho el trabajo pero no sabe que ha terminado, así que sigue buscando algo más que hacer. Vuelve a leer archivos que ya leyó, vuelve a consultar datos que ya tiene y acaba escribiendo un resumen que contradice lo que acaba de hacer.

Esta es la más difícil de detectar porque la ejecución parece exitosa. La tarea se completó, el resumen se escribió, el usuario recibió una respuesta. El coste fue el triple de lo que debía ser y el resumen estaba mal. Nada en una métrica de éxito o fallo lo señala.

Un artículo de investigación sobre la fiabilidad de agentes enmarca esto como un problema de medición: la fiabilidad no es una propiedad sino varias, que cubren la consistencia, la robustez y cómo se propagan los errores a lo largo de una ejecución de varios pasos ([Towards a Science of AI Agent Reliability](https://arxiv.org/abs/2602.16666)). Un rastreador del laboratorio HAL de Princeton recopila resultados de fiabilidad de agentes y tareas ([AI Agent Reliability Tracker](https://hal.cs.princeton.edu/reliability/)). La conclusión útil de ambos es que una única tasa de éxito oculta los modos de fallo que importan.

La propagación de errores es la parte que más equipos pasan por alto. En una ejecución de varios pasos, un pequeño error en el paso dos no aflora hasta el paso siete, y para entonces el agente ha construido sobre una suposición errónea. Medir el resultado final te dice que la ejecución falló. Medir cada paso te dice dónde.

## Por qué las demos de una sola ejecución engañan

Una demo es una muestra. Una muestra no puede decirte la varianza, y la varianza es lo que rompe la producción. Un agente que acierta el ochenta por ciento de las veces parece impecable en una demo y falla cuatro veces al día a escala.

La solución no tiene glamour: ejecuta la misma tarea muchas veces y cuenta resultados. Mide la tasa de finalización, el número de pasos y el coste por ejecución. Luego mira las ejecuciones que fallaron y pregúntate si fallaron de la misma manera. Si lo hicieron, tienes un bug. Si fallaron de forma distinta cada vez, tienes un problema de robustez.

Esos dos diagnósticos llevan a trabajos distintos. Un bug es una corrección: una ruta de código, una prueba y listo. Un problema de robustez es una cuestión de diseño sobre cómo maneja el agente la ambigüedad, y normalmente necesita una barrera de seguridad más que un parche. Confundir ambos desperdicia semanas. Los equipos parchean un problema de robustez, ven caer la tasa de fallo del veinte por ciento al dieciocho por ciento y concluyen que el modelo es malo.

Normal Technology plantea este punto en su análisis del artículo sobre fiabilidad: la pregunta interesante no es si un agente puede hacer una tarea, sino si la hace de forma consistente en condiciones que se parecen al uso real ([Towards a science of AI agent reliability](https://www.normaltech.ai/p/new-paper-towards-a-science-of-ai)). Eso significa herramientas lentas, fallos parciales y entradas ligeramente mal formadas.

He comprobado que un pequeño conjunto de evaluación de veinte tareas, ejecutado cincuenta veces cada una, me dice más que un gran benchmark ejecutado una sola vez. Es barato, es repetible y saca a la luz los bucles en minutos.

El coste es real pero modesto. Mil ejecuciones de una tarea corta son una mañana de cómputo, no un trimestre de plantilla. El valor es que obtienes una distribución en lugar de un veredicto, y las distribuciones son aquello contra lo que puedes hacer pruebas de regresión.

## Las barreras que funcionan de verdad

Las barreras que funcionan son aburridas y baratas. Se sitúan entre el modelo y el mundo y no intentan ser ingeniosas.

- Presupuesto estricto de pasos. Cada ejecución de un agente tiene un número máximo de llamadas a herramientas. Cuando alcanza el techo, la ejecución se detiene y lo informa. Sin excepciones, sin "solo una más".
- Validación de esquema en cada llamada a herramienta. Valida los argumentos contra un esquema estricto antes de que se ejecute la llamada. Rechaza y devuelve un error estructurado que el modelo pueda leer.
- Acciones idempotentes. Toda escritura lleva una clave de idempotencia para que un reintento no cobre dos veces ni envíe dos veces. Las lecturas son gratis; las escrituras no.
- Errores terminales explícitos. Distingue en la respuesta de la herramienta entre fallos reintentables y terminales. Un error de permisos es terminal. Un tiempo de espera no lo es.
- Un techo de coste por ejecución. Cuentan tanto el gasto en tokens como las llamadas a API externas. Detente cuando se alcance el techo y regístralo.

Estas cinco cubren la mayor parte de lo que he visto salir mal. Ninguna requiere un modelo más inteligente. Todas requieren que alguien escriba la comprobación.

El orden importa. Primero el presupuesto de pasos, porque limita el radio de daño de todo lo demás. Segundo la validación de esquema, porque detiene las llamadas defectuosas antes de que lleguen a una base de datos. Tercero la idempotencia, porque los reintentos son inevitables en cuanto tienes una red.

Una barrera solo es útil si el agente puede actuar sobre ella. Un presupuesto de pasos que detiene la ejecución en silencio no enseña nada al operador. Un presupuesto de pasos que devuelve una razón estructurada, incluida la última llamada a herramienta y el último error, convierte una ejecución muerta en un informe de bug.

## Dónde se rompen las barreras

Las barreras fallan de dos maneras. O son demasiado laxas, y el agente las rodea, o son demasiado estrictas, y el agente abandona tareas que podría haber terminado.

Demasiado laxas es un presupuesto de cien pasos cuando la tarea necesita cinco. El agente da noventa y cinco vueltas antes de que el techo lo detenga. Demasiado estrictas es un esquema que rechaza un campo opcional válido, de modo que el agente no puede completar una tarea que antes funcionaba.

El movimiento de calibración es fijar el límite a partir de datos observados y luego apretarlo. Toma la ejecución exitosa más larga de tu conjunto de evaluación, añade un margen y observa qué atrapa el techo. Si no atrapa nada durante una semana, apriétalo. Si atrapa ejecuciones que estaban a punto de tener éxito, aflójalo. El número debe moverse.

El fallo más difícil es el atajo que se convierte en el sistema. Christopher Meiklejohn lo describe en un artículo sobre el desarrollo de agentes: un apaño introducido para que una demo funcionara, como un reintento codificado a mano o una validación omitida, acaba soportando el tráfico de producción porque nadie lo quitó ([The Shortcut Became the System](https://christophermeiklejohn.com/ai/agents/reliability/development/games/2026/09/14/the-shortcut-became-the-system.html)). El atajo es invisible hasta que se rompe, y cuando se rompe se lleva el sistema consigo.

La defensa es registrar cada desviación de la ruta prevista. Si el agente se saltó una validación, regístralo. Si un reintento tuvo éxito al tercer intento, regístralo. Revisa el registro cada semana. Los atajos que encuentras son los que puedes eliminar.

Un registro de desviaciones solo es útil si es corto. Si cada ejecución produce cincuenta desviaciones, nadie lo lee. Recorta el registro hasta que quepa en una pantalla y trata un registro que crece como señal de que una barrera es demasiado laxa.

## Qué hacer al respecto

Si ejecutas agentes en producción, aquí tienes una secuencia con la que puedes empezar esta semana.

1. Añade un presupuesto estricto de pasos a cada ejecución de agente. Elige un número basado en la ejecución exitosa más larga que hayas visto y luego divídelo por la mitad. Observa qué se rompe.
2. Pon un esquema estricto delante de cada llamada a herramienta. Rechaza los argumentos mal formados con un error estructurado que nombre el campo ausente.
3. Haz idempotente toda escritura. Añade una clave de idempotencia a pagos, correos e inserciones en base de datos. Prueba un reintento a mano.
4. Divide los errores de herramienta en reintentables y terminales. Devuelve una señal clara para que el agente se detenga ante errores de permisos y reintente ante tiempos de espera.
5. Construye un conjunto de evaluación de veinte tareas y ejecútalo cincuenta veces. Registra la tasa de finalización, el número de pasos y el coste. Compáralo con la semana pasada.
6. Registra cada desviación y revisa el registro el viernes. Elimina un atajo por semana hasta que el registro sea aburrido.

Nada de esto es emocionante. Todo ello es lo que separa a un agente que queda bien en una demo de un agente que funciona un martes cualquiera.

El paso uno es el que hay que hacer primero, y es el que da resultados más rápido. La mayoría de los equipos encuentran un bucle el primer día de ejecutar con un presupuesto ajustado, porque los bucles siempre estuvieron ahí y nada los detenía.

## Qué sigue sin estar claro

La investigación sobre la fiabilidad de agentes es joven. El artículo y el rastreador nos dan formas de medir, pero aún no una teoría asentada sobre qué barreras importan más para qué tareas. No sé si un presupuesto de diez o de veinte pasos es mejor para un flujo de trabajo concreto sin ejecutarlo.

La otra pregunta abierta es cuánto de esto debería vivir en el modelo y cuánto en el arnés. Un modelo que se detuviera de forma fiable cuando una tarea está terminada eliminaría la necesidad de un presupuesto de pasos. Hasta entonces, el arnés carga con el peso.

Lo que está claro es que la fiabilidad es un problema de ingeniería, no un problema de modelo. Los equipos que lo tratan así despliegan agentes que siguen en pie. Los equipos que esperan a un modelo más inteligente siguen despertando a alguien a las 2 de la madrugada.

## La conclusión

Los agentes de IA fallan en producción por bucles, llamadas a herramientas mal formadas y condiciones de parada ausentes, y eso es corregible con barreras baratas. Un presupuesto estricto de pasos, la validación de esquema, las escrituras idempotentes y una señal clara de error reintentable frente a terminal cubren la mayor parte del terreno. Los equipos que miden la fiabilidad en ejecuciones repetidas, en lugar de en una sola demo, son aquellos cuyos agentes sobreviven al contacto con el tráfico real. Si ejecutas agentes hoy, añade un presupuesto de pasos esta semana y empieza a registrar desviaciones. El atajo que encuentres es el que habría roto el mes que viene.
