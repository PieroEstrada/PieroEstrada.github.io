import { esc, join } from '../lib/dom.js';
import { icons } from '../components/icons.js';
import { sectionHead } from './shared.js';

// Acento e icono de cada tarjeta, en orden: los certificados publicados y al final el que se da a solicitud.
const ACCENTS = ['violet', 'lime', 'blue', 'orange'];
const ICONS = { opencv: icons.layers, powerbi: icons.chart, php: icons.code };

const card = (it, i, action) => `
  <li class="cert-card glass accent-${ACCENTS[i % ACCENTS.length]}" data-reveal data-spot style="--d:${i % 3}">
    <div class="flex items-center justify-between gap-3">
      <span class="cert-icon" aria-hidden="true">${(ICONS[it.icon] || icons.code)(22)}</span>
      <span class="label-mono nums">${esc(it.year)} · ${esc(it.hours)}</span>
    </div>
    <h3 class="mt-6 font-display text-2xl font-bold">${esc(it.course)}</h3>
    <p class="mt-2 font-semibold accent-text">${esc(it.org)}</p>
    ${it.topics ? `<p class="cert-topics">${esc(it.topics)}</p>` : ''}
    <div class="cert-action">${action}</div>
  </li>`;

export function renderCertifications(t) {
  const c = t.certifications;
  const view = (it) => `
    <a class="btn btn-ghost btn-sm cert-link" href="${esc(it.file)}" target="_blank" rel="noopener">
      <span>${esc(c.view)}</span>${icons.arrowUpRight()}<span class="sr-only"> ${esc(t.ui.external)}</span>
    </a>`;
  return `
  <section id="certificaciones" class="section cv-auto" style="--cis:1300px" aria-labelledby="certificaciones-title">
    <div class="container-page">
      ${sectionHead('certificaciones', { index: '06', kicker: c.kicker, title: c.title })}
      <ul class="cert-grid">
        ${join(c.items, (it, i) => card(it, i, view(it)))}
        ${card(c.private, c.items.length, `<p class="status cert-request">${esc(c.request)}</p>`)}
      </ul>
    </div>
  </section>`;
}
