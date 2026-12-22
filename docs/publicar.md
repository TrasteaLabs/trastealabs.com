# Publicar la web

La web se publica con Cloudflare Workers Builds, conectado al repo de GitHub `TrasteaLabs/trastealabs.com`. La configuración del Worker está en `wrangler.jsonc` (nombre `trastealabs`, ficheros de `./dist` y el código de `worker/` para la portada).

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

## El idioma de la portada

Hay un trozo de código en Cloudflare, `worker/`, que solo corre al pedir la portada (`/`). Si alguien llega de fuera con el navegador en un idioma que no es español (ni catalán, gallego, euskera o asturiano), lo lleva a `/en/`. No mira la dirección IP ni el país y no guarda nada. Si algo falla, o el navegador no dice su idioma, sale la portada española. Las demás páginas se sirven sin pasar por él, salvo las direcciones que no existen, que pasan por él sin que haga nada.

El plan gratuito de Workers tiene un tope diario de peticiones que ejecutan código. Las páginas y las imágenes no cuentan, la portada sí.

Para comprobarlo:

- `curl -sI https://trastealabs.com/ -H "Accept-Language: en-US" -H "Sec-Fetch-Dest: document" -H "Sec-Fetch-Site: none"` tiene que dar 302 a `/en/`.
- `curl -sI https://trastealabs.com/` tiene que dar 200.

Para quitarlo, borra `main`, `binding` y `run_worker_first` de `wrangler.jsonc` y haz push. La web sigue igual en los dos idiomas, y quien entre en la portada con otro idioma verá la española con su botón para cambiar.

## Volver atrás

En el panel, entra en el Worker, abre Deployments (o Despliegues) y despliega una versión anterior.

## Documentación oficial

- Workers Builds, la compilación conectada a Git: https://developers.cloudflare.com/workers/ci-cd/builds/
- Ficheros estáticos en Workers: https://developers.cloudflare.com/workers/static-assets/
- Dominios personalizados: https://developers.cloudflare.com/workers/configuration/routing/custom-domains/
