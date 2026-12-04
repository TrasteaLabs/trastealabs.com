// Los puntos: el lienzo fijo de detrás de la web y la entrada de la portada.
// Sale del código de la prueba que aprobó Álvaro (docs/encargos/002-rediseno/prueba.html, «pintaA»).
// En la portada, miles de puntos dibujan el símbolo y el nombre, se apartan del puntero y al bajar se
// disuelven hasta quedar un 5 %, muy tenue, flotando. En las demás páginas solo existe ese resto.
// El lienzo es decorativo: el logo de verdad está en el HTML (lo tapa la clase «intro» de <html>).

interface Punto {
  /** Su sitio en el logo. */
  X: number;
  Y: number;
  /** Su sitio cuando flota suelto, de 0 a 1 en cada eje. */
  sx: number;
  sy: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  /** Fase, para que no se muevan todos a la vez. */
  f: number;
  /** Fuerza del muelle que lo lleva a su sitio. */
  k: number;
  /** Profundidad: cuánto le afecta el desplazamiento de la página. */
  prof: number;
  /** Su turno en la entrada, de 0 a 1: primero las barras, una a una, y después el nombre, de izquierda a derecha. */
  d: number;
}

export interface Puntos {
  parar(): void;
  seguir(): void;
}

const TINTA = '#15171c';
// Las tres barras del símbolo, como segmentos con extremos redondos de radio R, en una caja de SW × SH.
const BARRAS = [
  [25, 25, 25, 143],
  [125, 28, 85, 141],
  [228, 38, 155, 128],
];
const R = 25;
const SW = 253;
const SH = 168;
/** Parte de los puntos que se queda flotando cuando el logo se disuelve. */
const RESTO = 0.055;
/** Lo que dura la entrada (del punto del centro al logo formado), en milisegundos. */
const DURA_ENTRADA = 3000;

const suave = (x: number) => x * x * (3 - 2 * x);

function distSeg(px: number, py: number, b: number[]) {
  const dx = b[2] - b[0];
  const dy = b[3] - b[1];
  let t = ((px - b[0]) * dx + (py - b[1]) * dy) / (dx * dx + dy * dy);
  t = Math.max(0, Math.min(1, t));
  return Math.hypot(px - b[0] - t * dx, py - b[1] - t * dy);
}

/**
 * Monta los puntos en el lienzo.
 * - `portada`: dibuja el logo (si no, solo el resto que flota).
 * - `entrada`: empieza con la entrada. Todos los puntos salen del centro, se abren girando en un remolino y van
 *   cayendo a su sitio por turnos hasta formar el logo. Sin ella, el logo se forma despacio desde los puntos sueltos.
 * - `alFormarse`: se llama cuando el logo ya está formado (o enseguida, si no hay entrada).
 */
export function montarPuntos(
  lienzo: HTMLCanvasElement,
  { portada, entrada, alFormarse }: { portada: boolean; entrada: boolean; alFormarse?: () => void },
): Puntos | null {
  const cx = lienzo.getContext('2d');
  if (!cx) return null;

  const tactil = matchMedia('(pointer: coarse)').matches;
  const ptr = { x: -9999, y: -9999 };

  let W = 0;
  let H = 0;
  let D = 1;
  let s = 1;
  let ox = 0;
  let oy = 0;
  let ancho = 0;
  let fs = 0;
  let ty0 = 0;
  /** Los del logo, que desaparecen al bajar, y los que se quedan flotando. */
  let logo: Punto[] = [];
  let resto: Punto[] = [];

  // Estado de la entrada: «lista» es que ya acabó (o que no la hay) y el logo responde al puntero y a la página.
  let lista = !(entrada && portada);
  let tc = 0;
  let tl = 0;
  let nacio = 0;
  /** Cuándo acabó la entrada (0 si no la hubo). Desde ahí, el vaivén y el empuje del puntero entran poco a poco. */
  let tf = 0;
  /** Lo que dura ese despertar, en milisegundos. */
  const DESPIERTA = 1800;

  function medidas() {
    D = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth;
    H = innerHeight;
    lienzo.width = Math.round(W * D);
    lienzo.height = Math.round(H * D);
    ancho = Math.min(W * 0.7, H * 0.62, 560);
    const m = document.createElement('canvas').getContext('2d')!;
    m.font = '600 100px Manrope';
    const w1 = m.measureText('trastea ').width;
    m.font = '300 100px Manrope';
    const w2 = m.measureText('labs').width;
    fs = (ancho / (w1 + w2)) * 100;
    s = (ancho * 0.56) / SW;
    const alto = SH * s + fs * 1.05 + fs;
    ox = (W - SW * s) / 2;
    oy = (H - alto) / 2 - H * 0.03;
    ty0 = oy + SH * s + fs * 1.05;
  }

  function nuevo(X: number, Y: number, r: number, d: number, seQueda = Math.random() < RESTO) {
    const sx = Math.random();
    const sy = Math.random();
    (seQueda ? resto : logo).push({
      X,
      Y,
      sx,
      sy,
      x: sx * W,
      y: sy * H,
      vx: 0,
      vy: 0,
      r,
      f: Math.random() * 6.28,
      k: 0.018 + Math.random() * 0.03,
      prof: 0.3 + Math.random(),
      d,
    });
  }

  function crear() {
    logo = [];
    resto = [];
    // Una ventana sin tamaño (pestaña aún sin pintar) no tiene dónde dibujar: se creará al cambiar de ancho.
    if (W < 2 || H < 2 || !(fs >= 1)) return;
    const nSimbolo = Math.round(Math.max(1100, Math.min(5200, 23600 * s * s * 0.15)));

    if (!portada) {
      // Fuera de la portada no hay logo: solo los pocos que flotan, los mismos que quedarían allí.
      const n = Math.round(nSimbolo * 2 * RESTO);
      for (let i = 0; i < n; i++) nuevo(0, 0, 0.4 + Math.random() * 0.9, 0, true);
      return;
    }

    // El símbolo: puntos al azar dentro de cada barra, un poco más gordos en el borde.
    let i = 0;
    let hechos = 0;
    while (hechos < nSimbolo) {
      const b = BARRAS[i % 3];
      const x0 = Math.min(b[0], b[2]) - R;
      const x1 = Math.max(b[0], b[2]) + R;
      const y0 = Math.min(b[1], b[3]) - R;
      const y1 = Math.max(b[1], b[3]) + R;
      const hx = x0 + Math.random() * (x1 - x0);
      const hy = y0 + Math.random() * (y1 - y0);
      const d = distSeg(hx, hy, b);
      if (d > R) continue;
      nuevo(
        ox + hx * s,
        oy + hy * s,
        0.5 + Math.random() * 0.9 + (d > R - 4 ? 0.2 : 0),
        (i % 3) * 0.22 + Math.random() * 0.08,
      );
      i++;
      hechos++;
    }

    // El nombre: se escribe en un lienzo aparte y se siembran puntos donde hay tinta.
    const E = 2;
    const c = document.createElement('canvas');
    const g = c.getContext('2d', { willReadFrequently: true })!;
    c.width = Math.ceil(ancho * E) + 8;
    c.height = Math.ceil(fs * 1.4 * E);
    g.textBaseline = 'alphabetic';
    g.fillStyle = '#000';
    g.font = `600 ${fs * E}px Manrope`;
    g.fillText('trastea ', 0, fs * E);
    const w1 = g.measureText('trastea ').width;
    g.font = `300 ${fs * E}px Manrope`;
    g.fillText('labs', w1, fs * E);
    const px = g.getImageData(0, 0, c.width, c.height).data;
    const tinta: number[] = [];
    for (let y = 0; y < c.height; y++)
      for (let x = 0; x < c.width; x++) if (px[(y * c.width + x) * 4 + 3] > 140) tinta.push(x, y);
    if (!tinta.length) return;
    const nNombre = Math.round(Math.max(900, Math.min(6000, (tinta.length / 2 / (E * E)) * 0.95)));
    const tx0 = (W - ancho) / 2;
    for (let k = 0; k < nNombre; k++) {
      const q = ((Math.random() * tinta.length) / 2 | 0) * 2;
      nuevo(
        tx0 + (tinta[q] + Math.random()) / E,
        ty0 - fs + (tinta[q + 1] + Math.random()) / E,
        0.4 + Math.random() * 0.5,
        0.6 + (tinta[q] / c.width) * 0.34 + Math.random() * 0.06,
      );
    }
  }

  /** Mueve un grupo de puntos hacia su sitio. `p` va de 0 (logo formado) a 1 (sueltos). */
  function mueve(grupo: Punto[], t: number, p: number, sc: number, blando: number, despierta: number) {
    const radio = tactil ? 64 : 110;
    const fuerza = (tactil ? 2.2 : 4.6) * despierta;
    const vaiven = 1.1 * despierta;
    const r2 = radio * radio;
    const rigidez = (1 + p * 2.5) * (0.12 + 0.88 * blando);
    for (const a of grupo) {
      const bx = a.X + Math.sin(t * 0.9 + a.f) * vaiven;
      const by = a.Y + Math.cos(t * 0.7 + a.f * 1.3) * vaiven;
      const ax = a.sx * W + Math.sin(t * 0.18 + a.f) * 26;
      let ay = (a.sy * H - sc * 0.12 * a.prof + Math.cos(t * 0.15 + a.f) * 26) % H;
      if (ay < 0) ay += H;
      const tx = bx + (ax - bx) * p;
      const ty = by + (ay - by) * p;
      if (pausado) {
        // El cuadro que queda al parar: cada punto, quieto en su sitio de fondo.
        a.x = tx;
        a.y = ty;
        a.vx = a.vy = 0;
        continue;
      }
      const k = a.k * rigidez;
      a.vx += (tx - a.x) * k;
      a.vy += (ty - a.y) * k;
      const dx = a.x - ptr.x;
      const dy = a.y - ptr.y;
      const d2 = dx * dx + dy * dy;
      if (d2 < r2) {
        const d = Math.sqrt(d2) || 1;
        const f = 1 - d / radio;
        a.vx += (dx / d) * f * f * fuerza;
        a.vy += (dy / d) * f * f * fuerza;
      }
      a.vx *= 0.86;
      a.vy *= 0.86;
      a.x += a.vx;
      a.y += a.vy;
    }
  }

  function pinta(grupo: Punto[], alfa: number) {
    if (alfa <= 0.01 || !grupo.length) return;
    cx!.globalAlpha = alfa;
    cx!.beginPath();
    for (const a of grupo) {
      cx!.moveTo(a.x + a.r, a.y);
      cx!.arc(a.x, a.y, a.r, 0, 6.2832);
    }
    cx!.fill();
  }

  /**
   * La entrada. `e` va de 0 a 1. Los puntos salen del centro y se abren en un remolino que gira; desde ahí cada uno
   * cae a su sitio cuando le toca (`d`), sin dejar de girar, así que entra en espiral. Aquí no hay muelles: la
   * posición sale de la cuenta, y al acabar cada punto está justo en su sitio y quieto.
   */
  function entra(grupo: Punto[], e: number) {
    const cxo = W / 2;
    const cyo = oy + (ty0 - oy) / 2;
    const abre = suave(Math.min(1, e / 0.32));
    const base = Math.min(W, H) * 0.16;
    const vuelo = Math.min(W, H) * 0.34;
    for (const a of grupo) {
      const q = Math.max(0, Math.min(1, (e - 0.3 - a.d * 0.4) / 0.3));
      const cae = q * q * q * (q * (6 * q - 15) + 10);
      const ang = a.f + e * (2.4 + a.prof * 1.6) * (1 - cae * 0.5);
      const rad = abre * (base + a.sx * vuelo) * (1 - cae);
      const gx = cxo + Math.cos(ang) * rad;
      const gy = cyo + Math.sin(ang) * rad * 0.62;
      a.x = gx + (a.X - gx) * cae;
      a.y = gy + (a.Y - gy) * cae;
      a.vx = a.vy = 0;
    }
  }

  /** Lleva la cuenta de la entrada y devuelve por dónde va, de 0 a 1. */
  function avanzaEntrada(ahora: number) {
    if (!tc) tc = ahora;
    const e = Math.min(1, (ahora - tc) / DURA_ENTRADA);
    if (e >= 1) {
      lista = true;
      // El logo ya está formado: el muelle sigue con toda su fuerza, sin el arranque blando.
      tl = performance.now() - 3200;
      // Pero el logo acaba quieto y en su sitio: el vaivén y el puntero se despiertan despacio, sin sacudida.
      tf = performance.now();
      alFormarse?.();
    }
    return e;
  }

  function cuadro(ahora: number) {
    const t = ahora / 1000;
    const sc = scrollY;

    if (!lista && !pausado) {
      const e = avanzaEntrada(ahora);
      const nace = suave(Math.min(1, (performance.now() - nacio) / 700));
      cx!.setTransform(D, 0, 0, D, 0, 0);
      cx!.clearRect(0, 0, W, H);
      cx!.fillStyle = TINTA;
      entra(logo, e);
      entra(resto, e);
      const alfa = (0.55 + 0.37 * suave(e)) * nace;
      pinta(logo, alfa);
      pinta(resto, alfa);
      cx!.globalAlpha = 1;
      return;
    }
    // En la portada, el logo se disuelve en el primer tercio de pantalla que se baja.
    const p = pausado ? 1 : portada && lista ? suave(Math.max(0, Math.min(1, (sc - H * 0.015) / (H * 0.3)))) : 1;
    // Al formarse el logo, el muelle arranca blando para que no haya tirón.
    const blando = lista ? suave(Math.min(1, (performance.now() - tl) / 3200)) : 0;
    // Los puntos no aparecen de golpe al cargar la página.
    const nace = suave(Math.min(1, (performance.now() - nacio) / 900));
    const despierta = tf ? suave(Math.min(1, (performance.now() - tf) / DESPIERTA)) : 1;

    cx!.setTransform(D, 0, 0, D, 0, 0);
    cx!.clearRect(0, 0, W, H);
    cx!.fillStyle = TINTA;

    // Pasada la portada, los del logo ni se mueven ni se pintan: solo trabaja el resto.
    // Parado tampoco se pintan: el logo quieto es el de verdad.
    if ((p < 1 || !lista) && !pausado) {
      mueve(logo, t, p, sc, blando, despierta);
      pinta(logo, (0.4 + (0.92 * (1 - p) * (1 - p) - 0.4) * blando) * nace);
    }
    mueve(resto, t, p, sc, blando, despierta);
    pinta(resto, (0.4 + (0.92 + (0.2 - 0.92) * p - 0.4) * blando) * nace);
    cx!.globalAlpha = 1;
  }

  // El bucle: se para con la pestaña oculta o cuando lo pide quien visita.
  let pedido = 0;
  let pausado = false;
  // Con la página quieta basta con unos 30 cuadros por segundo: lo que queda es un vaivén lento que se ve igual,
  // y el móvil trabaja la mitad (o la cuarta parte, en pantallas de 120 Hz). Va a todo ritmo mientras se forma
  // el logo y mientras se mueve el puntero o la página.
  let actividad = 0;
  let ultimo = 0;
  const toca = () => {
    actividad = performance.now();
  };
  const vuelta = (ahora: number) => {
    pedido = requestAnimationFrame(vuelta);
    const vivo = !lista || ahora - tl < 4000 || (tf > 0 && ahora - tf < DESPIERTA + 500) || ahora - nacio < 1200 || ahora - actividad < 2500;
    if (!vivo && ahora - ultimo < 30) return;
    ultimo = ahora;
    cuadro(ahora);
  };
  addEventListener('scroll', toca, { passive: true });
  const arranca = () => {
    if (!pedido && !pausado && !document.hidden) pedido = requestAnimationFrame(vuelta);
  };
  const frena = () => {
    cancelAnimationFrame(pedido);
    pedido = 0;
  };
  document.addEventListener('visibilitychange', () => (document.hidden ? frena() : arranca()));

  addEventListener('pointermove', (e) => {
    toca();
    ptr.x = e.clientX;
    ptr.y = e.clientY;
  });
  addEventListener('pointerdown', (e) => {
    toca();
    ptr.x = e.clientX;
    ptr.y = e.clientY;
  });
  const fuera = () => {
    ptr.x = -9999;
    ptr.y = -9999;
  };
  addEventListener('pointerup', (e) => {
    if (e.pointerType !== 'mouse') fuera();
  });
  addEventListener('pointercancel', fuera);
  document.documentElement.addEventListener('pointerleave', fuera);

  let anchoPrevio = 0;
  addEventListener('resize', () => {
    const cambia = innerWidth !== anchoPrevio;
    anchoPrevio = innerWidth;
    medidas();
    if (cambia) crear();
    // Parado no hay bucle que repinte, y cambiar el tamaño del lienzo lo borra.
    if (!pedido) cuadro(performance.now());
  });

  // El nombre se dibuja con la letra de la web, así que se espera a tenerla.
  // Si la letra tarda (mala red) no se espera más de dos segundos y medio: la portada no se queda parada por eso.
  const letras = portada
    ? Promise.race([
        Promise.all([document.fonts.load('600 40px Manrope'), document.fonts.load('300 40px Manrope')]),
        new Promise((sigue) => setTimeout(sigue, 2500)),
      ]).catch(() => {})
    : Promise.resolve();
  letras
    .then(() => {
      medidas();
      anchoPrevio = innerWidth;
      crear();
      nacio = performance.now();
      if (lista) {
        tl = nacio;
        alFormarse?.();
      }
      arranca();
    })
    .catch(() => document.documentElement.classList.remove('intro', 'con-entrada'));

  return {
    parar() {
      pausado = true;
      frena();
      // Un último cuadro, ya sin el logo, para que no se quede clavado en el lienzo.
      if (W > 1 && H > 1) cuadro(performance.now());
    },
    seguir() {
      pausado = false;
      arranca();
    },
  };
}
