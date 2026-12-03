// Generación de cuestionarios de autoevaluación.
// Usa las preguntas redactadas del tema cuando existen y añade preguntas de conceptos
// construidas con distractores de la misma asignatura o área.
import { catalog } from './catalog.js';

function seeded(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  let s = (h >>> 0) || 1;
  return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
}

function shuffle(arr, rnd) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

function conceptQuestions(topic, rnd, max) {
  const subject = catalog.subjectOf(topic);
  const area = catalog.areaOf(topic);
  let pool = subject.topics.filter((t) => t.id !== topic.id).flatMap((t) => t.concepts.map((c) => c.term));
  if (pool.length < 6) pool = pool.concat(area.subjects.flatMap((s) => s.topics).filter((t) => t.id !== topic.id).flatMap((t) => t.concepts.map((c) => c.term)));
  const own = new Set(topic.concepts.map((c) => c.term));
  pool = [...new Set(pool)].filter((p) => !own.has(p));
  return shuffle(topic.concepts, rnd).slice(0, max).map((c) => {
    const distractors = shuffle(pool, rnd).slice(0, 3);
    const options = shuffle([c.term, ...distractors], rnd);
    return {
      q: `¿Qué concepto corresponde a esta definición? «${c.def}»`,
      options,
      answer: options.indexOf(c.term),
      why: `${c.term}: ${c.def}`
    };
  });
}

export function buildQuiz(topic, content) {
  const rnd = seeded(topic.id);
  const authored = content?.questions || [];
  const concepts = conceptQuestions(topic, rnd, authored.length ? 2 : 3);
  return [...authored, ...concepts];
}
