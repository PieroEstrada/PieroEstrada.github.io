import { renderDiagram } from '../components/diagram.js';
import { sectionHead } from './shared.js';

/** Proceso de trabajo: el diagrama interactivo (antes en el hero) con su propia sección. */
export function renderProcess(t) {
  const p = t.process;
  return `
  <section id="proceso" class="section cv-auto" style="--cis:1000px" aria-labelledby="proceso-title">
    <div class="container-page">
      ${sectionHead('proceso', { index: '04', kicker: p.kicker, title: p.title, intro: p.intro })}
      <div class="process-wrap glass" data-reveal>
        ${renderDiagram(t.diagram)}
      </div>
    </div>
  </section>`;
}
