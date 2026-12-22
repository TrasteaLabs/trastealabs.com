// Lo que se mueve en la web, fuera del lienzo: las entradas al llegar, el texto que entra por líneas,
// el movimiento lento de las capturas, la cabecera al bajar y el botón de parar el movimiento.
// El script de <head> (Base.astro) ya ha puesto en <html> las clases «js», «mov» (movimiento permitido),
// «intro» (portada con el logo en puntos) y «con-entrada» (portada con la entrada de los puntos). Aquí se confirma con «vivo».
import { montarPuntos, type Puntos } from './puntos';
import { preferido } from '../lib/preferencia.mjs';

const raiz = document.documentElement;
const clases = raiz.classList;
const esPortada = raiz.hasAttribute('data-portada');
const guarda = (clave: string, valor: string | null) => {
  try {
    if (valor === null) sessionStorage.removeItem(clave);
    else sessionStorage.setItem(clave, valor);
  } catch {
    // Sin almacenamiento (modo privado estricto) la web funciona igual, solo que no recuerda.
  }
};

clases.add('vivo');

// La cabecera: el logo se retira al bajar para no pisar lo que se lee. En pantallas estrechas se retira también el
// botón del menú («leyendo»), que ahí cae encima del texto, y vuelve en cuanto se sube un poco (Cabecera.astro).
let previa = scrollY;
const alBajar = () => {
  // En el iPhone la página rebota en los extremos: ese rebote no cuenta como subir ni como bajar.
  const y = Math.min(Math.max(scrollY, 0), Math.max(raiz.scrollHeight - innerHeight, 0));
  clases.toggle('bajada', y > 48);
  if (y <= 48) clases.remove('leyendo');
  else if (Math.abs(y - previa) < 8) return;
  else clases.toggle('leyendo', y > previa);
  previa = y;
};
addEventListener('scroll', alBajar, { passive: true });
alBajar();

// La pista de la portada cambia en pantallas táctiles.
if (matchMedia('(pointer: coarse)').matches)
  document.querySelectorAll<HTMLElement>('[data-pista]').forEach((el) => (el.textContent = el.dataset.pista ?? ''));

// --- El idioma ---
// Al elegir con el botón, el navegador lo recuerda. Esa elección manda sobre el idioma del navegador.
document.querySelectorAll<HTMLElement>('[data-idioma]').forEach((a) => {
  const elige = () => {
    try {
      localStorage.setItem('idioma', a.dataset.idioma ?? '');
    } catch {
      // Sin almacenamiento, el enlace lleva igual a la otra página.
    }
  };
  a.addEventListener('click', elige);
  // El botón central lo abre en otra pestaña y no cuenta como «click».
  a.addEventListener('auxclick', (e) => e.button === 1 && elige());
});
// Si la página no está en el idioma de quien la lee, se le ofrece la otra (AvisoIdioma.astro). Nunca se le lleva sola.
const aviso = document.querySelector<HTMLElement>('[data-aviso-idioma]');
if (aviso) {
  let elegido: string | null = null;
  let cerrado = false;
  try {
    elegido = localStorage.getItem('idioma');
    cerrado = sessionStorage.getItem('aviso-idioma') === '1';
  } catch {
    // Sin almacenamiento, cuenta solo el navegador.
  }
  const suyo = elegido === 'es' || elegido === 'en' ? elegido : preferido(navigator.languages ?? [navigator.language]);
  aviso.hidden = cerrado || suyo === raiz.lang;
  aviso.querySelector('button')?.addEventListener('click', () => {
    aviso.hidden = true;
    guarda('aviso-idioma', '1');
    // El foco no se pierde con el botón: pasa al contenido.
    document.getElementById('contenido')?.focus({ preventScroll: true });
  });
}

if (clases.contains('mov')) {
  // --- Los puntos ---
  const lienzo = document.getElementById('lienzo') as HTMLCanvasElement | null;
  let puntos: Puntos | null = null;
  const alFormarse = () => {
    guarda('entrada', '1');
    clases.add('formado');
  };
  const montar = () => {
    if (puntos || !lienzo) return;
    puntos = montarPuntos(lienzo, {
      portada: esPortada && clases.contains('intro'),
      entrada: clases.contains('con-entrada'),
      alFormarse,
    });
    // Sin lienzo no hay logo en puntos: vuelve el de verdad.
    if (!puntos) clases.remove('intro', 'con-entrada');
  };
  if (!clases.contains('pausa')) montar();

  // --- Parar y reanudar el movimiento ---
  const botones = document.querySelectorAll<HTMLButtonElement>('[data-movimiento]');
  const rotula = () => {
    const parado = clases.contains('pausa');
    botones.forEach((b) => {
      b.hidden = false;
      b.toggleAttribute('data-parado', parado);
      const texto = b.querySelector<HTMLElement>('[data-texto]');
      if (texto) texto.textContent = (parado ? texto.dataset.seguir : texto.dataset.parar) ?? '';
    });
  };
  const pon = (parado: boolean) => {
    clases.toggle('pausa', parado);
    guarda('pausa', parado ? '1' : null);
    if (parado) {
      // Parado no queda el logo en puntos congelado detrás del texto: vuelve el de verdad, quieto.
      // Si la entrada estaba en marcha se da por vista.
      if (clases.contains('con-entrada')) guarda('entrada', '1');
      clases.remove('intro', 'con-entrada');
      puntos?.parar();
    } else {
      // El logo en puntos vuelve (o se forma ahora, sin la entrada, si se entró con todo parado).
      if (esPortada) clases.add('intro');
      if (puntos) puntos.seguir();
      else montar();
    }
    rotula();
  };
  botones.forEach((b) => b.addEventListener('click', () => pon(!clases.contains('pausa'))));
  rotula();
  // Al volver atrás a una página guardada por el navegador, se respeta lo último que se eligió.
  addEventListener('pageshow', (e) => {
    if (!e.persisted) return;
    let parado = false;
    try {
      parado = sessionStorage.getItem('pausa') === '1';
    } catch {
      return;
    }
    if (parado !== clases.contains('pausa')) pon(parado);
  });

  // --- Entrar al llegar ---
  // [data-entra] se anima él mismo (global.css). [data-vista] solo recibe «on» y cada página anima a sus hijos.
  const ojo = new IntersectionObserver(
    (entradas) =>
      entradas.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add('on');
        ojo.unobserve(e.target);
      }),
    { threshold: 0.18 },
  );
  document.querySelectorAll('[data-entra], [data-vista]').forEach((el) => ojo.observe(el));

  // --- Texto que entra por líneas ---
  // Se parte en las líneas que de verdad ocupa, cada una sube desde detrás de su borde, y al acabar
  // vuelve el HTML original para que el texto se recoloque solo si cambia el ancho.
  document.querySelectorAll<HTMLElement>('[data-lineas]').forEach((texto) => {
    const original = texto.innerHTML;
    const zona = texto.closest('[data-vista]');
    const partir = () => {
      texto.innerHTML = original;
      const palabras: [string, boolean][] = [];
      texto.childNodes.forEach((nodo) => {
        const gris = nodo.nodeType === 1;
        (nodo.textContent ?? '')
          .trim()
          .split(/\s+/)
          .filter(Boolean)
          .forEach((w) => palabras.push([w, gris]));
      });
      texto.textContent = '';
      const sueltas = palabras.map(([w, gris]) => {
        const i = document.createElement('i');
        i.style.cssText = 'font-style:normal;display:inline-block';
        i.textContent = w;
        if (gris) i.dataset.g = '';
        texto.append(i, ' ');
        return i;
      });
      const filas: HTMLElement[][] = [];
      let alto: number | null = null;
      sueltas.forEach((el) => {
        if (el.offsetTop !== alto) {
          filas.push([]);
          alto = el.offsetTop;
        }
        filas[filas.length - 1].push(el);
      });
      texto.textContent = '';
      filas.forEach((fila, n) => {
        const linea = document.createElement('span');
        linea.className = 'l';
        const dentro = document.createElement('span');
        dentro.style.setProperty('--i', String(n));
        fila.forEach((el, j) => {
          if (j) dentro.append(' ');
          if ('g' in el.dataset) {
            const em = document.createElement('em');
            em.textContent = el.textContent;
            dentro.append(em);
          } else dentro.append(el.textContent ?? '');
        });
        linea.append(dentro, ' ');
        texto.append(linea);
      });
      texto.classList.add('partido');
    };
    let hecho = false;
    const deshacer = () => {
      hecho = true;
      texto.classList.remove('partido');
      texto.innerHTML = original;
    };
    const cuandoEntre = () => {
      if (hecho) return;
      const ultima = texto.querySelector<HTMLElement>('.l:last-child > span');
      if (!ultima) return deshacer();
      ultima.addEventListener('transitionend', deshacer, { once: true });
      setTimeout(deshacer, 4000);
    };
    document.fonts.ready.then(() => {
      if (zona?.classList.contains('on')) return;
      partir();
      let anchoPrevio = innerWidth;
      addEventListener('resize', () => {
        if (hecho || innerWidth === anchoPrevio || zona?.classList.contains('on')) return;
        anchoPrevio = innerWidth;
        partir();
      });
      if (zona) {
        const mira = new MutationObserver(() => {
          if (!zona.classList.contains('on')) return;
          mira.disconnect();
          cuandoEntre();
        });
        mira.observe(zona, { attributes: true, attributeFilter: ['class'] });
      }
    });
  });

  // --- Las capturas se mueven un poco más despacio que la página ---
  const marcos = [...document.querySelectorAll<HTMLElement>('[data-paralaje]')];
  if (marcos.length) {
    let pedido = 0;
    const coloca = () => {
      pedido = 0;
      const H = innerHeight;
      marcos.forEach((m) => {
        const r = m.getBoundingClientRect();
        if (r.bottom < -100 || r.top > H + 100) return;
        const d = (r.top + r.height / 2 - H / 2) / H;
        m.style.setProperty('--y', (d * -r.height * 0.07).toFixed(1) + 'px');
      });
    };
    const pide = () => {
      if (!pedido) pedido = requestAnimationFrame(coloca);
    };
    addEventListener('scroll', pide, { passive: true });
    addEventListener('resize', pide);
    pide();
  }
}
