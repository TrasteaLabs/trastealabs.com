// La versión y el tamaño de la última versión de una aplicación, leídos de la API de GitHub al compilar.
// Nunca desde el navegador de quien visita. Si la API falla o no hay red, la web compila igual sin esos datos.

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

async function pide(repoApi: string): Promise<Version | null> {
  try {
    const r = await fetch(`${BASE}/${repoApi}/releases/latest`, {
      headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'trastealabs.com-compilacion' },
      signal: AbortSignal.timeout(6000),
    });
    if (!r.ok) throw new Error(`GitHub respondió ${r.status}`);
    const d = await r.json();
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
