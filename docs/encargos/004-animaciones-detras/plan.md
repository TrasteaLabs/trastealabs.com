# 004 · Animaciones de «cómo funciona» en «Lo que hay detrás» y en la entrada del blog

Pedido: 28-11-2026 · Vuelta atrás: etiqueta `antes-004` · Rama: `encargo-004`

## Qué se quiere y por qué
Las cuatro páginas de «Lo que hay detrás» y la entrada «Cómo se ha hecho esta web» son casi todo texto. Los textos están bien, pero Álvaro quiere que se vean vivas, en línea con el resto de la web: un esquema de «cómo funciona» animado en cada una, en vez de tanto texto.

## Qué no entra
- Reescribir los textos aprobados. Los pasos de «Cómo funciona» pasan a ser los pies del esquema, con sus mismas frases.
- La portada, el catálogo, las páginas de aplicación y el visor de capturas.
- Librerías, vídeos, lottie o nada servido desde fuera. Capturas del panel real de Consumo.

## El patrón (común a todos)
- Un componente por esquema en `src/components/esquemas/`, con HTML y SVG en línea y los tokens de `global.css`. Un solo script, `src/scripts/esquemas.ts`.
- Cada esquema es una `figure` con un nombre accesible que cuenta lo mismo que el dibujo. Debajo, los pasos de siempre como pies. Cada pie es un `<button>`; al pasar, enfocar o pulsar, se enciende su parte del dibujo (y al revés, al pasar por el dibujo se enciende el pie).
- Arranca al entrar en pantalla (un observador como el de `data-entra`) y se queda en el estado final. Solo con `html.mov` y sin `html.pausa`; si no, se ve el final directamente. Solo `transform`, `opacity` y trazo de SVG. Hueco reservado con `aspect-ratio` o alturas fijas.
- Móvil a 375 px: los esquemas en horizontal pasan a vertical.

## Qué se dibuja
1. **Becario.** El recorrido de un encargo como una línea con seis estaciones (la idea, las preguntas, el plan, «adelante», la construcción, la entrega). Un punto la recorre y cada estación se enciende. Encima, tres tramos que dicen quién está: «Conmigo» en la conversación, «Sola» en la construcción y «Conmigo» en la prueba. Al lado, la hoja de un plan de verdad (el de este 003, público) con sus apartados y su enlace.
2. **Cristal.** Una misma pieza (escena, tarjeta translúcida, cifra y botón en píldora) pintada con el color de Tiempo, Cuaderno y Finanzas, con un selector. Alrededor, rótulos de lo que no cambia (radio 28, píldora, contraste medido) y de lo que sí (el color). PersonalOS no sale, porque aún no sigue Cristal.
3. **Consumo.** La tarjeta dibujada, con cifras inventadas y la etiqueta «Con datos de ejemplo». Las barras de sesiones, de modelos y de límites crecen al entrar. Cada paso enciende la parte de la tarjeta que produce.
4. **Investigación.** El embudo. Muchos puntos sueltos (referencias), menos mirados por dentro, los que me llevo, la prueba suelta en una caja y el plan con los puntos ordenados en una fila. Los puntos de cada etapa vienen volando de la anterior.
5. **La entrada del blog.** Una línea de tiempo de la web con cuatro hitos (primera versión con 3D, rediseño con puntos, capturas ampliables, «Lo que hay detrás» y el blog), cada uno con su dibujo de líneas. Y un antes y después con las dos capturas de portada que ya hay, con dos botones. Se corrige el dato del visor: ya está probado en el móvil.

## Bloques
1. Becario entero como patrón, comprobado en la compilada a 1440 y 375 px, con movimiento, parado y con teclado.
2. Cristal, Consumo, Investigación y la entrada, con ese patrón.
3. Tests: cada página lleva su esquema con texto alternativo y sus pies como botones; nada nuevo pide nada a otro dominio.
4. `ESTADO.md`, `entrega.md` y capturas.

## Cómo se comprueba
- `node tools/check.mjs` en verde, con su código de salida real.
- En la compilada, a 1440 y 375 px: sin desbordes, sin errores de consola, el estado final legible, «Parar el movimiento» deja el final quieto, teclado con foco visible.
- Lighthouse en móvil simulado de una página de «detrás» y de la entrada: no baja de 100 y CLS 0.
