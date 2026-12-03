// Punto de entrada: enrutado, renderizado, acciones globales y cabecera.
import { parseHash } from './core/router.js';
import { store } from './core/store.js';
import { renderIcons, toast, esc } from './core/dom.js';
import { applyTheme, toggleTheme } from './core/theme.js';
import { learning } from './services/learning.js';
import { catalog } from './services/catalog.js';
import { collectionPicker, confirmDialog } from './components/dialog.js';
import { mountSearchBox } from './components/searchbox.js';
import * as home from './pages/home.js';
import * as areas from './pages/areas.js';
import * as area from './pages/area.js';
import * as subjects from './pages/subjects.js';
import * as subject from './pages/subject.js';
import * as topic from './pages/topic.js';
import * as learningPage from './pages/learning.js';
import * as resources from './pages/resources.js';
import * as search from './pages/search.js';
import * as profile from './pages/profile.js';
import * as notfound from './pages/notfound.js';

const PAGES = { home, areas, area, subjects, subject, topic, learning: learningPage, resources, search, profile, notfound };
const NAV_OF = { home: 'home', subjects: 'subjects', subject: 'subjects', topic: 'subjects', areas: 'areas', area: 'areas', learning: 'learning', resources: 'resources', profile: 'profile' };

const root = document.getElementById('app');
let current = null;
let cleanup = null;

function focusKey(el) {
  if (!el || el === document.body) return null;
  if (el.dataset.action) return { sel: `[data-action="${el.dataset.action}"][data-id="${el.dataset.id || ''}"]`, alt: el.dataset.id ? `[data-id="${el.dataset.id}"][data-action]` : null };
  if (el.dataset.tab) return { sel: `[data-tab="${el.dataset.tab}"]` };
  if (el.id) return { sel: `#${CSS.escape(el.id)}` };
  return null;
}

function updateHeader(route) {
  const nav = NAV_OF[route.page];
  document.querySelectorAll('[data-nav]').forEach((a) => {
    if (a.dataset.nav === nav) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
  const name = learning.name();
  const av = document.getElementById('avatar');
  av.innerHTML = name ? esc(name.split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase()) : '<i data-lucide="user" class="ic" aria-hidden="true"></i>';
  const count = learning.route().filter((t) => !learning.isDone(t.id)).length;
  const badge = document.getElementById('route-badge');
  badge.textContent = count || '';
  badge.hidden = !count;
}

function render({ focus = null } = {}) {
  const route = parseHash();
  let page = PAGES[route.page] || notfound;
  if (page.exists && !page.exists(route.param)) page = notfound;
  const changed = !current || current.hash !== route.hash;
  const key = !changed && root.contains(document.activeElement) ? focusKey(document.activeElement) : null;
  const y = window.scrollY;

  if (typeof cleanup === 'function') cleanup();
  root.innerHTML = page.render(route.param);
  const h1 = root.querySelector('h1');
  if (h1) h1.setAttribute('tabindex', '-1');
  cleanup = page.mount ? page.mount(root, route.param) : null;
  renderIcons(root);
  updateHeader(route);
  renderIcons(document.querySelector('.topbar'));
  const t = typeof page.title === 'function' ? page.title(route.param) : page.title;
  document.title = route.page === 'home' ? 'Knowledge Hub · El conocimiento no tiene límites' : `${t} · Knowledge Hub`;

  if (changed) {
    window.scrollTo(0, 0);
    if (current) h1?.focus({ preventScroll: true });
  } else {
    window.scrollTo(0, y);
    if (key) (root.querySelector(key.sel) || (key.alt && root.querySelector(key.alt)))?.focus({ preventScroll: true });
  }
  if (focus) root.querySelector(focus)?.focus({ preventScroll: true });
  current = route;
}

// Acciones globales declarativas: data-action="…" en cualquier botón.
document.addEventListener('click', async (e) => {
  const b = e.target.closest('[data-action]');
  if (!b || b.disabled) return;
  const { action, id, type } = b.dataset;
  switch (action) {
    case 'fav': toast(learning.toggleFav(type, id) ? 'Añadido a favoritos' : 'Quitado de favoritos'); break;
    case 'done': toast(learning.toggleDone(id) ? 'Tema completado. ¡Buen trabajo!' : 'Tema marcado como pendiente'); break;
    case 'route-add': learning.addToRoute([id]); toast('Añadido a tu ruta de aprendizaje'); break;
    case 'route-subject': {
      const n = learning.addToRoute(catalog.subject(id).topics.map((t) => t.id));
      toast(n ? `${n} ${n === 1 ? 'tema añadido' : 'temas añadidos'} a tu ruta` : 'Ya estaban en tu ruta');
      break;
    }
    case 'route-remove': learning.removeFromRoute(id); toast('Quitado de tu ruta'); break;
    case 'route-up': learning.moveInRoute(id, -1); break;
    case 'route-down': learning.moveInRoute(id, 1); break;
    case 'route-clear':
      if (await confirmDialog({ title: 'Vaciar ruta', text: 'Se quitarán todos los temas de tu ruta. Tu progreso se conserva.', confirm: 'Vaciar', danger: true })) { learning.clearRoute(); toast('Ruta vaciada'); }
      break;
    case 'history-clear':
      if (await confirmDialog({ title: 'Borrar historial', text: 'Se borrará la lista de temas y asignaturas visitados.', confirm: 'Borrar', danger: true })) { learning.clearHistory(); toast('Historial borrado'); }
      break;
    case 'collect': collectionPicker(type, id); break;
    case 'theme': toast(toggleTheme() === 'dark' ? 'Modo oscuro activado' : 'Modo claro activado'); break;
    case 'menu': {
      const open = document.body.classList.toggle('nav-open');
      b.setAttribute('aria-expanded', String(open));
      break;
    }
    default: break;
  }
});

window.addEventListener('hashchange', () => {
  document.body.classList.remove('nav-open');
  document.getElementById('menu-btn')?.setAttribute('aria-expanded', 'false');
  render();
});
window.addEventListener('kh:rerender', (e) => render({ focus: e.detail?.focus }));
store.subscribe(() => render());

document.addEventListener('keydown', (e) => {
  if (e.key === '/' && !/input|textarea|select/i.test(document.activeElement.tagName)) {
    e.preventDefault();
    document.getElementById('top-search')?.focus();
  }
});

applyTheme();
mountSearchBox(document.querySelector('[data-sbox="top-search"]'));
render();
