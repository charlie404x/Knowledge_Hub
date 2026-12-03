// Diálogos accesibles construidos en la página (el visor no permite alert/confirm/prompt).
import { esc, icon, renderIcons, toast } from '../core/dom.js';
import { learning } from '../services/learning.js';
import { catalog } from '../services/catalog.js';

let lastFocus = null;

function open(html, onMount) {
  const host = document.getElementById('dialog-host');
  lastFocus = document.activeElement;
  host.innerHTML = `<div class="dlg-back" data-close></div><div class="dlg" role="dialog" aria-modal="true" aria-labelledby="dlg-title">${html}</div>`;
  host.hidden = false;
  document.body.classList.add('modal-open');
  renderIcons(host);
  const dlg = host.querySelector('.dlg');
  const focusables = () => [...dlg.querySelectorAll('button, input, a[href], textarea, select')].filter((el) => !el.disabled);
  host.onkeydown = (e) => {
    if (e.key === 'Escape') close();
    if (e.key === 'Tab') {
      const f = focusables();
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  };
  host.onclick = (e) => { if (e.target.closest('[data-close]')) close(); };
  onMount?.(dlg);
  (dlg.querySelector('[autofocus]') || focusables()[0])?.focus();
}

export function close() {
  const host = document.getElementById('dialog-host');
  host.hidden = true;
  host.innerHTML = '';
  document.body.classList.remove('modal-open');
  if (lastFocus && !lastFocus.isConnected && lastFocus.dataset?.action) {
    lastFocus = document.querySelector(`[data-action="${lastFocus.dataset.action}"][data-id="${lastFocus.dataset.id || ''}"]`);
  }
  lastFocus?.focus?.();
}

export function confirmDialog({ title, text, confirm = 'Confirmar', danger = false }) {
  return new Promise((resolve) => {
    open(`<h2 id="dlg-title">${esc(title)}</h2><p>${esc(text)}</p>
      <div class="dlg-actions"><button class="btn ghost" data-close>Cancelar</button>
      <button class="btn ${danger ? 'danger' : 'primary'}" data-ok autofocus>${esc(confirm)}</button></div>`, (dlg) => {
      dlg.querySelector('[data-ok]').onclick = () => { close(); resolve(true); };
      dlg.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', () => resolve(false)));
    });
  });
}

export function promptDialog({ title, label, value = '', confirm = 'Guardar' }) {
  return new Promise((resolve) => {
    open(`<h2 id="dlg-title">${esc(title)}</h2>
      <form class="dlg-form"><label for="dlg-input">${esc(label)}</label>
      <input id="dlg-input" type="text" maxlength="60" value="${esc(value)}" autofocus required>
      <div class="dlg-actions"><button type="button" class="btn ghost" data-close>Cancelar</button>
      <button class="btn primary" type="submit">${esc(confirm)}</button></div></form>`, (dlg) => {
      dlg.querySelector('form').onsubmit = (e) => { e.preventDefault(); const v = dlg.querySelector('input').value.trim(); if (!v) return; close(); resolve(v); };
      dlg.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', () => resolve(null)));
    });
  });
}

// Selector de colecciones para guardar un área, asignatura o tema.
export function collectionPicker(type, id, onChange) {
  const item = catalog.get(type, id);
  const draw = () => {
    const cols = learning.collections();
    return `<h2 id="dlg-title">Guardar en una colección</h2>
      <p class="dlg-sub">${esc(item.name)}</p>
      ${cols.length ? `<ul class="col-pick">${cols.map((c) => {
        const on = learning.inCollection(c.id, type, id);
        return `<li><button class="col-opt ${on ? 'on' : ''}" data-col="${c.id}" aria-pressed="${on}">
          <span class="cbox">${icon('check')}</span><span>${esc(c.name)}</span><small>${c.items.length} elementos</small></button></li>`;
      }).join('')}</ul>` : '<p class="muted">Aún no tienes colecciones. Crea la primera:</p>'}
      <form class="col-new"><label for="col-new-name" class="sr-only">Nombre de la nueva colección</label>
        <input id="col-new-name" type="text" maxlength="60" placeholder="Nueva colección, p. ej. «Para el examen»">
        <button class="btn primary sm" type="submit">${icon('plus')}Crear</button></form>
      <div class="dlg-actions"><button class="btn ghost" data-close>Listo</button></div>`;
  };
  const bind = (dlg) => {
    dlg.querySelectorAll('[data-col]').forEach((b) => {
      b.onclick = () => {
        const added = learning.toggleInCollection(b.dataset.col, type, id);
        toast(added ? 'Guardado en la colección' : 'Quitado de la colección');
        dlg.innerHTML = draw(); renderIcons(dlg); bind(dlg); onChange?.();
      };
    });
    dlg.querySelector('.col-new').onsubmit = (e) => {
      e.preventDefault();
      const name = dlg.querySelector('#col-new-name').value.trim();
      if (!name) { dlg.querySelector('#col-new-name').focus(); return; }
      const cid = learning.createCollection(name);
      learning.toggleInCollection(cid, type, id);
      toast(`Creada «${name}» y guardado`);
      dlg.innerHTML = draw(); renderIcons(dlg); bind(dlg); onChange?.();
    };
  };
  open(draw(), bind);
}
