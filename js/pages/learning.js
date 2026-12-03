import { esc, icon, plural, timeAgo, renderIcons, toast } from '../core/dom.js';
import { href } from '../core/router.js';
import { ui } from '../core/uistate.js';
import { catalog, normalize } from '../services/catalog.js';
import { learning } from '../services/learning.js';
import { breadcrumbs, ring, progressBar, tabs, topicRow, emptyState, subjectCard, topicCard, pad } from '../components/ui.js';
import { promptDialog, confirmDialog } from '../components/dialog.js';

export const title = 'Mi aprendizaje';

function summaryTab() {
  const p = learning.overallProgress();
  const q = learning.quizSummary();
  const days = learning.completedByDay(14);
  const maxDay = Math.max(1, ...days.map((d) => d.n));
  const goal = learning.goal();
  const todayN = learning.completedToday();
  const cont = learning.continueTopics(4);
  const areasWithProgress = catalog.areas().map((a) => ({ a, p: learning.areaProgress(a.id) }));
  const started = areasWithProgress.filter((x) => x.p.done > 0).sort((x, y) => y.p.pct - x.p.pct);
  return `
    <div class="dash-top">
      <div class="card-block dash-ring">${ring(p.pct, 120, 'Progreso global')}<div><h3>Progreso global</h3><p>${plural(p.done, 'tema completado', 'temas completados')} de ${p.total} en toda la biblioteca.</p></div></div>
      <div class="tiles">
        <div class="tile"><span>${icon('target')}Meta diaria</span><b>${todayN}<small>/ ${goal}</small></b>${progressBar(Math.min(100, Math.round((todayN / goal) * 100)), 'Meta diaria')}</div>
        <div class="tile"><span>${icon('route')}En mi ruta</span><b>${learning.route().length}</b><small>${learning.route().filter((t) => learning.isDone(t.id)).length} completados</small></div>
        <div class="tile"><span>${icon('award')}Cuestionarios</span><b>${q.count}</b><small>${q.count ? `Media de mejores resultados: ${q.avgBest}%` : 'Ninguno realizado'}</small></div>
        <div class="tile"><span>${icon('notebook-pen')}Notas</span><b>${learning.notes().length}</b><small>${learning.collections().length} colecciones</small></div>
      </div>
    </div>
    <div class="dash-grid">
      <div class="card-block">
        <h3>Temas completados en los últimos 14 días</h3>
        <div class="days" role="img" aria-label="Temas completados por día en las últimas dos semanas">
          ${days.map((d) => `<div class="day ${d.n ? 'has' : ''}"><span class="day-n">${d.n || ''}</span><i style="height:${Math.round((d.n / maxDay) * 100)}%"></i><small>${d.day.toLocaleDateString('es', { weekday: 'narrow' })}</small></div>`).join('')}
        </div>
      </div>
      <div class="card-block">
        <h3>Progreso por área</h3>
        ${started.length ? `<ul class="area-prog">${started.map(({ a, p: ap }) => `<li><a href="${href.area(a.id)}">${icon(a.icon)}${esc(a.short)}</a>${progressBar(ap.pct, a.name)}<span>${ap.done}/${ap.total}</span></li>`).join('')}</ul>`
          : '<p class="muted">Cuando completes temas, aquí verás tu avance en cada área.</p>'}
        <p class="muted small">${catalog.areas().length - started.length} áreas sin empezar.</p>
      </div>
    </div>
    <div class="card-block">
      <h3>Continuar aprendiendo</h3>
      ${cont.length ? `<div class="grid-4">${cont.map((t) => topicCard(t, 'Visitado recientemente')).join('')}</div>` : emptyState('book-open', 'Nada pendiente por ahora', 'Los temas que abras y no completes aparecerán aquí.', { href: '#explorar', label: 'Explorar asignaturas' })}
    </div>
    ${q.count ? `<div class="card-block"><h3>Resultados de cuestionarios</h3><ul class="quiz-list">${q.entries.map((e) => `<li><a href="${href.topic(e.topic.id)}">${esc(e.topic.name)}</a><span>${e.best}/${e.total} mejor · ${e.attempts} ${e.attempts === 1 ? 'intento' : 'intentos'}</span>${progressBar(Math.round((e.best / e.total) * 100))}</li>`).join('')}</ul></div>` : ''}`;
}

function routeTab() {
  const route = learning.route();
  const next = learning.nextInRoute();
  const p = learning.progressOf(route);
  return `
    <div class="route-head card-block">
      <div><h3>Mi ruta de aprendizaje</h3><p>${route.length ? `${p.done} de ${p.total} temas completados.` : 'Construye un recorrido propio con temas de cualquier área.'}</p>${route.length ? progressBar(p.pct, 'Progreso de la ruta') : ''}</div>
      ${next ? `<a class="btn primary" href="${href.topic(next.id)}">${icon('play')}Siguiente: ${esc(next.name)}</a>` : ''}
    </div>
    <div class="card-block">
      <form class="route-add" id="route-add" autocomplete="off">
        <label for="route-q">Añadir un tema a la ruta</label>
        <div class="route-add-row"><input id="route-q" type="search" placeholder="Escribe al menos dos letras: «hábitos», «PIB», «glaciares»…"></div>
        <ul class="route-sugg" id="route-sugg"></ul>
      </form>
      <form class="route-add-subj" id="route-subj">
        <label for="route-subj-sel">O añade una asignatura completa</label>
        <div class="route-add-row"><select id="route-subj-sel">${catalog.areas().map((a) => `<optgroup label="${esc(a.short)}">${a.subjects.map((s) => `<option value="${s.id}">${esc(s.name)} (${s.topics.length})</option>`).join('')}</optgroup>`).join('')}</select>
        <button class="btn ghost" type="submit">${icon('plus')}Añadir</button></div>
      </form>
    </div>
    ${route.length ? `<ol class="route-list">${route.map((t, i) => {
      const done = learning.isDone(t.id);
      return `<li class="${done ? 'done' : ''}">
        <span class="rl-n">${pad(i + 1)}</span>
        <button class="check" data-action="done" data-id="${t.id}" aria-pressed="${done}" aria-label="${done ? 'Marcar como pendiente' : 'Marcar como completado'}: ${esc(t.name)}">${icon('check')}</button>
        <a href="${href.topic(t.id)}" class="rl-main"><b>${esc(t.name)}</b><small>${esc(catalog.areaOf(t).short)} · ${esc(catalog.subjectOf(t).name)}</small></a>
        <span class="rl-ctrl">
          <button class="btn icon-btn" data-action="route-up" data-id="${t.id}" ${i === 0 ? 'disabled' : ''} aria-label="Subir ${esc(t.name)}">${icon('arrow-up')}</button>
          <button class="btn icon-btn" data-action="route-down" data-id="${t.id}" ${i === route.length - 1 ? 'disabled' : ''} aria-label="Bajar ${esc(t.name)}">${icon('arrow-down')}</button>
          <button class="btn icon-btn" data-action="route-remove" data-id="${t.id}" aria-label="Quitar ${esc(t.name)} de la ruta">${icon('x')}</button>
        </span></li>`;
    }).join('')}</ol>
    <button class="btn ghost danger-text" data-action="route-clear">${icon('trash-2')}Vaciar ruta</button>`
    : emptyState('route', 'Tu ruta está vacía', 'Añade temas con el buscador de arriba, desde cualquier página de tema o asignatura con el botón «Añadir a mi ruta».')}`;
}

function collectionsTab() {
  const cols = learning.collections();
  return `
    <div class="card-block">
      <form class="col-new inline" id="col-create"><label for="col-create-name">Nueva colección</label>
        <div class="route-add-row"><input id="col-create-name" type="text" maxlength="60" placeholder="p. ej. «Preparar examen de economía»"><button class="btn primary" type="submit">${icon('folder-plus')}Crear</button></div></form>
    </div>
    ${cols.length ? `<div class="cols">${cols.map((c) => {
      const items = learning.collectionItems(c);
      const open = ui.openCollection === c.id || cols.length === 1;
      return `<details class="col card-block" data-col="${c.id}" ${open ? 'open' : ''}>
        <summary><span class="col-ic">${icon('folder')}</span><span class="col-name"><b>${esc(c.name)}</b><small>${plural(items.length, 'elemento', 'elementos')}</small></span>${icon('chevron-down', 'chev')}</summary>
        <div class="col-actions"><button class="btn ghost sm" data-col-rename="${c.id}">${icon('pencil')}Renombrar</button><button class="btn ghost sm danger-text" data-col-delete="${c.id}">${icon('trash-2')}Eliminar</button></div>
        ${items.length ? `<ul class="col-items">${items.map((i) => {
          const label = { topic: 'Tema', subject: 'Asignatura', area: 'Área' }[i.type];
          return `<li><span class="tag">${label}</span><a href="${href.of(i.type, i.id)}">${esc(i.item.name)}</a><button class="btn icon-btn" data-col-remove="${c.id}" data-type="${i.type}" data-id="${i.id}" aria-label="Quitar ${esc(i.item.name)}">${icon('x')}</button></li>`;
        }).join('')}</ul>` : '<p class="muted">Vacía. Usa el botón «Colección» en cualquier tema, asignatura o área para añadir elementos.</p>'}
      </details>`;
    }).join('')}</div>` : emptyState('folder', 'Sin colecciones', 'Agrupa temas, asignaturas y áreas en colecciones con el nombre que quieras: un examen, un proyecto, una curiosidad.')}`;
}

function favoritesTab() {
  const t = learning.favorites('topic');
  const s = learning.favorites('subject');
  const a = learning.favorites('area');
  if (!t.length && !s.length && !a.length) return emptyState('star', 'Sin favoritos', 'Marca con la estrella los temas, asignaturas y áreas que quieras tener a mano.', { href: '#explorar', label: 'Explorar asignaturas' });
  return `
    ${t.length ? `<div class="card-block"><h3>Temas favoritos</h3><ul class="tlist">${t.map((x) => topicRow(x, { showSubject: true, n: icon('star') })).join('')}</ul></div>` : ''}
    ${s.length ? `<h3 class="sub-h">Asignaturas favoritas</h3><div class="grid-3">${s.map(subjectCard).join('')}</div>` : ''}
    ${a.length ? `<h3 class="sub-h">Áreas favoritas</h3><div class="rel-areas">${a.map((r) => `<a class="rel-area" data-tone="${r.tone}" href="${href.area(r.id)}">${icon(r.icon)}<span><b>${esc(r.name)}</b><small>${r.topicCount} temas</small></span></a>`).join('')}</div>` : ''}`;
}

function notesTab() {
  const notes = learning.notes();
  if (!notes.length) return emptyState('notebook-pen', 'Sin notas', 'En cada tema tienes un panel de notas personales que se guarda automáticamente.');
  return `<ul class="notes-list">${notes.map((n) => `<li class="card-block"><a href="${href.topic(n.topic.id)}"><b>${esc(n.topic.name)}</b><small>${esc(catalog.areaOf(n.topic).short)} · ${timeAgo(n.updated)}</small></a><p>${esc(n.text.length > 280 ? n.text.slice(0, 280) + '…' : n.text)}</p></li>`).join('')}</ul>`;
}

function historyTab() {
  const h = learning.history();
  if (!h.length) return emptyState('history', 'Historial vacío', 'Los temas y asignaturas que visites aparecerán aquí, del más reciente al más antiguo.');
  return `<div class="card-block"><div class="block-head"><h3>Visitados recientemente</h3><button class="btn ghost sm danger-text" data-action="history-clear">${icon('trash-2')}Borrar historial</button></div>
    <ul class="hist">${h.map((x) => `<li><span class="tag">${x.type === 'tema' ? 'Tema' : 'Asignatura'}</span><a href="${x.type === 'tema' ? href.topic(x.id) : href.subject(x.id)}">${esc(x.item.name)}</a>${learning.isDone(x.id) ? `<span class="tag tag-deep">${icon('check')}Completado</span>` : ''}<time>${timeAgo(x.at)}</time></li>`).join('')}</ul></div>`;
}

const TABS = { resumen: summaryTab, ruta: routeTab, colecciones: collectionsTab, favoritos: favoritesTab, notas: notesTab, historial: historyTab };

export function render() {
  const name = learning.name();
  const tab = TABS[ui.learningTab] ? ui.learningTab : 'resumen';
  const favCount = ['topic', 'subject', 'area'].reduce((n, t) => n + learning.favorites(t).length, 0);
  return `
  <section class="page-head band">
    <div class="wrap">
      ${breadcrumbs([{ label: 'Mi aprendizaje' }])}
      <h1>${name ? `Hola, ${esc(name)}` : 'Mi aprendizaje'}</h1>
      <p class="lead">Tu panel personal: progreso, ruta de aprendizaje, colecciones, favoritos, notas e historial.${name ? '' : ' <a href="#perfil">Añade tu nombre en el perfil</a>.'}</p>
      ${tabs('Panel personal', [
        { id: 'resumen', label: 'Resumen' },
        { id: 'ruta', label: 'Mi ruta', count: learning.route().length },
        { id: 'colecciones', label: 'Colecciones', count: learning.collections().length },
        { id: 'favoritos', label: 'Favoritos', count: favCount },
        { id: 'notas', label: 'Notas', count: learning.notes().length },
        { id: 'historial', label: 'Historial', count: learning.history().length }
      ], tab)}
    </div>
  </section>
  <section class="band tight"><div class="wrap dash" role="tabpanel">${TABS[tab]()}</div></section>`;
}

export function mount(root) {
  root.querySelector('.tabs').addEventListener('click', (e) => {
    const b = e.target.closest('[data-tab]');
    if (!b) return;
    ui.learningTab = b.dataset.tab;
    window.dispatchEvent(new CustomEvent('kh:rerender', { detail: { focus: `#tab-panel-personal-${b.dataset.tab}` } }));
  });

  // Ruta: búsqueda para añadir temas
  const rq = root.querySelector('#route-q');
  if (rq) {
    const list = root.querySelector('#route-sugg');
    const draw = () => {
      const q = normalize(rq.value.trim());
      if (q.length < 2) { list.innerHTML = ''; return; }
      const found = catalog.topics().filter((t) => normalize(`${t.name} ${t.concepts.map((c) => c.term).join(' ')}`).includes(q)).slice(0, 6);
      list.innerHTML = found.length ? found.map((t) => `<li><button type="button" data-add="${t.id}" ${learning.inRoute(t.id) ? 'disabled' : ''}>${icon(learning.inRoute(t.id) ? 'check' : 'plus')}<span><b>${esc(t.name)}</b><small>${esc(catalog.areaOf(t).short)} · ${esc(catalog.subjectOf(t).name)}</small></span></button></li>`).join('') : '<li class="muted">Sin coincidencias</li>';
      renderIcons(list);
    };
    rq.addEventListener('input', draw);
    root.querySelector('#route-add').addEventListener('submit', (e) => { e.preventDefault(); list.querySelector('button:not([disabled])')?.click(); });
    list.addEventListener('click', (e) => {
      const b = e.target.closest('[data-add]');
      if (!b) return;
      learning.addToRoute([b.dataset.add]);
      toast('Tema añadido a tu ruta');
      window.dispatchEvent(new CustomEvent('kh:rerender', { detail: { focus: '#route-q' } }));
    });
    root.querySelector('#route-subj').addEventListener('submit', (e) => {
      e.preventDefault();
      const s = catalog.subject(root.querySelector('#route-subj-sel').value);
      const n = learning.addToRoute(s.topics.map((t) => t.id));
      toast(n ? `${plural(n, 'tema añadido', 'temas añadidos')} a tu ruta` : 'Esos temas ya estaban en tu ruta');
    });
  }

  // Colecciones
  const cc = root.querySelector('#col-create');
  if (cc) {
    cc.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = root.querySelector('#col-create-name').value.trim();
      if (!name) { root.querySelector('#col-create-name').focus(); return; }
      ui.openCollection = learning.createCollection(name);
      toast(`Colección «${name}» creada`);
    });
    root.querySelectorAll('details.col').forEach((d) => d.addEventListener('toggle', () => { if (d.open) ui.openCollection = d.dataset.col; }));
    root.addEventListener('click', async (e) => {
      const r = e.target.closest('[data-col-rename]');
      const d = e.target.closest('[data-col-delete]');
      const x = e.target.closest('[data-col-remove]');
      if (r) {
        const c = learning.collections().find((k) => k.id === r.dataset.colRename);
        const v = await promptDialog({ title: 'Renombrar colección', label: 'Nombre', value: c.name });
        if (v) { learning.renameCollection(c.id, v); toast('Colección renombrada'); }
      } else if (d) {
        const c = learning.collections().find((k) => k.id === d.dataset.colDelete);
        if (await confirmDialog({ title: 'Eliminar colección', text: `Se eliminará «${c.name}». Los temas no se borran de la biblioteca.`, confirm: 'Eliminar', danger: true })) {
          learning.deleteCollection(c.id); toast('Colección eliminada');
        }
      } else if (x) {
        ui.openCollection = x.dataset.colRemove;
        learning.toggleInCollection(x.dataset.colRemove, x.dataset.type, x.dataset.id);
        toast('Quitado de la colección');
      }
    });
  }
}
