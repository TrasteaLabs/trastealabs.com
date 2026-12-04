# 011 · Entrega

04-12-2026 · en `main` (1e377c2) · vuelta atrás: etiqueta `antes-011`

## Qué hace ahora
La web ya no habla de PersonalOS. Dosier sale como aplicación publicada, con su ficha nueva (los cuatro puntos que elegiste, en tu orden), botón «Descargar la 0.6.0» con su tamaño leído de GitHub, pasos para instalarla y cuatro capturas nuevas en Cristal, con datos inventados. `/apps/personalos/` redirige a `/apps/dosier/`. El catálogo, «Sobre mí» y la página de Cristal ya cuentan que Dosier está publicada y sigue Cristal. En el Estudio, en Becario y en Tiempo, lo que describe la app hoy ya dice Dosier.

## Cómo verlo
1. Tras el push, abrir https://trastealabs.com/apps/dosier/ y pulsar una captura.
2. Abrir https://trastealabs.com/apps/personalos/, que debe llevar a Dosier.

Capturas: `web-dosier.png` y `web-dosier-movil.png` (en esta carpeta).

## Comprobado
- `check`: «check: bien» (64 tests).
- Sobre la web compilada, con `mirar.mjs` a 390 y 1280 px en claro y oscuro: portada, catálogo, `/apps/dosier/` y `/detras/cristal/`, sin errores de consola, sin fallos de red y sin nada que se salga de lado. El visor abre las cuatro capturas. Versión 0.6.0 y 16,0 MB leídos de GitHub al compilar. En `src/`, `public/` y `tests/` solo nombra PersonalOS la redirección y su test.
- Dosier `npm run check` en verde (308 tests), plugins `node check.mjs` en verde, Estudio «check: bien» y Tiempo compilando.
- Revisión: dos fallos bloqueantes, arreglados. El catálogo decía que solo se podía bajar Tiempo, y «Sobre mí» que solo eran públicas Tiempo y la web. Además se arreglaron el `alt` de «Lo que vence» (600 km que faltan), las filas de Becario que, ya con el nombre nuevo, decían que Dosier no seguía Cristal y que su icono era la casa terracota, los créditos y el borrador de Reddit. También se borró la copia de la memoria de Claude, que era vieja y decía cosas falsas.

## Pendiente
- Del usuario:
  - **Renombrar la carpeta.** No se ha hecho porque la sesión «Rediseño app con diseño cristal» sigue viva dentro de `PersonalOS`. Primero cierra o archiva esa sesión y cualquier explorador, terminal o editor que tengas abierto ahí. Después, en PowerShell, `Rename-Item C:\Users\alvar\Desktop\Proyectos\PersonalOS Dosier`. Las notas de la web y de los otros repos ya apuntan a `../Dosier`.
  - Leer la ficha nueva de Dosier y el texto en primera persona (`src/content/apps/dosier.md`), que son borradores, y mirar las cuatro capturas.
  - Cuando Google apruebe Dosier en la Play Store, pedir el retoque del enlace.
- En el móvil real: nada nuevo.
- Para más adelante:
  - En Dosier, el `.apk` de la versión estable `v0.6.0` se llama `dosier-0.6.0-beta.2.apk`. La web enseña bien «0.6.0», pero el nombre del fichero confunde.
  - En Dosier a 360 px, la pestaña de abajo sale como «Documen…» y el botón «Apuntar» tapa parte de la ficha del coche. Se ve en las capturas.
  - El emulador se sigue llamando `PersonalOS` en los `CLAUDE.local.md` de Finanzas, Tiempo, Cuaderno y Dosier, porque el AVD de verdad se llama así.
  - `estilo/ejemplos/iconos-cristal.html` de Becario sigue dibujando el icono viejo (la casa).
  - La memoria de Claude para Dosier empieza vacía. La de la ruta vieja (`Desktop-PersonalOS`, de octubre) no se ha copiado, porque hablaba del repo privado borrado y de otra firma de git.

## Decisiones tomadas por el camino
- Capturas hechas en la versión web de Dosier, a 360 × 801 con escala 2 (720 × 1602), con la copia inventada importada. El día de la siembra pasa al 4 de diciembre, en un commit de Dosier.
- La primera captura es «Lo que vence» en vez de Inicio, porque Inicio solo lo enseña en una línea y arriba salían cosas «Sin nombre». La del vehículo es la parte de arriba de su ficha (ITV, seguro y kilómetros), que dice más que la lista del historial.
- Colores de la tarjeta sacados del icono: `#2C463B` con crema `#FFFCF5` y `#EAE2D2`.
- El comentario de `global.css` ya no nombra el nombre más largo: con `18cqi` cabe uno de hasta 5,5 veces su tamaño.
- Estudio tenía dos commits tuyos de la guía de voz sin subir. Se subieron junto con los de este encargo.

## Quién hizo qué
| Bloque | Quién | Modelo |
|---|---|---|
| 1 Ficha y redirect | construcción | Opus |
| 2 Capturas | construcción | Opus |
| 3 Menciones en otros repos | rutinario, con los arreglos de la revisión hechos por la construcción | Sonnet |
| 4 Carpeta | construcción (no se pudo renombrar) | Opus |
| Revisión | revisor | Opus |

Reparto por modelo (de `consumo.py`, 2 días): Fable 48 % (sesiones anteriores), Opus 40 %, subagentes Opus 8 %, Sonnet 4 % · Uso semanal: 82 % → 83 %

## Para la casa
- El rutinario que solo cambia nombres puede dejar filas que, con el nombre nuevo, dicen algo falso, porque ya estaban desfasadas con el viejo. En un cambio de nombre, el brief tiene que pedir que se compruebe que la fila sigue siendo verdad.
- Renombrar una carpeta con una sesión de Claude viva dentro no se puede. El plan debería pedir que se archive esa sesión antes de construir.
