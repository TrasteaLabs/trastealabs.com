// La web compila aunque la API de GitHub no conteste: Tiempo sale sin versión ni tamaño, pero con su descarga.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { readFileSync, rmSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const SALIDA = join('tmp', 'dist-sin-red');

test('compila sin red hacia GitHub', { timeout: 240_000 }, () => {
  rmSync(SALIDA, { recursive: true, force: true });
  const r = spawnSync(`npx astro build --outDir ${SALIDA}`, {
    shell: true,
    encoding: 'utf8',
    // Una dirección donde no contesta nadie.
    env: { ...process.env, TRASTEA_GITHUB_API: 'http://127.0.0.1:9' },
  });
  assert.equal(r.status, 0, `la compilación falló:\n${r.stdout}\n${r.stderr}`);
  assert.match(r.stdout + r.stderr, /No se pudo leer la última versión/);
  const html = readFileSync(join(SALIDA, 'apps', 'tiempo', 'index.html'), 'utf8');
  assert.match(html, /data-descarga/);
  assert.match(html, /Descargar la última versión/);
  assert.doesNotMatch(html, /Tamaño/);
  rmSync(SALIDA, { recursive: true, force: true });
  assert.equal(existsSync(SALIDA), false);
});
