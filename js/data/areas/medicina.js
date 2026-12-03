// Área 15 · Contenido complementario (no forma parte del documento original)
export default {
  id: 'medicina',
  num: 15,
  name: 'Medicina y salud',
  short: 'Medicina',
  icon: 'heart-pulse',
  tone: 'sky',
  origin: 'complementario',
  added: '2026-12-03',
  description: 'El cuerpo humano en la salud y la enfermedad, los fármacos que lo tratan y la salud de las poblaciones, con sus dilemas éticos.',
  related: ['ciencia', 'psicologia', 'derecho', 'educacion'],
  subjects: [
    {
      id: 'ciencias-biomedicas',
      name: 'Ciencias biomédicas',
      level: 'Avanzado',
      hours: 40,
      description: 'Estudia la estructura y el funcionamiento del cuerpo humano, los mecanismos de la enfermedad y la acción de los medicamentos.',
      objectives: [
        'Describir la organización anatómica y funcional del cuerpo humano.',
        'Explicar los mecanismos generales de la enfermedad.',
        'Relacionar la acción de los fármacos con su efecto en el organismo.'
      ],
      resources: [
        ['Gray\'s Anatomy', 'Henry Gray', '1858', 'Libro'],
        ['Tratado de fisiología médica', 'Arthur C. Guyton', '1956', 'Libro'],
        ['Goodman & Gilman: Las bases farmacológicas de la terapéutica', 'Louis S. Goodman y Alfred Gilman', '1941', 'Libro']
      ],
      topics: [
        ['Anatomía', 'El estudio de la estructura del cuerpo humano, sus órganos y sus relaciones.', [
          ['Posición anatómica', 'Postura de referencia para describir localizaciones del cuerpo.'],
          ['Planos anatómicos', 'Cortes de referencia: sagital, frontal y transversal.'],
          ['Anatomía topográfica', 'Estudio del cuerpo por regiones.']
        ]],
        ['Fisiología', 'Visto desde la medicina: el funcionamiento normal de órganos y sistemas como base para entender la enfermedad.', [
          ['Gasto cardíaco', 'Volumen de sangre que bombea el corazón por minuto.'],
          ['Filtración glomerular', 'Paso del plasma a través de los glomérulos renales.'],
          ['Potencial de acción', 'Cambio eléctrico rápido que transmite señales en nervios y músculos.']
        ]],
        ['Patología', 'El estudio de las causas, mecanismos y cambios estructurales de la enfermedad.', [
          ['Inflamación', 'Respuesta del tejido a una lesión o infección.'],
          ['Neoplasia', 'Crecimiento celular anormal y autónomo.'],
          ['Etiología', 'Causa u origen de una enfermedad.']
        ]],
        ['Farmacología', 'Cómo actúan los fármacos en el organismo y cómo el organismo los procesa.', [
          ['Farmacocinética', 'Absorción, distribución, metabolismo y eliminación de un fármaco.'],
          ['Farmacodinamia', 'Efectos del fármaco y su mecanismo de acción.'],
          ['Índice terapéutico', 'Relación entre la dosis tóxica y la dosis eficaz.']
        ]],
        ['Genética médica', 'La aplicación de la genética al diagnóstico, la prevención y el tratamiento de enfermedades.', [
          ['Herencia mendeliana', 'Transmisión de rasgos determinados por un solo gen.'],
          ['Consejo genético', 'Información y apoyo a personas con riesgo de enfermedades hereditarias.'],
          ['Farmacogenómica', 'Estudio de cómo los genes influyen en la respuesta a los fármacos.']
        ]]
      ]
    },
    {
      id: 'salud-publica-etica',
      name: 'Salud pública, prevención y bioética',
      level: 'Intermedio',
      hours: 30,
      description: 'Analiza la salud de las poblaciones, los factores que la determinan, las estrategias de prevención y los principios éticos de la práctica sanitaria.',
      objectives: [
        'Calcular e interpretar medidas epidemiológicas básicas.',
        'Diseñar estrategias de prevención basadas en evidencia.',
        'Aplicar los principios de la bioética a casos clínicos y de investigación.'
      ],
      resources: [
        ['Epidemiología', 'Leon Gordis', '1996', 'Libro'],
        ['Principios de ética biomédica', 'Tom L. Beauchamp y James F. Childress', '1979', 'Libro'],
        ['The Strategy of Preventive Medicine', 'Geoffrey Rose', '1992', 'Libro']
      ],
      topics: [
        ['Epidemiología', 'El estudio de la distribución y los determinantes de la salud y la enfermedad en las poblaciones.', [
          ['Incidencia', 'Número de casos nuevos en una población durante un periodo.'],
          ['Prevalencia', 'Proporción de personas con una condición en un momento dado.'],
          ['Ensayo clínico aleatorizado', 'Estudio que asigna al azar intervenciones para comparar efectos.']
        ]],
        ['Salud pública', 'El esfuerzo organizado de la sociedad para proteger y mejorar la salud de las poblaciones.', [
          ['Determinantes sociales de la salud', 'Condiciones en que las personas nacen, viven y trabajan.'],
          ['Vigilancia epidemiológica', 'Recolección continua de datos para detectar problemas de salud.'],
          ['Inmunidad de grupo', 'Protección indirecta cuando gran parte de la población es inmune.']
        ]],
        ['Nutrición', 'La relación entre alimentación, salud y enfermedad, y las necesidades de nutrientes a lo largo de la vida.', [
          ['Macronutrientes', 'Carbohidratos, proteínas y grasas, que aportan energía.'],
          ['Micronutrientes', 'Vitaminas y minerales necesarios en pequeñas cantidades.'],
          ['Balance energético', 'Relación entre la energía ingerida y la gastada.']
        ]],
        ['Medicina preventiva', 'Las intervenciones para evitar la aparición de enfermedades o detectarlas a tiempo.', [
          ['Prevención primaria', 'Evitar que la enfermedad aparezca, como la vacunación.'],
          ['Cribado', 'Detección precoz de enfermedades en personas sin síntomas.'],
          ['Paradoja de la prevención', 'Medidas con gran beneficio poblacional y poco beneficio individual, según Rose.']
        ]],
        ['Bioética', 'La reflexión ética sobre la medicina, la investigación y las ciencias de la vida.', [
          ['Autonomía', 'Respeto a la capacidad de las personas de decidir sobre sí mismas.'],
          ['Consentimiento informado', 'Aceptación libre de una intervención tras recibir información suficiente.'],
          ['Principio de beneficencia', 'Obligación de actuar en beneficio del paciente.']
        ]]
      ]
    }
  ]
};
