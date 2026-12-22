// Que el inglés no se quede viejo. Cada fichero traducido guarda la huella del español del que salió. Si el español
// cambia y la huella no, el check falla y dice qué hay que repasar. También falla si a algo le falta su gemelo.
//
//   node tools/huellas.mjs                      dice qué está sin repasar
//   node tools/huellas.mjs --al-dia [ficheros]  pone la huella al día, DESPUÉS de repasar el inglés (sin ficheros, en todos)
//
// De las fichas solo cuenta lo que se lee: cambiar una dirección, un color o el orden no obliga a repasar nada.
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { parse } from 'yaml';

const ES = 'src/content';
const EN = 'src/content/en';
const TEXTOS = 'src/textos';
const leer = (f) => readFileSync(f, 'utf8').replace(/\r\n/g, '\n');
const partes = (texto) => {
  const m = texto.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  return m ? { datos: parse(m[1]), cuerpo: m[2].trim() } : { datos: {}, cuerpo: texto };
};
const fichero = (src) => src.split('/').pop();
const deCapturas = (lista) => (lista ?? []).map((c) => [fichero(c.src), c.alt, c.pie]);

/** Lo que se lee de cada tipo de ficha, que es lo que hay que traducir. Un campo nuevo de texto se añade aquí. */
const SE_LEE = {
  apps: (d) => [
    ...['nombre', 'tituloSeo', 'frase', 'lema', 'idea', 'tarjeta', 'plataforma', 'notaCapturas', 'distinta', 'pesoAprox'].map((c) => d[c]),
    ...['tambien', 'aProposito', 'falta', 'hace', 'noHace', 'punto', 'instalar'].map((c) => d[c]),
    deCapturas(d.capturas),
    deCapturas(d.ambientes),
    (d.creditosFotos ?? []).map((f) => [f.que, f.autor, f.licencia]),
    (d.fuentes ?? []).map((f) => [f.nombre, f.detalle]),
  ],
  detras: (d) => ['nombre', 'tipo', 'texto', 'idea', 'pasos', 'queHace', 'queNoHace', 'punto'].map((c) => d[c]),
  blog: (d) => [d.titulo, d.resumen],
};

const huellaDe = (dato) => createHash('sha256').update(JSON.stringify(dato)).digest('hex').slice(0, 12);

/** La huella del español. `tipo` es apps, detras o blog; sin tipo, el fichero entero. */
export function huella(texto, tipo) {
  const limpio = texto.replace(/\r\n/g, '\n');
  if (!tipo) return huellaDe(limpio);
  const { datos, cuerpo } = partes(limpio);
  return huellaDe([SE_LEE[tipo](datos), cuerpo]);
}

const lista = (dir) => (existsSync(dir) ? readdirSync(dir, { withFileTypes: true }).filter((f) => f.isFile()).map((f) => f.name) : []);

/** Cada texto español con su gemelo inglés. Los borradores del blog no cuentan. */
export function parejas() {
  const deFichas = Object.keys(SE_LEE).flatMap((tipo) =>
    lista(join(ES, tipo))
      .filter((f) => f.endsWith('.md') && partes(leer(join(ES, tipo, f))).datos.borrador !== true)
      .map((f) => ({ es: join(ES, tipo, f), en: join(EN, tipo, f), tipo })),
  );
  const largos = lista(join(TEXTOS, 'es')).map((f) => ({ es: join(TEXTOS, 'es', f), en: join(TEXTOS, 'en', f), tipo: undefined }));
  return [...deFichas, ...largos];
}

const LINEA = /^(\/\/ huella: |huella: ')([0-9a-f]{12})('?)$/m;

/** Lo que falla, en frases que dicen qué hacer. */
export function revisarHuellas() {
  const fallos = [];
  const pares = parejas();
  for (const { es, en, tipo } of pares) {
    if (!existsSync(en)) {
      fallos.push(`${es} no tiene su versión en inglés (${en})`);
      continue;
    }
    const suya = leer(en).match(LINEA)?.[2];
    if (suya !== huella(leer(es), tipo))
      fallos.push(`${es} ha cambiado. Repasa ${en} y después «node tools/huellas.mjs --al-dia ${en.replaceAll('\\', '/')}»`);
  }
  // Y al revés: un inglés sin español es un resto de algo que se quitó o cambió de nombre.
  const conocidos = new Set(pares.map((p) => p.en));
  for (const dir of [...Object.keys(SE_LEE).map((t) => join(EN, t)), join(TEXTOS, 'en')])
    for (const f of lista(dir)) {
      const en = join(dir, f);
      if (!conocidos.has(en) && !existsSync(en.replace(join(EN), join(ES)).replace(join(TEXTOS, 'en'), join(TEXTOS, 'es'))))
        fallos.push(`${en} no tiene su versión en español`);
    }
  return fallos;
}

function ponerAlDia(solo) {
  const quiere = new Set(solo.map((f) => join(f)));
  for (const { es, en, tipo } of parejas()) {
    if (quiere.size && !quiere.has(en) && !quiere.has(es)) continue;
    if (!existsSync(en)) continue;
    const texto = readFileSync(en, 'utf8');
    if (!LINEA.test(texto.replace(/\r\n/g, '\n'))) throw new Error(`${en} no lleva su línea de huella`);
    const nuevo = texto.replace(/(\/\/ huella: |^huella: ')[0-9a-f]{12}/m, (_, antes) => antes + huella(leer(es), tipo));
    if (nuevo !== texto) {
      writeFileSync(en, nuevo);
      console.log(`al día: ${basename(es)} → ${en}`);
    }
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [orden, ...solo] = process.argv.slice(2);
  if (orden === '--al-dia') ponerAlDia(solo);
  const fallos = revisarHuellas();
  console.log(fallos.join('\n') || 'huellas: todo el inglés está al día');
  process.exitCode = fallos.length ? 1 : 0;
}
