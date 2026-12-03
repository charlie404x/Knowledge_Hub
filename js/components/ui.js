// Componentes de interfaz reutilizables (funciones puras que devuelven HTML).
import { esc, icon, plural } from '../core/dom.js';
import { href } from '../core/router.js';
import { catalog } from '../services/catalog.js';
import { learning } from '../services/learning.js';

export const pad = (n) => String(n).padStart(2, '0');

export function progressBar(pct, label = '') {
  return `<div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}" ${label ? `aria-label="${esc(label)}"` : ''}><span style="width:${pct}%"></span></div>`;
}

export function ring(pct, size = 64, label = 'Progreso') {
  const r = (size - 8) / 2;
  const c = 2 * Math.PI * r;
  return `<div class="ring" style="--s:${size}px" role="img" aria-label="${esc(label)}: ${pct}%">
    <svg viewBox="0 0 ${size} ${size}"><circle cx="${size / 2}" cy="${size / 2}" r="${r}" class="ring-bg"/>
    <circle cx="${size / 2}" cy="${size / 2}" r="${r}" class="ring-fg" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - pct / 100)}"/></svg>
    <b>${pct}<small>%</small></b></div>`;
}

export function levelBadge(level) {
  const n = catalog.levels.indexOf(level) + 1;
  return `<span class="level" title="Nivel ${esc(level)}"><span class="pips" data-n="${n}"><i></i><i></i><i></i></span>${esc(level)}</span>`;
}

export function originBadge(area) {
  return area.origin === 'original'
    ? `<span class="tag tag-src" title="${esc(area.sourceNote)}">${icon('file-text')}Documento original</span>`
    : `<span class="tag tag-extra" title="${esc(area.sourceNote)}">${icon('sparkles')}Complementario</span>`;
}

export function statusBadge(topic) {
  return topic.hasContent
    ? `<span class="tag tag-deep">${icon('book-open')}Desarrollo completo</span>`
    : `<span class="tag">${icon('file-text')}Ficha esencial</span>`;
}

export function favButton(type, id, { compact = false } = {}) {
  const on = learning.isFav(type, id);
  return `<button class="btn ${compact ? 'icon-btn' : 'ghost'} fav ${on ? 'on' : ''}" data-action="fav" data-type="${type}" data-id="${esc(id)}" aria-pressed="${on}" aria-label="${on ? 'Quitar de favoritos' : 'Añadir a favoritos'}">${icon('star')}${compact ? '' : `<span>${on ? 'En favoritos' : 'Favorito'}</span>`}</button>`;
}

export function collectButton(type, id, { compact = false } = {}) {
  return `<button class="btn ${compact ? 'icon-btn' : 'ghost'}" data-action="collect" data-type="${type}" data-id="${esc(id)}" aria-label="Guardar en una colección">${icon('folder-plus')}${compact ? '' : '<span>Colección</span>'}</button>`;
}

export function breadcrumbs(items) {
  return `<nav class="crumbs" aria-label="Ruta de navegación"><ol>
    <li><a href="${href.home}">Inicio</a></li>
    ${items.map((it, i) => i === items.length - 1
      ? `<li aria-current="page">${esc(it.label)}</li>`
      : `<li><a href="${it.href}">${esc(it.label)}</a></li>`).join('')}
  </ol></nav>`;
}

export function sectionHead(title, sub = '', link = null) {
  return `<div class="sec-head"><div><h2>${esc(title)}</h2>${sub ? `<p>${esc(sub)}</p>` : ''}</div>
    ${link ? `<a class="link-more" href="${link.href}">${esc(link.label)}${icon('arrow-right')}</a>` : ''}</div>`;
}

export function emptyState(ic, title, text, cta = null) {
  return `<div class="empty">${icon(ic)}<div><h3>${esc(title)}</h3><p>${esc(text)}</p>
    ${cta ? `<a class="btn primary sm" href="${cta.href}">${esc(cta.label)}</a>` : ''}</div></div>`;
}

export function areaCard(area, { featured = false } = {}) {
  const p = learning.areaProgress(area.id);
  const sample = area.subjects.flatMap((s) => s.topics).slice(0, featured ? 4 : 3);
  return `<article class="area-card ${featured ? 'feat' : ''}" data-tone="${area.tone}">
    <a class="stretch" href="${href.area(area.id)}" aria-label="${esc(area.name)}"></a>
    <div class="ac-top"><span class="ac-num">${pad(area.num)}</span><span class="ac-ic">${icon(area.icon)}</span></div>
    <h3>${esc(area.name)}</h3>
    ${featured ? `<p class="ac-desc">${esc(area.description)}</p>` : ''}
    <ul class="ac-topics">${sample.map((t) => `<li>${esc(t.name)}</li>`).join('')}<li class="more">y ${area.topicCount - sample.length} más</li></ul>
    <div class="ac-foot">
      <span>${plural(area.subjects.length, 'asignatura', 'asignaturas')} · ${plural(area.topicCount, 'tema', 'temas')}</span>
      ${area.origin === 'complementario' ? '<span class="dot-extra" title="Contenido complementario">Complementario</span>' : ''}
    </div>
    ${progressBar(p.pct, `Progreso en ${area.name}`)}
  </article>`;
}

export function subjectCard(s) {
  const area = catalog.area(s.areaId);
  const p = learning.subjectProgress(s.id);
  const deep = s.topics.filter((t) => t.hasContent).length;
  return `<article class="subj-card" data-tone="${area.tone}">
    <a class="stretch" href="${href.subject(s.id)}" aria-label="${esc(s.name)}"></a>
    <div class="sc-area">${icon(area.icon)}<span>${esc(area.short)}</span>${area.origin === 'complementario' ? '<em>Complementario</em>' : ''}</div>
    <h3>${esc(s.name)}</h3>
    <p>${esc(s.description)}</p>
    <div class="sc-meta">${levelBadge(s.level)}<span>${icon('layers')}${plural(s.topics.length, 'tema', 'temas')}</span><span>${icon('clock')}${s.hours} h</span>${deep ? `<span class="deep-n">${icon('book-open')}${deep}</span>` : ''}</div>
    <div class="sc-prog">${progressBar(p.pct, `Progreso en ${s.name}`)}<span>${p.done}/${p.total}</span></div>
    <div class="sc-actions">${favButton('subject', s.id, { compact: true })}</div>
  </article>`;
}

export function topicCard(t, reason = '') {
  const area = catalog.area(t.areaId);
  const done = learning.isDone(t.id);
  return `<article class="topic-card ${done ? 'done' : ''}" data-tone="${area.tone}">
    <a class="stretch" href="${href.topic(t.id)}" aria-label="${esc(t.name)}"></a>
    <div class="tc-top"><span class="tc-area">${icon(area.icon)}${esc(area.short)}</span>${t.hasContent ? `<span class="tc-deep" title="Desarrollo completo">${icon('book-open')}</span>` : ''}</div>
    <h3>${esc(t.name)}</h3>
    <p>${esc(t.summary)}</p>
    ${reason ? `<span class="tc-reason">${icon('sparkles')}${esc(reason)}</span>` : `<span class="tc-reason muted">${esc(catalog.subjectOf(t).name)}</span>`}
  </article>`;
}

export function topicRow(t, { showSubject = false, n = null } = {}) {
  const done = learning.isDone(t.id);
  const q = learning.quizResult(t.id);
  return `<li class="trow ${done ? 'done' : ''}">
    <button class="check" data-action="done" data-id="${t.id}" aria-pressed="${done}" aria-label="${done ? 'Marcar como pendiente' : 'Marcar como completado'}: ${esc(t.name)}">${icon('check')}</button>
    <a class="trow-main" href="${href.topic(t.id)}">
      <span class="trow-n">${n ?? pad(t.order)}</span>
      <span class="trow-text"><b>${esc(t.name)}</b><small>${esc(showSubject ? catalog.subjectOf(t).name : t.summary)}</small></span>
    </a>
    <span class="trow-tags">${t.hasContent ? `<span class="tag tag-deep">${icon('book-open')}<span class="hide-sm">Completo</span></span>` : ''}${q ? `<span class="tag" title="Mejor resultado del cuestionario">${icon('award')}${q.best}/${q.total}</span>` : ''}</span>
  </li>`;
}

export function resourceItem(r, { withSubject = false } = {}) {
  const typeIcon = { Libro: 'book', 'Fuente clásica': 'scroll', Artículo: 'file-text', 'Documento oficial': 'landmark', Norma: 'scale', Tratado: 'scale', 'Informe científico': 'flask-conical', 'Curso abierto': 'graduation-cap' }[r.type] || 'book';
  const s = withSubject ? catalog.subject(r.subjectId) : null;
  return `<li class="res">${icon(typeIcon)}<div><b>${esc(r.title)}</b><span>${esc(r.author)} · ${esc(r.year)} · ${esc(r.type)}</span>
    ${r.note ? `<small>${esc(r.note)}</small>` : ''}
    ${s ? `<a href="${href.subject(s.id)}">${esc(s.name)}</a>` : ''}</div></li>`;
}

export function tabs(id, list, active) {
  const key = id.toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, '-');
  return `<div class="tabs" role="tablist" aria-label="${esc(id)}">${list.map((t) => `<button role="tab" class="tab" data-tab="${t.id}" aria-selected="${t.id === active}" id="tab-${key}-${t.id}">${esc(t.label)}${t.count != null ? `<span>${t.count}</span>` : ''}</button>`).join('')}</div>`;
}
