# 012 · Entrega

22-12-2026 · en `main` (6ef2edb) · vuelta atrás: etiqueta `antes-012`

## Qué hace ahora
La web entera está también en inglés, en `/en/`. Quien entra en trastealabs.com con el navegador en español (o catalán, gallego, euskera o asturiano) ve la de siempre, y los demás la inglesa. Hay un «EN» o «ES» junto al menú, en el menú y en el pie, y la web recuerda lo que se elige. Si alguien llega por un enlace a una página que no está en su idioma, le sale una línea pequeña que ofrece la otra.

Desde ahora, si se cambia un texto español y no se repasa su inglés, el `check` falla y dice cuál.

## Cómo verlo
1. Abre https://trastealabs.com y pulsa «EN».

Capturas: `tiempo-en-ingles.jpg` y `movil.jpg`, en esta carpeta.

## Comprobado
- `check`: bien, 97 tests, 0 fallos.
- En el navegador, con el Worker en local: portada en inglés, español y francés, cambio con el botón, recarga y vuelta, sin bucles. Las 16 páginas inglesas a 360, 768 y 1440 px, sin desbordes ni errores de consola. Menú, visor, dibujos, movimiento parado, sin JavaScript y los dos 404.
- El español de antes y el de después, comparados. Solo cambia lo previsto.
- El inglés, leído por un ayudante que no vio el español y cotejado por otro contra él. Unos 50 retoques.
- Revisión: lista, sin bloqueantes. Arreglado lo menor (elegir idioma abriendo otra pestaña con el botón central, un freno por si un navegador raro saltara sin parar, Privacidad dice también lo del aviso, el aviso con el móvil tumbado y tres tests más).
- Ya publicada: la portada da 302 a `/en/` en inglés y 200 en español o sin idioma, y el mapa del sitio lleva las 30 páginas.

## Pendiente
- Del usuario: si quiere, leer la web en inglés y decir qué no le suena a él.
- En el móvil real: no se ha mirado.
- No se pasó la auditoría de Impeccable, porque no cambia el diseño.
- Para más adelante: «Abrir en pestaña nueva» desde el menú del ratón sobre «EN» o «ES» no cuenta como elección. En la portada puede devolver al idioma elegido antes.
- Para más adelante: las imágenes de compartir llevan el lema pintado y nada avisa si se quedan viejas.

## Decisiones tomadas por el camino
- Las políticas de privacidad de las aplicaciones y el plan de ejemplo de Becario siguen en español, y los enlaces lo dicen.
- En un 404, el cambio de idioma lleva a la portada del otro.
- Cerrar el aviso se recuerda solo en esa pestaña. Seguir su enlace no cuenta como elegir idioma.
- Las direcciones que no existen también pasan por el Worker y cuentan para su tope diario.
- «Research» dice doce letras candidatas y el blog nueve parejas, igual que en español. No se ha tocado.

## Quién hizo qué
| Bloque | Quién | Modelo |
|---|---|---|
| 1 a 7 | construcción (el 2 y el 7, rutinarios, también, porque dependían de lo recién escrito) | Opus |
| Dos lecturas del inglés | ayudantes | Opus |
| Revisión | revisor | Opus |

Reparto por modelo (de `consumo.py`): Opus 100 % (74 % la construcción, 26 % los ayudantes) · Uso semanal: 23 % → 25 %

## Para la casa
- Los bloques 1 a 6 fueron en un solo commit, porque se cruzaban en los mismos ficheros. Un apagón habría costado más que un bloque.
- Con un Gradle y un emulador de otra sesión abiertos quedaban 158 MB de memoria, y a la vez hubo errores `UNKNOWN` al escribir ficheros (la compilación y `wrangler`). Al repetir salieron bien.
