# 001 · Entrega

27-11-2026 · en `main` (e801f5f) · vuelta atrás: etiqueta `antes-001`

## Qué hace ahora
La web de Trastea Labs ya existe. Tiene una portada con el símbolo en 3D, que entra girando y sigue al ratón, y debajo las cuatro aplicaciones. Hay un catálogo y una página para cada aplicación con su historia, y la de Tiempo deja descargarla. Las otras tres salen como «en camino». También están «Sobre mí», «El proyecto», «Privacidad» y la página de «no existe». Todo se sirve desde la propia web, sin analíticas ni nada de otros dominios.

## Cómo verlo
1. En esta carpeta, `npm run build` y `npm run preview`, y abrir http://localhost:4322.
2. Publicada, en cuanto Cloudflare esté conectado con los pasos de `docs/publicar.md`.

Capturas: `portada-1440.webp`, `aplicaciones-1440.webp` y `tiempo-movil.webp`, en esta carpeta.

## Comprobado
- `check`: `check: bien` (11 tests en verde).
- En el navegador, contra la versión compilada a 1440 y 390 px:
  - El menú abre, se recorre con el teclado y se cierra con Escape.
  - Las transiciones entre la loseta y la página de cada aplicación funcionan, con nombres únicos en cada página.
  - Tiempo tiene descarga y las otras tres no.
  - Probada también con movimiento reducido, sin WebGL y sin JavaScript.
  - Ninguna página se sale del móvil a 320 ni a 375 px.
- Medida en móvil simulado (Lighthouse):
  - Rendimiento 88–89, accesibilidad 100, buenas prácticas 100 y SEO 100.
  - LCP 0,9 s y CLS 0.
  - La primera vista pesa unos 46 KB comprimidos, y el 3D 138 KB más, que llega después.
- Impeccable `audit`: sin fallos de contraste, accesibilidad ni tamaño táctil. Quité las etiquetas pequeñas sobre los titulares de la portada que marcaba.
- Revisión: lista, sin nada que impidiera fusionar. Arreglado:
  - Si el móvil pierde el 3D (pestaña dormida, poca memoria), vuelve el SVG en vez de quedar un hueco.
  - El titular «Cuatro aplicaciones, una publicada» ya no se rompe al publicar otra o añadir una quinta.
  - Textos de Cuaderno, Finanzas y «El proyecto» corregidos para que digan lo mismo que cada proyecto.
  - La versión de Tiempo ya no va escrita a mano.

## Pendiente
- Del usuario:
  - Conectar Cloudflare con el repo y poner el dominio, con `docs/publicar.md`.
  - Al publicar, mirar que la política de seguridad de `_headers` no bloquea nada (en local no se puede probar).
  - Leer los textos sobre la web y corregir lo que no te suene.
  - Decir si Finanzas apunta hoy los pagos leyendo el aviso del banco. El README dice que sí y su `CLAUDE.md` que está en reserva, así que lo he quitado de la web.
- En el móvil real: abrir la web publicada en el OPPO y decir si el 3D va fluido.
- Para más adelante:
  - Al sacar una versión nueva de Tiempo, la web tiene que volver a compilarse para que diga la versión nueva. El botón ya lleva siempre a la última. El paso está en `docs/publicar.md`, y se podría automatizar.
  - En Cloudflare, sin clave de GitHub, puede que la compilación salga sin versión ni tamaño si GitHub limita las peticiones. La web compila igual.
  - Página de créditos, y capturas con datos de prueba de las aplicaciones no publicadas.

## Decisiones tomadas por el camino
- El color de PersonalOS es el arcilla `#7A5646` de su propia paleta, porque su verde casi coincide con el de Cuaderno.
- La letra de las etiquetas es Geist Mono, servida desde la web.
- Fuera las etiquetas sobre el titular de la portada y sobre el «sobre mí», que Impeccable marcaba como plantilla.
- Una segunda lectura de los textos cambió frases que prometían de más o sonaban raras.
- La colección de aplicaciones se creó en el bloque 2, porque la portada ya la necesitaba.
- Sin WebGL2 el 3D no se descarga, y la comprobación se hace después de cargar la página para no frenarla.
- La versión de Tiempo se pide a GitHub sin `fetch`, porque en Windows la compilación se caía a veces al terminar.

## Quién hizo qué
| Bloque | Quién | Modelo |
|---|---|---|
| 1 Cimientos | construcción | Opus |
| 2 Portada y 3D | construcción | Opus |
| 3 Catálogo y Tiempo | construcción | Opus |
| 4 Historias | construcción | Opus |
| 5 Sobre mí, proyecto, privacidad, 404 | construcción | Opus |
| 6 Medida y pulido | construcción (segunda lectura de textos por un subagente) | Opus y Sonnet |
| 7 Papeles | rutinario | Sonnet |
| Revisión | revisor | Opus |

Reparto por modelo (de `consumo.py`): Opus 89 %, subagentes Opus 7 %, subagentes Sonnet 4 % · Uso semanal: 62 % → 65 %

## Para la casa
- `astro preview` no lee `_headers`, así que la CSP no se puede probar en local. Merece una línea en `lecciones/web.md`.
- En Windows, `fetch` en tiempo de compilación puede tumbar Node al salir (aserción de libuv). Con `node:https` y `agent: false` no pasa.
- Un elemento con desplazamiento horizontal dentro de una rejilla ensancha la página en el móvil si a sus hijos no se les pone `min-width: 0`.
