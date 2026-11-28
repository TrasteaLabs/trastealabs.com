# Estado del proyecto

Actualizado: 28-11-2026

## Encargo en curso
003-detras-y-blog · fase: construcción (bloque 5 de 5)

Plan en `docs/encargos/003-detras-y-blog/plan.md`. Páginas propias de Becario, Cristal, Consumo e Investigación, y el blog con su primera entrada.

El anterior, 002-rediseno, está entregado.

Entrega en `docs/encargos/002-rediseno/entrega.md`. Vuelta atrás: etiqueta `antes-002`.

## Qué hay hecho
- **Rediseño completo en `main` y publicado en https://trastealabs.com.** Fondo blanco roto, letra fina y puntos de fondo. La portada tiene carga con contador, el logo hecho de puntos, las cuatro aplicaciones y «Lo que hay detrás». El catálogo, las páginas de aplicación (Tiempo con descarga), sobre mí, el proyecto, privacidad y el 404 van con el mismo aspecto. El 3D ya no está.
- **Capturas.** Todas van en la misma tarjeta apaisada (`src/components/Tarjeta.astro`) y en la página de aplicación, al pulsar una, el móvil crece hasta el centro y dentro se pasan todas (`Visor.astro`). Tiempo tiene capturas nuevas a 720 px, un escritorio con los dos widgets y un bloque «Ambientes» (campo `ambientes` de su fichero). Los originales y cómo repetirlas están en la oficina, en `tmp/capturas/nuevas/`.
- `check` en verde, con tests de la colección, sin red hacia GitHub, sin peticiones a otros dominios, voz, enlaces y los textos aprobados del rediseño.
- Cloudflare (Worker `trastealabs`) publica cada push a `main`. «Usar siempre HTTPS» está activado.

## Pendiente
- Del usuario:
  - Mirar la web nueva en el móvil (carga, logo de puntos, fluidez al bajar).
  - Leer la «idea» de Finanzas, que es un borrador, y la frase nueva de Privacidad.
  - Decidir si se quiere `www` redirigiendo a la dirección sin `www` (hoy `www` no existe).
  - Decir si Finanzas apunta los pagos leyendo el aviso del banco.
- Al sacar una versión nueva de Tiempo: volver a compilar la web (paso en `docs/publicar.md`).
- Para más adelante: un vídeo corto de cada aplicación, páginas propias de Becario, Cristal, Consumo e Investigación, más texto en cada apartado de «Lo que hay detrás», inglés, créditos, capturas con datos de prueba de las aplicaciones no publicadas, casos de estudio y blog.

## Decisiones que siguen vigentes
- Se publica directamente en trastealabs.com y el repo es público.
- No se recoge ningún dato de quien visita. De visitas, solo lo que ya cuenta Cloudflare al servir la web. El navegador recuerda, solo durante la visita, si ya se vio la carga y si se paró el movimiento.
- La versión y el tamaño de Tiempo se leen de GitHub al compilar, nunca desde el navegador.
- El diseño es el de `DESIGN.md` (rediseño del 28-11-2026).
