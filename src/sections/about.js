import { esc, join } from '../lib/dom.js';
import { sectionHead, words } from './shared.js';

const ACCENTS = ['violet', 'lime', 'orange'];

export function renderAbout(t, ctx) {
  const a = t.about;
  const photo = ctx.images?.['piero.webp'];
  return `
  <section id="sobre-mi" class="section cv-auto" style="--cis:900px" aria-labelledby="sobre-mi-title">
    <div class="container-page">
      ${sectionHead('sobre-mi', { index: '05', kicker: a.kicker, title: a.title })}
      <div class="about-grid">
        <div class="lg:col-span-7" data-reveal>
          <p class="about-statement">${words(a.statement)}</p>
          <div class="mt-8 flex flex-col gap-4">
            ${join(a.lines, (l) => `<p class="text-lg text-muted md:text-xl">${esc(l)}</p>`)}
          </div>
        </div>
        <div class="flex flex-col gap-6 lg:col-span-5">
        ${
          photo
            ? `<figure class="portrait tilt" data-reveal>
                <div class="portrait-frame" data-tilt>
                  <img src="/img/piero.webp" width="${photo.w}" height="${photo.h}" alt="${esc(a.photoAlt)}" loading="lazy" decoding="async" />
                </div>
                <span class="portrait-tag" aria-hidden="true">Lima · PE</span>
              </figure>`
            : ''
        }
        <ul class="about-cards">
          ${join(
            a.cards,
            (c, i) => `
            <li class="about-card glass accent-${ACCENTS[i]}" data-reveal data-spot style="--d:${i}">
              <span class="about-card-value">${esc(c.value)}</span>
              <span class="text-muted">${esc(c.label)}</span>
            </li>`,
          )}
        </ul>
        </div>
      </div>
    </div>
  </section>`;
}
