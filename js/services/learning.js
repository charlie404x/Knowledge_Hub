// Lógica de negocio del aprendizaje personal: favoritos, progreso, historial,
// notas, colecciones, ruta de aprendizaje, cuestionarios y recomendaciones.
import { store } from '../core/store.js';
import { catalog } from './catalog.js';

const S = () => store.get();
const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};
const uid = () => Math.random().toString(36).slice(2, 9);

export const learning = {
  // Perfil
  name: () => S().profile.name || '',
  setName(name) { store.update((s) => { s.profile.name = name.trim().slice(0, 40); }); },
  goal: () => S().profile.goal || 3,
  setGoal(n) { store.update((s) => { s.profile.goal = Math.min(20, Math.max(1, n | 0)); }); },

  // Favoritos
  isFav: (type, id) => S().favorites[type]?.includes(id) || false,
  toggleFav(type, id) {
    let added = false;
    store.update((s) => {
      const list = s.favorites[type] || (s.favorites[type] = []);
      const i = list.indexOf(id);
      if (i >= 0) list.splice(i, 1); else { list.unshift(id); added = true; }
    });
    return added;
  },
  favorites(type) { return (S().favorites[type] || []).map((id) => catalog.get(type, id)).filter(Boolean); },

  // Progreso
  isDone: (id) => Boolean(S().completed[id]),
  toggleDone(id) {
    let done = false;
    store.update((s) => {
      if (s.completed[id]) delete s.completed[id];
      else { s.completed[id] = today(); done = true; }
    });
    return done;
  },
  completedCount: () => Object.keys(S().completed).filter((id) => catalog.topic(id)).length,
  progressOf(list) {
    const total = list.length;
    const done = list.filter((t) => S().completed[t.id]).length;
    return { done, total, pct: total ? Math.round((done / total) * 100) : 0 };
  },
  subjectProgress(id) { return this.progressOf(catalog.subject(id).topics); },
  areaProgress(id) { return this.progressOf(catalog.area(id).subjects.flatMap((s) => s.topics)); },
  overallProgress() { return this.progressOf(catalog.topics()); },
  completedToday() { const d = today(); return Object.values(S().completed).filter((v) => v === d).length; },
  completedByDay(days = 14) {
    const out = [];
    const counts = {};
    for (const v of Object.values(S().completed)) counts[v] = (counts[v] || 0) + 1;
    for (let i = days - 1; i >= 0; i--) {
      const d = new Date(); d.setDate(d.getDate() - i);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      out.push({ key, day: d, n: counts[key] || 0 });
    }
    return out;
  },

  // Historial
  recordVisit(type, id) {
    store.update((s) => {
      s.history = s.history.filter((h) => !(h.type === type && h.id === id));
      s.history.unshift({ type, id, at: Date.now() });
      s.history = s.history.slice(0, 60);
    }, { silent: true });
  },
  history(limit = 60) {
    return S().history.map((h) => ({ ...h, item: catalog.get(h.type === 'tema' ? 'topic' : 'subject', h.id) }))
      .filter((h) => h.item).slice(0, limit);
  },
  clearHistory() { store.update((s) => { s.history = []; }); },
  continueTopics(n = 4) {
    const seen = new Set();
    const out = [];
    for (const h of S().history) {
      if (h.type !== 'tema' || seen.has(h.id)) continue;
      seen.add(h.id);
      const t = catalog.topic(h.id);
      if (t && !S().completed[h.id]) out.push(t);
      if (out.length >= n) break;
    }
    return out;
  },

  // Notas
  note: (id) => S().notes[id]?.text || '',
  setNote(id, text) {
    store.update((s) => {
      if (text.trim()) s.notes[id] = { text, updated: Date.now() };
      else delete s.notes[id];
    }, { silent: true });
  },
  notes() {
    return Object.entries(S().notes).map(([id, n]) => ({ topic: catalog.topic(id), ...n }))
      .filter((n) => n.topic).sort((a, b) => b.updated - a.updated);
  },

  // Colecciones
  collections: () => S().collections,
  createCollection(name) {
    const id = uid();
    store.update((s) => { s.collections.unshift({ id, name: name.trim().slice(0, 60) || 'Nueva colección', items: [], created: Date.now() }); });
    return id;
  },
  renameCollection(id, name) {
    store.update((s) => { const c = s.collections.find((x) => x.id === id); if (c && name.trim()) c.name = name.trim().slice(0, 60); });
  },
  deleteCollection(id) { store.update((s) => { s.collections = s.collections.filter((c) => c.id !== id); }); },
  inCollection(cid, type, id) {
    const c = S().collections.find((x) => x.id === cid);
    return Boolean(c?.items.some((i) => i.type === type && i.id === id));
  },
  toggleInCollection(cid, type, id) {
    let added = false;
    store.update((s) => {
      const c = s.collections.find((x) => x.id === cid);
      if (!c) return;
      const i = c.items.findIndex((x) => x.type === type && x.id === id);
      if (i >= 0) c.items.splice(i, 1); else { c.items.push({ type, id }); added = true; }
    });
    return added;
  },
  collectionItems(c) {
    return c.items.map((i) => ({ ...i, item: catalog.get(i.type, i.id) })).filter((i) => i.item);
  },

  // Ruta de aprendizaje
  route: () => S().route.map((id) => catalog.topic(id)).filter(Boolean),
  inRoute: (id) => S().route.includes(id),
  addToRoute(ids) {
    let added = 0;
    store.update((s) => { for (const id of ids) if (!s.route.includes(id) && catalog.topic(id)) { s.route.push(id); added++; } });
    return added;
  },
  removeFromRoute(id) { store.update((s) => { s.route = s.route.filter((x) => x !== id); }); },
  moveInRoute(id, dir) {
    store.update((s) => {
      const i = s.route.indexOf(id);
      const j = i + dir;
      if (i < 0 || j < 0 || j >= s.route.length) return;
      [s.route[i], s.route[j]] = [s.route[j], s.route[i]];
    });
  },
  clearRoute() { store.update((s) => { s.route = []; }); },
  nextInRoute() { return this.route().find((t) => !S().completed[t.id]) || null; },

  // Cuestionarios
  quizResult: (id) => S().quiz[id] || null,
  saveQuiz(id, score, total) {
    store.update((s) => {
      const prev = s.quiz[id];
      s.quiz[id] = { last: score, total, best: Math.max(score, prev?.best || 0), attempts: (prev?.attempts || 0) + 1, at: Date.now() };
    }, { silent: true });
  },
  quizSummary() {
    const entries = Object.entries(S().quiz).filter(([id]) => catalog.topic(id));
    const pct = entries.length ? Math.round(entries.reduce((n, [, q]) => n + q.best / q.total, 0) / entries.length * 100) : 0;
    return { count: entries.length, avgBest: pct, entries: entries.map(([id, q]) => ({ topic: catalog.topic(id), ...q })).sort((a, b) => b.at - a.at) };
  },

  // Recomendaciones basadas en la actividad real del usuario.
  recommendations(n = 4) {
    const s = S();
    const out = [];
    const used = new Set();
    const push = (t, reason) => {
      if (!t || used.has(t.id) || s.completed[t.id]) return;
      used.add(t.id);
      out.push({ topic: t, reason });
    };
    const done = Object.keys(s.completed).map((id) => catalog.topic(id)).filter(Boolean);
    for (const t of done.slice(-6).reverse()) {
      const { next } = catalog.neighbors(t.id);
      if (next) push(next, `Siguiente en ${catalog.subjectOf(t).name}`);
    }
    for (const h of s.history.slice(0, 8)) {
      if (h.type !== 'tema') continue;
      for (const r of catalog.relatedTopics(h.id, 2)) push(r, `Relacionado con ${catalog.topic(h.id)?.name}`);
    }
    for (const t of catalog.deepTopics()) push(t, 'Tema con desarrollo completo');
    return out.slice(0, n);
  },

  // Datos
  export: () => JSON.stringify(S(), null, 2),
  import(json) {
    const data = JSON.parse(json);
    if (!data || typeof data !== 'object' || !('completed' in data || 'favorites' in data)) throw new Error('Formato no reconocido');
    store.replace(data);
  },
  reset() { store.reset(); }
};
