// Junta los datos de un fichero español con los textos de su gemelo inglés. Si al inglés le falta o le sobra algo (una
// captura, una línea de una lista), falla y dice qué, para que nunca salga una página a medias.

const LISTAS = ['distinta', 'tambien', 'aProposito', 'falta', 'hace', 'noHace', 'instalar'];
const OPCIONALES = ['tituloSeo', 'pesoAprox'];

const falla = (id, que) => {
  throw new Error(`src/content/en: «${id}» ${que}`);
};

/** Casa una lista española con los textos ingleses por una clave, no por su posición. */
function casar(id, campo, lista, textos, clave) {
  const claves = lista.map(clave);
  const sobra = Object.keys(textos).find((k) => !claves.includes(k));
  if (sobra) falla(id, `tiene «${sobra}» en ${campo} y el español no`);
  return lista.map((x, i) => {
    const suyo = textos[claves[i]];
    if (!suyo) falla(id, `no tiene «${claves[i]}» en ${campo}`);
    return [x, suyo];
  });
}

const deCaptura = (c) => c.src.split('/').pop().replace(/\.\w+$/, '');
const capturas = (id, campo, es, en) =>
  casar(id, campo, es ?? [], en ?? {}, deCaptura).map(([c, t]) => {
    if (!!c.pie !== !!t.pie) falla(id, `no lleva el pie de «${deCaptura(c)}» como el español`);
    return { ...c, ...t };
  });

const mismoLargo = (id, campo, es, en) => {
  if ((es ?? []).length !== (en ?? []).length) falla(id, `tiene ${(en ?? []).length} en «${campo}» y el español ${(es ?? []).length}`);
};

export function unirApp(id, es, en) {
  const { huella, capturas: c, ambientes, creditosFotos, fuentes, ...textos } = en;
  for (const campo of LISTAS) mismoLargo(id, campo, es[campo], en[campo]);
  for (const campo of OPCIONALES) if (!!es[campo] !== !!en[campo]) falla(id, `no lleva «${campo}» como el español`);
  if (es.notaCapturas && !en.notaCapturas) falla(id, 'no tiene «notaCapturas»');
  return {
    ...es,
    ...textos,
    capturas: capturas(id, 'capturas', es.capturas, c),
    ambientes: capturas(id, 'ambientes', es.ambientes, ambientes),
    creditosFotos: casar(id, 'creditosFotos', es.creditosFotos ?? [], creditosFotos ?? {}, (f) => f.autor).map(([f, t]) => ({ ...f, ...t })),
    fuentes: casar(id, 'fuentes', es.fuentes ?? [], fuentes ?? {}, (f) => f.nombre).map(([f, detalle]) => ({ ...f, detalle })),
  };
}

export function unirPieza(id, es, en) {
  const { huella, ...textos } = en;
  mismoLargo(id, 'pasos', es.pasos, en.pasos);
  return { ...es, ...textos };
}

export function unirEntrada(id, es, en) {
  const { huella, ...textos } = en;
  return { ...es, ...textos };
}
