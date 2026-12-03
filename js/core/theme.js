// Tema claro / oscuro: preferencia del usuario o, si no hay, la del sistema.
import { store } from './store.js';

const mq = window.matchMedia('(prefers-color-scheme: dark)');

export const effectiveTheme = () => store.get().theme || (mq.matches ? 'dark' : 'light');

export function applyTheme() {
  const t = effectiveTheme();
  document.documentElement.dataset.theme = t;
  const btn = document.getElementById('theme-btn');
  if (btn) {
    btn.setAttribute('aria-label', t === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
    btn.setAttribute('aria-pressed', String(t === 'dark'));
  }
}

export function toggleTheme() {
  const next = effectiveTheme() === 'dark' ? 'light' : 'dark';
  store.update((s) => { s.theme = next; }, { silent: true });
  applyTheme();
  return next;
}

mq.addEventListener?.('change', () => { if (!store.get().theme) applyTheme(); });
