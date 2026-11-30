# 009 · Entrega

30-11-2026 · en `main` (5a128a5) · vuelta atrás: etiqueta `antes-009`

Alcance aprobado por Álvaro el 30-11-2026: solo Tiempo. Cuaderno queda aparcado, con su bloque, su ficha y la frase del blog.

## Qué hace ahora
Las capturas de Tiempo en la web son de la 1.1.0 de hoy. Son las mismas ocho pantallas, con los mismos nombres de fichero: principal, el día, widgets, ajustes y los cuatro «Ambientes». Siguen siendo de la demo con datos inventados, en Madrid. El pantallazo del catálogo para Reddit está repetido con ellas, y «Antes de publicar» del post ya dice que Tiempo está hecho y Cuaderno aparcado.

## Cómo verlo
1. Abrir https://trastealabs.com/apps/tiempo/ y tocar cada captura para abrirla en grande.
2. El pantallazo está en `Estudio/reddit/pantallazo-aplicaciones.png`. Va de la cabecera a Finanzas, igual que el anterior.

Capturas: `capturas-tiempo.png` y `web-tiempo.png` (en esta carpeta).

## Comprobado
- `check`: «check: bien». Estudio: «check: bien».
- En el emulador propio (AVD `Capturas009`, ya borrado), con la variante dev compilada desde una copia aparte en `C:/Users/alvar/wa-009`. Cada captura la miré antes de guardarla: sin Córdoba, sin notificaciones y sin «dev», con el reloj y la batería fijos.
- En la web compilada, con `mirar.mjs` a 1280 y 390, en claro y oscuro: `/apps/tiempo/` y `/apps/`. Ni errores de consola, ni peticiones fallidas, ni nada que se salga de lado. Después del push, comprobé en trastealabs.com que se sirven la captura y el texto nuevos.
- Revisión: LISTO, sin bloqueantes. Arreglado lo siguiente:
  - Ajustes anunciaba una versión 1.2.0 inventada, con un arreglo inventado. Ahora enseña Ajustes con la versión «Al día · 1.1.0».
  - ESTADO.md había perdido la nota de que el alcance era solo Tiempo. Ya la recupera.

## Pendiente
- Del usuario. Mirar las capturas y decir si son las pantallas que quiere, y leer los dos `alt` nuevos de `src/content/apps/tiempo.md`:
  - Widgets: «El escritorio de un móvil con dos widgets de Tiempo, el grande con la temperatura, las seis horas siguientes y los próximos días y el pequeño con la temperatura y tres horas, encima de otras aplicaciones.»
  - Ajustes: «Los ajustes de Tiempo, con la notificación de cada mañana, la clave de inteligencia artificial y lo que ha gastado, y la versión al día con la opción de recibir versiones beta.»
  - No hay `pie` ni frases nuevas.
- En el móvil real: nada.
- Para más adelante:
  - Cuaderno, cuando Álvaro lo retome y su 016 esté en `main`. Faltan sus capturas, la ficha, la frase del blog y otro pantallazo.
  - Los datos de la demo de Tiempo tienen algunas cosas raras. No son de la web, son de `../WeatherApp`:
    - El viernes sale a 39° en noviembre.
    - La ventana del día dice 9,6 mm arriba y 4,5 mm en el resumen.
    - La principal (despejado) y el día (lluvia) son el mismo «hoy».
  - En Ajustes, la tarjeta de la clave pone «Claude · …1234», que es de la demo.

## Decisiones tomadas por el camino
- **Bloques 1 y 3 juntos.** El 3 solo tenía las versiones de 360 y los `alt`. La ficha de Cuaderno y el blog quedaban fuera.
- **El widget grande cambió de cara.** En este emulador, el grande de 4×2 tiene alto suficiente para la versión con próximos días, así que eso es lo que se ve. Por eso cambié el `alt`. Para que naciera de 4 columnas, puse la densidad a 540 mientras lo colocaba y después la devolví a la normal.
- **Ajustes, por arriba.** Con Ajustes ordenado de nuevo, el registro de actualizaciones ya no está arriba. Se enseñan el parte de la mañana, la clave y la versión.
- **Hora real del emulador fija** (12:00, y la de cada ambiente), en vez de la opción `clock` de la demo. Esa opción añade «hora de allí» a la fecha.
- La captura del pantallazo de Reddit va hecha con `playwright-core` de `Estudio/tools/despiece`, con Chrome sin ventana y «reducir movimiento». Está recortada a 3300 px como la anterior, sin el pie.

## Quién hizo qué
| Bloque | Quién | Modelo |
|---|---|---|
| 1 Capturas de Tiempo | construcción | Opus |
| 3 Capturas en la web | construcción | Opus |
| 4 Pantallazo y post | construcción | Opus |
| Revisión | revisor | Opus |

Reparto por modelo (de `consumo.py`, dos últimos días del proyecto): opus 95 %, sub-opus 5 % · Uso semanal: 27 % → 29 %

## Para la casa
- En el Pixel Launcher del emulador (Android 16, 480 dpi), arrastrar el tirador para redimensionar un widget por `adb` no funcionó, ni con `swipe`, ni con `motionevent`, ni con `draganddrop`. A 540 dpi el mismo `swipe` sí funcionó. Para que un widget nazca de 4 columnas, lo más rápido es subir la densidad (`wm density 540`) antes de añadirlo.
- `persist.sys.locale` y la hora necesitan `adb root` en las imágenes `google_apis`. Tras reiniciar, la zona horaria vuelve a GMT: hay que usar `cmd alarm set-timezone`.
