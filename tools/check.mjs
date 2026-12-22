// El check de la casa: un solo comando que sale con 0 si todo va bien.
// 1) Nada que avise a terceros de quien visita la web.
// 2) La voz: palabras y tics que no se publican.
// 3) Que cada texto en español tenga su inglés al día (tools/huellas.mjs).
// 4) Si ya hay proyecto (package.json), compila y pasa los tests.
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join, extname, sep } from 'node:path';
import { spawnSync } from 'node:child_process';
import { revisarHuellas } from './huellas.mjs';

const TEXTO = new Set(['.astro', '.md', '.mdx', '.html', '.css', '.js', '.mjs', '.ts', '.json', '.svg', '.txt']);
const TERCEROS = [/fonts\.googleapis\.com/, /fonts\.gstatic\.com/, /googletagmanager/, /google-analytics/, /\bgtag\(/, /plausible\.io/, /cdn\.jsdelivr\.net/, /unpkg\.com/];
// La voz solo se mira en lo que lee la gente: páginas y contenido.
const VOZ = [
  [/\bIA\b/, 'se escribe «inteligencia artificial», no «IA»'],
  [/hech[oa]s? con cariño/i, '«hecho con cariño» no; la dedicación sí'],
  [/cabe destacar|en definitiva|sin duda|sumérgete|siguiente nivel|revolucionari/i, 'muletilla de anuncio'],
  [/—/, 'raya larga para incisos'],
];

function* ficheros(dir) {
  if (!existsSync(dir)) return;
  for (const n of readdirSync(dir)) {
    const p = join(dir, n);
    if (statSync(p).isDirectory()) yield* ficheros(p);
    else if (TEXTO.has(extname(n))) yield p;
  }
}

const fallos = [];
for (const dir of ['src', 'public', 'worker']) {
  for (const f of ficheros(dir)) {
    const lineas = readFileSync(f, 'utf8').split('\n');
    const esContenido = f.split(sep).some((p) => ['pages', 'content', 'textos'].includes(p));
    lineas.forEach((l, i) => {
      for (const r of TERCEROS) if (r.test(l)) fallos.push(`${f}:${i + 1} llama a un tercero (${r.source})`);
      if (esContenido) for (const [r, por] of VOZ) if (r.test(l)) fallos.push(`${f}:${i + 1} voz: ${por}`);
    });
  }
}

fallos.push(...revisarHuellas());

function corre(orden) {
  const r = spawnSync(orden, { stdio: 'inherit', shell: true });
  if (r.status !== 0) fallos.push(`falló: ${orden}`);
}
if (existsSync('package.json')) {
  const scripts = JSON.parse(readFileSync('package.json', 'utf8')).scripts ?? {};
  if (scripts.build) corre('npm run build');
  if (scripts.test) corre('npm test');
}

if (fallos.length) {
  console.error(fallos.join('\n'));
  console.error(`check: ${fallos.length} fallo(s)`);
  process.exit(1);
}
console.log('check: bien');
