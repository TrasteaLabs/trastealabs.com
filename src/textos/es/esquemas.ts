// Los textos de los dibujos de «Cómo se hacen» y del blog (src/components/esquemas/) en español.
// Al cambiar algo aquí, repasa ../en/esquemas.ts y después `node tools/huellas.mjs --al-dia src/textos/es/esquemas.ts`.

const coma = (n: number) => n.toFixed(1).replace('.', ',');

export const antesDespues = {
  antes: {
    boton: 'Antes · 27 nov',
    alt: 'La portada de la primera versión, con fondo crema, el titular «Hago en casa las aplicaciones que necesito» en letra grande y el símbolo de Trastea Labs en 3D a la derecha.',
    pie: 'La primera versión, del 27 de noviembre. Fondo crema, titular grande y el símbolo en 3D.',
  },
  despues: {
    boton: 'Después · 28 nov',
    alt: 'La portada del rediseño, con fondo blanco roto, el logo de Trastea Labs dibujado con puntos en el centro y la frase de entrada abajo a la izquierda.',
    pie: 'El rediseño, del 28 de noviembre. El logo está hecho de puntos.',
  },
  elegir: 'Elegir la versión de la portada',
};

export const lineaWeb = {
  alt: 'La línea de tiempo de esta web. El 27 de noviembre, la primera versión, con el símbolo en 3D. El 28, el rediseño con el logo hecho de puntos, las capturas ampliables y, por último, las páginas de «Cómo se hacen» y este blog.',
  hitos: [
    { fecha: '27 nov', nombre: 'Primera versión', nota: 'Con el símbolo en 3D' },
    { fecha: '28 nov', nombre: 'Rediseño', nota: 'El logo, hecho de puntos' },
    { fecha: '28 nov', nombre: 'Capturas ampliables', nota: 'El móvil crece hasta el centro' },
    { fecha: '28 nov', nombre: 'Cómo se hacen y el blog', nota: 'Esta entrada' },
  ],
};

export const becario = {
  alt: 'El recorrido de un encargo en seis estaciones, de la idea a la entrega. Yo estoy en las cuatro primeras, que son la conversación, y en la última, cuando lo pruebo. La construcción va sola.',
  estaciones: ['La idea', 'Las preguntas', 'El plan', '«Adelante»', 'La construcción', 'La entrega'],
  conmigo: 'Conmigo',
  sola: 'Sola',
  conversacion: 'la conversación',
  construye: 'construye y comprueba',
  prueba: 'la prueba',
  hojaMeta: 'Un plan de verdad · encargo 003',
  hojaTitulo: 'Las páginas de «Cómo se hacen» y el blog',
  apartados: ['Qué se quiere y por qué', 'Qué no entra', 'Cómo se hace', 'Bloques', 'Cómo se comprueba', 'Del usuario'],
  leer: 'Leer el plan entero',
};

export const consumo = {
  coma,
  porciento: (n: number) => `${n} %`,
  sesionesNombres: ['Plan del encargo', 'Construcción', 'Revisión', 'Bloque rutinario'],
  ejemplo: 'Con datos de ejemplo',
  alt: (total: number, modelos: string) =>
    `Dibujo de la tarjeta de Consumo con datos de ejemplo. Arriba, 6,2 % del límite semanal, aprox. Debajo, cuatro sesiones que suman ${coma(total)} millones de tokens, el reparto por modelo (${modelos}) y los límites de la cuenta, el semanal al 41 % y el de cinco horas al 18 %.`,
  proyecto: 'Proyecto de ejemplo',
  sesiones: 'sesiones',
  delLimite: 'del límite semanal, aprox.',
  desde: (total: number) => `${coma(total)} M tokens desde lun 09:00`,
  tituloSesiones: 'Sesiones',
  trabajando: 'trabajando',
  acabada: 'acabada',
  modelos: 'Modelos',
  limites: 'Límites de la cuenta',
  semanal: 'Semanal · se renueva lun 09:00',
  cincoHoras: '5 horas · se renueva a las 15:10',
  ordenador: 'En este ordenador',
  semana: 'Esta semana',
  esteProyecto: 'este proyecto',
};

export const cristal = {
  fig: 'Fig.',
  titulos: ['La escena', 'El material', 'El contraste', 'Una pantalla entra', 'Al pulsar', 'La hoja'],
  repetir: 'Repetir',
  escena: {
    alt: 'La misma pantalla dos veces, a las 08:15 y a las 21:40. Detrás hay una escena quieta hecha de luz, que cambia con un fundido cuando cambia el dato, en este caso la hora.',
    fundido: 'fundido',
    pie: 'La misma pantalla por la mañana y por la noche. Lo que cambia es la luz de detrás, con un fundido.',
  },
  material: {
    alt: 'Tres capas sobre la misma escena de puntos. Arriba, una barra de cristal que desenfoca lo que tiene detrás. En medio, una tarjeta translúcida, sin desenfoque. Abajo, una hoja opaca.',
    cristal: 'Cristal · barras fijas',
    translucido: 'Translúcido · tarjetas',
    opaco: 'Opaco · hojas y menús',
    pie: 'El cristal, con su desenfoque, va solo en lo que está fijo. Lo que se mueve, como una hoja, va opaco.',
  },
  contraste: {
    alt: 'Una escena que va de oscura a clara, con un texto encima. El contraste se mide en el punto más claro que hay detrás del texto, y tiene que llegar a 4,5 a 1.',
    medido: 'medido aquí',
    minimo: '4,5:1 como mínimo',
    escala: 'de oscura a clara →',
    pie: 'Pide un contraste mínimo de 4,5 a 1, medido sobre el punto más claro de la escena y no sobre la media.',
  },
  entra: {
    alt: 'Un móvil en el que una pantalla nueva entra de lado, desplazada 30 puntos y con un fundido, con la curva estándar de Material 3. Al volver hace el mismo camino al revés.',
    eje: 'eje X',
    curva: 'curva 0,2 · 0 · 0 · 1',
    pie: 'Una pantalla nueva entra de lado, con un fundido, y al volver hace el camino al revés. Nunca sube desde abajo.',
  },
  pulsar: {
    boton: 'Pulsar',
    nota: 'Escala 0,97 · 160 ms',
    pie: 'En la web, lo que se pulsa se hunde un poco, sin seguir al dedo. La raya marca su tamaño de siempre.',
  },
  hoja: {
    alt: 'Un móvil en el que una hoja sube desde el borde de abajo en medio segundo, sin rebote, mientras lo de detrás se vela hasta el 35 por ciento.',
    velo: 'velo',
    veloCuanto: 'al 35 %',
    rebote: 'sin rebote',
    pie: 'La hoja sí sube desde abajo, en medio segundo y sin rebote, y oscurece un poco lo que queda detrás.',
  },
};

export const investigacion = {
  alt: 'Un embudo de puntos en cinco etapas. Empiezo con muchas referencias sueltas, miro por dentro unas pocas, apunto cuáles me llevo y cuáles no, pruebo la idea en un fichero suelto y acabo con un plan, con los puntos ya ordenados en una fila.',
  etapas: ['Referencias', 'Por dentro', 'Qué me llevo', 'La prueba', 'El plan'],
};
