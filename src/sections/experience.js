import { esc, join } from '../lib/dom.js';
import { sectionHead } from './shared.js';

// PixSellWay en naranja (como su proyecto); E-SYSTEM en azul y violeta.
const ACCENTS = ['orange', 'blue', 'violet'];

export function renderExperience(t) {
  const e = t.experience;
  return `
  <section id="experiencia" class="section cv-auto" style="--cis:1100px" aria-labelledby="experiencia-title">
    <div class="container-page">
      ${sectionHead('experiencia', { index: '02', kicker: e.kicker, title: e.title })}
      <ol class="timeline" data-timeline>
        <li class="timeline-rail" aria-hidden="true"><span data-timeline-fill></span></li>
        ${join(
          e.items,
          (it, i) => `
          <li class="tl-item accent-${ACCENTS[i % ACCENTS.length]}${i % 2 ? ' is-right' : ''}" data-reveal data-tl-item>
            <span class="tl-dot${it.current ? ' is-current' : ''}" aria-hidden="true"></span>
            <div class="tl-card glass" data-spot>
              <div class="flex flex-wrap items-center justify-between gap-3">
                <p class="label-mono nums">${esc(it.period)}</p>
                ${it.current ? `<span class="pill-live">${esc(e.current)}</span>` : ''}
              </div>
              <h3 class="mt-4 font-display text-2xl font-extrabold md:text-3xl">${esc(it.org)}</h3>
              <p class="mt-1.5 font-semibold accent-text">${esc(it.role)}</p>
              <p class="mt-4 text-muted">${esc(it.text)}</p>
              ${it.tags?.length ? `<ul class="tags mt-6">${join(it.tags, (g) => `<li class="tag">${esc(g)}</li>`)}</ul>` : ''}
            </div>
          </li>`,
        )}
      </ol>
    </div>
  </section>`;
}
