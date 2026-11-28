// Los campos fijos de cada aplicación. Lo usa la colección de Astro y también los tests.
// Publicar una aplicación más adelante es pasar su estado a «publicada» y añadirle capturas y descarga.
import { z } from 'astro/zod';

const captura = z.object({ src: z.string().startsWith('/'), alt: z.string().min(1), ancho: z.number(), alto: z.number(), pie: z.string().optional() });

const color = z.string().regex(/^#[0-9A-Fa-f]{6}$/, 'color en hexadecimal, como #3D5A8A');

export const esquemaApp = z
  .object({
    nombre: z.string().min(1),
    orden: z.number().int(),
    estado: z.enum(['publicada', 'en camino']),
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
    /** La misma pantalla con otro tiempo u otra hora, para enseñar cómo cambia el fondo. */
    ambientes: z.array(captura).default([]),
    descarga: z.string().url().optional(),
    /** Dirección de la API de GitHub de su repo, para leer versión y tamaño al compilar. */
    repoApi: z.string().optional(),
    codigo: z.string().url().optional(),
    licencia: z.string().optional(),
    androidMinimo: z.string().optional(),
    /** Qué hace (o qué hace hoy) y qué no hace (o qué le falta). */
    hace: z.array(z.string()).min(1),
    noHace: z.array(z.string()).min(1),
    /** En qué punto está, en una o dos frases. */
    punto: z.string().min(1),
    instalar: z.array(z.string()).default([]),
    fuentes: z.array(z.object({ nombre: z.string(), detalle: z.string(), url: z.string().url().optional() })).default([]),
  })
  .superRefine((app, ctx) => {
    if (app.estado === 'publicada' && !app.descarga)
      ctx.addIssue({ code: 'custom', path: ['descarga'], message: 'una aplicación publicada necesita su enlace de descarga' });
    if (app.estado === 'en camino' && app.descarga)
      ctx.addIssue({ code: 'custom', path: ['descarga'], message: 'una aplicación en camino no enseña descarga' });
  });
