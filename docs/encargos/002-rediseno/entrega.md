# 002 · Entrega

28-11-2026 · en `main` (ab9a974) · vuelta atrás: etiqueta `antes-002`

## Qué hace ahora
La web entera tiene el aspecto de la prueba que aprobaste. Fondo blanco roto, letra fina y los puntitos detrás. La portada cuenta de 0 a 100 la primera vez, forma el logo con puntos y al bajar enseña qué es Trastea Labs, las cuatro aplicaciones y lo que hay detrás. El catálogo, las páginas de cada aplicación, «Sobre mí», «El proyecto», «Privacidad» y el 404 van con el mismo aspecto. El símbolo en 3D ya no está.

## Cómo verlo
1. Abre https://trastealabs.com en el ordenador y en el móvil (se publica sola con el push).
2. Para repetir el contador, cierra la pestaña y vuelve a entrar. Solo sale una vez por visita.

Capturas: `captura-portada-escritorio.jpg`, `captura-portada-movil.jpg` y `captura-tiempo-movil.jpg`, en esta carpeta.

## Comprobado
- `check`: `check: bien` (17 tests, también en `main` tras fusionar).
- En el navegador, sobre la web compilada, a 375 y 1440. Portada entera (contador, logo, bajada, aplicaciones, pie), todas las páginas interiores y el 404, sin errores de consola ni nada que se salga de lado. Menú con teclado y Escape. Con «reducir movimiento» y sin JavaScript sale el logo de verdad, sin contador y con todo a la vista. Lighthouse en móvil simulado da 100 en rendimiento, accesibilidad, buenas prácticas y SEO, en la portada y en la página de Tiempo.
- Revisión: encontró un fallo que bloqueaba y está arreglado. Al pulsar «Parar el movimiento» el logo de puntos se quedaba clavado detrás del texto. Ahora al parar vuelve el logo de verdad y los puntos se quedan quietos de fondo. También arreglados la portada parada si la letra tarda en llegar, la pausa durante el contador, que al volver atrás no se respetara la pausa, y los colores de aplicación, que ya no son obligatorios.

## Pendiente
- Del usuario:
  - Leer la «idea» de Finanzas (`src/content/apps/finanzas.md`). Es un borrador mío y habla de avisos de recibos y suscripciones, que no están en su lista de «qué hace».
  - Leer la frase nueva de Privacidad. Dice que el navegador recuerda, solo durante la visita, si ya viste la carga y si paraste el movimiento.
- En el móvil real (el emulador no lo ve): la carga, el logo de puntos y si baja fluido en tu OPPO.
- Para más adelante:
  - Las filas de «Lo que hay detrás» llevan a «El proyecto», donde cada apartado repite la misma frase. Falta escribir algo más de cada uno.
  - Al volver de una aplicación a la portada, la captura vuela a su sitio y vuelve a entrar. Es un detalle de la transición.
  - El botón de parar detiene lo que se mueve solo (puntos, menú, la raya de «Sigue bajando»). Las entradas al bajar siguen. Si quieres que lo pare todo, se cambia.
  - `frase` de cada aplicación ya solo se usa como descripción para buscadores.

## Decisiones tomadas por el camino
- El logo de la cabecera se esconde al bajar, para que no pise lo que se lee.
- Añadí el botón «Parar el movimiento» (pie y menú). Los puntos se mueven sin parar y la norma de accesibilidad pide poder detener lo que dura más de cinco segundos.
- Sin JavaScript o con movimiento reducido, la portada enseña el logo apilado del kit, sin retocar.
- Los bloques 2 y 3 fueron en un solo commit porque la carga y la portada comparten el lienzo.
- Impeccable marcó los números «01 / 04» y las etiquetas en mayúsculas como tópicos. Son de la prueba aprobada y se quedan.
- La política de seguridad de Cloudflare no se puede probar en local. La web no usa nada que antes no pasara.

## Quién hizo qué
| Bloque | Quién | Modelo |
|---|---|---|
| 1. Base nueva y fuera el 3D | construcción | Fable |
| 2. Puntos y carga | construcción | Fable |
| 3. Portada | construcción | Fable |
| 4. Cabecera, menú y pie | construcción | Fable |
| 5. Página de aplicación y catálogo | construcción | Fable |
| 6. Resto de páginas | rutinario | Sonnet |
| Revisión | revisor | Opus |

Reparto por modelo (de `consumo.py`, dos días, incluye el encargo 001): Opus 58 %, Fable 32 %, subagentes Opus 5 % y Sonnet 4 % · Uso semanal: 69 % (Fable 83 %) → 71 % (Fable 88 %)

## Para la casa
- El revisor cazó lo del botón de pausa porque se le preguntó en concreto por él. Una pieza de accesibilidad añadida por el camino merece su propia prueba antes de la revisión.
- Las capturas del panel del navegador no fueron fiables con animaciones. Sirvió un guion propio de capturas por pasos (esperar, bajar, pulsar, foto).
