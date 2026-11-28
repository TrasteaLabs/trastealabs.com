# Entrega 007 · Retoques

Rama `encargo-007`, fusionada en `main`. Vuelta atrás: etiqueta `antes-007`.

## Qué se ha hecho

1. **«Qué hace y qué no»** de Becario, Cristal, Consumo e Investigación con los textos de Álvaro, tal cual. Un test nuevo los fija.
2. **Repaso de voz** del resto de esas cuatro páginas, del índice `/detras/` y de la entrada del blog. Cambios, con su antes y su después:
   - Becario, historia: «y lo hice a mi manera, con lo que creo que tiene que hacer» → «y lo hice pensando en lo que creo que tiene que hacer».
   - Becario, historia: «a mi manera de entender estas herramientas» → «a cómo uso estas herramientas».
   - Becario, historia: «Solo entra lo que yo apruebo. Quedarse atrás es muy fácil.» → «Solo entra lo que yo apruebo.»
   - Cristal, historia: «con fecha y con el porqué, de la primera a la vigesimoséptima.» → «con fecha y con el porqué, y ya van veintisiete.»
   - Investigación, paso 3: «Escribo qué me llevo, qué no y qué costaría, con franqueza.» → «Escribo qué me llevo, qué no y qué costaría.»

   Dudosos, sin tocar:
   - Becario, historia: «Por fuera es una conversación y un «adelante». Por dentro lleva mucha investigación.» (algo redonda).
   - Cristal, idea: «que todas mis aplicaciones se sientan de la misma casa sin ser iguales» (parecido al «como de la misma casa»).
   - Investigación, historia: «Lo mío es elegir y juntar.» (remate).
   - Cristal, pie de la Fig. 06: «y vela un poco lo que queda detrás» («vela» es palabra de escrito).
   - Blog, resumen: «desde lo que miré antes de empezar hasta lo que no salió a la primera».
   - Blog: el rótulo «Lo que no se negocia» y el remate «Me la salté en mi propia web y el visor me lo recordó.»
   - El índice `/detras/` solo lleva la frase de la portada y las frases de las filas, que son aprobadas.
3. **Catálogo en el móvil.** Las cuatro filas llevan su tarjeta, del mismo tamaño (136 × 102 px) y en el mismo sitio que la de Tiempo. Las que no tienen capturas llevan el nombre dentro. El nombre de al lado va al mismo tamaño en las cuatro y en una línea: 31,9 px a 360, 34,8 px a 375 y 41,6 px a 412. En el escritorio no cambia nada (80,8 px a 1440).
4. **Fuera la plataforma** de debajo del nombre en el catálogo, en móvil y escritorio. La portada no la llevaba. En la página de cada aplicación se queda.

## Capturas
En esta carpeta: `catalogo-360.jpg`, `catalogo-375.jpg`, `catalogo-412.jpg` (con Tiempo y Cuaderno), `catalogo-360-personalos.jpg`, `catalogo-375-personalos.jpg`, `catalogo-412-personalos.jpg` y `catalogo-1440.jpg`.

## Comprobado
- `check` en verde (49 tests, 2 nuevos en `tests/retoques-007.test.mjs`).
- Con Chrome sin ventana sobre la compilada a 360, 375, 412 y 1440 px. Ningún nombre se parte y no hay desplazamiento de lado.

## Sin comprobar
- En un móvil de verdad.
