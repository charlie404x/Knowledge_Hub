import { esc, icon, plural } from '../core/dom.js';
import { href } from '../core/router.js';
import { catalog } from '../services/catalog.js';
import { learning } from '../services/learning.js';
import { breadcrumbs, ring, levelBadge, originBadge, favButton, collectButton, topicRow, resourceItem, subjectCard, sectionHead } from '../components/ui.js';

export const title = (id) => catalog.subject(id)?.name || 'Asignatura';
export const exists = (id) => Boolean(catalog.subject(id));

export function render(id) {
  const s = catalog.subject(id);
  const a = catalog.area(s.areaId);
  const p = learning.subjectProgress(id);
  const next = s.topics.find((t) => !learning.isDone(t.id));
  const deep = s.topics.filter((t) => t.hasContent).length;
  const allInRoute = s.topics.every((t) => learning.inRoute(t.id));
  return `
  <section class="subj-hero band" data-tone="${a.tone}">
    <div class="wrap">
      ${breadcrumbs([{ label: a.name, href: href.area(a.id) }, { label: s.name }])}
      <div class="sh-grid">
        <div>
          <a class="sh-area" href="${href.area(a.id)}">${icon(a.icon)}${esc(a.name)}</a> ${originBadge(a)}
          <h1>${esc(s.name)}</h1>
          <p class="lead">${esc(s.description)}</p>
          <div class="sh-meta">
            ${levelBadge(s.level)}
            <span>${icon('layers')}${plural(s.topics.length, 'tema', 'temas')}</span>
            <span>${icon('clock')}${s.hours} h de estudio estimadas</span>
            ${deep ? `<span>${icon('book-open')}${plural(deep, 'tema completo', 'temas completos')}</span>` : ''}
          </div>
          <div class="actions">
            ${next ? `<a class="btn primary" href="${href.topic(next.id)}">${icon('play')}${p.done ? 'Continuar' : 'Empezar'}: ${esc(next.name)}</a>` : `<span class="tag tag-deep">${icon('circle-check')}Asignatura completada</span>`}
            ${favButton('subject', s.id)}${collectButton('subject', s.id)}
            <button class="btn ghost" data-action="route-subject" data-id="${s.id}" ${allInRoute ? 'disabled' : ''}>${icon('route')}<span>${allInRoute ? 'En tu ruta' : 'Añadir a mi ruta'}</span></button>
          </div>
        </div>
        <aside class="sh-prog">${ring(p.pct, 104, `Progreso en ${s.name}`)}<p><b>${p.done} de ${p.total}</b> temas completados</p></aside>
      </div>
    </div>
  </section>

  <section class="band tight">
    <div class="wrap subj-layout">
      <div class="subj-main">
        <div class="card-block">
          <h2>Objetivos de aprendizaje</h2>
          <ol class="objectives">${s.objectives.map((o) => `<li>${esc(o)}</li>`).join('')}</ol>
        </div>
        <div class="card-block">
          <div class="block-head"><h2>Temas</h2><span class="muted">Marca cada tema al completarlo</span></div>
          <ul class="tlist">${s.topics.map((t) => topicRow(t)).join('')}</ul>
        </div>
      </div>
      <aside class="subj-side">
        <div class="card-block">
          <h2>Recursos recomendados</h2>
          <ul class="res-list">${s.resources.map((r) => resourceItem(r)).join('')}</ul>
          <a class="link-more" href="#recursos">Ver todos los recursos${icon('arrow-right')}</a>
        </div>
        <div class="card-block">
          <h2>Datos de la asignatura</h2>
          <dl class="facts">
            <div><dt>Área</dt><dd><a href="${href.area(a.id)}">${esc(a.short)}</a></dd></div>
            <div><dt>Nivel</dt><dd>${esc(s.level)}</dd></div>
            <div><dt>Tiempo estimado</dt><dd>${s.hours} horas</dd></div>
            <div><dt>Origen</dt><dd>${a.origin === 'original' ? 'Documento original' : 'Complementario'}</dd></div>
          </dl>
        </div>
      </aside>
    </div>
  </section>

  <section class="band soft tight">
    <div class="wrap">
      ${sectionHead('Asignaturas relacionadas', 'Del mismo área y de áreas conectadas.')}
      <div class="grid-4">${catalog.relatedSubjects(id, 4).map(subjectCard).join('')}</div>
    </div>
  </section>`;
}

export function mount(root, id) {
  learning.recordVisit('asignatura', id);
}
