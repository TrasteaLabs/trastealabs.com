# 003 · Entrega

28-11-2026 · en `main` (65faa74) · vuelta atrás: etiqueta `antes-003`

## Qué hace ahora
Las cuatro filas de «Lo que hay detrás» de la portada llevan cada una a su página, con la idea arriba, su historia, cómo funciona, qué hace y qué no, y en qué punto está. Becario, Cristal, Consumo e Investigación tienen su página en `/detras/<pieza>/`. Se estrena el blog, con «Blog» en el menú y en el pie, su lista, la primera entrada («Cómo se ha hecho esta web», unas 1.000 palabras y dos capturas) y un canal RSS.

## Cómo verlo
1. https://trastealabs.com/detras/becario/, `/detras/cristal/`, `/detras/consumo/` y `/detras/investigacion/` (o pulsando las filas de la portada).
2. https://trastealabs.com/blog/, la entrada en https://trastealabs.com/blog/como-se-ha-hecho-esta-web/ y el canal en https://trastealabs.com/rss.xml.

Capturas: `captura-becario-escritorio.jpg`, `captura-entrada-escritorio.jpg` y `captura-blog-movil.jpg`, en esta carpeta.

## Textos para repasar (todos son borradores)
- **Becario** (`src/content/detras/becario.md`): la idea, la historia (cinco párrafos), los seis pasos, qué hace y qué no, y el punto. Mira sobre todo el párrafo de los casi seis años de consultor: está aprobado en `contenido.md` que salga tu trabajo, pero el «sobre mí» de la guía de voz lo deja fuera.
- **Cristal** (`cristal.md`): idea, historia (cinco párrafos), cuatro pasos, qué hace y qué no, punto.
- **Consumo** (`consumo.md`): idea, historia (cuatro párrafos), cuatro pasos, qué hace y qué no, punto.
- **Investigación** (`investigacion.md`): idea, historia (cinco párrafos), cinco pasos, qué hace y qué no, punto.
- **/proyecto/**: el enlace nuevo «Cómo funciona» bajo cada apartado de «Lo que hay detrás».
- **Blog** (`src/pages/blog/index.astro`): el titular «Lo que voy construyendo, contado», la entrada y «Seguir el blog por RSS».
- **La entrada** (`src/content/blog/como-se-ha-hecho-esta-web.md`): título, resumen, el texto entero y los dos pies de foto.
- **RSS** (`src/pages/rss.xml.ts`): la descripción del canal.
- Las frases de las filas, los lemas y las ideas aprobadas no han cambiado (lo vigila un test).

## Comprobado
- `check`: `check: bien` (31 tests), en la rama y en `main` tras fusionar.
- En el navegador, sobre la compilada a 1440 y 375 px: la portada (las cuatro filas llevan a su página), las cuatro páginas, `/blog/`, la entrada y `/proyecto/`. Sin errores de consola ni fallos de red, nada se sale de ancho, las entradas al bajar se ven todas, el menú enseña «Blog» y «Parar el movimiento» sigue parando y reanudando.
- Lighthouse en móvil simulado: `/detras/becario/` y la entrada dan 100 en rendimiento, accesibilidad, buenas prácticas y SEO (LCP 1,3 s y 0,8 s, CLS 0). Igual que lo que había.
- Impeccable (`detect`): solo marca las etiquetas pequeñas sobre el titular y Geist Mono, que son de la prueba aprobada y se quedan (como en el 002).
- Revisión (una vuelta): dos fallos que bloqueaban, los dos el giro «no es X, es Y» partido en dos frases (Investigación y Cristal). Arreglados, y el test de voz ya caza esa forma. Corregido también lo que no respaldaban las fuentes: que la letra y el tacto sean iguales en todas las aplicaciones (Cristal), «ocho cambios en el movimiento» (no todos eran de movimiento), «buena nota en velocidad» de la primera versión (era 88–89) y «ahora va fluido» del visor (no está probado en el móvil). Dos tríos y la descripción del RSS, reescritos. No hubo segunda vuelta: los arreglos eran de texto y el `check` los cubre.

## Pendiente
- Del usuario: leer los textos de la lista de arriba y decir qué cambia.
- En el móvil real: nada nuevo de este encargo (el visor sigue pendiente del 002).
- Para más adelante:
  - El código de Becario, Cristal y Consumo no es público, así que sus páginas no enlazan a ningún repo. Si se abre, basta con poner `codigo` en su fichero.
  - Material corto en Consumo e Investigación: la página de Investigación cuenta sobre todo la de esta web, porque el resto de notas vive en la oficina privada.
  - Los estilos de las filas y los bloques están repetidos en la página de aplicación, la de «detrás» y el blog. Se podrían llevar a `global.css` en un encargo que pueda tocar la página de aplicación.
  - `/proyecto/` sigue repitiendo las cuatro frases al final, ahora con su enlace.

## Decisiones tomadas por el camino
- Los cuatro datos de `detras` salen de la colección (`src/lib/detras.ts`) y no de `sitio.ts`, que ya solo tiene menú y contacto. `sitio.ts` no puede leer colecciones sin cargar Astro en el pie y la cabecera.
- «Blog» va entre «Aplicaciones» y «Sobre mí» en el menú.
- Las páginas de «detrás» no llevan captura arriba: no hay material honesto que enseñar y manda el texto.
- El RSS es un fichero hecho a mano al compilar, sin `@astrojs/rss`, para no añadir dependencias.
- La fecha del blog se escribe en UTC para que no cambie de día según dónde se compile.
- Los bloques 1 y 2 fueron en un solo commit, porque la plantilla no compila sin el contenido. El cambio de `sitio.ts` con «Blog» se coló en ese mismo commit.
- Las pruebas visuales se hicieron con `scripts/mirar.mjs` de Becario y Chrome sin ventana, porque el panel del navegador integrado era demasiado pequeño para capturas útiles. El JavaScript de las comprobaciones (menú, pausa, entradas) sí fue en el navegador integrado.

## Quién hizo qué
| Bloque | Quién | Modelo |
|---|---|---|
| 1. Colección y plantilla | construcción | Opus |
| 2. Los cuatro contenidos | construcción | Opus |
| 3. El blog | construcción | Opus |
| 4. La primera entrada | construcción | Opus |
| 5. Tests y documentación | rutinario | Sonnet |
| Revisión | revisor | Opus |

Reparto por modelo: `consumo.py` sobre la carpeta de la web no ve esta sesión, porque corrió con la carpeta de proyectos como raíz; por llamadas, todo Opus salvo el rutinario (Sonnet) · Uso semanal: 74 % (Fable 92 %) → 75 % (Fable 92 %)

## Para la casa
- La sesión de construcción arrancó con la carpeta de proyectos como raíz y no con la de la web: `preview_start` no encontró `.claude/launch.json` y `consumo.py` no la cuenta en el proyecto. Conviene lanzarla desde la carpeta del proyecto.
- El test de voz «no es solo X, es Y» solo cazaba la forma con coma. Se arregló aquí; vale para la lección de los tests «ningún texto lleva X».
