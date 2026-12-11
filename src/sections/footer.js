import { esc, extLink } from '../lib/dom.js';
import { links } from '../content.js';
import { icons } from '../components/icons.js';

export function renderFooter(t) {
  const year = new Date().getFullYear();
  return `
  <div class="container-page">
    <p class="footer-mark" aria-hidden="true">PIERO<span>ESTRADA</span></p>
    <div class="flex flex-col gap-6 border-t border-line py-10 text-sm text-muted md:flex-row md:items-center md:justify-between">
      <div>
        <p>© <span class="nums">${year}</span> ${esc(t.footer.rights)}</p>
        <p class="mt-1 text-xs">${esc(t.footer.built)}</p>
      </div>
      <ul class="flex flex-wrap items-center gap-6" aria-label="${esc(t.footer.social)}">
        <li>${extLink(links.github, 'GitHub', t, 'u-link hover:text-ink')}</li>
        <li>${extLink(links.linkedin, 'LinkedIn', t, 'u-link hover:text-ink')}</li>
        <li><button type="button" class="u-link cursor-pointer hover:text-ink" data-whatsapp>WhatsApp<span class="sr-only"> ${esc(t.ui.external)}</span></button></li>
        <li><button type="button" class="u-link cursor-pointer hover:text-ink" data-email>${esc(t.ui.emailCta)}</button></li>
      </ul>
      <a href="#inicio" class="btn btn-ghost btn-sm self-start md:self-auto" data-magnetic>${icons.arrowUp()}<span>${esc(t.ui.backToTop)}</span></a>
    </div>
  </div>`;
}
