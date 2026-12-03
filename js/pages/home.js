import { esc, icon, plural, renderIcons } from '../core/dom.js';
import { href } from '../core/router.js';
import { ui } from '../core/uistate.js';
import { catalog } from '../services/catalog.js';
import { learning } from '../services/learning.js';
import { areaCard, subjectCard, topicCard, sectionHead, tabs, ring } from '../components/ui.js';
import { searchBoxHTML, mountSearchBox } from '../components/searchbox.js';
import { mountConstellation } from '../components/constellation.js';

export const title = 'Inicio';

const TRY = ['sesgos-cognitivos', 'teoria-de-juegos', 'evolucion', 'trampa-de-tucidides', 'probabilidad'];

function learnTab() {
  const tab = ui.homeTab;
  if (tab === 'temas') {
    return `<div class="rail-wrap"><div class="rail" id="deep-rail">${catalog.deepTopics().map((t) => `<div class="rail-item">${topicCard(t)}</div>`).join('')}</div>
      <div class="rail-ctrl"><button class="btn icon-btn" data-rail="-1" aria-label="Anterior">${icon('chevron-left')}</button><button class="btn icon-btn" data-rail="1" aria-label="Siguiente">${icon('chevron-right')}</button></div></div>`;
  }
  if (tab === 'recientes') {
    const list = [...catalog.subjects()].sort((a, b) => catalog.area(b.areaId).added.localeCompare(catalog.area(a.areaId).added) || catalog.area(a.areaId).num - catalog.area(b.areaId).num).slice(0, 6);
    return `<p class="tab-note">Ordenadas por fecha de incorporación al catálogo. Las más recientes pertenecen a las áreas complementarias añadidas el ${new Date(catalog.area(list[0].areaId).added + 'T12:00').toLocaleDateString('es', { day: 'numeric', month: 'long', year: 'numeric' })}.</p>
      <div class="grid-3">${list.map(subjectCard).join('')}</div>`;
  }
  if (tab === 'recomendadas') {
    const recs = learning.recommendations(6);
    return `<p class="tab-note">${learning.completedCount() || learning.history().length ? 'Calculadas a partir de los temas que has visitado y completado.' : 'Aún no hay actividad: te proponemos empezar por los temas con desarrollo completo. Las recomendaciones se ajustan a medida que estudias.'}</p>
      <div class="grid-3">${recs.map((r) => topicCard(r.topic, r.reason)).join('')}</div>`;
  }
  const featured = catalog.subjects().filter((s) => s.topics.some((t) => t.hasContent)).slice(0, 6);
  return `<p class="tab-note">Selección editorial: asignaturas que incluyen temas con desarrollo académico completo.</p>
    <div class="grid-3">${featured.map(subjectCard).join('')}</div>`;
}

export function render() {
  const st = catalog.stats();
  const prog = learning.overallProgress();
  const cont = learning.continueTopics(3);
  const next = learning.nextInRoute();
  const originals = catalog.areas().filter((a) => a.origin === 'original');
  const extras = catalog.areas().filter((a) => a.origin !== 'original');
  const name = learning.name();

  return `
  <section class="hero band">
    <div class="hero-grid wrap">
      <div class="hero-copy">
        <h1>Descubre todo lo que puedes aprender.</h1>
        <p class="lead">Explora disciplinas, conecta conocimientos y construye una visión integral del mundo.</p>
        ${searchBoxHTML('hero-search', { large: true, placeholder: 'Prueba con «inflación», «sesgos» o «Mesopotamia»' })}
        <div class="hero-cta">
          <a class="btn primary lg" href="#explorar">${icon('compass')}Explorar asignaturas</a>
          <a class="btn ghost lg" href="#areas">${icon('shapes')}Descubrir áreas</a>
        </div>
        <div class="try"><span>Temas para empezar:</span>${TRY.map((id) => catalog.topic(id)).filter(Boolean).map((t) => `<a href="${href.topic(t.id)}">${esc(t.name)}</a>`).join('')}</div>
      </div>
      <figure class="hero-map">
        <div class="cl-box" id="cl-box"><svg role="group" aria-label="Mapa de las ${st.areas} áreas de conocimiento y sus conexiones"></svg></div>
        <figcaption>
          <div class="cl-panel" id="cl-panel"></div>
          <p class="cl-legend"><span class="lg-dot original"></span>Documento original <span class="lg-dot complementario"></span>Complementarias <span class="lg-line"></span>Áreas conectadas</p>
        </figcaption>
      </figure>
    </div>
  </section>

  <section class="band continue-band">
    <div class="wrap">
      ${cont.length || next ? `
        ${sectionHead(name ? `Continúa donde lo dejaste, ${name}` : 'Continuar aprendiendo', 'Tus temas abiertos más recientes y el siguiente paso de tu ruta.', { href: '#mi-aprendizaje', label: 'Ir a mi aprendizaje' })}
        <div class="grid-4">
          ${next ? `<a class="next-card" href="${href.topic(next.id)}"><span>${icon('route')}Siguiente en tu ruta</span><b>${esc(next.name)}</b><small>${esc(catalog.subjectOf(next).name)}</small></a>` : ''}
          ${cont.map((t) => topicCard(t, 'Visitado recientemente')).join('')}
        </div>` : `
        ${sectionHead('Empieza aquí', 'Aún no has abierto ningún tema. Estos tienen desarrollo académico completo, con casos, cuestionario y bibliografía.')}
        <div class="grid-4">${catalog.deepTopics().slice(0, 4).map((t) => topicCard(t)).join('')}</div>`}
    </div>
  </section>

  <section class="band" id="areas-destacadas">
    <div class="wrap">
      ${sectionHead('Áreas de conocimiento', `${originals.length} áreas del documento original y ${extras.length} áreas complementarias.`, { href: '#areas', label: 'Ver todas las áreas' })}
      <div class="area-grid">${originals.map((a, i) => areaCard(a, { featured: i === 0 })).join('')}</div>
      <div class="divider"><span>${icon('sparkles')}Áreas complementarias · no forman parte del documento original</span></div>
      <div class="area-grid extra">${extras.map((a) => areaCard(a)).join('')}</div>
    </div>
  </section>

  <section class="band soft">
    <div class="wrap">
      ${sectionHead('Aprende a tu ritmo', 'Asignaturas destacadas, temas completos, novedades y recomendaciones según tu actividad.')}
      ${tabs('Aprendizaje', [
        { id: 'destacadas', label: 'Asignaturas destacadas' },
        { id: 'temas', label: 'Temas destacados', count: st.deepTopics },
        { id: 'recientes', label: 'Últimas agregadas' },
        { id: 'recomendadas', label: 'Recomendaciones' }
      ], ui.homeTab)}
      <div id="learn-panel" role="tabpanel">${learnTab()}</div>
    </div>
  </section>

  <section class="band stats-band">
    <div class="wrap">
      <div class="stats">
        <div class="stat"><b>${st.areas}</b><span>Áreas de conocimiento</span><small>${st.originalAreas} del documento original</small></div>
        <div class="stat"><b>${st.subjects}</b><span>Asignaturas disponibles</span><small>${st.resources} lecturas recomendadas</small></div>
        <div class="stat"><b>${st.topics}</b><span>Temas de estudio</span><small>${st.concepts} conceptos definidos · ${st.deepTopics} con desarrollo completo</small></div>
        <div class="stat stat-prog">${ring(prog.pct, 76, 'Tu progreso')}<div><span>Tu progreso de aprendizaje</span><small>${plural(prog.done, 'tema completado', 'temas completados')} de ${prog.total}</small></div></div>
      </div>
      <p class="stats-note">Cifras calculadas en tiempo real a partir del catálogo cargado y de tu actividad en este navegador.</p>
    </div>
  </section>

  <section class="band route-cta">
    <div class="wrap route-cta-in">
      <div><h2>Diseña tu propia ruta de aprendizaje</h2>
      <p>Elige temas de cualquier área, ordénalos a tu manera y avanza marcando cada uno como completado. Guarda colecciones, toma notas y mide lo aprendido con cuestionarios.</p></div>
      <a class="btn primary lg" href="#mi-aprendizaje">${icon('route')}Crear mi ruta</a>
    </div>
  </section>`;
}

export function mount(root) {
  mountSearchBox(root.querySelector('[data-sbox="hero-search"]'));
  const stop = mountConstellation(root.querySelector('#cl-box'), root.querySelector('#cl-panel'));
  const panel = root.querySelector('#learn-panel');
  root.querySelector('.tabs').addEventListener('click', (e) => {
    const b = e.target.closest('[data-tab]');
    if (!b) return;
    ui.homeTab = b.dataset.tab;
    root.querySelectorAll('.tabs .tab').forEach((t) => t.setAttribute('aria-selected', String(t === b)));
    panel.innerHTML = learnTab();
    renderIcons(panel);
  });
  panel.addEventListener('click', (e) => {
    const b = e.target.closest('[data-rail]');
    if (!b) return;
    const rail = panel.querySelector('#deep-rail');
    rail.scrollBy({ left: +b.dataset.rail * rail.clientWidth * 0.8, behavior: 'smooth' });
  });
  return stop;
}
