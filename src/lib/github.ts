// La versión y el tamaño de la última versión de una aplicación, leídos de la API de GitHub al compilar.
// Nunca desde el navegador de quien visita. Si la API falla o no hay red, la web compila igual sin esos datos.

import { get as httpGet } from 'node:http';
import { get as httpsGet } from 'node:https';

export interface Version {
  version: string;
  /** Tamaño del .apk en bytes. */
  bytes: number | null;
  fecha: Date | null;
}

const BASE = process.env.TRASTEA_GITHUB_API || 'https://api.github.com';
const recuerdo = new Map<string, Promise<Version | null>>();

export function ultimaVersion(repoApi: string): Promise<Version | null> {
  if (!recuerdo.has(repoApi)) recuerdo.set(repoApi, pide(repoApi));
  return recuerdo.get(repoApi)!;
}

// Sin fetch a propósito. La conexión que fetch deja abierta hace que Node, en Windows, a veces
// se caiga al terminar la compilación. Así la conexión se cierra al acabar cada petición.
function json(url: string): Promise<any> {
  return new Promise((ok, mal) => {
    const pedir = url.startsWith('https:') ? httpsGet : httpGet;
    const peticion = pedir(
      url,
      {
        agent: false,
        timeout: 6000,
        headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'trastealabs.com-compilacion' },
      },
      (r) => {
        if (r.statusCode !== 200) {
          r.resume();
          return mal(new Error(`GitHub respondió ${r.statusCode}`));
        }
        let texto = '';
        r.setEncoding('utf8');
        r.on('data', (c) => (texto += c));
        r.on('end', () => {
          try {
            ok(JSON.parse(texto));
          } catch (e) {
            mal(e);
          }
        });
        r.on('error', mal);
      },
    );
    peticion.on('timeout', () => peticion.destroy(new Error('sin respuesta en 6 s')));
    peticion.on('error', mal);
  });
}

async function pide(repoApi: string): Promise<Version | null> {
  try {
    const d = await json(`${BASE}/${repoApi}/releases/latest`);
    const apk = (d.assets ?? []).find((a: { name: string }) => a.name.endsWith('.apk'));
    const version = String(d.tag_name ?? '').replace(/^v/, '');
    if (!version) throw new Error('sin versión');
    return { version, bytes: apk?.size ?? null, fecha: d.published_at ? new Date(d.published_at) : null };
  } catch (e) {
    console.warn(`[github] No se pudo leer la última versión de ${repoApi} (${(e as Error).message}). Se compila sin versión ni tamaño.`);
    return null;
  }
}

/** 9058054 → «8,6 MB» */
export function megas(bytes: number): string {
  return `${(bytes / 1024 / 1024).toLocaleString('es-ES', { maximumFractionDigits: 1, minimumFractionDigits: 1 })} MB`;
}
