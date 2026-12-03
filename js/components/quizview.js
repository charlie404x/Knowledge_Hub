// Cuestionario interactivo de autoevaluación con corrección inmediata y resultado guardado.
import { esc, icon, renderIcons } from '../core/dom.js';
import { learning } from '../services/learning.js';

export function mountQuiz(el, topic, questions) {
  let i = 0;
  let score = 0;
  let answered = false;

  const best = () => {
    const r = learning.quizResult(topic.id);
    return r ? `<span class="quiz-best">${icon('award')}Mejor resultado: ${r.best}/${r.total} · ${r.attempts} ${r.attempts === 1 ? 'intento' : 'intentos'}</span>` : '';
  };

  const intro = () => {
    el.innerHTML = `<div class="quiz-intro"><div><b>${questions.length} preguntas</b><p>Comprueba lo que has aprendido. Las respuestas se corrigen al momento y tu mejor resultado queda guardado.</p>${best()}</div>
      <button class="btn primary" data-q="start">${icon('play')}Empezar cuestionario</button></div>`;
    renderIcons(el);
  };

  const draw = () => {
    const q = questions[i];
    answered = false;
    el.innerHTML = `<div class="quiz-head"><span>Pregunta ${i + 1} de ${questions.length}</span>
      <div class="quiz-steps">${questions.map((_, k) => `<i class="${k < i ? 'past' : k === i ? 'cur' : ''}"></i>`).join('')}</div></div>
      <fieldset class="quiz-q"><legend>${esc(q.q)}</legend>
      ${q.options.map((o, k) => `<button class="opt" data-opt="${k}"><span class="opt-k">${'ABCD'[k]}</span><span>${esc(o)}</span></button>`).join('')}
      </fieldset><div class="quiz-fb" aria-live="polite"></div>`;
    renderIcons(el);
    el.querySelector('.opt')?.focus();
  };

  const finish = () => {
    learning.saveQuiz(topic.id, score, questions.length);
    const pct = Math.round((score / questions.length) * 100);
    const msg = pct === 100 ? 'Dominio completo del tema.' : pct >= 70 ? 'Buen dominio. Repasa las preguntas falladas.' : 'Conviene repasar el contenido y volver a intentarlo.';
    el.innerHTML = `<div class="quiz-end"><div class="quiz-score"><b>${score}</b><span>/ ${questions.length}</span></div>
      <div><h4>${msg}</h4>${best()}<div class="quiz-end-actions">
      <button class="btn ghost" data-q="retry">${icon('rotate-ccw')}Repetir</button>
      ${!learning.isDone(topic.id) && pct >= 70 ? `<button class="btn primary" data-action="done" data-id="${topic.id}">${icon('check')}Marcar tema como completado</button>` : ''}
      </div></div></div>`;
    renderIcons(el);
  };

  el.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.q === 'start' || b.dataset.q === 'retry') { i = 0; score = 0; draw(); return; }
    if (b.dataset.q === 'next') { i++; if (i < questions.length) draw(); else finish(); return; }
    if (b.dataset.opt != null && !answered) {
      answered = true;
      const q = questions[i];
      const k = +b.dataset.opt;
      const ok = k === q.answer;
      if (ok) score++;
      el.querySelectorAll('.opt').forEach((o, idx) => {
        o.disabled = true;
        if (idx === q.answer) o.classList.add('right');
        else if (idx === k) o.classList.add('wrong');
      });
      const fb = el.querySelector('.quiz-fb');
      fb.innerHTML = `<p class="${ok ? 'ok' : 'ko'}">${icon(ok ? 'circle-check' : 'circle-x')}<b>${ok ? 'Correcto.' : 'No es correcto.'}</b> ${esc(q.why || '')}</p>
        <button class="btn primary sm" data-q="next">${i + 1 < questions.length ? 'Siguiente' : 'Ver resultado'}${icon('arrow-right')}</button>`;
      renderIcons(fb);
      fb.querySelector('button').focus();
    }
  });

  intro();
}
