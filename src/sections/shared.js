import { esc, join } from '../lib/dom.js';

/** Texto partido en palabras para el revelado progresivo (los lectores de pantalla leen el texto normal). */
export const words = (text, start = 0) =>
  join(
    String(text).split(' '),
    (w, i) => `<span class="w"><span style="--wi:${start + i}">${esc(w)}</span></span>`,
    ' ',
  );

/**
 * Encabezado de sección: índice + etiqueta, h2 grande con revelado por palabras y bajada opcional.
 * El número grande del fondo es decorativo y se mueve con parallax.
 */
export const sectionHead = (id, { index, kicker, title, intro = '' }) => `
  <div class="section-head" data-reveal>
    <span class="section-ghost" aria-hidden="true" data-parallax="0.12">${esc(index)}</span>
    <p class="kicker"><span class="nums">${esc(index)}</span><span class="kicker-line" aria-hidden="true"></span>${esc(kicker)}</p>
    <div class="mt-5 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
      <h2 id="${id}-title" tabindex="-1" class="section-title">${words(title)}</h2>
      ${intro ? `<p class="max-w-md text-muted md:pb-3">${esc(intro)}</p>` : ''}
    </div>
  </div>`;
