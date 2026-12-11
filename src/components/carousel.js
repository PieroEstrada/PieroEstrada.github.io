// Carrusel de capturas: pista con scroll-snap horizontal (funciona con swipe, trackpad y teclado)
// más botones anterior/siguiente y un contador que se anuncia a lectores de pantalla.
// Sin reproducción automática.
import { esc, join, qs, qsa, on } from '../lib/dom.js';
import { prefersReducedMotion } from '../lib/motion.js';

const pad = (n) => String(n).padStart(2, '0');

const chevron = (dir) =>
  `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${
    dir === 'prev' ? 'M15 18l-6-6 6-6' : 'M9 18l6-6-6-6'
  }"/></svg>`;

/**
 * @param {{ id: string, label: string, note?: string, host?: string, slides: {file: string, caption: string, alt: string}[] }} c
 */
export function renderCarousel(c, t, ctx) {
  const total = c.slides.length;
  const slides = join(c.slides, (s, i) => {
    const img = ctx.images?.[s.file];
    const body = img
      ? `<img src="/img/${esc(s.file)}" width="${img.w}" height="${img.h}" alt="${esc(s.alt)}" decoding="async" loading="lazy" />`
      : `<div class="frame-empty"><span class="label-mono">${esc(t.ui.shotSoon)}</span></div>`;
    return `
      <div class="carousel-slide" role="group" aria-roledescription="${esc(t.ui.slideRole)}" aria-label="${i + 1} ${esc(t.ui.shotOf)} ${total}: ${esc(s.caption)}" data-slide data-caption="${esc(s.caption)}">${body}</div>`;
  });
  const bars = join(c.slides, (_, i) => `<i${i === 0 ? ' class="is-on"' : ''}></i>`);

  return `
    <section class="carousel" aria-roledescription="${esc(t.ui.carouselRole)}" aria-label="${esc(c.label)}" data-carousel>
      <div class="frame">
        <div class="frame-bar" aria-hidden="true">
          <span class="frame-dots"><i></i><i></i><i></i></span>
          <span class="truncate font-mono text-xs text-muted">${esc(c.host || '')}</span>
        </div>
        <div class="carousel-track" id="${esc(c.id)}-track" tabindex="0" aria-label="${esc(c.label)}" data-track>${slides}</div>
      </div>
      <div class="mt-4 flex items-start gap-3">
        <button type="button" class="carousel-btn" aria-controls="${esc(c.id)}-track" aria-label="${esc(t.ui.carouselPrev)}" data-prev disabled>${chevron('prev')}</button>
        <p class="min-w-0 flex-1 pt-1.5 text-[0.9375rem] leading-snug" aria-live="polite" aria-atomic="true">
          <span class="label-mono nums text-accent-soft" data-c-count>01 / ${pad(total)}</span>
          <span class="mt-1 block" data-c-caption>${esc(c.slides[0]?.caption || '')}</span>
        </p>
        <button type="button" class="carousel-btn" aria-controls="${esc(c.id)}-track" aria-label="${esc(t.ui.carouselNext)}" data-next${total < 2 ? ' disabled' : ''}>${chevron('next')}</button>
      </div>
      <div class="carousel-bars mt-4" aria-hidden="true">${bars}</div>
      ${c.note ? `<p class="mt-3 label-mono">${esc(c.note)}</p>` : ''}
    </section>`;
}

export function initCarousel() {
  const offs = [];
  qsa('[data-carousel]').forEach((root) => {
    const track = qs('[data-track]', root);
    const slides = qsa('[data-slide]', root);
    const prev = qs('[data-prev]', root);
    const next = qs('[data-next]', root);
    const count = qs('[data-c-count]', root);
    const caption = qs('[data-c-caption]', root);
    const bars = qsa('.carousel-bars i', root);
    const total = slides.length;
    let current = 0;
    let raf = 0;

    const update = (i) => {
      if (i === current) return;
      current = i;
      count.textContent = `${pad(i + 1)} / ${pad(total)}`;
      caption.textContent = slides[i].dataset.caption;
      prev.disabled = i === 0;
      next.disabled = i === total - 1;
      bars.forEach((b, j) => b.classList.toggle('is-on', j === i));
    };

    const go = (i) => {
      const target = Math.max(0, Math.min(total - 1, i));
      track.scrollTo({ left: target * track.clientWidth, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    };

    offs.push(
      on(track, 'scroll', () => {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => update(Math.round(track.scrollLeft / track.clientWidth)));
      }),
      on(prev, 'click', () => go(current - 1)),
      on(next, 'click', () => go(current + 1)),
      on(track, 'keydown', (e) => {
        const map = { ArrowLeft: current - 1, ArrowRight: current + 1, Home: 0, End: total - 1 };
        if (!(e.key in map)) return;
        e.preventDefault();
        go(map[e.key]);
      }),
      () => cancelAnimationFrame(raf),
    );
  });
  return () => offs.forEach((fn) => fn());
}
