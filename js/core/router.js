// Enrutador por hash. Solo usa nombres simples (#area-psicologia, #tema-evolucion)
// para que los enlaces funcionen también dentro del visor de artefactos.
const ROUTES = [
  { re: /^(inicio)?$/, page: 'home' },
  { re: /^explorar$/, page: 'subjects' },
  { re: /^areas$/, page: 'areas' },
  { re: /^mi-aprendizaje$/, page: 'learning' },
  { re: /^recursos$/, page: 'resources' },
  { re: /^buscar$/, page: 'search' },
  { re: /^perfil$/, page: 'profile' },
  { re: /^area-([a-z0-9-]+)$/, page: 'area' },
  { re: /^asignatura-([a-z0-9-]+)$/, page: 'subject' },
  { re: /^tema-([a-z0-9-]+)$/, page: 'topic' }
];

export function parseHash(hash = location.hash) {
  const h = decodeURIComponent(hash.replace(/^#/, '')).trim();
  for (const r of ROUTES) {
    const m = h.match(r.re);
    if (m) return { page: r.page, param: m[1] && r.page !== 'home' ? m[1] : null, hash: h || 'inicio' };
  }
  return { page: 'notfound', param: h, hash: h };
}

export function navigate(hash) {
  const target = `#${hash}`;
  if (location.hash === target) window.dispatchEvent(new HashChangeEvent('hashchange'));
  else location.hash = target;
}

export const href = {
  home: '#inicio',
  area: (id) => `#area-${id}`,
  subject: (id) => `#asignatura-${id}`,
  topic: (id) => `#tema-${id}`,
  of(type, id) { return type === 'area' ? this.area(id) : type === 'subject' ? this.subject(id) : this.topic(id); }
};
