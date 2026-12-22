// El Worker de Cloudflare. Corre solo en la portada (`run_worker_first` en wrangler.jsonc) y en lo que no existe como
// fichero. Todo lo demás se sirve de dist/ sin pasar por aquí. Cómo se quita, en docs/publicar.md.
import { vaAlIngles } from './entrada.mjs';

export default {
  /**
   * @param {Request} request
   * @param {{ ASSETS: { fetch: (r: Request) => Promise<Response> } }} env
   */
  async fetch(request, env) {
    try {
      const url = new URL(request.url);
      if (url.pathname === '/' && vaAlIngles(request.headers)) {
        return new Response(null, {
          status: 302,
          headers: {
            Location: `/en/${url.search}`,
            'Cache-Control': 'private, no-store',
            Vary: 'Accept-Language, Sec-Fetch-Dest, Sec-Fetch-Site',
          },
        });
      }
    } catch {
      // Ante cualquier error, la portada española.
    }
    return env.ASSETS.fetch(request);
  },
};
