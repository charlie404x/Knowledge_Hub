import { esc, icon, highlight, renderIcons } from '../core/dom.js';
import { href } from '../core/router.js';
import { ui } from '../core/uistate.js';
import { catalog } from '../services/catalog.js';
import { search } from '../services/search.js';
import { breadcrumbs, emptyState, levelBadge } from '../components/ui.js';

export const title = 'Buscar';

const LABEL = { area: 'Área', subject: 'Asignatura', topic: 'Tema' };

function result(r, q) {
  const it = r.item;
  const area = r.type === 'area' ? it : catalog.area(it.areaId);
  const context = r.type === 'topic' ? `${area.short} · ${catalog.subjectOf(it).name}` : r.type === 'subject' ? area.name : `${it.subjects.length} asignaturas · ${it.topicCount} temas`;
  const text = r.type === 'topic' ? it.summary : it.description;
  return `<li class="sr-item" data-tone="${area.tone}">
    <a href="${href.of(r.type, it.id)}">
      <span class="sr-type">${icon(r.type === 'area' ? area.icon : r.type === 'subject' ? 'library' : 'file-text')}${LABEL[r.type]}</span>
      <span class="sr-body"><b>${highlight(it.name, q)}</b><small>${esc(context)}</small>
      <span class="sr-text">${highlight(text, q)}</span>
      ${r.concept ? `<span class="sr-concept">Concepto: <b>${highlight(r.concept.term, q)}</b>. ${highlight(r.concept.def, q)}</span>` : ''}</span>
      <span class="sr-side">${r.type !== 'area' ? levelBadge(it.level) : ''}${r.type === 'topic' && it.hasContent ? `<span class="tag tag-deep">${icon('book-open')}Completo</span>` : ''}</span>
    </a></li>`;
}

function results() {
  const f = ui.search;
  if (!f.q.trim()) {
    return emptyState('search', 'Escribe una palabra clave', 'Busca en nombres de áreas, asignaturas y temas, en sus descripciones y en los conceptos definidos. No importan las tildes ni las mayúsculas.');
  }
  const list = search(f.q, f);
  if (!list.length) return emptyState('search-x', `Sin resultados para «${f.q}»`, 'Prueba con un término más general, revisa los filtros o explora por áreas.', { href: '#areas', label: 'Explorar áreas' });
  const count = (t) => list.filter((r) => r.type === t).length;
  return `<p class="count" aria-live="polite">${list.length} resultados · ${count('topic')} temas · ${count('subject')} asignaturas · ${count('area')} áreas</p>
    <ul class="sr-list">${list.map((r) => result(r, f.q)).join('')}</ul>`;
}

export function render() {
  const f = ui.search;
  return `
  <section class="page-head band">
    <div class="wrap">
      ${breadcrumbs([{ label: 'Buscar' }])}
      <h1>Buscar en la biblioteca</h1>
      <form class="filters search-filters" id="s-form" role="search">
        <div class="field grow"><label for="s-q">Palabras clave</label><input id="s-q" type="search" value="${esc(f.q)}" placeholder="p. ej. memoria, inflación, Bizancio" autofocus></div>
        <div class="field"><label for="s-type">Tipo</label><select id="s-type">${[['todo', 'Todo'], ['topic', 'Temas'], ['subject', 'Asignaturas'], ['area', 'Áreas']].map(([v, l]) => `<option value="${v}" ${f.type === v ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
        <div class="field"><label for="s-area">Área</label><select id="s-area"><option value="">Todas</option>${catalog.areas().map((a) => `<option value="${a.id}" ${f.area === a.id ? 'selected' : ''}>${esc(a.short)}</option>`).join('')}</select></div>
        <div class="field"><label for="s-level">Dificultad</label><select id="s-level"><option value="">Todas</option>${catalog.levels.map((l) => `<option ${f.level === l ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
        <label class="check-field"><input type="checkbox" id="s-deep" ${f.deep ? 'checked' : ''}><span>Solo desarrollo completo</span></label>
      </form>
    </div>
  </section>
  <section class="band tight"><div class="wrap" id="s-results">${results()}</div></section>`;
}

export function mount(root) {
  const out = root.querySelector('#s-results');
  const form = root.querySelector('#s-form');
  let timer;
  const sync = () => {
    ui.search = {
      q: root.querySelector('#s-q').value,
      type: root.querySelector('#s-type').value,
      area: root.querySelector('#s-area').value,
      level: root.querySelector('#s-level').value,
      deep: root.querySelector('#s-deep').checked
    };
    out.innerHTML = results();
    renderIcons(out);
  };
  form.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(sync, 120); });
  form.addEventListener('change', sync);
  form.addEventListener('submit', (e) => { e.preventDefault(); sync(); });
  const q = root.querySelector('#s-q');
  q.focus();
  q.setSelectionRange(q.value.length, q.value.length);
}
