// Área 12 · Contenido complementario (no forma parte del documento original)
export default {
  id: 'negocios',
  num: 12,
  name: 'Administración y negocios',
  short: 'Negocios',
  icon: 'briefcase',
  tone: 'sky',
  origin: 'complementario',
  added: '2026-12-03',
  description: 'Cómo se crean, dirigen y hacen crecer las organizaciones: estrategia, mercados, finanzas, personas, proyectos e innovación.',
  related: ['economia', 'derecho', 'ingenieria', 'psicologia'],
  subjects: [
    {
      id: 'estrategia-mercado-finanzas',
      name: 'Estrategia, marketing y finanzas',
      level: 'Intermedio',
      hours: 34,
      description: 'Estudia cómo una organización decide dónde competir, cómo crea valor para sus clientes y cómo mide y financia su actividad.',
      objectives: [
        'Analizar la posición competitiva de una empresa con herramientas estratégicas.',
        'Diseñar una propuesta de valor y su estrategia de marketing.',
        'Interpretar estados financieros y evaluar inversiones.'
      ],
      resources: [
        ['Estrategia competitiva', 'Michael E. Porter', '1980', 'Libro'],
        ['Dirección de marketing', 'Philip Kotler', '1967', 'Libro'],
        ['Principios de finanzas corporativas', 'Richard A. Brealey y Stewart C. Myers', '1981', 'Libro']
      ],
      topics: [
        ['Administración estratégica', 'El proceso de definir la dirección de una organización, analizar su entorno y elegir cómo competir.', [
          ['Cinco fuerzas de Porter', 'Modelo que analiza la rivalidad y la presión competitiva de un sector.'],
          ['Ventaja competitiva', 'Atributo que permite superar de forma sostenida a los competidores.'],
          ['Análisis FODA', 'Evaluación de fortalezas, oportunidades, debilidades y amenazas.']
        ]],
        ['Marketing', 'Cómo las organizaciones comprenden a sus clientes, crean valor para ellos y construyen relaciones rentables.', [
          ['Segmentación', 'División del mercado en grupos con necesidades similares.'],
          ['Mezcla de marketing', 'Combinación de producto, precio, distribución y promoción.'],
          ['Posicionamiento', 'Lugar que ocupa una marca en la mente del consumidor.']
        ]],
        ['Finanzas corporativas', 'Las decisiones de inversión, financiamiento y distribución de beneficios que maximizan el valor de una empresa.', [
          ['Valor actual neto', 'Diferencia entre el valor presente de los flujos y la inversión inicial.'],
          ['Costo de capital', 'Rentabilidad mínima exigida por los financiadores.'],
          ['Riesgo y rendimiento', 'Relación por la que mayor riesgo exige mayor rendimiento esperado.']
        ]],
        ['Contabilidad', 'El sistema de registro y presentación de la información económica de una organización.', [
          ['Balance general', 'Estado de activos, pasivos y patrimonio en una fecha.'],
          ['Estado de resultados', 'Resumen de ingresos, gastos y beneficio de un periodo.'],
          ['Partida doble', 'Principio por el que cada operación afecta al menos a dos cuentas.']
        ]],
        ['Emprendimiento', 'El proceso de identificar oportunidades, crear nuevas organizaciones y validar modelos de negocio en condiciones de incertidumbre.', [
          ['Modelo de negocio', 'Lógica con que una organización crea, entrega y captura valor.'],
          ['Producto mínimo viable', 'Versión simple que permite aprender del cliente con el menor esfuerzo.'],
          ['Validación', 'Comprobación con evidencia de que una propuesta resuelve un problema real.']
        ]]
      ]
    },
    {
      id: 'gestion-organizaciones',
      name: 'Gestión de organizaciones y personas',
      level: 'Intermedio',
      hours: 32,
      description: 'Analiza cómo se coordinan personas, procesos y proyectos para ejecutar la estrategia y mejorar de forma continua.',
      objectives: [
        'Planificar y controlar proyectos con metodologías reconocidas.',
        'Aplicar principios de liderazgo y gestión del talento.',
        'Mejorar procesos operativos e impulsar la innovación.'
      ],
      resources: [
        ['La práctica de la administración', 'Peter F. Drucker', '1954', 'Libro'],
        ['La meta', 'Eliyahu M. Goldratt', '1984', 'Libro'],
        ['El dilema del innovador', 'Clayton M. Christensen', '1997', 'Libro']
      ],
      topics: [
        ['Gestión de proyectos', 'Planificación, ejecución y control de esfuerzos temporales para lograr un resultado único dentro de plazo, costo y alcance.', [
          ['Triple restricción', 'Equilibrio entre alcance, tiempo y costo.'],
          ['Ruta crítica', 'Secuencia de actividades que determina la duración mínima del proyecto.'],
          ['Metodología ágil', 'Enfoque iterativo con entregas frecuentes y adaptación al cambio.']
        ]],
        ['Recursos humanos', 'La gestión del talento: atracción, selección, desarrollo, evaluación y retención de las personas.', [
          ['Gestión por competencias', 'Modelo que organiza la gestión de personas según capacidades observables.'],
          ['Evaluación del desempeño', 'Valoración sistemática del trabajo de una persona.'],
          ['Clima laboral', 'Percepción compartida del ambiente de trabajo.']
        ]],
        ['Liderazgo', 'La capacidad de influir en otras personas para alcanzar objetivos comunes, y los estilos y teorías que lo explican.', [
          ['Liderazgo transformacional', 'Estilo que inspira y desarrolla a los seguidores más allá del interés propio.'],
          ['Liderazgo situacional', 'Adaptar el estilo de dirección a la madurez del equipo.'],
          ['Seguridad psicológica', 'Creencia de que se puede opinar o errar sin sufrir castigo.']
        ]],
        ['Innovación empresarial', 'Cómo las organizaciones generan y llevan al mercado nuevas ideas, productos, procesos y modelos de negocio.', [
          ['Innovación disruptiva', 'Concepto de Christensen: productos simples que acaban desplazando a los líderes.'],
          ['Innovación incremental', 'Mejoras continuas sobre productos o procesos existentes.'],
          ['Innovación abierta', 'Uso de ideas externas e internas para innovar.']
        ]],
        ['Gestión de operaciones', 'El diseño y la mejora de los procesos que transforman insumos en bienes y servicios.', [
          ['Producción ajustada', 'Filosofía de eliminar desperdicios, inspirada en Toyota.'],
          ['Cuello de botella', 'Recurso que limita la capacidad de todo el sistema.'],
          ['Justo a tiempo', 'Producir solo lo necesario, cuando se necesita y en la cantidad necesaria.']
        ]]
      ]
    }
  ]
};
