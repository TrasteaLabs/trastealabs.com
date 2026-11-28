# Estado del proyecto

Actualizado: 28-11-2026

## Encargo en curso
002-rediseno · fase: construcción (bloque 6 de 6)

Plan en `docs/encargos/002-rediseno/plan.md`. Rediseño completo a partir de la prueba de portada aprobada. Se trabaja en una rama y `main` no cambia hasta el final.

## Qué hay hecho
- Primera versión de la web en `main` (entrega en `docs/encargos/001-primera-version/entrega.md`). Tiene portada con el símbolo en 3D, catálogo, una página por aplicación (Tiempo con descarga), sobre mí, el proyecto, privacidad y 404.
- `check` en verde, con tests de la colección, sin red hacia GitHub, sin peticiones a otros dominios, voz y enlaces.
- **Publicada el 27-11-2026 en https://trastealabs.com.** Cloudflare (Worker `trastealabs`) está conectado al repo y cada push a `main` la publica sola. GitHub solo le da acceso a este repo. Comprobado sobre la publicada que cargan todas las páginas, el 404, el símbolo en 3D y la descarga de Tiempo, sin nada bloqueado por la política de seguridad. «Usar siempre HTTPS» está activado en Cloudflare, así que `http://` redirige a `https://`.

## Pendiente
- Del usuario:
  - Probar el 3D en el móvil con la web publicada.
  - Decidir si se quiere `www` redirigiendo a la dirección sin `www` (hoy `www` no existe).
  - Leer los textos sobre la web.
  - Decir si Finanzas apunta los pagos leyendo el aviso del banco.
- Al sacar una versión nueva de Tiempo: volver a compilar la web (paso en `docs/publicar.md`).
- Para más adelante: inglés, créditos, capturas con datos de prueba de las aplicaciones no publicadas, método, casos de estudio y blog.

## Decisiones que siguen vigentes
- Se publica directamente en trastealabs.com y el repo es público desde el primer commit.
- No se recoge ningún dato de quien visita. De visitas, solo lo que ya cuenta Cloudflare al servir la web.
- La versión y el tamaño de Tiempo se leen de GitHub al compilar, nunca desde el navegador.
