import { esc, icon, renderIcons, timeAgo } from '../core/dom.js';
import { href } from '../core/router.js';
import { catalog } from '../services/catalog.js';
import { learning } from '../services/learning.js';
import { getTopicContent, peekTopicContent, readingMinutes } from '../services/content.js';
import { buildQuiz } from '../services/quiz.js';
import { breadcrumbs, levelBadge, statusBadge, favButton, collectButton, resourceItem, topicCard, originBadge, sectionHead } from '../components/ui.js';
import { mountQuiz } from '../components/quizview.js';

export const title = (id) => catalog.topic(id)?.name || 'Tema';
export const exists = (id) => Boolean(catalog.topic(id));

const paras = (list) => list.map((p) => `<p>${esc(p)}</p>`).join('');

function sections(t, c) {
  const subject = catalog.subjectOf(t);
  if (c) {
    return [
      ['intro', 'Introducción', `<p class="intro">${esc(c.intro)}</p>`],
      ['explicacion', 'Explicación detallada', c.explanation.map((x) => `<h3>${esc(x.h)}</h3>${paras(x.p)}`).join('')],
      ['conceptos', 'Conceptos fundamentales', `<dl class="concepts">${c.concepts.map(([k, d]) => `<div><dt>${esc(k)}</dt><dd>${esc(d)}</dd></div>`).join('')}</dl>`],
      ['ejemplos', 'Ejemplos prácticos', `<div class="ex-grid">${c.examples.map((x) => `<div class="ex"><h3>${esc(x.t)}</h3><p>${esc(x.p)}</p></div>`).join('')}</div>`],
      ['casos', 'Casos de estudio', c.cases.map((x) => `<div class="case"><h3>${icon('file-search')}${esc(x.t)}</h3><p>${esc(x.p)}</p></div>`).join('')],
      ['aplicaciones', 'Aplicaciones en el mundo real', `<ul class="apps">${c.applications.map((x) => `<li>${icon('arrow-up-right')}<span>${esc(x)}</span></li>`).join('')}</ul>`],
      ['debate', 'Ventajas, limitaciones y controversias', c.debate.map((x) => `<div class="debate"><h3>${esc(x.t)}</h3><p>${esc(x.p)}</p></div>`).join('')],
      ['resumen', 'Resumen de lo aprendido', `<ul class="summary">${c.summary.map((x) => `<li>${icon('check')}<span>${esc(x)}</span></li>`).join('')}</ul>`],
      ['preguntas', 'Preguntas de comprensión', '<div class="quiz" id="quiz"></div>'],
      ['bibliografia', 'Bibliografía y fuentes recomendadas', `<ul class="res-list">${c.bibliography.map(([title, author, year, note]) => resourceItem({ title, author, year, type: 'Fuente', note })).join('')}</ul>`]
    ];
  }
  return [
    ['intro', 'Introducción', `<p class="intro">${esc(t.summary)}</p>`],
    ['conceptos', 'Conceptos fundamentales', `<dl class="concepts">${t.concepts.map((x) => `<div><dt>${esc(x.term)}</dt><dd>${esc(x.def)}</dd></div>`).join('')}</dl>`],
    ['preguntas', 'Preguntas de comprensión', '<div class="quiz" id="quiz"></div>'],
    ['bibliografia', 'Lecturas recomendadas', `<p class="muted">Bibliografía de la asignatura ${esc(subject.name)}.</p><ul class="res-list">${subject.resources.map((r) => resourceItem(r)).join('')}</ul>`]
  ];
}

export function render(id) {
  const t = catalog.topic(id);
  const s = catalog.subjectOf(t);
  const a = catalog.areaOf(t);
  const c = peekTopicContent(id);
  const loading = t.hasContent && !c;
  const done = learning.isDone(id);
  const inRoute = learning.inRoute(id);
  const { prev, next } = catalog.neighbors(id);
  const secs = loading ? [] : sections(t, c);
  const note = learning.notes().find((n) => n.topic.id === id);

  return `
  <section class="topic-hero band" data-tone="${a.tone}">
    <div class="wrap">
      ${breadcrumbs([{ label: a.short, href: href.area(a.id) }, { label: s.name, href: href.subject(s.id) }, { label: t.name }])}
      <div class="th-meta"><a href="${href.subject(s.id)}" class="back">${icon('arrow-left')}${esc(s.name)}</a>${originBadge(a)}${statusBadge(t)}</div>
      <h1>${esc(t.name)}</h1>
      <div class="sh-meta">${levelBadge(t.level)}<span>${icon('clock')}${readingMinutes(c, t)} min de lectura</span><span>${icon('list')}Tema ${t.order} de ${s.topics.length}</span>${c ? `<span>${icon('calendar')}Actualizado el ${new Date(c.updated + 'T12:00').toLocaleDateString('es', { day: 'numeric', month: 'long', year: 'numeric' })}</span>` : ''}</div>
      <div class="actions">
        <button class="btn ${done ? 'success' : 'primary'}" data-action="done" data-id="${id}" aria-pressed="${done}">${icon(done ? 'circle-check' : 'check')}<span>${done ? 'Completado' : 'Marcar como completado'}</span></button>
        ${favButton('topic', id)}
        <button class="btn ghost ${inRoute ? 'on' : ''}" data-action="${inRoute ? 'route-remove' : 'route-add'}" data-id="${id}" aria-pressed="${inRoute}">${icon('route')}<span>${inRoute ? 'En mi ruta' : 'Añadir a mi ruta'}</span></button>
        ${collectButton('topic', id)}
      </div>
    </div>
  </section>

  <section class="band tight">
    <div class="wrap topic-layout">
      <aside class="toc" aria-label="Contenido del tema">
        <p class="toc-title">En este tema</p>
        <ol>${secs.map(([sid, label], i) => `<li><button data-goto="${sid}"><span>${i + 1}</span>${esc(label)}</button></li>`).join('')}</ol>
      </aside>

      <article class="reader" aria-busy="${loading}">
        ${loading ? `<div class="loading">${icon('loader')}<p>Cargando el desarrollo completo del tema…</p></div>` : ''}
        ${!t.hasContent ? `<div class="notice">${icon('info')}<div><b>Ficha esencial</b><p>Este tema ofrece por ahora su introducción, conceptos clave, cuestionario y lecturas. La arquitectura admite el desarrollo completo de diez secciones, ya disponible en ${catalog.deepTopics().length} temas como <a href="${href.topic('sesgos-cognitivos')}">Sesgos cognitivos</a> o <a href="${href.topic('evolucion')}">Evolución</a>.</p></div></div>` : ''}
        ${secs.map(([sid, label, body], i) => `<section class="rsec" id="sec-${sid}" data-sec="${sid}"><h2><span>${i + 1}</span>${esc(label)}</h2>${body}</section>`).join('')}

        <nav class="pager" aria-label="Temas de la asignatura">
          ${prev ? `<a href="${href.topic(prev.id)}" class="pg prev"><small>${icon('arrow-left')}Anterior</small><b>${esc(prev.name)}</b></a>` : '<span></span>'}
          ${next ? `<a href="${href.topic(next.id)}" class="pg next"><small>Siguiente${icon('arrow-right')}</small><b>${esc(next.name)}</b></a>` : `<a href="${href.subject(s.id)}" class="pg next"><small>Fin de la asignatura${icon('arrow-right')}</small><b>Volver a ${esc(s.name)}</b></a>`}
        </nav>
      </article>

      <aside class="notes-panel">
        <div class="card-block">
          <label for="note" class="np-title">${icon('notebook-pen')}Mis notas</label>
          <textarea id="note" rows="8" placeholder="Escribe ideas, dudas o conexiones con otros temas. Se guardan automáticamente.">${esc(learning.note(id))}</textarea>
          <p class="np-status" id="note-status" aria-live="polite">${note ? `Guardado ${timeAgo(note.updated)}` : 'Sin notas todavía'}</p>
        </div>
      </aside>
    </div>
  </section>

  <section class="band soft tight">
    <div class="wrap">
      ${sectionHead('Temas relacionados', 'Seleccionados por afinidad de contenido y conceptos.')}
      <div class="grid-4">${catalog.relatedTopics(id, 4).map((r) => topicCard(r, r.subjectId === t.subjectId ? 'Misma asignatura' : `Desde ${catalog.areaOf(r).short}`)).join('')}</div>
    </div>
  </section>`;
}

export function mount(root, id) {
  const t = catalog.topic(id);
  learning.recordVisit('tema', id);

  if (t.hasContent && !peekTopicContent(id)) {
    getTopicContent(id).then(() => window.dispatchEvent(new CustomEvent('kh:rerender')))
      .catch(() => {
        const l = root.querySelector('.loading');
        if (l) l.innerHTML = '<p>No se pudo cargar el contenido. Comprueba tu conexión y vuelve a intentarlo.</p>';
      });
    return;
  }

  const quizEl = root.querySelector('#quiz');
  if (quizEl) mountQuiz(quizEl, t, buildQuiz(t, peekTopicContent(id)));

  const ta = root.querySelector('#note');
  const status = root.querySelector('#note-status');
  let timer;
  ta.addEventListener('input', () => {
    status.textContent = 'Guardando…';
    clearTimeout(timer);
    timer = setTimeout(() => { learning.setNote(id, ta.value); status.textContent = ta.value.trim() ? 'Guardado' : 'Nota vacía'; }, 400);
  });

  const toc = root.querySelector('.toc');
  toc.addEventListener('click', (e) => {
    const b = e.target.closest('[data-goto]');
    if (!b) return;
    const sec = root.querySelector(`#sec-${b.dataset.goto}`);
    sec?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    sec?.querySelector('h2')?.setAttribute('tabindex', '-1');
    sec?.querySelector('h2')?.focus({ preventScroll: true });
  });
  const io = new IntersectionObserver((entries) => {
    for (const en of entries) {
      if (!en.isIntersecting) continue;
      toc.querySelectorAll('button').forEach((b) => b.classList.toggle('cur', b.dataset.goto === en.target.dataset.sec));
    }
  }, { rootMargin: '-20% 0px -70% 0px' });
  root.querySelectorAll('.rsec').forEach((s) => io.observe(s));
  renderIcons(root);
  return () => io.disconnect();
}
