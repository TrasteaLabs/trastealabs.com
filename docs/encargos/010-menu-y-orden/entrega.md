# 010 · Entrega

30-11-2026 · en `main` (6bf8a8b) · vuelta atrás: etiqueta `antes-010`

## Qué hace ahora
El menú tiene cuatro entradas, numeradas del 01 al 04: Aplicaciones, Cómo se hacen, Blog y Sobre mí. «Lo que hay detrás» se llama «Cómo se hacen» en todo lo que se ve (menú, pie, su índice, cada pieza, el rótulo de la portada, la hoja del esquema de Becario y la línea de tiempo del blog). «Sobre mí» lleva «El proyecto» como segunda mitad, con un solo bloque de contacto al final, y la dirección vieja `/proyecto/` salta allí. La portada no se ha tocado, salvo el rótulo que sale del nombre.

## Cómo verlo
1. Abrir https://trastealabs.com en el móvil y pulsar «Menú».
2. Leer https://trastealabs.com/sobre-mi/ de arriba abajo. «El proyecto» empieza tras «Lo que hago fuera de esto».
3. https://trastealabs.com/proyecto/ lleva a esa segunda mitad.

Capturas: `menu-320.jpg`, `sobre-mi-proyecto-375.jpg` y `sobre-mi-proyecto-1280.jpg`, en esta carpeta.

## Comprobado
- `check`: «check: bien», en la rama y otra vez en `main` tras fusionar.
- En el navegador, sobre la compilada: el menú abierto a 320 y a 1280 (cuatro entradas en una línea, la actual marcada, equilibrado en vertical), el pie con las mismas cuatro, `/sobre-mi/` a 375 y 1280 sin nada que se salga de lado, `/detras/` y una pieza con el rótulo nuevo. Con teclado, el menú se abre con Intro, se recorre con Tab y se cierra con Escape. Sin errores de consola ni de red.
- Publicada: `curl -I https://trastealabs.com/proyecto/` (y sin barra) devuelve 301 a `/sobre-mi/#proyecto`.
- Tests nuevos: `menu.test.mjs` (cuatro entradas en su orden en menú y pie, la actual marcada, el nombre viejo en ninguna página ni en el RSS, con prueba de lo que caza la expresión) y `sobre-mi.test.mjs` (redirección, mapa del sitio, ancla, un h1, apartados en h3, un solo contacto). Los textos aprobados de `retoques.test.mjs` se miran ahora en `/sobre-mi/`.
- Revisión: lista para entregar. Arreglado: el README seguía hablando de la página del proyecto, y la expresión del nombre viejo no cazaba el uso en minúscula de la línea de tiempo ni miraba el RSS.

## Pendiente
- Del usuario: leer `/sobre-mi/` entera para ver si el paso de una parte a otra suena bien, y abrir el menú en el móvil. Decidir si el rótulo «Lo demás que hay detrás», al pie de cada pieza de «Cómo se hacen», se queda (era un juego con el nombre viejo) o pasa a algo como «Las otras».
- En el móvil real: el menú en el OPPO.
- Para más adelante: el README sigue diciendo que la portada lleva el símbolo en 3D, que se quitó en el rediseño.

## Decisiones tomadas por el camino
- El tope de letra del menú en el móvil pasa de `13.5cqi - 7px` a `15cqi - 7px`. «Cómo se hacen» mide unas 6,4 veces la letra; a 320 px sale a 35,6 px y sobran unos 10 px.
- Los apartados del proyecto bajan a h3 pero se ven igual que los h2 (`.prosa h3` comparte estilo). La segunda parte abre con rótulo y titular del tamaño del h1, sin el hueco de la cabecera fija (`.texto-cabeza--parte`).
- El enlace a `/detras/` va en «el método» de «De dónde viene la inspiración», sin frase nueva. El texto que se lee no cambia.
- La descripción de `/sobre-mi/` junta las dos partes en dos frases.
- La redirección va en `public/_redirects` (301, con y sin barra final), que Cloudflare aplica al servir los ficheros.

## Quién hizo qué
| Bloque | Quién | Modelo |
|---|---|---|
| 1 Menú y nombre | construcción | Opus |
| 2 Sobre mí con el proyecto | construcción | Opus |
| 3 Documentos al día | rutinario | Sonnet |
| Revisión | revisor | Opus |

Reparto por modelo (de `consumo.py`, dos días del proyecto): Opus 85 %, sub-Opus 7 %, Fable 5 %, sub-Sonnet 2 % · Uso semanal: 36 % → 36 %
