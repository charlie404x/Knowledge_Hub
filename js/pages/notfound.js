import { icon } from '../core/dom.js';

export const title = 'Página no encontrada';

export function render() {
  return `<section class="band page-head nf"><div class="wrap">
    <h1>No encontramos esta página</h1>
    <p class="lead">Puede que el enlace esté incompleto o que el contenido haya cambiado de lugar.</p>
    <div class="actions"><a class="btn primary" href="#inicio">${icon('house')}Volver al inicio</a><a class="btn ghost" href="#areas">${icon('shapes')}Ver áreas</a><a class="btn ghost" href="#buscar">${icon('search')}Buscar</a></div>
  </div></section>`;
}
