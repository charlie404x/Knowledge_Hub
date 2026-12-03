import { icon } from '../core/dom.js';
import { catalog } from '../services/catalog.js';
import { areaCard, breadcrumbs } from '../components/ui.js';

export const title = 'Áreas de conocimiento';

export function render() {
  const st = catalog.stats();
  const originals = catalog.areas().filter((a) => a.origin === 'original');
  const extras = catalog.areas().filter((a) => a.origin !== 'original');
  return `
  <section class="page-head band">
    <div class="wrap">
      ${breadcrumbs([{ label: 'Áreas de conocimiento' }])}
      <h1>Áreas de conocimiento</h1>
      <p class="lead">${st.areas} disciplinas organizadas en ${st.subjects} asignaturas y ${st.topics} temas. Cada área reúne asignaturas afines; cada asignatura, sus temas de estudio.</p>
    </div>
  </section>
  <section class="band tight">
    <div class="wrap">
      <div class="group-head"><h2>${icon('file-text')}Áreas del documento original</h2><p>Organizadas a partir del documento ASIGNATURAS.docx, con todos sus temas.</p></div>
      <div class="area-grid">${originals.map((a) => areaCard(a, { featured: true })).join('')}</div>
      <div class="group-head extra"><h2>${icon('sparkles')}Áreas complementarias</h2><p>Disciplinas añadidas por Knowledge Hub para ampliar la biblioteca. No forman parte del documento original.</p></div>
      <div class="area-grid extra">${extras.map((a) => areaCard(a, { featured: true })).join('')}</div>
    </div>
  </section>`;
}
