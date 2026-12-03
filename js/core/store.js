// Estado del usuario con persistencia y suscripción a cambios.
import { storage } from '../services/storage.js';

export const DEFAULT_STATE = () => ({
  version: 1,
  profile: { name: '', goal: 3 },
  theme: null,
  favorites: { topic: [], subject: [], area: [] },
  completed: {},
  history: [],
  notes: {},
  collections: [],
  route: [],
  quiz: {}
});

function merge(base, saved) {
  if (!saved || typeof saved !== 'object') return base;
  const out = { ...base };
  for (const k of Object.keys(base)) {
    if (!(k in saved)) continue;
    const b = base[k];
    const v = saved[k];
    if (Array.isArray(b)) out[k] = Array.isArray(v) ? v : b;
    else if (b && typeof b === 'object') out[k] = v && typeof v === 'object' && !Array.isArray(v) ? { ...b, ...v } : b;
    else out[k] = v;
  }
  return out;
}

let state = merge(DEFAULT_STATE(), storage.load());
const listeners = new Set();

export const store = {
  get: () => state,
  persistent: () => storage.available,
  update(mutator, { silent = false } = {}) {
    mutator(state);
    storage.save(state);
    if (!silent) listeners.forEach((fn) => fn(state));
  },
  replace(next) {
    state = merge(DEFAULT_STATE(), next);
    storage.save(state);
    listeners.forEach((fn) => fn(state));
  },
  reset() {
    state = DEFAULT_STATE();
    storage.clear();
    listeners.forEach((fn) => fn(state));
  },
  subscribe(fn) { listeners.add(fn); return () => listeners.delete(fn); }
};
