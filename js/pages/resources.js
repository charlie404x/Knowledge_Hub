import { esc, icon, renderIcons } from '../core/dom.js';
import { href } from '../core/router.js';
import { ui } from '../core/uistate.js';
import { catalog, normalize } from '../services/catalog.js';
import { breadcrumbs, resourceItem, emptyState } from '../components/ui.js';

export const title = 'Recursos';

function list() {
  const f = ui.resources;
  const q = normalize(f.q);
  const all = catalog.allResources().filter((r) => (!f.area || r.areaId === f.area) && (!f.type || r.type === f.type)
    && (!q || normalize(`${r.title} ${r.author}`).includes(q)));
  if (!all.length) return emptyState('search-x', 'Ningún recurso coincide', 'Cambia los filtros o la búsqueda.');
  const groups = catalog.areas().map((a) => ({ a, items: all.filter((r) => r.areaId === a.id) })).filter((g) => g.items.length);
  return `<p class="count" aria-live="polite">${all.length} recursos</p>
    ${groups.map((g) => `<div class="res-group" data-tone="${g.a.tone}"><h2><a href="${href.area(g.a.id)}">${icon(g.a.icon)}${esc(g.a.name)}</a></h2>
      <ul class="res-list cols-2">${g.items.map((r) => resourceItem(r, { withSubject: true })).join('')}</ul></div>`).join('')}`;
}

export function render() {
  const f = ui.resources;
  const types = [...new Set(catalog.allResources().map((r) => r.type))].sort((a, b) => a.localeCompare(b, 'es'));
  return `
  <section class="page-head band">
    <div class="wrap">
      ${breadcrumbs([{ label: 'Recursos' }])}
      <h1>Recursos recomendados</h1>
      <p class="lead">Libros, fuentes clásicas, artículos, informes y documentos oficiales seleccionados para cada asignatura. Los temas con desarrollo completo añaden su propia bibliografía especializada.</p>
      <div class="study-tips">
        <a href="${href.topic('tecnicas-de-estudio')}">${icon('lightbulb')}<span><b>Cómo estudiar mejor</b><small>Práctica de recuperación, espaciada e intercalada</small></span></a>
        <a href="${href.topic('pensamiento-critico')}">${icon('scale')}<span><b>Evaluar fuentes y argumentos</b><small>Falacias, carga de la prueba y navaja de Ockham</small></span></a>
        <a href="${href.topic('aprendizaje-significativo')}">${icon('brain')}<span><b>Aprender con sentido</b><small>Conectar lo nuevo con lo que ya sabes</small></span></a>
      </div>
    </div>
  </section>
  <section class="band tight">
    <div class="wrap">
      <form class="filters" id="r-form">
        <div class="field grow"><label for="r-q">Título o autor</label><input id="r-q" type="search" value="${esc(f.q)}" placeholder="p. ej. Kahneman, Darwin, constitución"></div>
        <div class="field"><label for="r-area">Área</label><select id="r-area"><option value="">Todas</option>${catalog.areas().map((a) => `<option value="${a.id}" ${f.area === a.id ? 'selected' : ''}>${esc(a.short)}</option>`).join('')}</select></div>
        <div class="field"><label for="r-type">Tipo</label><select id="r-type"><option value="">Todos</option>${types.map((t) => `<option ${f.type === t ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select></div>
      </form>
      <div id="r-out">${list()}</div>
    </div>
  </section>`;
}

export function mount(root) {
  const out = root.querySelector('#r-out');
  const form = root.querySelector('#r-form');
  const sync = () => {
    ui.resources = { q: root.querySelector('#r-q').value, area: root.querySelector('#r-area').value, type: root.querySelector('#r-type').value };
    out.innerHTML = list();
    renderIcons(out);
  };
  form.addEventListener('input', sync);
  form.addEventListener('change', sync);
  form.addEventListener('submit', (e) => e.preventDefault());
}
