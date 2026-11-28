# Entrega 006 · Retoques

Rama `encargo-006`, fusionada en `main`. Vuelta atrás: etiqueta `antes-006`.

## Qué se ha hecho

1. **Pista de que hay más abajo.** La de la portada («Sigue bajando», o «Desliza» en pantallas táctiles, con una raya fina que crece y se recoge despacio) va ahora al pie de la cabecera de las cuatro páginas de «detrás» y de las cuatro de aplicación (`src/components/Pista.astro`). La cabecera de «detrás» llena la primera pantalla. La pista vive en el relleno de abajo de la cabecera, así que no pisa texto ni botones, y se funde en cuanto se baja. Sin movimiento la raya se queda quieta. En una pantalla muy baja no sale. Las demás páginas no la llevan porque su contenido ya asoma en la primera pantalla.
2. **Cristal.** Fuera los cuatro pasos de debajo de las láminas, y con ellos el resaltado al pasar el ratón. Hablaban de cómo se aplica el manual (el fichero de cada aplicación, el orden de lectura, la guía y las pruebas), no de lo que enseñan las láminas, y dichos así eran técnicos. Lo que valía (la guía que se puede tocar y que cada aplicación se comprueba antes de salir) pasa a «qué hace». El pie de la Fig. 01 cambia para no repetir una frase de la historia. Fuera la coletilla de la tele.
3. **«Qué hace y qué no»** reescrito en las cuatro páginas, más llano y sin jerga, sin repetir lo que ya dicen la idea, la historia o los pasos. Además se suavizan algunas palabras sueltas (ver abajo).
4. **Becario.** Ya no dice que solo sirve para mí. «En qué punto está» cuenta que hoy está hecho a mi medida y lo que se quiere hacer al publicarlo.
5. **Investigación.** Acabada la entrada, el embudo fluye sin parar. Salen puntos por la izquierda cada segundo y medio más o menos, la mitad se quedan en las referencias y se apagan, algunos se quedan huecos en «qué me llevo» y el resto pasa por la prueba y avanza despacio por la fila del plan hasta apagarse. Mientras fluye, los puntos del dibujo quedan de fondo. Lo dibuja un script pequeño sobre el mismo SVG, solo con el esquema en pantalla, la pestaña a la vista y movimiento. Sin movimiento o en pausa se ve el dibujo quieto de siempre.

## Textos cambiados

Becario
- Qué hace: «Becario me deja convertir una idea en una aplicación de verdad ocupándome solo de lo que quiero y de cómo me gusta. Se encarga de que lo que construye funcione antes de dármelo, y si algo no me convence lo puedo deshacer entero y volver a como estaba. Y lo que aprende en un proyecto lo aprovecha en el siguiente.»
- Qué no: «No decide por mí qué tiene que hacer una aplicación ni cómo tiene que verse, porque eso lo pongo yo. Tampoco toca nada privado, como mis datos de casa. Y hoy funciona con los modelos de Anthropic, aunque se puede adaptar a cualquier otro.»
- En qué punto está: «Lo uso en todos mis proyectos, también en esta web, y de momento no es público. Hoy está hecho a mi medida, pero la idea, cuando lo publique, es que se adapte a cualquier persona. El primer paso será una entrevista para conocer cómo lo vas a usar. A partir de ahí se irá adaptando a ti, porque aprende de cómo lo usas y de lo que necesitas, de los errores que salen en tus proyectos y de cómo van cambiando las recomendaciones de Anthropic, igual que hace hoy conmigo.»
- Historia: «Becario es un plugin para Claude Code» → «Becario funciona dentro de Claude Code»; «qué librería usar» → «cómo programarla».
- Paso 5: «en un emulador» → «en un móvil simulado».

Cristal
- Qué hace: «Cristal fija lo que comparten todas mis aplicaciones, como la letra o la forma de hablarte, para que se reconozcan como de la misma casa. Pide que, cuando algo falla, la aplicación te diga por qué y qué puedes hacer, sin sustos, y que mientras algo tarda te enseñe el hueco de lo que va a llegar en vez de una pantalla en blanco. Cada aplicación se comprueba antes de salir, y hay una guía con ejemplos que se pueden tocar para ver cómo queda cada pieza.»
- Qué no: «No obliga a que todas se vean iguales, y cada una se guarda algo solo suyo, como la temperatura de Tiempo, que al abrirlo sale de la que viste la última vez y llega hasta la de ahora. Tampoco trae piezas hechas para copiar de una aplicación a otra, así que cada una lo lleva a su manera. Y no cambia sin mí, porque lo que es cuestión de gusto lo decido yo.»
- Pie de la Fig. 01: «La misma pantalla por la mañana y por la noche. Lo que cambia es la luz de detrás, con un fundido.»

Consumo
- Qué hace: «Me ayuda a repartir el uso de la semana entre proyectos sin llevarme sustos. De un vistazo sé cuánto se está llevando lo que tengo entre manos, cuánto me queda y cuándo se renueva, y si los datos se han quedado viejos me lo dice. Así decido a tiempo si sigo o si dejo algo para otro día.»
- Qué no: «No habla de dinero, porque pago una cuota fija y lo que se acaba es el uso de la semana. No enseña nada de lo que hablo con la inteligencia artificial, solo cifras. Y no guarda lo de semanas pasadas, así que no sirve para comparar un mes con otro.»
- Paso 1: «Cada minuto, y cada vez que la inteligencia artificial termina de contestar, un pequeño programa lee el historial de trabajo del ordenador, sin cambiar nada.»
- Paso 2: «Junta todo lo que pertenece al mismo trabajo, también lo que se ha encargado a otras sesiones, y cuenta cada respuesta una sola vez.»
- Paso 3: «Pesa cada modelo según lo que cuesta y lo compara con el límite de la semana.»
- Historia: «lanzar un script a mano y leer texto» → «lanzar a mano un pequeño programa y leer una lista de cifras».

Investigación
- Qué hace: «Me ahorra tropiezos, porque cuando empiezo a construir ya sé qué funciona y lo que cuesta. Lo que se puede medir se mide en vez de suponerlo, como lo que pesa una web o lo que tarda en abrirse en un móvil lento.»
- Qué no: «No copia el trabajo de nadie. De otras webs y aplicaciones aprendo cómo están hechas, pero sus imágenes y su código se quedan donde están. Tampoco sustituye a probar en un móvil de verdad, porque simular un móvil lento en el ordenador no es lo mismo. Y las notas de cada investigación las guardo para mí y las voy contando aquí poco a poco.»
- Paso 4: «en un fichero suelto que se puede tirar» → «en una maqueta suelta que luego se tira».
- Historia: «en repos de GitHub» → «en proyectos publicados en GitHub».

Nuevo: «Sigue bajando» (y «Desliza» en táctil), que ya estaba en la portada.

## Capturas
En esta carpeta: `pista-cristal-360.jpg`, `pista-cristal-375.jpg`, `pista-cristal-412.jpg`, `pista-becario-1440.jpg`, `pista-tiempo-1440.jpg`, `cristal-laminas-1440.jpg`, `cristal-que-hace-375.jpg`, `investigacion-flujo-375.jpg` y `investigacion-flujo-1440.jpg`.

## Comprobado
- `check` en verde (47 tests, 4 nuevos en `tests/retoques-006.test.mjs`).
- Con Chrome sin ventana sobre la compilada, a 360, 375, 412 y 1440 px. La pista se ve al pie y no toca nada, se va al bajar 120 px y con «reducir movimiento» la raya no se mueve. El embudo fluye (unos siete puntos a la vez), se para y se vacía con «Parar el movimiento», vuelve al reanudar, se para fuera de pantalla y con «reducir movimiento» no arranca. Sin errores de consola.
- Lighthouse en móvil simulado: 100 en todo en Investigación, Cristal y Tiempo. CLS 0.

## Sin comprobar o flojo
- En un móvil de verdad. Lo que más conviene mirar en el OPPO es el embudo, por si calienta o da tirones.
- En el móvil, la cabecera de las páginas de aplicación es más alta que la pantalla. La tarjeta se corta abajo y la pista queda justo debajo, fuera de la primera pantalla. Ponerla encima habría tapado la tarjeta, que se pulsa.
- La suavidad del flujo la he juzgado por posiciones medidas y capturas sueltas, no viéndolo entero.
