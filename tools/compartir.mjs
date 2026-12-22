// Hace las imágenes que salen al compartir un enlace de la web (WhatsApp, redes): una del estudio y una por aplicación,
// de 1200 × 630, en public/compartir/, y las mismas en inglés en public/compartir/en/. Se pasa a mano al cambiar un lema o las dos primeras capturas de una aplicación,
// o al añadir una: node tools/compartir.mjs
// Las pinta el Chrome del ordenador con la letra, los colores y el logo de la web. Si Chrome está en otro sitio, CHROME_PATH.
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { execFile } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { parse } from 'yaml';
import sharp from 'sharp';

const ANCHO = 1200;
const ALTO = 630;
const SALIDA = join('public', 'compartir');
const CHROME = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
].find((r) => r && existsSync(r));
if (!CHROME) throw new Error('No encuentro Chrome. Dile dónde está con CHROME_PATH.');

const publico = (ruta) => pathToFileURL(resolve(join('public', ruta))).href;
const dirApps = join('src', 'content', 'apps');
const datosDe = (f) => parse(readFileSync(f, 'utf8').split(/^---\r?$/m)[1]);
const apps = readdirSync(dirApps)
  .filter((f) => f.endsWith('.md'))
  .map((f) => ({ id: f.slice(0, -3), ...datosDe(join(dirApps, f)), lemaEn: datosDe(join('src', 'content', 'en', 'apps', f)).lema }))
  .sort((a, b) => a.orden - b.orden);
const pantallas = (app) => (app.capturas ?? []).filter((c) => c.alto > c.ancho);
const movil = (c) => `<span class="movil"><img src="${publico(c.src)}"></span>`;

const estilo = `
  @font-face { font-family: Manrope; src: url(${publico('fuentes/manrope-latin.woff2')}); font-weight: 200 800; }
  * { box-sizing: border-box; margin: 0; }
  body { position: relative; width: ${ANCHO}px; height: ${ALTO}px; overflow: hidden; background: #ebebe7; color: #15171c; font-family: Manrope; -webkit-font-smoothing: antialiased; }
  .txt { position: absolute; left: 72px; top: 0; bottom: 0; width: 520px; display: flex; flex-direction: column; justify-content: center; }
  h1 { font-size: 118px; font-weight: 200; line-height: 1; letter-spacing: -0.05em; }
  p { margin-top: 26px; font-size: 34px; font-weight: 300; line-height: 1.3; letter-spacing: -0.02em; text-wrap: balance; }
  .logo { position: absolute; left: 65px; bottom: 56px; height: 34px; }
  /* El logo del kit lleva aire alrededor; así su dibujo queda a plomo con el texto. */
  .grande { width: 420px; margin-left: -15px; }
  .fondo { position: absolute; right: 0; top: 0; bottom: 0; width: 560px; background: radial-gradient(130% 100% at 14% 0%, color-mix(in oklab, var(--tinte) 20%, #dcdcd7) 0%, #dcdcd7 64%); }
  .movil { position: absolute; width: 226px; aspect-ratio: 9 / 20; border-radius: 9.5% / 4.3%; overflow: hidden; background: #0f1114; box-shadow: 0 0 0 5px #0f1114, 0 0 0 6px rgb(255 255 255 / 0.2), 0 40px 60px -34px rgb(21 23 28 / 0.6); }
  .movil img { display: block; width: 100%; height: 100%; object-fit: cover; }
  .fondo .movil:nth-child(1) { left: 40px; top: 52px; }
  .fondo .movil:nth-child(2) { left: 304px; top: 100px; }
  .tres { width: 664px; }
  .tres .movil { width: 180px; }
  .tres .movil:nth-child(1) { left: 34px; top: 115px; }
  .tres .movil:nth-child(2) { left: 242px; top: 79px; }
  .tres .movil:nth-child(3) { left: 450px; top: 151px; }
`;
const hoja = (cuerpo) => `<!doctype html><meta charset="utf-8"><style>${estilo}</style><body>${cuerpo}`;

const hojas = {};
for (const [carpeta, estudio] of [['', 'Aplicaciones de'], ['en/', 'Apps by']])
  hojas[`${carpeta}trastea-labs`] = hoja(`
    <div class="txt"><img class="grande" src="${publico('logo/trastea-horizontal-color.svg')}"><p>${estudio}<br>Álvaro García</p></div>
    <div class="fondo tres" style="--tinte:#dcdcd7">${apps.slice(0, 3).map((a) => movil(pantallas(a)[0])).join('')}</div>`);
for (const a of apps) for (const [carpeta, lema] of [['', a.lema], ['en/', a.lemaEn]]) {
  hojas[`${carpeta}${a.id}`] = hoja(`
    <div class="txt"><h1>${a.nombre}</h1><p>${lema}</p></div>
    <img class="logo" src="${publico('logo/trastea-horizontal-color.svg')}">
    <div class="fondo" style="--tinte:${a.color ?? '#dcdcd7'}">${pantallas(a).slice(0, 2).map(movil).join('')}</div>`);
}

mkdirSync(join(SALIDA, 'en'), { recursive: true });
const taller = mkdtempSync(join(tmpdir(), 'compartir-'));
try {
  // De cinco en cinco, cada una con su perfil de Chrome para que no se pisen.
  const pinta = async ([nombre, html]) => {
    const suelto = nombre.replace('/', '-');
    const pagina = join(taller, `${suelto}.html`);
    const foto = join(taller, `${suelto}.png`);
    writeFileSync(pagina, html);
    // La ventana va más alta que la imagen, porque Chrome le quita a lo alto la barra que no se ve; luego se recorta.
    const orden = [
      '--headless=new',
      '--disable-gpu',
      '--hide-scrollbars',
      '--allow-file-access-from-files',
      `--user-data-dir=${join(taller, `perfil-${suelto}`)}`,
      `--window-size=${ANCHO},${ALTO + 200}`,
      '--virtual-time-budget=3000',
      `--screenshot=${foto}`,
      pathToFileURL(pagina).href,
    ];
    const queja = await new Promise((ok) => execFile(CHROME, orden, (_, __, error) => ok(error)));
    if (!existsSync(foto)) throw new Error(`Chrome no ha pintado ${nombre}: ${queja}`);
    const jpg = join(SALIDA, `${nombre}.jpg`);
    await sharp(foto).extract({ left: 0, top: 0, width: ANCHO, height: ALTO }).jpeg({ quality: 86, mozjpeg: true }).toFile(jpg);
    console.log(`${jpg} (${Math.round(statSync(jpg).size / 1024)} KB)`);
  };
  const todas = Object.entries(hojas);
  while (todas.length) await Promise.all(todas.splice(0, 5).map(pinta));
} finally {
  rmSync(taller, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}
