# Estado del proyecto

Actualizado: 28-11-2026 (encargo 007)

## Encargo en curso
007-retoques · fase: entregado

Entrega en `docs/encargos/007-retoques/entrega.md`. Vuelta atrás: etiqueta `antes-007`.

## Qué hay hecho
- **Web publicada en https://trastealabs.com** con el rediseño del 28-11-2026. Fondo blanco roto, letra fina y puntos de fondo. Portada con carga y contador, logo de puntos, las cuatro aplicaciones y «Lo que hay detrás». Catálogo, páginas de aplicación (Tiempo con descarga), sobre mí, el proyecto, privacidad y el 404.
- **«Lo que hay detrás».** Índice en `/detras/`, con entrada en el menú y el pie. Becario, Cristal, Consumo e Investigación tienen su página en `/detras/<pieza>/`, salida de la colección `src/content/detras/`, con «qué hace y qué no» con los textos de Álvaro (007). Cristal cuenta cómo funciona en seis láminas, sin pasos debajo. Las cabeceras de «detrás» y de aplicación llevan al pie la pista «Sigue bajando» (`Pista.astro`).
- **Letra.** Cuatro tamaños de texto corrido en `global.css` (entrada, lectura, secundario, etiqueta). Los nombres grandes no se parten.
- **Esquemas de «cómo funciona».** Cada página de «detrás» y la entrada del blog llevan un dibujo animado hecho a mano (`src/components/esquemas/`, `src/scripts/esquemas.ts`), con los pasos como pies que se pulsan. El embudo de Investigación fluye sin parar mientras está en pantalla.
- **Blog** en `/blog/`, con «Blog» en el menú y el pie, la primera entrada («Cómo se ha hecho esta web») y el canal `/rss.xml`.
- **Capturas.** Tarjeta apaisada común y visor que abre el móvil en grande con un zoom suave (`Tarjeta.astro`, `Visor.astro`). La tarjeta de cada aplicación lleva las mismas capturas en la portada, el catálogo y su página, y viaja entre ellas. Tiempo con capturas a 720 px, widgets y «Ambientes».
- **Catálogo.** En el móvil, las cuatro filas llevan su tarjeta al lado del nombre (la de las aplicaciones sin capturas, con el nombre dentro). Sin la plataforma debajo del nombre, que solo sale en la página de cada aplicación.
- `check` en verde (49 tests): colecciones, sin red hacia GitHub, sin peticiones a otros dominios, voz, enlaces, textos aprobados, «detrás», blog y RSS.
- Cloudflare (Worker `trastealabs`) publica cada push a `main`. «Usar siempre HTTPS» está activado.

## Pendiente
- Del usuario:
  - Leer los textos nuevos del 003, los rótulos del 004, las frases de las láminas de Cristal del 005 y los retoques de voz y los dudosos del 007 (las listas están en sus entregas).
  - Mirar en el móvil los esquemas animados y el viaje de la tarjeta de Tiempo de la portada a su página.
  - Leer la «idea» de Finanzas y la frase nueva de Privacidad, que son borradores del 002.
  - Decidir si se quiere `www` redirigiendo a la dirección sin `www`.
  - Decir si Finanzas apunta los pagos leyendo el aviso del banco.
- Al sacar una versión nueva de Tiempo: volver a compilar la web (paso en `docs/publicar.md`).
- Para más adelante: más entradas del blog, créditos, inglés, un vídeo corto de cada aplicación, capturas con datos de prueba de las aplicaciones no publicadas, casos de estudio, y llevar a `global.css` los estilos de bloques y de «las otras» que se repiten en las páginas de aplicación y de «detrás».

## Decisiones que siguen vigentes
- Se publica directamente en trastealabs.com y el repo es público.
- No se recoge ningún dato de quien visita. De visitas, solo lo que ya cuenta Cloudflare al servir la web. El navegador recuerda, solo durante la visita, si ya se vio la carga y si se paró el movimiento.
- La versión y el tamaño de Tiempo se leen de GitHub al compilar, nunca desde el navegador.
- El diseño es el de `DESIGN.md` (rediseño del 28-11-2026).
- «Lo que hay detrás» tiene índice en `/detras/` y su nombre en el menú está solo en `src/lib/sitio.ts`. Los borradores del blog (`borrador: true`) no se publican.
