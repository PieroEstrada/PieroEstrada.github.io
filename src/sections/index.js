// Ensambla el sitio a partir del contenido. Funciones puras: se usan en el build (prerender)
// y en el navegador (cambio de idioma).
import { renderHeader } from './header.js';
import { renderFooter } from './footer.js';
import { renderHero } from './hero.js';
import { renderFacts } from './facts.js';
import { renderProjects } from './projects.js';
import { renderExperience } from './experience.js';
import { renderStack } from './stack.js';
import { renderProcess } from './process.js';
import { renderAbout } from './about.js';
import { renderCertifications } from './certifications.js';
import { renderContact } from './contact.js';
import { renderPalette } from '../components/palette.js';

const SECTIONS = [
  renderHero,
  renderFacts,
  renderProjects,
  renderExperience,
  renderStack,
  renderProcess,
  renderAbout,
  renderCertifications,
  renderContact,
];

export function renderApp(t, ctx) {
  return {
    header: renderHeader(t, ctx),
    main: SECTIONS.map((render) => render(t, ctx)).join(''),
    footer: renderFooter(t, ctx),
    palette: renderPalette(t, ctx),
  };
}
