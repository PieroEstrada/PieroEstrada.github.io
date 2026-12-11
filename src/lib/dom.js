// Utilidades mínimas de DOM y de plantillas HTML.

const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

/** Escapa texto para insertarlo en HTML (contenido y atributos). */
export const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (c) => ESC[c]);

/** Une fragmentos de HTML ignorando vacíos. */
export const join = (items, fn, sep = '') => items.map(fn).filter(Boolean).join(sep);

export const qs = (sel, root = document) => root.querySelector(sel);
export const qsa = (sel, root = document) => Array.from(root.querySelectorAll(sel));

/** Atributos para enlaces externos (incluye aviso para lectores de pantalla). */
export const ext = 'target="_blank" rel="noopener noreferrer"';

/** Agrega un listener y devuelve la función que lo quita. */
export function on(target, type, fn, opts) {
  target.addEventListener(type, fn, opts);
  return () => target.removeEventListener(type, fn, opts);
}

/** Enlace externo con aviso para lectores de pantalla. */
export const extLink = (href, inner, t, cls = '') =>
  `<a href="${esc(href)}" class="${cls}" ${ext}>${inner}<span class="sr-only"> ${esc(t.ui.external)}</span></a>`;
