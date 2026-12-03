// Área 06 · Fuente: documento ASIGNATURAS.docx
export default {
  id: 'lengua',
  num: 6,
  name: 'Lengua y literatura',
  short: 'Lengua',
  icon: 'languages',
  tone: 'sky',
  origin: 'original',
  added: '2026-12-01',
  description: 'El lenguaje como capacidad humana y como arte: cómo se estructura, se aprende y cambia, y cómo la literatura y los medios construyen sentido.',
  related: ['psicologia', 'arte', 'educacion', 'historia'],
  subjects: [
    {
      id: 'ciencias-lenguaje',
      name: 'Ciencias del lenguaje',
      level: 'Intermedio',
      hours: 28,
      description: 'Estudia el lenguaje humano desde distintos niveles: estructura, significado, uso, mente, sociedad y cambio histórico.',
      objectives: [
        'Distinguir los niveles de análisis lingüístico y sus unidades.',
        'Explicar cómo se adquiere y procesa el lenguaje.',
        'Analizar la variación lingüística en relación con factores sociales.'
      ],
      resources: [
        ['Curso de lingüística general', 'Ferdinand de Saussure', '1916', 'Fuente clásica'],
        ['El instinto del lenguaje', 'Steven Pinker', '1994', 'Libro'],
        ['Cómo hacer cosas con palabras', 'J. L. Austin', '1962', 'Libro'],
        ['Sociolinguistic Patterns', 'William Labov', '1972', 'Libro']
      ],
      topics: [
        ['Lingüística', 'La ciencia que estudia el lenguaje humano en todos sus niveles: sonidos, palabras, oraciones, significados y usos.', [
          ['Fonología', 'Estudio de los sistemas de sonidos que distinguen significados en una lengua.'],
          ['Morfología', 'Estudio de la estructura interna de las palabras.'],
          ['Sintaxis', 'Estudio de cómo se combinan las palabras para formar oraciones.']
        ]],
        ['Semántica', 'El estudio del significado de palabras y oraciones, y de cómo se combinan para producir el sentido.', [
          ['Referencia', 'Relación entre una expresión y aquello del mundo que designa.'],
          ['Principio de composicionalidad', 'El significado de un todo depende del de sus partes y su combinación.'],
          ['Campo semántico', 'Conjunto de palabras relacionadas por su significado.']
        ]],
        ['Pragmática', 'Cómo el contexto, las intenciones y las inferencias determinan lo que comunicamos más allá de lo que decimos literalmente.', [
          ['Acto de habla', 'Acción realizada al decir algo, como prometer o pedir.'],
          ['Implicatura', 'Contenido que se comunica sin decirse explícitamente, según Grice.'],
          ['Principio de cooperación', 'Supuesto de que los hablantes contribuyen de forma adecuada a la conversación.']
        ]],
        ['Sociolingüística', 'Relación entre lengua y sociedad: variación según clase, edad, género, región y situación comunicativa.', [
          ['Variedad lingüística', 'Forma de hablar asociada a un grupo o situación.'],
          ['Prestigio lingüístico', 'Valoración social de ciertas formas de hablar.'],
          ['Diglosia', 'Uso de dos variedades con funciones sociales distintas en una comunidad.']
        ]],
        ['Psicolingüística', 'Los procesos mentales que permiten comprender, producir y almacenar el lenguaje.', [
          ['Léxico mental', 'Almacén de palabras y su información en la memoria.'],
          ['Acceso léxico', 'Proceso de reconocer y recuperar una palabra.'],
          ['Fenómeno de la punta de la lengua', 'Sensación de conocer una palabra sin poder recuperarla.']
        ]],
        ['Adquisición del lenguaje', 'Cómo los niños pasan del balbuceo a dominar una lengua en pocos años, y qué teorías explican esa hazaña.', [
          ['Balbuceo', 'Producción de sílabas repetidas que aparece hacia los seis meses.'],
          ['Periodo crítico', 'Etapa en que la adquisición es especialmente eficaz.'],
          ['Pobreza del estímulo', 'Argumento de que los datos que recibe el niño no bastan para inducir la gramática.']
        ]],
        ['Alternancia entre idiomas', 'El uso de dos o más lenguas dentro de una misma conversación o enunciado por hablantes bilingües.', [
          ['Cambio de código', 'Alternancia entre lenguas o variedades en un mismo discurso.'],
          ['Bilingüismo', 'Capacidad de usar dos lenguas con cierta competencia.'],
          ['Préstamo léxico', 'Incorporación de una palabra de otra lengua.']
        ]],
        ['Evolución de las lenguas', 'Las lenguas cambian sin cesar: cómo se transforman, se diversifican en familias y a veces desaparecen.', [
          ['Lingüística histórica', 'Estudio del cambio de las lenguas a lo largo del tiempo.'],
          ['Familia lingüística', 'Grupo de lenguas con un antepasado común, como la indoeuropea.'],
          ['Ley fonética', 'Cambio regular de sonidos en una lengua, como la ley de Grimm.']
        ]]
      ]
    },
    {
      id: 'literatura-comunicacion',
      name: 'Literatura y comunicación',
      level: 'Intermedio',
      hours: 24,
      description: 'Explora obras y corrientes literarias, las herramientas para interpretarlas y el papel de los medios en la construcción de significados compartidos.',
      objectives: [
        'Analizar obras literarias con categorías de la crítica.',
        'Situar a Shakespeare, la poesía moderna y la literatura poscolonial en su contexto.',
        'Evaluar críticamente el funcionamiento de los medios de comunicación.'
      ],
      resources: [
        ['Shakespeare: la invención de lo humano', 'Harold Bloom', '1998', 'Libro'],
        ['Orientalismo', 'Edward W. Said', '1978', 'Libro'],
        ['Una introducción a la teoría literaria', 'Terry Eagleton', '1983', 'Libro'],
        ['Comprender los medios de comunicación', 'Marshall McLuhan', '1964', 'Libro']
      ],
      topics: [
        ['Literatura de Shakespeare', 'Las tragedias, comedias, dramas históricos y sonetos de William Shakespeare, y su influencia en la literatura y la lengua.', [
          ['Tragedia shakespeariana', 'Obras como Hamlet o Macbeth centradas en la caída de un protagonista.'],
          ['Pentámetro yámbico', 'Verso de diez sílabas con acentos alternos, base de su dramaturgia.'],
          ['Teatro del Globo', 'Teatro londinense asociado a la compañía de Shakespeare desde 1599.']
        ]],
        ['Literatura poscolonial', 'Obras escritas desde y sobre las experiencias de la colonización y la descolonización, que cuestionan los relatos imperiales.', [
          ['Poscolonialismo', 'Estudio de los legados culturales y políticos del colonialismo.'],
          ['Orientalismo', 'Concepto de Said sobre la construcción occidental de Oriente.'],
          ['Hibridez cultural', 'Mezcla de culturas que genera nuevas identidades, según Homi Bhabha.']
        ]],
        ['Poesía moderna', 'La renovación poética de finales del siglo XIX y el siglo XX: verso libre, vanguardias y nuevas formas de mirar.', [
          ['Verso libre', 'Verso sin métrica ni rima regulares.'],
          ['Modernismo hispánico', 'Movimiento encabezado por Rubén Darío a finales del siglo XIX.'],
          ['Vanguardias', 'Movimientos rupturistas como el surrealismo o el creacionismo.']
        ]],
        ['Crítica literaria', 'Las teorías y métodos para interpretar, valorar y contextualizar los textos literarios.', [
          ['Formalismo', 'Enfoque centrado en la forma y los procedimientos del texto.'],
          ['Estructuralismo', 'Análisis del texto como sistema de relaciones.'],
          ['Teoría de la recepción', 'Enfoque que destaca el papel del lector en la construcción del sentido.']
        ]],
        ['Medios de comunicación', 'Prensa, radio, televisión y plataformas digitales: cómo producen información, fijan la agenda e influyen en la sociedad.', [
          ['Agenda setting', 'Capacidad de los medios de influir en qué temas se consideran importantes.'],
          ['El medio es el mensaje', 'Tesis de McLuhan sobre el efecto del medio más allá del contenido.'],
          ['Alfabetización mediática', 'Capacidad de acceder, analizar y evaluar mensajes mediáticos.']
        ]]
      ]
    }
  ]
};
