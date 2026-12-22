# Publicar la web

La web se publica con Cloudflare Workers Builds, conectado al repo de GitHub `TrasteaLabs/trastealabs.com`. La configuración del Worker está en `wrangler.jsonc` (nombre `trastealabs`, ficheros de `./dist`, sin código en el servidor).

Los nombres de los menús de Cloudflare cambian de vez en cuando. Si alguno no coincide, busca el más parecido o sigue la documentación oficial.

## Pasos

1. Entra en el panel de Cloudflare (https://dash.cloudflare.com) con la cuenta del estudio.
2. Ve a la sección de Workers y Pages y elige crear una aplicación nueva.
3. Elige importar un repositorio de GitHub. Cuando GitHub pida acceso, da permiso solo al repo `TrasteaLabs/trastealabs.com`, no a todos.
4. Rama de producción `main`.
5. Comando de compilación `npm run build`.
6. Comando de despliegue `npx wrangler deploy`. Lee `wrangler.jsonc` y sube lo que hay en `./dist`.
7. Si la compilación falla por la versión de Node, añade la variable de entorno `NODE_VERSION` con el valor `22`.
8. Guarda y deja que haga el primer despliegue.
9. Entra en el Worker, ve a Configuración, y en la parte de dominios y rutas añade el dominio personalizado `trastealabs.com`. Si quieres también `www`, añádelo y haz que redirija a `trastealabs.com`.

## Avisos

- No borres el registro TXT `_gh-TrasteaLabs-o` del DNS. Es lo que verifica la organización en GitHub.
- No actives Cloudflare Web Analytics con su script. Es un script de terceros y la política de seguridad de `public/_headers` lo bloquearía. Las cifras de visitas que Cloudflare da por servir la web ya bastan.

## Comprobar que salió bien

1. Abre https://trastealabs.com.
2. Mira que se ve la portada.
3. Entra en la página de una aplicación publicada y comprueba que el botón «Descargar» baja el fichero.

## Después

Cada push a `main` publica la web sola, sin hacer nada más.

La versión, el tamaño y la fecha de Tiempo se leen de GitHub al compilar. Cuando publiques una versión nueva de Tiempo, vuelve a compilar la web para que lo diga bien. En el panel, entra en el Worker, abre Deployments (o Despliegues) y repite el último despliegue. El botón de descarga baja siempre la última versión, aunque el texto se haya quedado viejo.

El botón baja el fichero sin pasar por la página de GitHub. Funciona porque cada versión estable de Tiempo, Cuaderno y Dosier lleva una copia con un nombre que no cambia (`tiempo.apk`, `cuaderno.apk` y `dosier.apk`). La publica el flujo `estable` de cada repositorio. Si el enlace diera error 404 es que falta esa copia, y se pone con `gh workflow run descarga.yml --repo TrasteaLabs/<aplicación>`.

## Volver atrás

En el panel, entra en el Worker, abre Deployments (o Despliegues) y despliega una versión anterior.

## Documentación oficial

- Workers Builds, la compilación conectada a Git: https://developers.cloudflare.com/workers/ci-cd/builds/
- Ficheros estáticos en Workers: https://developers.cloudflare.com/workers/static-assets/
- Dominios personalizados: https://developers.cloudflare.com/workers/configuration/routing/custom-domains/
