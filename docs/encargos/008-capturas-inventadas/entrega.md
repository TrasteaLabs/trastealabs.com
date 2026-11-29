# 008 · Entrega

29-11-2026 · en `main` (fcb845b) · vuelta atrás: etiqueta `antes-008`

## Qué hace ahora
Finanzas y PersonalOS ya tienen capturas de verdad en la web. Son de las aplicaciones funcionando, con una casa inventada desde cero. Salen en la portada, en el catálogo y en su página, con el visor en grande. Debajo de las capturas, cada página dice «Los datos de estas capturas son inventados, no son de nadie.». El pantallazo del catálogo para Reddit está repetido con las capturas nuevas.

## Cómo verlo
1. Abrir https://trastealabs.com/apps/ y entrar en Finanzas y en PersonalOS.
2. El pantallazo nuevo está en `Estudio/reddit/pantallazo-aplicaciones.png`. Es la página entera, de la cabecera a Finanzas.

Capturas: `capturas-fin.png`, `capturas-pos.png` y `web-catalogo.png` (en esta carpeta).

## Comprobado
- `check`: «check: bien» (53 tests). Finanzas `pnpm check` en verde. PersonalOS 133 tests y tipos limpios. Estudio «check: bien».
- En el navegador, sobre la web compilada: el catálogo a 1280 y a 390 px (filas enteras, nada se sale de lado), la página de Finanzas con sus cinco capturas y la frase, y el visor abriendo la primera («01 / 05 · Inicio»). Ni errores de consola ni peticiones fallidas (`mirar.mjs`). Publicado y mirado en trastealabs.com.
- En un emulador propio (AVD nuevo, ya borrado): Finanzas dev contra el servidor de pruebas y PersonalOS debug con la copia inventada importada. Cada captura mirada antes de guardarla.
- Revisión: LISTO, sin bloqueantes. Arreglado lo siguiente:
  - las matrículas del generador pasan a llevar vocales (no pueden existir);
  - el reloj de las capturas queda por defecto en el script de Finanzas;
  - la carpeta temporal se borra también si se para durante la carga.

## Pendiente
- Del usuario:
  - Mirar si los datos inventados le parecen creíbles y si son las pantallas que quiere enseñar.
  - Leer los textos nuevos (`alt`, `pie` y la frase) en `src/content/apps/finanzas.md` y `personalos.md`.
  - Avisar cuando acaben Cuaderno y Tiempo, para su vuelta de capturas y otro pantallazo.
- En el móvil real: nada.
- Para más adelante:
  - El blog dice que faltan las capturas de las aplicaciones no publicadas. Ya solo falta Cuaderno.
  - En Finanzas, el botón «Ver la hipoteca: Hipoteca» repite el nombre.

## Decisiones tomadas por el camino
- **El escritorio de Finanzas se queda fuera.** El visor solo sabe pintar un móvil en vertical.
- **Datos de Finanzas.** Servidor de pruebas con base temporal y reloj fijo en el lunes 9 de noviembre, para que haya recibos pendientes. Los datos se cargan por la API (`scripts/datos-inventados.mjs`). La app es la variante dev, contra ese servidor por `adb reverse`.
- **Datos de PersonalOS.** Un generador de una copia `.zip` (`src/dev/datos-inventados.seed.ts`) que se importa en la app debug, con fechas que vencen en los 60 días siguientes. Ese generador sí va a git. Los otros siguen fuera. `src/dev` sale de la comprobación de tipos de la app: ya daba 5 errores antes.
- **Emulador propio.** Las dos ranuras estaban ocupadas por Tiempo y Cuaderno, así que esperé a que se liberara una. El AVD `PersonalOS` estaba en uso sin `-read-only`, así que creé uno propio (`Capturas008`) y lo borré al acabar.
- **Barra de estado en modo demo**, con la hora fija y la batería llena. El wifi sale con «!» porque el emulador está sin internet. La captura de los widgets marca 20:12, que es la hora a la que se actualizaron.
- **Los widgets van en el escritorio limpio del emulador**, en español.
- **Pantallazo de Reddit.** Página entera a 1440 de ancho, escala 1,5, con «reducir movimiento» para que no salga a medio aparecer.
- **El bloque 3 lo hice yo** en vez del rutinario: eran pocos ficheros y ya tenía las capturas delante.

## Quién hizo qué
| Bloque | Quién | Modelo |
|---|---|---|
| 1 Finanzas | construcción | Opus |
| 2 PersonalOS | construcción | Opus |
| 3 Capturas en la web | construcción | Opus |
| 4 Pantallazo | construcción | Opus |
| Revisión | revisor | Opus |

Reparto por modelo (de `consumo.py`, dos últimos días del proyecto): opus 53 %, fable 37 %, sub-opus 8 %, sub-sonnet 2 % · Uso semanal: 4 % → 6 %

## Para la casa
- En Finanzas, compilar la variante dev desde la carpeta principal también falla por ruta larga (CMake de `react-native-svg`), no solo desde `.claude/worktrees`. Hace falta un worktree corto siempre.
- Para poner widgets por `adb` en el Pixel Launcher hay que tocar la vista previa, que enseña «Añadir». Arrastrar no funciona.
