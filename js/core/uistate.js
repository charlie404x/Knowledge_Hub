// Estado efímero de la interfaz (filtros, pestañas, consulta actual).
// Se conserva entre renderizados, pero no se guarda en el almacenamiento.
export const ui = {
  search: { q: '', type: 'todo', area: '', level: '', deep: false },
  explore: { q: '', area: '', level: '', origin: '', sort: 'area' },
  resources: { q: '', area: '', type: '' },
  homeTab: 'destacadas',
  learningTab: 'resumen',
  openCollection: null
};
