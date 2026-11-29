# 008 · Capturas con datos inventados

Aprobado: 29-11-2026 · Uso semanal al empezar: 4 %

## Qué se quiere y por qué

Álvaro va a enseñar Trastea Labs en Reddit y quiere que quien entre en la web vea cómo son por dentro las aplicaciones que todavía no se pueden descargar. Hoy solo Tiempo tiene capturas. Finanzas y PersonalOS salen en el catálogo con una tarjeta vacía que solo lleva el nombre.

Cuando esto esté hecho, Finanzas y PersonalOS tendrán en la web capturas de verdad de la aplicación funcionando, hechas con datos inventados, en el catálogo, en la portada y en su página. Con sus palabras: «que haya captura de pantalla de cómo es la aplicación por dentro, aunque no se pueda descargar todavía», «con datos que no sean reales».

Al final se repite el pantallazo del catálogo que irá en el post, porque el de hoy se queda viejo.

## Qué no entra

- **Cuaderno.** Tiene una sesión abierta trabajando en ella. Sus capturas van en una segunda vuelta, cuando termine.
- **Tiempo.** Lo mismo: sus capturas se actualizan cuando termine su sesión.
- Publicar o dejar descargar Finanzas o PersonalOS.
- Un «modo demo» dentro de las aplicaciones. Finanzas lo prohíbe en su `CLAUDE.md`. Los datos inventados viven en herramientas de desarrollo, fuera del producto.
- Cambiar el diseño de las aplicaciones o de la web. Si una pantalla sale fea con datos inventados se apunta en la entrega, no se arregla aquí.
- Vídeos.

## Cómo se hace

**Cómo está hoy.** Las capturas de Tiempo están en `public/apps/tiempo/*.webp`, a 720 px de ancho, con su versión de 360 px (`node tools/capturas.mjs`). Cada aplicación las declara en el campo `capturas` de su fichero en `src/content/apps/` (mira `tiempo.md`: `src`, `alt`, `ancho`, `alto`, `pie`). La tarjeta (`Tarjeta.astro`) y el visor (`Visor.astro`) ya saben pintarlas en portada, catálogo y página de aplicación. Las aplicaciones sin capturas pintan una tarjeta con el nombre dentro.

**Enfoque.** Para cada aplicación, llenarla con datos inventados en un entorno de pruebas, capturar tres o cuatro pantallas que cuenten para qué sirve, y meterlas en la web con el mismo patrón que Tiempo.

- **Finanzas** (`../Finanzas`, rama `main`). Tiene web para el ordenador y aplicación de Android. Se levanta un servidor de pruebas con una base de datos nueva y vacía (nunca la real ni el servidor de casa) y se llena con un script de datos inventados que se queda en el repo como herramienta de desarrollo. El móvil se captura con la variante dev (`es.finanzas.mobile.dev`), nunca con `es.finanzas.mobile`. Capturas que se buscan: el resumen con lo que hay en total, el gasto del mes por categorías, los recibos o préstamos y los widgets. De la web del ordenador, una o dos del cuadro de mandos (son apaisadas: comprobar que la tarjeta y el visor las pintan bien, y si no, dejarlas solo en la página de la aplicación o fuera).
- **PersonalOS** (`../PersonalOS`, rama `mvp`; no se cambia de rama). Capacitor con SQLite en el móvil. Se llena con datos inventados en el emulador, con una copia de seguridad `.zip` inventada que se importa o con un script de desarrollo. Capturas que se buscan: la casa por habitaciones, la ficha de un aparato con marca, modelo y garantía, el buscador y la lista de lo que vence en 60 días.
- **Los datos inventados** tienen que parecer de una casa normal y no ser de nadie. Nombres de comercios genéricos o claramente ficticios, importes redondos y creíbles, ningún nombre, banco, matrícula, dirección ni número de serie reales. No se parte de los datos reales cambiándoles cosas: se escriben de cero.
- **En la web.** Las capturas a 720 px de ancho en `public/apps/finanzas/` y `public/apps/personalos/`, `node tools/capturas.mjs` para las de 360, y el campo `capturas` de cada ficha con `alt` y `pie` en la voz de la web. En `noHace` de cada ficha se quita o se ajusta lo que deje de ser verdad. Si alguna ficha decía que faltaban capturas, se quita. En la página de aplicación tiene que quedar dicho, en una frase, que los datos de las capturas son inventados.
- **El pantallazo para Reddit.** Con la web ya publicada, repetir `../Estudio/reddit/pantallazo-aplicaciones.png` de forma que se vean las aplicaciones con sus capturas (Chrome sin ventana, 1440 de ancho, escala 1,5, contra `https://trastealabs.com/apps/`). Commit en el repo Estudio.

**Alternativa descartada.** Maquetas dibujadas a mano en vez de capturas reales. Álvaro quiere que se vea la aplicación de verdad.

## Bloques

Construcción: Opus, esfuerzo medio. Una sesión.

1. **Finanzas con datos inventados y sus capturas** · normal · servidor de pruebas, script de datos inventados, capturas del móvil (variante dev) y de la web.
2. **PersonalOS con datos inventados y sus capturas** · normal · datos inventados en el emulador y capturas de las cuatro pantallas.
3. **Las capturas en la web** · rutinario · ficheros en `public/apps/`, versiones de 360, campo `capturas`, `alt`, `pie` y retoques de `noHace`, con `tiempo.md` y `public/apps/tiempo/` como patrón.
4. **Pantallazo nuevo del catálogo** · rutinario · repetir el de `../Estudio/reddit/` con la web publicada.

## Cómo se comprueba

- `node tools/check.mjs` en verde en la web. Si se toca código de Finanzas, `pnpm check` allí; en PersonalOS, sus tests. En Estudio, `python -X utf8 tools/check.py`.
- Tests nuevos: ninguno en la web salvo que el de colecciones lo pida. Si el script de datos inventados de Finanzas escribe en el libro, pasa por `assertBalanced` como todo lo demás.
- Cada captura se mira antes de guardarla: que no haya datos reales, notificaciones, la hora rara ni restos de desarrollo (avisos de depuración, «dev» en un título).
- En el navegador, sobre la web compilada: el catálogo y la portada enseñan Finanzas y PersonalOS con sus capturas en claro, el visor abre cada una en grande, y en el móvil (390 px) las filas del catálogo no se rompen. La página de cada aplicación dice que los datos son inventados.
- Después del push, abrir `https://trastealabs.com/apps/` y ver que está publicado.

## Ayudas externas

Ninguna.

## Trampas

- **El emulador puede estar ocupado.** Hay sesiones abiertas de Cuaderno y de Tiempo y todas las aplicaciones usan el mismo aparato virtual (`PersonalOS`). Antes de nada, `adb devices`. Si hay un emulador en marcha, no se cierra ni se le desinstala nada: se arranca otra instancia aparte (por ejemplo con `-read-only` y otro puerto) y se trabaja siempre con `adb -s emulator-<puerto>`. Empezar por lo que no necesita emulador (la web de Finanzas).
- **Nunca los datos reales.** Ni el servidor de casa de Finanzas, ni su base de datos, ni `fixtures/raw/`, ni `~/.finanzas/`. No pulsar «Sincronizar ahora» ni tocar Enable Banking. En PersonalOS, no importar ninguna copia real.
- **Otros repos, otras reglas.** Leer el `CLAUDE.md` de Finanzas y de PersonalOS antes de tocarlos. Android no compila desde rutas largas ni dentro del sandbox. PersonalOS está en `mvp`: se hace commit ahí.
- **Repo público.** A la web solo entran las capturas ya miradas. Nada de rutas con el nombre de usuario ni datos de casa.
- **La voz.** Los `alt`, los `pie` y la frase de «datos inventados» pasan el test de voz (sin dos puntos en mitad de frase, «inteligencia artificial» sin siglas). Los textos nuevos van listados en la entrega para que Álvaro los lea.
- **Capturas apaisadas.** La tarjeta está pensada para móviles en vertical. Si las del ordenador no encajan, no se fuerza.
- **Cada push a `main` de la web publica.** No subir a medias: primero todo comprobado en la compilada.

## Del usuario

- Nada para empezar.
- Después de la entrega: mirar las capturas en la web y decir si los datos inventados le parecen creíbles y si son las pantallas que quiere enseñar.
- Avisar cuando terminen las sesiones de Cuaderno y de Tiempo, para la segunda vuelta.
