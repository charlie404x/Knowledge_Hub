// Buscador global por palabras clave sobre áreas, asignaturas, temas y conceptos.
// Tolera acentos y mayúsculas, y puntúa por campo para ordenar los resultados.
import { catalog, normalize } from './catalog.js';

const index = [];
for (const a of catalog.areas()) index.push({ type: 'area', item: a, name: normalize(a.name), body: normalize(a.description) });
for (const s of catalog.subjects()) index.push({ type: 'subject', item: s, name: normalize(s.name), body: normalize(`${s.description} ${s.objectives.join(' ')}`) });
for (const t of catalog.topics()) {
  index.push({
    type: 'topic', item: t, name: normalize(t.name), body: normalize(t.summary),
    concepts: t.concepts.map((c) => ({ c, term: normalize(c.term), def: normalize(c.def) }))
  });
}

export function search(query, { type = 'todo', area = '', level = '', deep = false, limit = 200 } = {}) {
  const q = normalize(query).trim();
  const words = q.split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  const out = [];
  for (const e of index) {
    if (type !== 'todo' && e.type !== type) continue;
    const it = e.item;
    if (area && (e.type === 'area' ? it.id : it.areaId) !== area) continue;
    if (level && e.type !== 'area' && it.level !== level) continue;
    if (deep && !(e.type === 'topic' && it.hasContent)) continue;
    let score = 0;
    let hit = null;
    let all = true;
    for (const w of words) {
      let ws = 0;
      if (e.name === q) ws += 40;
      if (e.name.startsWith(w)) ws += 14;
      else if (e.name.includes(w)) ws += 9;
      if (e.body.includes(w)) ws += 3;
      if (e.concepts) {
        for (const c of e.concepts) {
          if (c.term.includes(w)) { ws += 6; hit = hit || c.c; break; }
          if (c.def.includes(w)) { ws += 1; hit = hit || c.c; }
        }
      }
      if (!ws) { all = false; break; }
      score += ws;
    }
    if (!all) continue;
    if (e.type === 'area') score += 2;
    if (e.type === 'topic' && it.hasContent) score += 1;
    out.push({ type: e.type, item: it, score, concept: hit });
  }
  out.sort((a, b) => b.score - a.score || a.item.name.localeCompare(b.item.name, 'es'));
  return out.slice(0, limit);
}

export function suggest(query, n = 7) {
  return search(query, { limit: n });
}
