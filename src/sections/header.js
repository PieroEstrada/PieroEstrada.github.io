import { esc, join } from '../lib/dom.js';
import { links } from '../content.js';
import { icons } from '../components/icons.js';

const navList = (t, cls, linkCls) =>
  `<ul class="${cls}">${join(
    t.ui.nav,
    (n) => `<li><a class="${linkCls}" href="#${n.id}" data-nav="${n.id}">${esc(n.label)}</a></li>`,
  )}</ul>`;

export function renderHeader(t) {
  const lang = t.ui.langButton;
  return `
  <div class="scroll-progress" aria-hidden="true"><span data-scroll-progress></span></div>
  <div class="header-shell">
    <div class="header-bar">
      <a href="#inicio" class="brand" aria-label="${esc(t.ui.home)}">
        <span class="brand-mark" aria-hidden="true">&lt;/&gt;</span>
        <span class="hidden whitespace-nowrap font-display text-[1.0625rem] font-bold tracking-tight sm:inline">Piero Estrada</span>
      </a>
      <nav aria-label="${esc(t.ui.navLabel)}" class="ml-auto hidden lg:block">
        ${navList(t, 'nav-pills', 'nav-link')}
      </nav>
      <div class="ml-auto flex items-center gap-1.5 lg:ml-3">
        <button type="button" class="btn btn-ghost btn-sm" data-palette-open aria-haspopup="dialog" aria-label="${esc(t.ui.paletteButtonLabel)}">
          ${icons.search()}<kbd class="hidden md:inline" data-shortcut>Ctrl K</kbd>
        </button>
        <button type="button" class="btn btn-ghost btn-sm font-mono" data-lang-toggle="${lang.target}" lang="${lang.target}" aria-label="${lang.short}: ${esc(lang.label)}">${lang.short}</button>
        <a class="btn btn-primary btn-sm hidden sm:inline-flex" href="${links.cv}" download data-magnetic>${icons.download()}<span>${esc(t.ui.cv)}</span></a>
        <button type="button" class="btn btn-ghost btn-sm lg:hidden" data-menu-toggle aria-expanded="false" aria-controls="mobile-menu" aria-label="${esc(t.ui.menuOpen)}" data-label-open="${esc(t.ui.menuOpen)}" data-label-close="${esc(t.ui.menuClose)}">
          <span data-menu-icon="open">${icons.menu(20)}</span><span data-menu-icon="close" hidden>${icons.close(20)}</span>
        </button>
      </div>
    </div>
    <div id="mobile-menu" class="mobile-menu lg:hidden" hidden>
      <nav aria-label="${esc(t.ui.navLabel)}" class="px-5 py-5">
        ${navList(t, 'flex flex-col', 'nav-link-mobile')}
        <a class="btn btn-primary mt-5 w-full sm:hidden" href="${links.cv}" download>${icons.download()}${esc(t.ui.cv)}</a>
      </nav>
    </div>
  </div>`;
}
