// Diagrama del hero (proceso de trabajo): nodos HTML accesibles + un único camino SVG
// que los une, recorrido en bucle por paquetes de luz (offset-path + Web Animations API).
import { esc, join, qs, qsa, on } from '../lib/dom.js';
import { prefersReducedMotion } from '../lib/motion.js';

const PACKETS = 3;
const DURATION = 6400; // ms por recorrido completo

export function renderDiagram(d) {
  const nodes = join(d.nodes, (n, i) => {
    const side = i % 2 === 0 ? 'justify-self-start' : 'justify-self-end';
    return `
      <li class="${side} w-[88%] sm:w-[76%]">
        <div class="d-node flex flex-col gap-0.5 px-5 py-3.5 sm:px-6 sm:py-4" tabindex="0" role="button" aria-pressed="false"
          data-node="${n.id}" data-desc="${esc(n.desc)}" aria-label="${esc(`0${i + 1} ${n.name} ${n.tag}`)}" aria-describedby="dn-${n.id}">
          <span class="label-mono nums text-accent-soft">0${i + 1}</span>
          <span class="font-display text-2xl font-bold leading-tight sm:text-[1.75rem]">${esc(n.name)}</span>
          <span class="label-mono">${esc(n.tag)}</span>
        </div>
        <span id="dn-${n.id}" class="sr-only">${esc(n.desc)}</span>
      </li>`;
  });

  return `
  <figure class="relative" aria-labelledby="diagram-caption">
    <figcaption id="diagram-caption" class="label-mono flex items-center gap-3">
      <span class="h-px w-8 bg-accent" aria-hidden="true"></span>${esc(d.caption)}
    </figcaption>
    <div class="diagram mt-6" data-diagram>
      <svg class="diagram-svg" role="img" aria-labelledby="dg-title dg-desc">
        <title id="dg-title">${esc(d.title)}</title>
        <desc id="dg-desc">${esc(d.desc)}</desc>
        <path data-diagram-path d="" fill="none" stroke="#2D6BFF" stroke-opacity="0.55" stroke-width="1.5" stroke-dasharray="4 6" />
      </svg>
      <div class="diagram-packets" aria-hidden="true" data-diagram-packets></div>
      <ol class="relative grid gap-6 sm:gap-8">${nodes}</ol>
    </div>
    <p class="mt-6 min-h-[7rem] sm:min-h-[5rem] border-l-2 border-accent pl-4 text-[0.9375rem] text-muted" aria-hidden="true" data-diagram-readout data-hint="${esc(d.hint)}">${esc(d.hint)}</p>
  </figure>`;
}

/** Construye el camino: entra por el centro de cada nodo y baja con curvas entre ellos. */
function buildPath(container, nodes) {
  const box = container.getBoundingClientRect();
  const pts = nodes.map((n) => {
    const r = n.getBoundingClientRect();
    return {
      x: r.left - box.left + r.width / 2,
      top: r.top - box.top,
      bottom: r.bottom - box.top,
      cy: r.top - box.top + r.height / 2,
    };
  });
  const f = (v) => Math.round(v * 10) / 10;
  let d = `M ${f(pts[0].x)} ${f(pts[0].cy)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i];
    const b = pts[i + 1];
    const mid = (a.bottom + b.top) / 2;
    d += ` L ${f(a.x)} ${f(a.bottom)} C ${f(a.x)} ${f(mid)} ${f(b.x)} ${f(mid)} ${f(b.x)} ${f(b.top)} L ${f(b.x)} ${f(b.cy)}`;
  }
  return d;
}

export function initDiagram() {
  const root = qs('[data-diagram]');
  if (!root) return () => {};
  const nodes = qsa('[data-node]', root);
  const path = qs('[data-diagram-path]', root);
  const packetLayer = qs('[data-diagram-packets]', root);
  const readout = qs('[data-diagram-readout]');
  const offs = [];
  const reduced = prefersReducedMotion();
  const supportsOffset = typeof CSS !== 'undefined' && CSS.supports('offset-path', 'path("M0 0")');

  // --- Interacción: hover, foco de teclado y toque ---
  let pinned = null;
  const show = (node) => {
    nodes.forEach((n) => n.classList.toggle('is-active', n === node));
    readout.textContent = node ? node.dataset.desc : readout.dataset.hint;
  };
  const toggle = (node) => {
    pinned = pinned === node ? null : node;
    nodes.forEach((n) => n.setAttribute('aria-pressed', String(n === pinned)));
    show(pinned || node);
  };
  nodes.forEach((node) => {
    offs.push(on(node, 'pointerenter', (e) => e.pointerType === 'mouse' && show(node)));
    offs.push(on(node, 'focus', () => show(node)));
    offs.push(on(node, 'click', () => toggle(node)));
    offs.push(
      on(node, 'keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggle(node);
        }
      }),
    );
  });
  offs.push(on(root, 'pointerleave', () => show(pinned)));
  offs.push(on(root, 'focusout', (e) => !root.contains(e.relatedTarget) && show(pinned)));

  // --- Camino y paquetes ---
  const packets = [];
  const animations = [];
  if (!reduced && supportsOffset) {
    for (let i = 0; i < PACKETS; i++) {
      const p = document.createElement('span');
      p.className = 'packet';
      packetLayer.append(p);
      packets.push(p);
    }
  }

  const draw = () => {
    const d = buildPath(root, nodes);
    path.setAttribute('d', d);
    packets.forEach((p) => (p.style.offsetPath = `path("${d}")`));
  };
  // Medir en el siguiente frame evita forzar un reflow síncrono justo después de renderizar.
  let raf = 0;
  const schedule = () => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(draw);
  };
  const ro = new ResizeObserver(schedule);
  ro.observe(root);
  offs.push(() => {
    ro.disconnect();
    cancelAnimationFrame(raf);
  });

  // Los paquetes arrancan cuando la página terminó de cargar (no compiten con el primer render).
  const startPackets = () => packets.forEach((p, i) => {
    const anim = p.animate(
      [
        { offsetDistance: '0%', opacity: 0 },
        { opacity: 1, offset: 0.06 },
        { opacity: 1, offset: 0.94 },
        { offsetDistance: '100%', opacity: 0 },
      ],
      { duration: DURATION, iterations: Infinity, easing: 'linear' },
    );
    anim.currentTime = (DURATION / PACKETS) * i;
    if (!onScreen) anim.pause();
    animations.push(anim);
  });

  // Pausa cuando el diagrama no está en pantalla.
  let onScreen = true;
  if (packets.length) {
    const io = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      animations.forEach((a) => (onScreen ? a.play() : a.pause()));
    });
    io.observe(root);
    offs.push(() => io.disconnect());
    if (document.readyState === 'complete') startPackets();
    else offs.push(on(window, 'load', startPackets, { once: true }));
  }

  return () => {
    offs.forEach((fn) => fn());
    animations.forEach((a) => a.cancel());
    packets.forEach((p) => p.remove());
  };
}
