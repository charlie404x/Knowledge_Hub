export default {
  updated: '2026-12-03',
  intro: 'Cada día tomamos cientos de decisiones con información incompleta y poco tiempo. Para lograrlo, la mente usa atajos —heurísticas— que suelen funcionar bien, pero que en ciertas condiciones producen errores predecibles. A esos errores sistemáticos los llamamos sesgos cognitivos. No son fallos de personas poco inteligentes: aparecen en expertos, jueces, médicos e inversores, y precisamente por ser sistemáticos pueden estudiarse, anticiparse y corregirse en parte.',
  explanation: [
    { h: 'Del agente racional a la racionalidad limitada', p: [
      'Durante buena parte del siglo XX, la economía y la teoría de la decisión partieron de un modelo de persona que calcula probabilidades y utilidades de forma coherente. En 1955 Herbert Simon propuso la idea de racionalidad limitada: decidimos con capacidades de cálculo, tiempo e información limitados, por lo que buscamos soluciones suficientemente buenas en lugar de óptimas.',
      'En los años setenta, Amos Tversky y Daniel Kahneman mostraron algo más incómodo: no solo simplificamos, sino que nos desviamos de las reglas de la probabilidad de maneras concretas y repetibles. Su artículo de 1974 en Science describió tres heurísticas —representatividad, disponibilidad y anclaje— y los sesgos que cada una produce.'
    ]},
    { h: 'Dos modos de pensar', p: [
      'Una forma útil de organizar estos hallazgos distingue entre un procesamiento rápido, automático e intuitivo (a menudo llamado Sistema 1) y otro lento, deliberado y costoso (Sistema 2). La mayoría de nuestros juicios nace en el primero; el segundo interviene cuando detectamos un problema o cuando el esfuerzo merece la pena. Los sesgos aparecen cuando la respuesta intuitiva es errónea y el sistema deliberado no la revisa.',
      'Conviene no tomar esta división de forma literal: no hay dos órganos en el cerebro, sino un continuo de procesos con distinto grado de automatismo. Su valor es didáctico: recuerda que sentir que algo es obvio no garantiza que sea correcto.'
    ]},
    { h: 'Las tres heurísticas clásicas', p: [
      'Representatividad: juzgamos la probabilidad de que algo pertenezca a una categoría por cuánto se parece a nuestro prototipo, olvidando datos estadísticos como la frecuencia base. En el célebre problema de Linda, una mayoría de participantes consideró más probable que una mujer descrita como comprometida socialmente fuera «cajera y feminista» que solo «cajera», lo que viola una regla básica: la conjunción de dos sucesos nunca puede ser más probable que uno de ellos por separado.',
      'Disponibilidad: estimamos la frecuencia de un suceso por la facilidad con que recordamos ejemplos. Por eso sobrestimamos riesgos espectaculares y muy mediáticos y subestimamos los cotidianos.',
      'Anclaje y ajuste: partimos de un valor inicial y lo ajustamos de forma insuficiente. En un experimento de 1974, una ruleta trucada que se detenía en 10 o en 65 influyó en las estimaciones del porcentaje de países africanos en la ONU: las medianas fueron 25 y 45, respectivamente, pese a que el número era claramente irrelevante.'
    ]},
    { h: 'Otros sesgos frecuentes', p: [
      'El sesgo de confirmación nos lleva a buscar, interpretar y recordar la información que apoya lo que ya creemos. El efecto de encuadre muestra que una misma opción se valora distinto si se presenta como ganancia o como pérdida. La falacia de la planificación hace que subestimemos sistemáticamente plazos y costos de nuestros propios proyectos. El sesgo retrospectivo nos convence, una vez conocido el resultado, de que era previsible.'
    ]}
  ],
  concepts: [
    ['Heurística', 'Atajo mental que simplifica un juicio complejo; útil en general, fuente de sesgos en condiciones concretas.'],
    ['Sesgo cognitivo', 'Desviación sistemática y predecible respecto a una norma de juicio, como las reglas de la probabilidad.'],
    ['Frecuencia base', 'Proporción de un fenómeno en la población, a menudo ignorada al juzgar casos individuales.'],
    ['Falacia de la conjunción', 'Considerar más probable la combinación de dos sucesos que uno solo de ellos.'],
    ['Encuadre', 'Forma de presentar una información que modifica la decisión sin cambiar los datos.'],
    ['Falacia de la planificación', 'Tendencia a subestimar el tiempo, el costo y los riesgos de las propias tareas.'],
    ['Racionalidad ecológica', 'Idea de Gerd Gigerenzer: una heurística es buena o mala según el entorno en que se aplica.']
  ],
  examples: [
    { t: 'El precio de salida', p: 'En una negociación, quien menciona primero una cifra suele fijar el ancla. Un vendedor de autos usados que pide un precio alto desplaza las contraofertas hacia arriba, aunque el comprador sepa que la cifra es estratégica.' },
    { t: 'Miedo a volar', p: 'Tras un accidente aéreo muy difundido, muchas personas prefieren conducir largas distancias, pese a que, por kilómetro recorrido, la carretera es mucho más peligrosa. La disponibilidad de imágenes vívidas domina el cálculo.' },
    { t: 'Noventa por ciento de supervivencia', p: 'Un tratamiento descrito con «90 % de supervivencia» se elige con más frecuencia que el mismo tratamiento descrito con «10 % de mortalidad», incluso entre profesionales sanitarios: es el efecto de encuadre.' }
  ],
  cases: [
    { t: 'La Ópera de Sídney y la falacia de la planificación', p: 'El proyecto se aprobó con una previsión de finalización en 1963 y un costo de unos 7 millones de dólares australianos. Se inauguró en 1973 y costó 102 millones. Los estudios de grandes obras muestran que estos desvíos son la norma, no la excepción, y han dado lugar a técnicas como la previsión por clase de referencia, que compara un proyecto con la distribución real de proyectos similares en lugar de confiar en la estimación interna.' },
    { t: 'Errores de diagnóstico médico', p: 'La investigación sobre seguridad del paciente describe el «cierre prematuro»: el médico se ancla en la primera hipótesis y deja de buscar alternativas. Combinado con el sesgo de confirmación, explica una parte de los errores diagnósticos. Las listas de verificación y la pregunta sistemática «¿qué más podría ser?» se usan como antídotos.' }
  ],
  applications: [
    'Diseño de políticas públicas: inscripción automática en planes de pensiones para aprovechar la inercia en favor del ahorro.',
    'Finanzas personales: reglas fijas de inversión para evitar vender en pánico o comprar por euforia.',
    'Justicia: protocolos para reducir la influencia de anclas como la pena solicitada por la fiscalía.',
    'Análisis de inteligencia y periodismo: técnicas de hipótesis alternativas y abogado del diablo.',
    'Gestión de proyectos: análisis premortem, en el que el equipo imagina que el proyecto fracasó y explica por qué.'
  ],
  debate: [
    { t: '¿Irracionales o adaptados?', p: 'Gerd Gigerenzer y otros sostienen que muchas heurísticas son estrategias inteligentes en entornos reales, donde la información es escasa, y que algunos experimentos crean situaciones artificiales. El debate ha llevado a una visión más matizada: las heurísticas no son buenas ni malas en abstracto.' },
    { t: 'Replicabilidad', p: 'La crisis de replicación de la psicología afectó a varios efectos populares, como algunos de priming social. Sin embargo, efectos centrales como el anclaje se han replicado con solidez en proyectos multicéntricos como Many Labs.' },
    { t: 'Límites del «desesgo»', p: 'Saber que existen los sesgos no basta para evitarlos. Las intervenciones más eficaces cambian el procedimiento o el entorno de decisión, no solo la conciencia del individuo.' }
  ],
  summary: [
    'Los sesgos cognitivos son errores sistemáticos que surgen de heurísticas útiles.',
    'Representatividad, disponibilidad y anclaje son las tres heurísticas clásicas descritas por Tversky y Kahneman.',
    'Afectan también a expertos y tienen consecuencias en medicina, justicia, finanzas y gestión.',
    'Su corrección es más eficaz cuando se rediseñan procedimientos y entornos de decisión.',
    'La racionalidad ecológica recuerda que el valor de una heurística depende del contexto.'
  ],
  questions: [
    { q: 'En el problema de Linda, ¿qué regla de la probabilidad se viola al elegir «cajera y feminista»?', options: ['La probabilidad de una conjunción no puede superar la de sus componentes', 'La suma de probabilidades debe ser 1', 'Los sucesos independientes se multiplican', 'La probabilidad condicionada es simétrica'], answer: 0, why: 'Que algo sea A y B a la vez nunca puede ser más probable que ser solo A.' },
    { q: 'Una ruleta que se detiene en 65 hace que las estimaciones posteriores sean más altas. ¿Qué sesgo ilustra?', options: ['Disponibilidad', 'Anclaje', 'Sesgo retrospectivo', 'Efecto espectador'], answer: 1, why: 'Un valor inicial irrelevante actúa como ancla y el ajuste posterior es insuficiente.' },
    { q: '¿Qué técnica reduce mejor la falacia de la planificación?', options: ['Pedir más optimismo al equipo', 'Comparar con la distribución real de proyectos similares', 'Eliminar los plazos', 'Confiar en la intuición del líder'], answer: 1, why: 'La previsión por clase de referencia sustituye la visión interna por datos externos.' },
    { q: '¿Qué sostiene la idea de racionalidad ecológica?', options: ['Que las heurísticas siempre fallan', 'Que el valor de una heurística depende del entorno', 'Que solo el Sistema 2 es racional', 'Que los sesgos son innatos e inmodificables'], answer: 1, why: 'Una regla simple puede ser excelente en un entorno y engañosa en otro.' }
  ],
  bibliography: [
    ['Judgment under Uncertainty: Heuristics and Biases', 'Amos Tversky y Daniel Kahneman', '1974', 'Science, 185, 1124-1131. Artículo fundacional.'],
    ['Pensar rápido, pensar despacio', 'Daniel Kahneman', '2011', 'Síntesis divulgativa de cuatro décadas de investigación.'],
    ['Ruido: un fallo en el juicio humano', 'Daniel Kahneman, Olivier Sibony y Cass R. Sunstein', '2021', 'Complementa el estudio del sesgo con el de la variabilidad.'],
    ['Decisiones instintivas', 'Gerd Gigerenzer', '2007', 'Defensa de la racionalidad ecológica de las heurísticas.']
  ]
};
