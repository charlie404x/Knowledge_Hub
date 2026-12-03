// Utilidades de DOM compartidas.
import { ICONS } from '../vendor/icons.js';

export const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// Iconos SVG en línea a partir del subconjunto local de Lucide.
export const icon = (name, cls = '') => `<svg class="ic ic-${name} ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICONS[name] || ''}</svg>`;

export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

// Sustituye los marcadores <i data-lucide="…"> del HTML estático por SVG.
export function renderIcons(root = document) {
  if (!root) return;
  root.querySelectorAll('i[data-lucide]').forEach((el) => {
    const cls = (el.getAttribute('class') || '').replace(/\bic\b/, '').trim();
    el.outerHTML = icon(el.dataset.lucide, cls);
  });
}

let toastTimer;
export function toast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}

export const plural = (n, one, many) => `${n.toLocaleString('es')} ${n === 1 ? one : many}`;

export function highlight(text, query) {
  const raw = String(text ?? '');
  const words = (query || '').trim().split(/\s+/).filter((w) => w.length > 1);
  if (!words.length) return esc(raw);
  const fold = (s) => s.split('').map((c) => (c.normalize('NFD')[0] || c).toLowerCase()).join('');
  const src = fold(raw);
  const marks = [];
  for (const w of words) {
    const fw = fold(w);
    let i = src.indexOf(fw);
    while (i >= 0) { marks.push([i, i + fw.length]); i = src.indexOf(fw, i + fw.length); }
  }
  marks.sort((a, b) => a[0] - b[0]);
  let out = '';
  let pos = 0;
  for (const [s, e] of marks) {
    if (s < pos) continue;
    out += esc(raw.slice(pos, s)) + '<mark>' + esc(raw.slice(s, e)) + '</mark>';
    pos = e;
  }
  return out + esc(raw.slice(pos));
}

export function timeAgo(ts) {
  const m = Math.round((Date.now() - ts) / 60000);
  if (m < 1) return 'hace un momento';
  if (m < 60) return `hace ${m} min`;
  const h = Math.round(m / 60);
  if (h < 24) return `hace ${h} h`;
  const d = Math.round(h / 24);
  return d === 1 ? 'ayer' : `hace ${d} días`;
}
