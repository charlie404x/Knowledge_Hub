// Caja de búsqueda con sugerencias instantáneas y navegación por teclado.
import { esc, icon, highlight, renderIcons } from '../core/dom.js';
import { href, navigate } from '../core/router.js';
import { suggest } from '../services/search.js';
import { catalog } from '../services/catalog.js';
import { ui } from '../core/uistate.js';

const TYPE_LABEL = { area: 'Área', subject: 'Asignatura', topic: 'Tema' };

export function searchBoxHTML(id, { large = false, placeholder = 'Busca un tema, concepto o asignatura' } = {}) {
  return `<form class="sbox ${large ? 'lg' : ''}" role="search" data-sbox="${id}" autocomplete="off">
    <label for="${id}" class="sr-only">Buscar en Knowledge Hub</label>
    ${icon('search', 'sbox-ic')}
    <input id="${id}" type="search" placeholder="${esc(placeholder)}" role="combobox" aria-expanded="false" aria-controls="${id}-list" aria-autocomplete="list" enterkeyhint="search">
    ${large ? '<button class="btn primary" type="submit">Buscar</button>' : ''}
    <ul class="sbox-list" id="${id}-list" role="listbox" hidden></ul>
  </form>`;
}

export function mountSearchBox(form) {
  if (!form || form.dataset.ready) return;
  form.dataset.ready = '1';
  const input = form.querySelector('input');
  const list = form.querySelector('.sbox-list');
  let items = [];
  let active = -1;

  const close = () => { list.hidden = true; input.setAttribute('aria-expanded', 'false'); active = -1; };
  const go = (r) => { close(); input.value = ''; navigate(href.of(r.type, r.item.id).slice(1)); };
  const submit = () => {
    const q = input.value.trim();
    if (!q) return;
    ui.search.q = q;
    close();
    input.blur();
    navigate('buscar');
  };

  const draw = () => {
    const q = input.value.trim();
    items = q.length >= 2 ? suggest(q, 7) : [];
    if (!items.length) {
      list.innerHTML = q.length >= 2 ? `<li class="sbox-none">Sin coincidencias para «${esc(q)}»</li>` : '';
      list.hidden = q.length < 2;
      input.setAttribute('aria-expanded', String(!list.hidden));
      return;
    }
    list.innerHTML = items.map((r, i) => {
      const area = r.type === 'area' ? r.item : catalog.area(r.item.areaId);
      const sub = r.type === 'topic' ? catalog.subjectOf(r.item).name : area.name;
      return `<li role="option" id="${input.id}-opt-${i}" data-i="${i}" aria-selected="${i === active}">
        <span class="sbox-type">${TYPE_LABEL[r.type]}</span>
        <span class="sbox-text"><b>${highlight(r.item.name, q)}</b><small>${r.concept ? `Concepto: ${highlight(r.concept.term, q)}` : esc(sub)}</small></span>
        ${icon('arrow-right')}</li>`;
    }).join('') + `<li role="option" class="sbox-all" data-i="all">${icon('search')}Ver todos los resultados de «${esc(q)}»</li>`;
    list.hidden = false;
    input.setAttribute('aria-expanded', 'true');
    renderIcons(list);
  };

  input.addEventListener('input', () => { active = -1; draw(); });
  input.addEventListener('focus', () => { if (input.value.trim().length >= 2) draw(); });
  input.addEventListener('keydown', (e) => {
    const max = items.length;
    if (e.key === 'ArrowDown' && max) { e.preventDefault(); active = (active + 1) % (max + 1); }
    else if (e.key === 'ArrowUp' && max) { e.preventDefault(); active = (active - 1 + max + 1) % (max + 1); }
    else if (e.key === 'Escape') { close(); return; }
    else return;
    [...list.children].forEach((li, i) => li.setAttribute('aria-selected', String(i === active)));
    const cur = list.children[active];
    if (cur) input.setAttribute('aria-activedescendant', cur.id || '');
  });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (active >= 0 && active < items.length) go(items[active]);
    else submit();
  });
  list.addEventListener('mousedown', (e) => {
    const li = e.target.closest('li[data-i]');
    if (!li) return;
    e.preventDefault();
    if (li.dataset.i === 'all') submit(); else go(items[+li.dataset.i]);
  });
  input.addEventListener('blur', () => setTimeout(close, 120));
}
