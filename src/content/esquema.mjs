// Los campos fijos de cada colección (aplicaciones, «Cómo se hacen» y el blog).
// Lo usa la colección de Astro (src/content.config.ts) y también los tests.
// Publicar una aplicación más adelante es pasar su estado a «publicada» y añadirle capturas y descarga.
import { z } from 'astro/zod';

const captura = z.object({ src: z.string().startsWith('/'), alt: z.string().min(1), ancho: z.number(), alto: z.number(), pie: z.string().optional() });

const color = z.string().regex(/^#[0-9A-Fa-f]{6}$/, 'color en hexadecimal, como #3D5A8A');

export const esquemaApp = z
  .object({
    nombre: z.string().min(1),
    orden: z.number().int(),
    estado: z.enum(['publicada', 'en camino']),
    /** El título de su página para los buscadores, si el nombre solo no dice qué es («Tiempo»). */
    tituloSeo: z.string().optional(),
    /** Qué es, en una frase. */
    frase: z.string().min(1),
    /** El lema de la portada y del catálogo. Elegido por Álvaro: no se reescribe. */
    lema: z.string().min(1),
    /** El arranque de su página. Empieza siempre por «La idea es», a propósito. */
    idea: z.string().startsWith('La idea es '),
    /** El texto corto de la tarjeta del catálogo. */
    tarjeta: z.string().min(1),
    /** Para qué aparato es. */
    plataforma: z.string().min(1),
    /** Los colores de la aplicación. Desde el rediseño la web no los usa, así que no son obligatorios. */
    color: color.optional(),
    colorTexto: color.optional(),
    acento: color.optional(),
    capturas: z.array(captura).default([]),
    /** La frase debajo de las capturas; sin ella, «Con datos de ejemplo». */
    notaCapturas: z.string().optional(),
    /** De dónde salen las fotos que salen dentro de las capturas, cuando su licencia pide citar al autor. */
    creditosFotos: z
      .array(z.object({ que: z.string().min(1), autor: z.string().min(1), licencia: z.string().min(1), enlace: z.string().url() }))
      .default([]),
    /** La misma pantalla con otro tiempo u otra hora, para enseñar cómo cambia el fondo. */
    ambientes: z.array(captura).default([]),
    /**
     * El fichero mismo, no la página de GitHub. Cada versión estable lleva una copia con nombre fijo (`tiempo.apk`), y por
     * eso `releases/latest/download/<nombre>.apk` baja siempre la última. La publica el repo de cada aplicación.
     */
    descarga: z.string().url().endsWith('.apk').optional(),
    /** Su versión para el navegador, si la tiene (Cuaderno, para el iPhone). */
    web: z.string().url().optional(),
    /** Dirección de la API de GitHub de su repo, para leer versión y tamaño al compilar. */
    repoApi: z.string().optional(),
    codigo: z.string().url().optional(),
    /** Su política de privacidad. La enlazan su página y la de Privacidad de la web. */
    privacidad: z.string().url().optional(),
    licencia: z.string().optional(),
    androidMinimo: z.string().optional(),
    /**
     * La ficha nueva (03-12-2026), que sustituye a «hace» y «noHace» en la aplicación que la tenga:
     * - `distinta`: las cosas que la hacen distinta (dos o tres; cuatro como mucho), cada una con su titular y una o dos frases.
     *   En el texto, «{peso}» se cambia por lo que ocupa la descarga (o por `pesoAprox` si no se pudo leer).
     * - `tambien`: lo demás que tiene, una línea cada cosa.
     * - `aProposito`: lo que no hace porque no quiere hacerlo (anuncios, cuentas, datos).
     * - `falta`: lo que le falta o todavía no tiene.
     */
    distinta: z.array(z.object({ titulo: z.string().min(1), texto: z.string().min(1) })).max(4).default([]),
    pesoAprox: z.string().optional(),
    tambien: z.array(z.string()).default([]),
    aProposito: z.array(z.string()).default([]),
    falta: z.array(z.string()).default([]),
    /** La ficha de antes: qué hace (o qué hace hoy) y qué no hace (o qué le falta). Sigue en las que no tienen la nueva. */
    hace: z.array(z.string()).default([]),
    noHace: z.array(z.string()).default([]),
    /** En qué punto está, en una o dos frases. */
    punto: z.string().min(1),
    instalar: z.array(z.string()).default([]),
    fuentes: z.array(z.object({ nombre: z.string(), detalle: z.string(), url: z.string().url().optional() })).default([]),
  })
  .superRefine((app, ctx) => {
    if (app.distinta.length === 0 && (app.hace.length === 0 || app.noHace.length === 0))
      ctx.addIssue({ code: 'custom', path: ['hace'], message: 'sin la ficha nueva («distinta»), hacen falta «hace» y «noHace»' });
    if (app.distinta.length > 0 && (app.tambien.length === 0 || app.aProposito.length + app.falta.length === 0))
      ctx.addIssue({ code: 'custom', path: ['distinta'], message: 'la ficha nueva necesita también «tambien» y «aProposito» o «falta»' });
    if (app.estado === 'publicada' && !app.descarga)
      ctx.addIssue({ code: 'custom', path: ['descarga'], message: 'una aplicación publicada necesita su enlace de descarga' });
    if (app.estado === 'en camino' && app.descarga)
      ctx.addIssue({ code: 'custom', path: ['descarga'], message: 'una aplicación en camino no enseña descarga' });
  });

// «Cómo se hacen»: Becario, Cristal, Consumo e Investigación. Un fichero por pieza en src/content/detras/,
// con su historia como cuerpo. Las filas de la portada salen de aquí (`nombre`, `tipo` y `texto`).
export const esquemaDetras = z.object({
  nombre: z.string().min(1),
  orden: z.number().int(),
  /** Qué es: «Plugin», «Lenguaje de diseño», «Método». */
  tipo: z.string().min(1),
  /** La frase de su fila en la portada. Aprobada por Álvaro: no se reescribe. */
  texto: z.string().min(1),
  /** El arranque de su página. Como en las aplicaciones, empieza siempre por «La idea es». */
  idea: z.string().startsWith('La idea es '),
  /** Cómo funciona, en pasos numerados. */
  pasos: z.array(z.string().min(1)).default([]),
  /** Qué hace y qué no hace, en prosa: un párrafo cada uno (encargo 005; antes eran listas). Con valor por defecto
   *  para que una caché de contenido antigua no rompa la compilación; los ficheros los traen siempre (lo mira un test). */
  queHace: z.string().default(''),
  queNoHace: z.string().default(''),
  /** En qué punto está, en una o dos frases. */
  punto: z.string().min(1),
  /** Dónde está el código, si es público. */
  codigo: z.string().url().optional(),
});

// El blog: una entrada por fichero en src/content/blog/. Las que llevan `borrador: true` no se publican.
export const esquemaBlog = z.object({
  titulo: z.string().min(1),
  fecha: z.coerce.date(),
  /** Una o dos frases para la lista del blog, los buscadores y el RSS. */
  resumen: z.string().min(1),
  borrador: z.boolean().default(false),
});

// --- El inglés (src/content/en/) ---
// Cada fichero lleva solo lo que se lee. Lo demás (colores, orden, estado, capturas, enlaces) se hereda del español en
// src/content/unir.mjs, y un campo que no sea de texto aquí no pasa el esquema. `huella` dice de qué español salió la
// traducción (tools/huellas.mjs).
const huella = z.string().regex(/^[0-9a-f]{12}$/, 'la huella la pone «node tools/huellas.mjs --al-dia <fichero>»');
/** Por el nombre de su fichero, sin carpeta ni extensión: `hoy` es /apps/cuaderno/hoy.webp. */
const textosCapturas = z.record(z.string(), z.strictObject({ alt: z.string().min(1), pie: z.string().optional() }));

export const esquemaAppEn = z.strictObject({
  huella,
  /** Qué quiere decir el nombre, que no se traduce. */
  significa: z.string().min(1),
  tituloSeo: z.string().optional(),
  frase: z.string().min(1),
  lema: z.string().min(1),
  idea: z.string().startsWith('The idea is '),
  tarjeta: z.string().min(1),
  plataforma: z.string().min(1),
  capturas: textosCapturas.default({}),
  notaCapturas: z.string().optional(),
  /** Por el nombre del autor de la foto. */
  creditosFotos: z.record(z.string(), z.strictObject({ que: z.string().min(1), licencia: z.string().optional() })).default({}),
  ambientes: textosCapturas.default({}),
  distinta: z.array(z.strictObject({ titulo: z.string().min(1), texto: z.string().min(1) })).default([]),
  pesoAprox: z.string().optional(),
  tambien: z.array(z.string()).default([]),
  aProposito: z.array(z.string()).default([]),
  falta: z.array(z.string()).default([]),
  hace: z.array(z.string()).default([]),
  noHace: z.array(z.string()).default([]),
  punto: z.string().min(1),
  instalar: z.array(z.string()).default([]),
  /** Por el nombre de la fuente. */
  fuentes: z.record(z.string(), z.string()).default({}),
});

export const esquemaDetrasEn = z.strictObject({
  huella,
  /** Solo «Investigación» cambia de nombre, porque es un método. */
  nombre: z.string().optional(),
  significa: z.string().optional(),
  tipo: z.string().min(1),
  texto: z.string().min(1),
  idea: z.string().startsWith('The idea is '),
  pasos: z.array(z.string().min(1)).default([]),
  queHace: z.string().min(1),
  queNoHace: z.string().min(1),
  punto: z.string().min(1),
});

export const esquemaBlogEn = z.strictObject({ huella, titulo: z.string().min(1), resumen: z.string().min(1) });
