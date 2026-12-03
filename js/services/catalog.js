// Catálogo académico: normaliza los datos crudos en entidades con ids estables
// e índices de acceso rápido. Es la única puerta de entrada a los datos.
import { AREAS_RAW, SOURCE_NOTE } from '../data/index.js';
import { CONTENT_LOADERS } from '../data/content/index.js';

export const slugify = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '')
  .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

export const normalize = (s) => (s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

const STOP = new Set(('de la el los las del y en a por para con un una que se su sus al lo como o e es son mas ' +
  'entre sobre desde hasta segun sin otro otra otros otras cada este esta estos estas ese esa forma tema temas ' +
  'estudio estudia cómo como sistema sistemas proceso procesos tipo tipos parte partir manera').split(' '));

const tokens = (s) => normalize(s).split(/[^a-z0-9]+/).filter((w) => w.length > 3 && !STOP.has(w));

const areas = [];
const subjects = [];
const topics = [];
const byId = { area: new Map(), subject: new Map(), topic: new Map() };

function build() {
  const raws = [...AREAS_RAW].sort((a, b) => a.num - b.num);
  for (const ra of raws) {
    const area = { ...ra, sourceNote: SOURCE_NOTE[ra.origin], subjects: [] };
    delete area.subjects_raw;
    for (const rs of ra.subjects) {
      const subject = {
        ...rs,
        areaId: area.id,
        resources: rs.resources.map(([title, author, year, type]) => ({ title, author, year, type })),
        topics: []
      };
      rs.topics.forEach(([name, summary, concepts], i) => {
        let id = slugify(name);
        if (byId.topic.has(id)) id = `${id}-${area.id}`;
        const topic = {
          id, name, summary, order: i + 1,
          concepts: concepts.map(([term, def]) => ({ term, def })),
          subjectId: subject.id, areaId: area.id, level: subject.level,
          origin: area.origin,
          hasContent: Boolean(CONTENT_LOADERS[id])
        };
        topic._tokens = new Set(tokens(`${name} ${name} ${summary} ${concepts.map((c) => c.join(' ')).join(' ')}`));
        byId.topic.set(id, topic);
        topics.push(topic);
        subject.topics.push(topic);
      });
      byId.subject.set(subject.id, subject);
      subjects.push(subject);
      area.subjects.push(subject);
    }
    area.topicCount = area.subjects.reduce((n, s) => n + s.topics.length, 0);
    byId.area.set(area.id, area);
    areas.push(area);
  }
}
build();

export const catalog = {
  areas: () => areas,
  subjects: () => subjects,
  topics: () => topics,
  area: (id) => byId.area.get(id),
  subject: (id) => byId.subject.get(id),
  topic: (id) => byId.topic.get(id),
  get(type, id) { return byId[type]?.get(id); },
  areaOf: (item) => byId.area.get(item.areaId),
  subjectOf: (topic) => byId.subject.get(topic.subjectId),
  deepTopics: () => topics.filter((t) => t.hasContent),
  levels: ['Inicial', 'Intermedio', 'Avanzado'],

  stats() {
    return {
      areas: areas.length,
      originalAreas: areas.filter((a) => a.origin === 'original').length,
      subjects: subjects.length,
      topics: topics.length,
      originalTopics: topics.filter((t) => t.origin === 'original').length,
      deepTopics: topics.filter((t) => t.hasContent).length,
      concepts: topics.reduce((n, t) => n + t.concepts.length, 0),
      resources: subjects.reduce((n, s) => n + s.resources.length, 0)
    };
  },

  // Temas relacionados por similitud léxica (nombre, resumen y conceptos),
  // con preferencia por la misma asignatura y por áreas vinculadas.
  relatedTopics(id, n = 4) {
    const t = byId.topic.get(id);
    if (!t) return [];
    const area = byId.area.get(t.areaId);
    const scored = [];
    for (const o of topics) {
      if (o.id === t.id) continue;
      let shared = 0;
      for (const w of o._tokens) if (t._tokens.has(w)) shared++;
      let score = shared * 3;
      if (o.subjectId === t.subjectId) score += 2;
      else if (area.related.includes(o.areaId)) score += 1;
      if (normalize(o.name) === normalize(t.name).replace(/ humana$/, '')) score += 6;
      if (score > 2) scored.push([score, o]);
    }
    scored.sort((a, b) => b[0] - a[0]);
    const out = scored.slice(0, n).map((s) => s[1]);
    if (out.length < n) {
      for (const o of byId.subject.get(t.subjectId).topics) {
        if (o.id !== t.id && !out.includes(o) && out.length < n) out.push(o);
      }
    }
    return out;
  },

  relatedSubjects(id, n = 4) {
    const s = byId.subject.get(id);
    const area = byId.area.get(s.areaId);
    const list = area.subjects.filter((o) => o.id !== id);
    for (const rid of area.related) {
      const ra = byId.area.get(rid);
      if (ra) list.push(ra.subjects[0]);
    }
    return list.slice(0, n);
  },

  neighbors(id) {
    const t = byId.topic.get(id);
    const list = byId.subject.get(t.subjectId).topics;
    const i = list.indexOf(t);
    return { prev: list[i - 1] || null, next: list[i + 1] || null };
  },

  allResources() {
    const out = [];
    for (const s of subjects) for (const r of s.resources) out.push({ ...r, subjectId: s.id, areaId: s.areaId });
    return out;
  }
};
