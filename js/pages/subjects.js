import { esc, icon, renderIcons } from '../core/dom.js';
import { ui } from '../core/uistate.js';
import { catalog, normalize } from '../services/catalog.js';
import { breadcrumbs, subjectCard, emptyState } from '../components/ui.js';

export const title = 'Explorar asignaturas';

function filtered() {
  const f = ui.explore;
  const q = normalize(f.q);
  let list = catalog.subjects().filter((s) => {
    const a = catalog.area(s.areaId);
    if (f.area && s.areaId !== f.area) return false;
    if (f.level && s.level !== f.level) return false;
    if (f.origin && a.origin !== f.origin) return false;
    if (q && !normalize(`${s.name} ${s.description} ${s.topics.map((t) => t.name).join(' ')}`).includes(q)) return false;
    return true;
  });
  const by = {
    area: (a, b) => catalog.area(a.areaId).num - catalog.area(b.areaId).num,
    nombre: (a, b) => a.name.localeCompare(b.name, 'es'),
    temas: (a, b) => b.topics.length - a.topics.length,
    horas: (a, b) => a.hours - b.hours,
    nivel: (a, b) => catalog.levels.indexOf(a.level) - catalog.levels.indexOf(b.level)
  }[f.sort];
  list = [...list].sort(by);
  return list;
}

function results() {
  const list = filtered();
  return `<p class="count" aria-live="polite">${list.length} ${list.length === 1 ? 'asignatura' : 'asignaturas'}</p>
    ${list.length ? `<div class="grid-3">${list.map(subjectCard).join('')}</div>` : emptyState('search-x', 'Ninguna asignatura coincide', 'Prueba con otros filtros o borra la búsqueda.')}`;
}

export function render() {
  const f = ui.explore;
  return `
  <section class="page-head band">
    <div class="wrap">
      ${breadcrumbs([{ label: 'Explorar asignaturas' }])}
      <h1>Explorar asignaturas</h1>
      <p class="lead">${catalog.subjects().length} asignaturas en ${catalog.areas().length} áreas. Filtra por área, nivel de dificultad u origen del contenido.</p>
    </div>
  </section>
  <section class="band tight">
    <div class="wrap">
      <form class="filters" id="ex-filters">
        <div class="field grow"><label for="ex-q">Filtrar por nombre o tema</label><input id="ex-q" type="search" value="${esc(f.q)}" placeholder="p. ej. clima, derecho, redes neuronales"></div>
        <div class="field"><label for="ex-area">Área</label><select id="ex-area"><option value="">Todas las áreas</option>${catalog.areas().map((a) => `<option value="${a.id}" ${f.area === a.id ? 'selected' : ''}>${String(a.num).padStart(2, '0')} · ${esc(a.short)}</option>`).join('')}</select></div>
        <div class="field"><label for="ex-level">Dificultad</label><select id="ex-level"><option value="">Todos los niveles</option>${catalog.levels.map((l) => `<option ${f.level === l ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
        <div class="field"><label for="ex-origin">Origen</label><select id="ex-origin"><option value="">Todo</option><option value="original" ${f.origin === 'original' ? 'selected' : ''}>Documento original</option><option value="complementario" ${f.origin === 'complementario' ? 'selected' : ''}>Complementario</option></select></div>
        <div class="field"><label for="ex-sort">Ordenar por</label><select id="ex-sort">${[['area', 'Área'], ['nombre', 'Nombre'], ['nivel', 'Dificultad'], ['temas', 'Más temas'], ['horas', 'Menos horas']].map(([v, l]) => `<option value="${v}" ${f.sort === v ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
        <button type="button" class="btn ghost reset" id="ex-reset">${icon('rotate-ccw')}Limpiar</button>
      </form>
      <div id="ex-results">${results()}</div>
    </div>
  </section>`;
}

export function mount(root) {
  const out = root.querySelector('#ex-results');
  const sync = () => {
    ui.explore = {
      q: root.querySelector('#ex-q').value,
      area: root.querySelector('#ex-area').value,
      level: root.querySelector('#ex-level').value,
      origin: root.querySelector('#ex-origin').value,
      sort: root.querySelector('#ex-sort').value
    };
    out.innerHTML = results();
    renderIcons(out);
  };
  const form = root.querySelector('#ex-filters');
  form.addEventListener('input', sync);
  form.addEventListener('change', sync);
  form.addEventListener('submit', (e) => e.preventDefault());
  root.querySelector('#ex-reset').addEventListener('click', () => {
    form.reset();
    root.querySelectorAll('#ex-filters input').forEach((i) => { i.value = ''; });
    root.querySelectorAll('#ex-filters select').forEach((s) => { s.selectedIndex = 0; });
    sync();
  });
}
