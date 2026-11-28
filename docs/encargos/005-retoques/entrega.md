# Entrega 005 · Retoques tras mirar la web en el móvil

Rama `encargo-005`, fusionada en `main`. Vuelta atrás: etiqueta `antes-005`.

## Qué se ha hecho

1. **Nombres partidos y tarjetas vacías.** El fallo que se veía («Cuadern / o», «Personal / OS» con la tarjeta gris al lado) estaba en el catálogo `/apps/` en el móvil. La portada en el móvil ya ponía la tarjeta debajo, a todo el ancho. Ahora:
   - Ningún nombre se parte por dentro de la palabra. El tamaño se mide contra su columna (`--t-nombre-cabe`, unidades de contenedor) y se ha quitado `overflow-wrap: anywhere` de los nombres. Comprobado de 320 a 1280 px en portada, catálogo, páginas de aplicación y `/detras/`.
   - En el catálogo en el móvil, una aplicación sin capturas no pinta la tarjeta. El nombre se queda con todo el ancho. Tiempo sigue con su miniatura.
   - En la portada en el móvil se queda la tarjeta debajo, a todo el ancho, con el nombre y «captura en camino», igual que la de Tiempo lleva sus capturas.
   - En la página de una aplicación sin capturas, en el móvil, la tarjeta ya no ocupa media pantalla. Se queda apaisada.
2. **Escala de letra.** Cuatro tamaños en `global.css`, usados igual en todas las páginas. Fuera el primer párrafo más grande en «Su historia» y en «Sobre mí», y lo que había de 15, 17 y 21,6 px suelto.
3. **«Qué hace y qué no»** en Becario, Cristal, Consumo e Investigación. Un bloque con dos párrafos, uno de lo que hace y otro de lo que no, con las mismas frases unidas. Campos nuevos `queHace` y `queNoHace` en la colección. Las páginas de aplicación siguen con sus listas.
4. **«Lo que hay detrás» con apartado propio.** Página `/detras/` con la frase aprobada de la portada (la primera mitad de titular, la segunda de entrada) y las cuatro filas. Entrada en el menú y en el pie entre «Aplicaciones» y «Blog». El nombre (ya confirmado) está solo en `src/lib/sitio.ts`. En el móvil el menú se ajusta para que cada sección quepa en una línea. Las filas de la portada y de `/detras/` son ahora un mismo componente.
5. **Texto dictado** en `/proyecto/`: «…en un producto final.»

Además, en commit aparte, los textos aprobados de «Sobre mí» (titular) y «El proyecto» («Es gratis y sin anuncios», «En español», «De dónde viene la inspiración»), con su descripción. El canal RSS decía «en castellano» y ahora dice «en español». Se queda como estaba «Yo no he inventado nada» en la historia de Investigación, que es otro uso.

Y en otro commit, el **«Cómo funciona» de Cristal rehecho** en seis láminas (ver abajo).

## Escala de letra

| Variable | Tamaño | Para qué |
|---|---|---|
| `--t-entrada` | 20,8 px en el móvil · 30,4 px a 1440 | El párrafo grande de la cabecera, y solo ahí |
| `--t-lectura` | 18 px | Todo lo que se lee de seguido |
| `--t-secundario` | 16 px | La frase de una fila, notas, avisos y pies de figura |
| `--t-etiqueta` | 11 px | La mono en mayúsculas |

Antes y después, medido con `getComputedStyle` (1440 / 375 px):

| Dónde | Antes | Después |
|---|---|---|
| Historia de aplicación y de «detrás», primer párrafo | 21,6 / 17,7 | 18 / 18 |
| Historia, resto de párrafos | 18 / 18 | 18 / 18 |
| Sobre mí, primer párrafo | 21,6 / 17,7 | 18 / 18 |
| Prosa de sobre mí, proyecto, privacidad y blog | 18 / 18 | 18 / 18 |
| Qué hace y qué no hace (listas) | 17 / 17 | 18 / 18 |
| En qué punto está | 21,6 / 17,7 | 18 / 18 |
| Su código («El código está abierto…») | 17 / 17 | 18 / 18 |
| Ambientes (frase de entrada) | 21,6 / 17,7 | 18 / 18 |
| Lema en la portada | 19,2 / 16 | 18 / 18 |
| Frase de las filas (portada, otras, blog, proyecto) | 17,2 / 15,2 | 16 / 16 |
| Texto de la tarjeta del catálogo | 16 / 16 | 16 / 16 |
| Aviso «Todavía no se puede descargar» | 15 / 15 | 16 / 16 |
| Frase de la primera pantalla de la portada y del pie | 15 / 15 | 16 / 16 |
| Pies de figura del blog | 15 / 15 | 16 / 16 |
| Entrada de cabecera (catálogo, blog, proyecto, idea de cada página, 404) | 30,4 / 20,8 | 30,4 / 20,8 |
| Frase de «Lo que hay detrás» en `/proyecto/` | 30,4 / 20,8 | 18 / 18 |

Se quedan fuera, a propósito, los titulares, los nombres grandes, el texto grande de la portada, el lema del catálogo (hace de subtítulo) y las letras de dentro de los dibujos.

## Cristal, en seis láminas

Sacadas del manual de Cristal 1.6. Fig. 01 La escena, 02 El material (la única con cristal de verdad, con versión opaca si se pide reducir transparencia), 03 El contraste, 04 Una pantalla entra (eje X, 30 dp, curva 0,2 · 0 · 0 · 1, 400 ms), 05 Al pulsar (un botón de verdad que se hunde a 0,97 en 160 ms) y 06 La hoja (500 ms, sin rebote, velo al 35 %). Las de movimiento se mueven una vez al verse y tienen «Repetir». Sin movimiento se ve el estado final. Debajo siguen los cuatro pasos aprobados.

La pantalla entra de lado y no desde abajo, porque el manual prohíbe las pantallas que suben desde abajo. Lo que sube desde abajo es la hoja.

Frases nuevas para repasar:
- Fig. 02: «El cristal, con su desenfoque, va solo en lo que está fijo. Lo que se mueve, como una hoja, va opaco.»
- Fig. 04: «Una pantalla nueva entra de lado, con un fundido, y al volver hace el camino al revés. Nunca sube desde abajo.»
- Fig. 05: «En la web, lo que se pulsa se hunde un poco, sin seguir al dedo. La raya marca su tamaño de siempre.»
- Fig. 06: «La hoja sí sube desde abajo, en medio segundo y sin rebote, y vela un poco lo que queda detrás.»
- Las de las figuras 01 y 03 son frases ya aprobadas (de la historia y de «qué hace»).
- Rótulos y anotaciones: «Fig. 01 · La escena» y siguientes, «fundido», «medido aquí», «4,5:1 como mínimo», «eje X · 30 dp», «Escala 0,97 · 160 ms», «velo al 35 %», «500 ms · sin rebote», y los botones «Pulsar» y «Repetir».

## Capturas
En esta carpeta: `portada-movil-cuaderno.jpg`, `portada-movil-personalos.jpg`, `catalogo-movil.jpg`, `menu-movil.jpg`, `detras-becario-que-hace.jpg`, `cristal-escritorio.jpg` y `cristal-movil.jpg`.

## Sin comprobar
- En un móvil de verdad. Lo he mirado en el navegador integrado a 360, 375, 400 y 412 px.
- El movimiento de las láminas de Cristal, en el navegador integrado se ve a saltos. Medido con JavaScript, llegan a su estado final.

`check` en verde (43 tests).
