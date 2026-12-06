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

## Del usuario
- [sofá] ¿Te valen la ficha de Dosier y su texto en primera persona, que son borradores, y sus seis capturas con fotos? · Me vale / Cambiarlo / Verlo · 011 · 2026-12-04
- [sofá] ¿Te vale la ficha de Finanzas? Son borradores míos la idea, los puntos fuertes y los textos y datos inventados de las capturas · Me vale / Cambiarla / Verla · 002 y 008 · 2026-11-28
- [sofá] ¿Te vale la frase nueva de Privacidad? Dice que el navegador recuerda, solo durante la visita, si ya viste la entrada y si paraste el movimiento · Me vale / Cambiarla · recomiendo Me vale · 002 · 2026-11-28
- [sofá] ¿Te valen los textos de «Cómo se hacen» y del blog? Son los borradores del 003, los rótulos de los dibujos del 004, las frases de las láminas de Cristal del 005 y las frases dudosas del 007 · Me valen / Cambiarlos / Verlos · 003 a 007 · 2026-11-28
- [sofá] ¿Suena bien en «Sobre mí» el paso a su segunda mitad, «El proyecto»? · Me vale / Cambiarlo / Verlo · 010 · 2026-11-30
- [sofá] ¿Te valen las capturas nuevas de Tiempo y los textos que las describen para quien no ve (widgets y ajustes)? · Me valen / Cambiarlos / Verlos · 009 · 2026-11-30
- [sofá] ¿Te valen los títulos para buscadores de la portada y de Tiempo, y que la frase de Tiempo diga «en un widget» teniendo varios? · Me valen / Cambiarlos / Verlos · auditoría · 2026-11-29
- [sofá] De la auditoría, ¿cambio la imagen al compartir (hoy el icono cuadrado), la galería de Tiempo en filas de tres, el botón del menú que pisa texto en el móvil y la letra tan fina del texto? · Verlo uno a uno / Cambiarlo todo / Dejarlo así · recomiendo Verlo uno a uno · auditoría · 2026-11-29
- [sofá] ¿Cuento en la web que Finanzas apunta los pagos leyendo el aviso del banco? Hoy esa parte está guardada sin usar y por eso la quité · No / Sí · recomiendo No · 001 · 2026-11-27
- [oppo] Abre trastealabs.com en el Oppo y mira que van fluidos los puntos de la portada, los dibujos animados de «Cómo se hacen», el viaje de la tarjeta de Tiempo a su página y el menú · Va bien / Algo falla · repaso · 2026-11-28
- [fuera] ¿Hacemos que www.trastealabs.com lleve a trastealabs.com? Hoy da error, y se pone en Cloudflare con el paso 9 de `docs/publicar.md` · Sí / No · recomiendo Sí · 001 · 2026-11-27

## Pendiente
- Al sacar una versión nueva de Tiempo: volver a compilar la web (paso en `docs/publicar.md`).
- Para más adelante: más entradas del blog, créditos, inglés, un vídeo corto de cada aplicación, capturas con datos inventados de Cuaderno, casos de estudio, y llevar a `global.css` los estilos de bloques y de «las otras» que se repiten en las páginas de aplicación y de «detrás».

## Decisiones que siguen vigentes
- Se publica directamente en trastealabs.com y el repo es público.
- No se recoge ningún dato de quien visita. De visitas, solo lo que ya cuenta Cloudflare al servir la web. El navegador recuerda, solo durante la visita, si ya se vio la entrada de la portada y si se paró el movimiento.
- La versión y el tamaño de Tiempo se leen de GitHub al compilar, nunca desde el navegador.
- El diseño es el de `DESIGN.md` (rediseño del 28-11-2026).
- «Cómo se hacen» tiene índice en `/detras/` y su nombre en el menú está solo en `src/lib/sitio.ts`. Los borradores del blog (`borrador: true`) no se publican.
