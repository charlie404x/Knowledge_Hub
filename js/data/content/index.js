// Registro de temas con desarrollo académico completo.
// Cada módulo se carga bajo demanda (import dinámico), igual que lo haría una API:
// para migrar a backend basta con cambiar services/content.js.
export const CONTENT_LOADERS = {
  'sesgos-cognitivos': () => import('./sesgos-cognitivos.js'),
  'oferta-y-demanda': () => import('./oferta-y-demanda.js'),
  'restauracion-meiji': () => import('./restauracion-meiji.js'),
  'trampa-de-tucidides': () => import('./trampa-de-tucidides.js'),
  'instituciones-y-separacion-de-poderes': () => import('./instituciones-y-separacion-de-poderes.js'),
  'adquisicion-del-lenguaje': () => import('./adquisicion-del-lenguaje.js'),
  'evolucion': () => import('./evolucion.js'),
  'algoritmos-y-estructuras-de-datos': () => import('./algoritmos-y-estructuras-de-datos.js'),
  'riesgos-naturales': () => import('./riesgos-naturales.js'),
  'probabilidad': () => import('./probabilidad.js')
};
