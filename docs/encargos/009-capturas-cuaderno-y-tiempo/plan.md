# 009 · Capturas de Cuaderno y de Tiempo

Aprobado: 30-11-2026 · Uso semanal al empezar: 27 %

**Alcance aprobado: solo Tiempo.** Álvaro dijo el 30-11-2026 «ya con el tiempo, el cuaderno lo dejamos de momento». Todo lo de Cuaderno de este plan queda fuera (el bloque 2, su ficha y la frase del blog). Se hacen los bloques 1, 3 (solo Tiempo) y 4.

## Qué se quiere y por qué

Es la segunda vuelta del 008. Cuaderno es la única aplicación que sigue en la web con la tarjeta vacía, y Álvaro quiere que también enseñe cómo es por dentro, con datos inventados, antes de publicar el post de Reddit. De paso se ponen al día las capturas de Tiempo, que ha cambiado desde que se hicieron.

Cuando esto esté hecho, las cuatro aplicaciones tendrán capturas en la portada, el catálogo y su página, y el pantallazo del catálogo para Reddit será el definitivo.

## Qué no entra

- Publicar Cuaderno ni tocar su código. Eso lo llevan sus encargos 016 a 022.
- Capturas de widgets de Finanzas (Álvaro las quitó el 29-11-2026, no le gustan).
- Cambiar el diseño de la web o de las aplicaciones.
- Vídeos.

## Cómo se hace

**Cómo está hoy.** El patrón es el del 008 (`docs/encargos/008-capturas-inventadas/entrega.md`): capturas a 720 px en `public/apps/<app>/`, `node tools/capturas.mjs` para las de 360, campo `capturas` en `src/content/apps/<app>.md` con `alt` y `pie`, y `notaCapturas` para la frase de datos inventados.

**Cuaderno** (`../Cuaderno`). No se empieza hasta que el encargo 016 de Cuaderno esté en su `main`. Ese encargo cambia los datos de demo de Julia por un bebé inventado, sin nada de casa, precisamente para estas capturas, y pone el icono nuevo. Si al arrancar el 016 no está fusionado (mirar `../Cuaderno/ESTADO.md` y `git log`), se hace solo la parte de Tiempo y se para ahí, diciéndolo en la entrega.

- Los datos salen de la siembra de desarrollo de Cuaderno (`window.__seed()` y `window.__demo`), ya sin Julia. No se importa ninguna copia real ni se toca la aplicación de la familia (D81).
- Se captura «Cuaderno dev» en un emulador propio. Si eso se complica, vale la web de Cuaderno (`npm run dev`, puerto 5174) a tamaño de móvil, con las mismas proporciones que el resto.
- Capturas que se buscan, cuatro o cinco: Hoy con el sueño, el Diario, Recuerdos o un álbum, Su desarrollo y Crecimiento o las citas. Si las fotos de la siembra son de relleno feo, se eligen pantallas donde no desluzcan.
- En la ficha: campo `capturas`, `notaCapturas` con la misma frase que Finanzas y PersonalOS, y fuera de `noHace` la línea «Faltan las capturas…».

**Tiempo** (`../WeatherApp`, sin encargo en curso). Repetir sus capturas con la versión de hoy (variante dev, `com.trastealabs.tiempo.dev`), las mismas pantallas que ya tiene `tiempo.md`, con los mismos nombres de fichero. Ciudad genérica, no Córdoba si se puede elegir. Los `alt` solo se tocan si dejan de ser verdad.

**Blog.** En `src/content/blog/como-se-ha-hecho-esta-web.md` se quita de lo que queda por hacer «las capturas de las aplicaciones que aún no he publicado».

**Pantallazo para Reddit.** Con la web publicada, repetir `../Estudio/reddit/pantallazo-aplicaciones.png` (Chrome sin ventana, 1440 de ancho, escala 1,5, contra `https://trastealabs.com/apps/`) y poner al día el apartado «Antes de publicar» de `../Estudio/reddit/post.md`. Commit en Estudio.

## Bloques

Construcción: Opus, esfuerzo medio. Una sesión.

1. **Capturas de Tiempo al día** · rutinario · mismas pantallas, misma receta.
2. **Capturas de Cuaderno con el bebé inventado** · normal · siembra, emulador propio y las pantallas elegidas.
3. **Las capturas en la web y el blog** · rutinario · ficheros, versiones de 360, ficha de Cuaderno y la frase del blog.
4. **Pantallazo nuevo del catálogo** · rutinario.

## Cómo se comprueba

- `node tools/check.mjs` en verde. En Estudio, `python -X utf8 tools/check.py`.
- Cada captura se mira antes de guardarla: ni «Julia», ni «Córdoba», ni nombres o teléfonos de casa, ni notificaciones, ni restos de desarrollo.
- Sobre la web compilada: las cuatro aplicaciones con capturas en portada y catálogo, el visor abre cada una, a 390 px el catálogo no se rompe, y la página de Cuaderno dice que los datos son inventados.
- Después del push, abrir `https://trastealabs.com/apps/`.

## Ayudas externas

Ninguna.

## Trampas

- **El emulador está ocupado.** Hay un `emulator-5554` en marcha y el Oppo conectado por depuración inalámbrica. No se toca ninguno de los dos. Se arranca un aparato virtual propio (el compartido sin `-read-only` ya obligó a eso en el 008) y siempre `adb -s`.
- **Cuaderno tiene sesiones construyendo.** No se cambia de rama ni se hace commit en `../Cuaderno`. Si hace falta compilar, desde una copia de trabajo aparte en una ruta corta.
- **Android no compila desde rutas largas** (visto en el 008 con Finanzas).
- **Repo público.** Solo entran capturas miradas.
- **La voz.** `alt`, `pie` y frases nuevas, listados en la entrega para que Álvaro los lea.
- **Cada push a `main` publica.**

## Del usuario

- Nada para empezar, salvo que el 016 de Cuaderno haya terminado.
- Después: mirar las capturas y decir si son las pantallas que quiere.
