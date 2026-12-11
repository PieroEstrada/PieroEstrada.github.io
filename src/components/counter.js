import { esc, qsa } from '../lib/dom.js';
import { prefersReducedMotion } from '../lib/motion.js';

const DURATION = 1400;
const easeOut = (x) => 1 - Math.pow(1 - x, 3);

/**
 * Número que sube al entrar en pantalla. El HTML lleva el valor final (sin JS o con
 * reduced motion se queda así); los lectores de pantalla solo leen el valor final.
 */
export function renderCount({ to, prefix = '', suffix = '' }, cls = '') {
  const text = `${prefix}${to}${suffix}`;
  return `<span class="${cls}"><span class="nums inline-block" aria-hidden="true" data-count="${to}" data-prefix="${esc(prefix)}" data-suffix="${esc(suffix)}" style="min-width:${text.length}ch">${esc(text)}</span><span class="sr-only">${esc(text)}</span></span>`;
}

export function initCounters() {
  const els = qsa('[data-count]');
  if (!els.length || prefersReducedMotion()) return () => {};
  const frames = new Set();
  const fmt = (el, n) => `${el.dataset.prefix}${n}${el.dataset.suffix}`;

  const run = (el) => {
    const to = Number(el.dataset.count);
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - start) / DURATION);
      el.textContent = fmt(el, Math.round(to * easeOut(p)));
      if (p < 1) frames.add(requestAnimationFrame(tick));
    };
    frames.add(requestAnimationFrame(tick));
  };

  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        run(e.target);
      }),
    { threshold: 0.6 },
  );
  els.forEach((el) => {
    el.textContent = fmt(el, 0);
    io.observe(el);
  });

  return () => {
    io.disconnect();
    frames.forEach(cancelAnimationFrame);
    els.forEach((el) => (el.textContent = fmt(el, el.dataset.count)));
  };
}
