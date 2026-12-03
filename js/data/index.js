// Registro central de áreas. Para añadir una disciplina nueva:
// 1) crea js/data/areas/<id>.js con la misma estructura,
// 2) impórtala aquí y añádela a AREAS_RAW. Nada más cambia en la aplicación.
import psicologia from './areas/psicologia.js';
import economia from './areas/economia.js';
import historia from './areas/historia.js';
import geopolitica from './areas/geopolitica.js';
import politica from './areas/politica.js';
import lengua from './areas/lengua.js';
import ciencia from './areas/ciencia.js';
import tecnologia from './areas/tecnologia.js';
import tierra from './areas/tierra.js';
import matematicas from './areas/matematicas.js';
import filosofia from './areas/filosofia.js';
import negocios from './areas/negocios.js';
import derecho from './areas/derecho.js';
import ingenieria from './areas/ingenieria.js';
import medicina from './areas/medicina.js';
import arte from './areas/arte.js';
import educacion from './areas/educacion.js';

export const AREAS_RAW = [
  psicologia, economia, historia, geopolitica, politica, lengua, ciencia, tecnologia, tierra,
  matematicas, filosofia, negocios, derecho, ingenieria, medicina, arte, educacion
];

export const SOURCE_NOTE = {
  original: 'Documento ASIGNATURAS.docx',
  complementario: 'Contenido complementario de Knowledge Hub'
};
