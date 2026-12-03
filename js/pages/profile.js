import { esc, icon, toast, plural } from '../core/dom.js';
import { store } from '../core/store.js';
import { learning } from '../services/learning.js';
import { breadcrumbs } from '../components/ui.js';
import { confirmDialog } from '../components/dialog.js';
import { applyTheme } from '../core/theme.js';

export const title = 'Perfil';

export function render() {
  const name = learning.name();
  const s = store.get();
  const initials = name ? name.split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase() : '';
  const theme = s.theme || 'sistema';
  return `
  <section class="page-head band">
    <div class="wrap">
      ${breadcrumbs([{ label: 'Perfil' }])}
      <div class="prof-head"><span class="avatar lg">${initials || icon('user')}</span><div><h1>${name ? esc(name) : 'Tu perfil'}</h1>
      <p class="lead">${plural(learning.completedCount(), 'tema completado', 'temas completados')} · ${plural(learning.notes().length, 'nota', 'notas')} · ${plural(learning.collections().length, 'colección', 'colecciones')}</p></div></div>
    </div>
  </section>
  <section class="band tight">
    <div class="wrap prof-grid">
      <form class="card-block" id="p-form">
        <h2>Datos personales</h2>
        <div class="field"><label for="p-name">Nombre</label><input id="p-name" type="text" maxlength="40" value="${esc(name)}" placeholder="¿Cómo quieres que te llamemos?"></div>
        <div class="field"><label for="p-goal">Meta diaria de temas completados</label><input id="p-goal" type="number" min="1" max="20" value="${learning.goal()}"></div>
        <button class="btn primary" type="submit">${icon('check')}Guardar cambios</button>
      </form>

      <div class="card-block">
        <h2>Apariencia</h2>
        <fieldset class="seg" id="p-theme"><legend class="sr-only">Tema de color</legend>
          ${[['sistema', 'Según el sistema', 'monitor'], ['light', 'Claro', 'sun'], ['dark', 'Oscuro', 'moon']].map(([v, l, ic]) => `<label><input type="radio" name="theme" value="${v}" ${theme === v ? 'checked' : ''}><span>${icon(ic)}${l}</span></label>`).join('')}
        </fieldset>
      </div>

      <div class="card-block">
        <h2>Tus datos</h2>
        <p>${store.persistent()
          ? 'Tu progreso se guarda en el almacenamiento de este navegador. No se envía a ningún servidor y no se sincroniza con otros dispositivos.'
          : 'Este navegador no permite guardar datos: tu progreso se conservará solo mientras la página esté abierta. Usa la copia de seguridad para no perderlo.'}</p>
        <div class="actions">
          <button class="btn ghost" id="p-copy" type="button">${icon('copy')}Copiar copia de seguridad</button>
        </div>
        <div class="field"><label for="p-import">Restaurar desde una copia (pega aquí el texto copiado)</label><textarea id="p-import" rows="4" placeholder='{"version":1, ...}'></textarea></div>
        <div class="actions">
          <button class="btn ghost" id="p-restore" type="button">${icon('upload')}Restaurar</button>
          <button class="btn danger" id="p-reset" type="button">${icon('trash-2')}Borrar todo mi progreso</button>
        </div>
      </div>
    </div>
  </section>`;
}

export function mount(root) {
  root.querySelector('#p-form').addEventListener('submit', (e) => {
    e.preventDefault();
    learning.setName(root.querySelector('#p-name').value);
    learning.setGoal(+root.querySelector('#p-goal').value || 3);
    toast('Perfil actualizado');
  });
  root.querySelector('#p-theme').addEventListener('change', (e) => {
    const v = e.target.value;
    store.update((s) => { s.theme = v === 'sistema' ? null : v; }, { silent: true });
    applyTheme();
    toast('Tema actualizado');
  });
  root.querySelector('#p-copy').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(learning.export()); toast('Copia de seguridad copiada al portapapeles'); }
    catch {
      const ta = root.querySelector('#p-import');
      ta.value = learning.export();
      ta.select();
      toast('No se pudo copiar automáticamente: el texto está seleccionado en el cuadro');
    }
  });
  root.querySelector('#p-restore').addEventListener('click', async () => {
    const txt = root.querySelector('#p-import').value.trim();
    if (!txt) { toast('Pega primero el texto de una copia de seguridad'); return; }
    if (!(await confirmDialog({ title: 'Restaurar copia', text: 'Tu progreso actual se sustituirá por el de la copia.', confirm: 'Restaurar' }))) return;
    try { learning.import(txt); applyTheme(); toast('Copia restaurada'); }
    catch { toast('El texto no es una copia válida de Knowledge Hub'); }
  });
  root.querySelector('#p-reset').addEventListener('click', async () => {
    if (await confirmDialog({ title: '¿Borrar todo tu progreso?', text: 'Se eliminarán temas completados, favoritos, notas, colecciones, ruta, historial y resultados. Esta acción no se puede deshacer.', confirm: 'Borrar todo', danger: true })) {
      learning.reset(); applyTheme(); toast('Progreso borrado');
    }
  });
}
