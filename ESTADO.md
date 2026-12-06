# Estado del proyecto

Actualizado: 04-12-2026 (retoque: final de la entrada de los puntos sin salto)

## Encargo en curso
011-dosier · fase: entregado

Último entregado: 011 (`docs/encargos/011-dosier/entrega.md`). PersonalOS se llama ahora Dosier y sale publicada, con descarga, ficha nueva, seis capturas en Cristal y `/apps/personalos/` redirigiendo a `/apps/dosier/`. El catálogo y «Sobre mí» cuentan que Tiempo, Cuaderno y Dosier se pueden bajar. La carpeta `../PersonalOS` aún no se ha renombrado (tarea de Álvaro, con el paso en la entrega). Antes, el 010, menú de cuatro entradas, «Cómo se hacen» y «El proyecto» dentro de «Sobre mí». El 009, solo Tiempo, como aprobó Álvaro el 30-11-2026. Las capturas de Tiempo están al día con la 1.1.0 y el pantallazo de Reddit está repetido. Cuaderno ya no está aparcado. Su ficha está publicada, con descarga y capturas de la demo. La captura de los widgets de Finanzas se quitó el 29-11-2026 a petición de Álvaro.

## Qué hay hecho
- **Web publicada en https://trastealabs.com** con el rediseño del 28-11-2026. Fondo blanco roto, letra fina y puntos de fondo. Portada con la entrada de los puntos (salen del centro, giran en remolino y forman el logo; sin contador desde el 03-12-2026; desde el 04-12-2026, al formarse, el vaivén y el empuje del puntero entran despacio, en 1,8 s, sin sacudida), logo de puntos, las cuatro aplicaciones y «Cómo se hacen». Catálogo, páginas de aplicación (con descarga las que llevan `estado: publicada` en `src/content/apps/`), sobre mí (con «El proyecto» como segunda mitad y `/proyecto/` redirigiendo a `/sobre-mi/#proyecto`), privacidad y el 404. El menú tiene cuatro entradas: Aplicaciones, Cómo se hacen, Blog y Sobre mí.
- **«Cómo se hacen».** Índice en `/detras/`, con entrada en el menú y el pie. Becario, Cristal, Consumo e Investigación tienen su página en `/detras/<pieza>/`, salida de la colección `src/content/detras/`, con «qué hace y qué no» con los textos de Álvaro (007). Cristal cuenta cómo funciona en seis láminas, sin pasos debajo. Las cabeceras de «detrás» y de aplicación llevan al pie la pista «Sigue bajando» (`Pista.astro`).
- **Letra.** Cuatro tamaños de texto corrido en `global.css` (entrada, lectura, secundario, etiqueta). Los nombres grandes no se parten.
- **Esquemas de «cómo funciona».** Cada página de «detrás» y la entrada del blog llevan un dibujo animado hecho a mano (`src/components/esquemas/`, `src/scripts/esquemas.ts`), con los pasos como pies que se pulsan. El embudo de Investigación fluye sin parar mientras está en pantalla.
- **Blog** en `/blog/`, con «Blog» en el menú y el pie, la primera entrada («Cómo se ha hecho esta web») y el canal `/rss.xml`.
- **Capturas.** Tarjeta apaisada común y visor que abre el móvil en grande con un zoom suave (`Tarjeta.astro`, `Visor.astro`). La tarjeta de cada aplicación lleva las mismas capturas en la portada, el catálogo y su página, y viaja entre ellas. Tiempo con capturas a 720 px de la 1.1.0 (009, demo en Madrid), widgets y «Ambientes». Finanzas (008) y Dosier (011, ya en Cristal) con capturas de datos inventados, que salen de `Finanzas/scripts/datos-inventados.mjs` y de `src/dev/datos-inventados.seed.ts` de Dosier (en la web de Dosier, a 360 px con escala 2). Dosier (04-12-2026, a petición de Álvaro) enseña seis pantallas, Inicio, Casa, la ficha del lavavajillas, Vehículos, la ficha del coche y Documentos, sin nada «Sin nombre». Las fotos de las cosas son de catálogo, de Wikimedia Commons con licencias libres, y sus autores salen en «De dónde son las fotos» (campo `creditosFotos`). El coche es un Toyota C-HR 200H de 2024 y la moto una Honda PCX 125, como pidió Álvaro; la siembra de Dosier ya los trae. Las fotos se ponen sobre la copia inventada desde el navegador, fuera de git. La frase de debajo de las capturas va en `notaCapturas`.
- **Catálogo.** En el móvil, las cuatro filas llevan su tarjeta al lado del nombre (la de las aplicaciones sin capturas, con el nombre dentro). Sin la plataforma debajo del nombre, que solo sale en la página de cada aplicación.
- **Arreglos de la auditoría del 29-11-2026.** En la página de aplicación, «Cómo se instala» va justo después de «Descarga» y el botón de arriba lleva un enlace a esos pasos. Para buscadores hay `/sitemap.xml`, `robots.txt` propio, datos estructurados (portada, Tiempo y entradas del blog), título largo en la portada y en Tiempo (campo `tituloSeo`) y el 404 sin indexar. Las capturas de Tiempo tienen versión de 360 px (`node tools/capturas.mjs` al añadir o cambiar capturas) y la tarjeta ofrece las dos. Los puntos bajan a unos 30 cuadros por segundo con la página quieta y vuelven a todo ritmo al mover el puntero o la página. Cabecera HSTS, el pie de la web ya no hereda los estilos de los pies de los esquemas, las filas del catálogo, de «detrás» y del blog se anuncian por su nombre y la cifra de plugins de la portada se cuenta sola.
- `check` en verde (53 tests): buscadores, colecciones, sin red hacia GitHub, sin peticiones a otros dominios, voz, enlaces, textos aprobados, «detrás», blog y RSS.
- Cloudflare (Worker `trastealabs`) publica cada push a `main`. «Usar siempre HTTPS» está activado.

- **Ficha nueva de las aplicaciones (03-12-2026).** En vez de «Qué hace» y «Qué no hace», cuatro partes: «Lo que la hace distinta» (dos o tres puntos fuertes, elegidos por Álvaro), «También tiene», «Lo que no hace, a propósito» y «Lo que le falta». Campos `distinta`, `tambien`, `aProposito` y `falta` en `src/content/esquema.mjs`. Hecha en las cuatro. Los puntos fuertes de Tiempo y Cuaderno (esta con cuatro) los eligió Álvaro; los de Finanzas se escribieron a criterio de Claude por encargo suyo y están por leer. Los cuatro de Dosier los eligió Álvaro en el 011.

## Pendiente
- Del usuario:
  - Del 011: renombrar la carpeta `PersonalOS` a `Dosier` (antes, cerrar la sesión que sigue abierta dentro), leer la ficha y el texto de Dosier, mirar sus capturas nuevas con fotos y pedir el enlace a la Play Store cuando Google la apruebe.
  - Leer la ficha nueva de Finanzas, que no ha revisado.
  - Del 010: leer `/sobre-mi/` entera para ver si el paso a «El proyecto» suena bien y abrir el menú en el móvil.
  - Leer los textos nuevos del 003, los rótulos del 004, las frases de las láminas de Cristal del 005 y los retoques de voz y los dudosos del 007 (las listas están en sus entregas).
  - Mirar en el móvil los esquemas animados y el viaje de la tarjeta de Tiempo de la portada a su página.
  - Leer la «idea» de Finanzas y la frase nueva de Privacidad, que son borradores del 002.
  - Decidir si se quiere `www` redirigiendo a la dirección sin `www` (hoy `www.trastealabs.com` no existe y da error).
  - De la auditoría, lo que es decisión suya: el título nuevo de la portada y el de Tiempo, la imagen al compartir (hoy el icono cuadrado), la galería de Tiempo con cuatro capturas en filas de tres, el botón del menú que pisa texto en el móvil, el peso 300 del texto de lectura y la frase de Tiempo que dice «un widget» teniendo dos.
  - Mirar en el OPPO que los puntos se ven igual de fluidos.
  - Decir si Finanzas apunta los pagos leyendo el aviso del banco.
  - Del 008: mirar si los datos inventados de las capturas le parecen creíbles y leer sus textos (`alt`, `pie` y la frase).
  - Del 009: mirar las capturas nuevas de Tiempo y leer los dos `alt` nuevos (widgets y ajustes), y avisar cuando quiera retomar Cuaderno para su vuelta de capturas y otro pantallazo.
- Al sacar una versión nueva de Tiempo: volver a compilar la web (paso en `docs/publicar.md`).
- Para más adelante: más entradas del blog, créditos, inglés, un vídeo corto de cada aplicación, capturas con datos inventados de Cuaderno, casos de estudio, y llevar a `global.css` los estilos de bloques y de «las otras» que se repiten en las páginas de aplicación y de «detrás».

## Decisiones que siguen vigentes
- Se publica directamente en trastealabs.com y el repo es público.
- No se recoge ningún dato de quien visita. De visitas, solo lo que ya cuenta Cloudflare al servir la web. El navegador recuerda, solo durante la visita, si ya se vio la entrada de la portada y si se paró el movimiento.
- La versión y el tamaño de Tiempo se leen de GitHub al compilar, nunca desde el navegador.
- El diseño es el de `DESIGN.md` (rediseño del 28-11-2026).
- «Cómo se hacen» tiene índice en `/detras/` y su nombre en el menú está solo en `src/lib/sitio.ts`. Los borradores del blog (`borrador: true`) no se publican.
