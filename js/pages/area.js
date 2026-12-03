import { esc, icon, plural } from '../core/dom.js';
import { href } from '../core/router.js';
import { catalog } from '../services/catalog.js';
import { learning } from '../services/learning.js';
import { breadcrumbs, ring, originBadge, levelBadge, progressBar, favButton, collectButton, pad, sectionHead } from '../components/ui.js';

export const title = (id) => catalog.area(id)?.name || 'Área';
export const exists = (id) => Boolean(catalog.area(id));

export function render(id) {
  const a = catalog.area(id);
  const p = learning.areaProgress(id);
  const hours = a.subjects.reduce((n, s) => n + s.hours, 0);
  const deep = a.subjects.flatMap((s) => s.topics).filter((t) => t.hasContent);
  return `
  <section class="area-hero band" data-tone="${a.tone}">
    <div class="wrap">
      ${breadcrumbs([{ label: 'Áreas', href: '#areas' }, { label: a.name }])}
      <div class="ah-grid">
        <div>
          <div class="ah-kicker"><span class="ah-num">${pad(a.num)}</span><span class="ah-ic">${icon(a.icon)}</span>${originBadge(a)}</div>
          <h1>${esc(a.name)}</h1>
          <p class="lead">${esc(a.description)}</p>
          <div class="actions">${favButton('area', a.id)}${collectButton('area', a.id)}</div>
        </div>
        <div class="ah-stats">
          ${ring(p.pct, 92, `Progreso en ${a.name}`)}
          <dl>
            <div><dt>Asignaturas</dt><dd>${a.subjects.length}</dd></div>
            <div><dt>Temas</dt><dd>${a.topicCount}</dd></div>
            <div><dt>Horas estimadas</dt><dd>${hours}</dd></div>
            <div><dt>Completados</dt><dd>${p.done}</dd></div>
          </dl>
        </div>
      </div>
      <p class="source-note">${icon('info')}Fuente: ${esc(a.sourceNote)}.</p>
    </div>
  </section>

  <section class="band tight">
    <div class="wrap">
      ${sectionHead('Asignaturas del área', 'Selecciona una asignatura para ver sus objetivos, temas y recursos.')}
      <div class="subj-list">
        ${a.subjects.map((s, i) => {
          const sp = learning.subjectProgress(s.id);
          return `<article class="subj-row" data-tone="${a.tone}">
            <div class="sr-head">
              <span class="sr-n">${pad(i + 1)}</span>
              <div class="sr-title"><h3><a href="${href.subject(s.id)}">${esc(s.name)}</a></h3><p>${esc(s.description)}</p>
                <div class="sc-meta">${levelBadge(s.level)}<span>${icon('layers')}${plural(s.topics.length, 'tema', 'temas')}</span><span>${icon('clock')}${s.hours} h estimadas</span></div></div>
              <div class="sr-prog">${progressBar(sp.pct)}<span>${sp.done}/${sp.total} completados</span><a class="btn primary sm" href="${href.subject(s.id)}">Abrir asignatura${icon('arrow-right')}</a></div>
            </div>
            <ul class="chips">${s.topics.map((t) => `<li><a class="chip ${learning.isDone(t.id) ? 'done' : ''}" href="${href.topic(t.id)}">${learning.isDone(t.id) ? icon('check') : ''}${esc(t.name)}${t.hasContent ? icon('book-open', 'chip-deep') : ''}</a></li>`).join('')}</ul>
          </article>`;
        }).join('')}
      </div>
    </div>
  </section>

  ${deep.length ? `<section class="band soft tight"><div class="wrap">
    ${sectionHead('Con desarrollo completo', 'Temas de esta área con explicación detallada, casos de estudio, cuestionario y bibliografía.')}
    <ul class="deep-list">${deep.map((t) => `<li><a href="${href.topic(t.id)}">${icon('book-open')}<span><b>${esc(t.name)}</b><small>${esc(catalog.subjectOf(t).name)}</small></span>${icon('arrow-right')}</a></li>`).join('')}</ul>
  </div></section>` : ''}

  <section class="band tight">
    <div class="wrap">
      ${sectionHead('Áreas conectadas', 'Disciplinas que dialogan con esta área.')}
      <div class="rel-areas">${a.related.map((rid) => catalog.area(rid)).filter(Boolean).map((r) => `<a class="rel-area" data-tone="${r.tone}" href="${href.area(r.id)}">${icon(r.icon)}<span><b>${esc(r.name)}</b><small>${r.topicCount} temas</small></span></a>`).join('')}</div>
    </div>
  </section>`;
}
