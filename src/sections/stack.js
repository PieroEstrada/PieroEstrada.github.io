import { esc, join } from '../lib/dom.js';
import { techIcon } from '../components/tech.js';
import { sectionHead } from './shared.js';

// Tamaño de cada tarjeta en la cuadrícula (bento asimétrico) y su acento.
const LAYOUT = {
  backend: 'lg:col-span-6 accent-violet',
  frontend: 'lg:col-span-6 accent-blue',
  db: 'lg:col-span-4 accent-lime',
  cms: 'lg:col-span-3 accent-orange',
  data: 'lg:col-span-5 accent-lime',
  tools: 'lg:col-span-5 accent-blue',
  ai: 'lg:col-span-4 accent-violet',
  marketing: 'lg:col-span-3 accent-orange',
};
// Orden visual de las tarjetas (filas de 12 columnas: 6+6, 4+3+5, 5+4+3).
const ORDER = ['backend', 'frontend', 'db', 'cms', 'data', 'tools', 'ai', 'marketing'];

const tile = (name) => {
  const ic = techIcon(name);
  return `<li class="tech" style="--brand:${ic.color}"><span class="tech-icon">${ic.svg}</span><span class="tech-name">${esc(name)}</span></li>`;
};

export function renderStack(t) {
  const s = t.stack;
  return `
  <section id="stack" class="section cv-auto" style="--cis:1300px" aria-labelledby="stack-title">
    <div class="container-page">
      ${sectionHead('stack', { index: '03', kicker: s.kicker, title: s.title, intro: s.intro })}
      <div class="stack-grid">
        ${join(
          [...s.groups].sort((a, b) => ORDER.indexOf(a.id) - ORDER.indexOf(b.id)),
          (g, i) => `
          <section class="stack-card glass ${LAYOUT[g.id] || 'lg:col-span-4'}" aria-labelledby="stack-${g.id}" data-reveal data-spot style="--d:${i % 3}">
            <div class="flex items-center gap-3">
              <span class="stack-dot" aria-hidden="true"></span>
              <h3 id="stack-${g.id}" class="font-display text-2xl font-bold">${esc(g.label)}</h3>
              <span class="label-mono nums ml-auto" aria-hidden="true">${String(g.items.length).padStart(2, '0')}</span>
            </div>
            <ul class="tech-list">${join(g.items, tile)}</ul>
          </section>`,
        )}
      </div>
      <div class="courses" data-reveal>
        <h3 class="label-mono">${esc(s.courses.label)}</h3>
        <ul class="tech-list tech-list--muted">${join(s.courses.items, tile)}</ul>
      </div>
    </div>
  </section>`;
}
