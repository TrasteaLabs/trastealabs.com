// Saca la versión pequeña (360 px de ancho) de cada captura de public/apps/, al lado de la grande.
// La tarjeta ofrece las dos y el navegador elige: la pequeña para las tarjetas, la grande para el visor
// y las pantallas de mucha densidad. Se pasa a mano al añadir o cambiar capturas: node tools/capturas.mjs
// Usa sharp, que ya viene con Astro.
import { readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';

const ANCHO = 360;

function* webps(dir) {
  for (const n of readdirSync(dir)) {
    const p = join(dir, n);
    if (statSync(p).isDirectory()) yield* webps(p);
    else if (n.endsWith('.webp') && !n.endsWith(`-${ANCHO}.webp`)) yield p;
  }
}

for (const grande of webps(join('public', 'apps'))) {
  const { width } = await sharp(grande).metadata();
  if (!width || width <= ANCHO) continue;
  const chica = grande.replace(/\.webp$/, `-${ANCHO}.webp`);
  await sharp(grande).resize({ width: ANCHO }).webp({ quality: 82 }).toFile(chica);
  console.log(`${chica} (${Math.round(statSync(chica).size / 1024)} KB, la grande ${Math.round(statSync(grande).size / 1024)} KB)`);
}
