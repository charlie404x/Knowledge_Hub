// Servicio de contenido extendido de temas.
// Hoy carga módulos locales bajo demanda; mañana puede llamar a fetch(`/api/temas/${id}`).
import { CONTENT_LOADERS } from '../data/content/index.js';

const cache = new Map();

export async function getTopicContent(id) {
  if (cache.has(id)) return cache.get(id);
  const loader = CONTENT_LOADERS[id];
  if (!loader) return null;
  const mod = await loader();
  cache.set(id, mod.default);
  return mod.default;
}

export function peekTopicContent(id) {
  return cache.get(id) || null;
}

// Minutos de lectura a ~200 palabras por minuto.
export function readingMinutes(content, topic) {
  const text = content
    ? JSON.stringify(content)
    : `${topic.summary} ${topic.concepts.map((c) => c.term + ' ' + c.def).join(' ')}`;
  const words = text.split(/\s+/).length;
  return Math.max(2, Math.round(words / 200));
}
