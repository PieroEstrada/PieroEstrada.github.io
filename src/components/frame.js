import { esc, qsa, on } from '../lib/dom.js';
import { allowPointerMotion } from '../lib/motion.js';

const MAX_TILT = 6; // grados

/**
 * Marco de navegador. Si la captura existe en public/img/ (manifiesto del build) se muestra
 * con sus medidas reales; si no, un marco vacío con "Captura próximamente".
 */
export function renderFrame({ file, host, alt }, t, ctx, { eager = false } = {}) {
  const img = file && ctx.images?.[file];
  const body = img
    ? `<img src="/img/${esc(file)}" width="${img.w}" height="${img.h}" alt="${esc(alt)}" decoding="async" ${
        eager ? 'fetchpriority="high"' : 'loading="lazy"'
      } />`
    : `<div class="frame-empty">${host ? `<span class="frame-empty-host">${esc(host)}</span>` : ''}<span class="label-mono">${esc(t.ui.shotSoon)}</span></div>`;
  return `
    <div class="tilt">
      <div class="frame" data-tilt>
        <div class="frame-bar" aria-hidden="true">
          <span class="frame-dots"><i></i><i></i><i></i></span>
          <span class="truncate font-mono text-xs text-muted">${esc(host || '')}</span>
        </div>
        ${body}
      </div>
    </div>`;
}

/** Inclinación 3D leve siguiendo al cursor (solo puntero fino y sin reduced motion). */
export function initTilt() {
  if (!allowPointerMotion()) return () => {};
  const offs = [];
  qsa('[data-tilt]').forEach((el) => {
    let frame = 0;
    offs.push(
      on(el, 'pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => {
          el.classList.add('is-tilting');
          el.style.transform = `rotateX(${(-py * 2 * MAX_TILT).toFixed(2)}deg) rotateY(${(px * 2 * MAX_TILT).toFixed(2)}deg)`;
        });
      }),
    );
    offs.push(
      on(el, 'pointerleave', () => {
        cancelAnimationFrame(frame);
        el.classList.remove('is-tilting');
        el.style.transform = '';
      }),
    );
  });
  return () => offs.forEach((fn) => fn());
}
