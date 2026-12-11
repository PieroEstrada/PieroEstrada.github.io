import { esc, join } from '../lib/dom.js';
import { renderCount } from '../components/counter.js';

const ACCENTS = ['violet', 'blue', 'lime'];

export function renderFacts(t) {
  return `
  <section class="facts" aria-labelledby="hechos-title">
    <h2 id="hechos-title" class="sr-only">${esc(t.facts.title)}</h2>
    <ul class="container-page grid gap-4 md:grid-cols-3">
      ${join(
        t.facts.items,
        (f, i) => `
        <li class="fact glass accent-${ACCENTS[i]}" data-reveal style="--d:${i}">
          <p class="fact-value">${f.count ? renderCount(f.count) : esc(f.value)}</p>
          <p class="mt-3 text-muted">${esc(f.text)}</p>
        </li>`,
      )}
    </ul>
  </section>`;
}
