# Estado del proyecto

Actualizado: 28-11-2026

## Encargo en curso
003-detras-y-blog · fase: entregado

Entrega en `docs/encargos/003-detras-y-blog/entrega.md`. Vuelta atrás: etiqueta `antes-003`.

## Qué hay hecho
- **Web publicada en https://trastealabs.com** con el rediseño del 28-11-2026. Fondo blanco roto, letra fina y puntos de fondo. Portada con carga y contador, logo de puntos, las cuatro aplicaciones y «Lo que hay detrás». Catálogo, páginas de aplicación (Tiempo con descarga), sobre mí, el proyecto, privacidad y el 404.
- **«Lo que hay detrás».** Becario, Cristal, Consumo e Investigación tienen su página en `/detras/<pieza>/`, salida de la colección `src/content/detras/`. Las filas de la portada y de `/proyecto/` llevan a ellas.
- **Blog** en `/blog/`, con «Blog» en el menú y el pie, la primera entrada («Cómo se ha hecho esta web») y el canal `/rss.xml`.
- **Capturas.** Tarjeta apaisada común y visor que abre el móvil en grande (`Tarjeta.astro`, `Visor.astro`). Tiempo con capturas a 720 px, widgets y «Ambientes».
- `check` en verde (31 tests): colecciones, sin red hacia GitHub, sin peticiones a otros dominios, voz, enlaces, textos aprobados, «detrás», blog y RSS.
- Cloudflare (Worker `trastealabs`) publica cada push a `main`. «Usar siempre HTTPS» está activado.

## Pendiente
- Del usuario:
  - Leer los textos nuevos del 003, que son borradores (la lista, página por página, está en su entrega).
  - Mirar la web en el móvil (carga, logo de puntos, fluidez al bajar y el visor de capturas).
  - Leer la «idea» de Finanzas y la frase nueva de Privacidad, que son borradores del 002.
  - Decidir si se quiere `www` redirigiendo a la dirección sin `www`.
  - Decir si Finanzas apunta los pagos leyendo el aviso del banco.
- Al sacar una versión nueva de Tiempo: volver a compilar la web (paso en `docs/publicar.md`).
- Para más adelante: más entradas del blog, créditos, inglés, un vídeo corto de cada aplicación, capturas con datos de prueba de las aplicaciones no publicadas, casos de estudio, y llevar a `global.css` los estilos de filas y bloques que hoy se repiten en tres páginas.

## Decisiones que siguen vigentes
- Se publica directamente en trastealabs.com y el repo es público.
- No se recoge ningún dato de quien visita. De visitas, solo lo que ya cuenta Cloudflare al servir la web. El navegador recuerda, solo durante la visita, si ya se vio la carga y si se paró el movimiento.
- La versión y el tamaño de Tiempo se leen de GitHub al compilar, nunca desde el navegador.
- El diseño es el de `DESIGN.md` (rediseño del 28-11-2026).
- No hay página índice `/detras/`: el índice es la sección de la portada. Los borradores del blog (`borrador: true`) no se publican.
