// Área 05 · Fuente: documento ASIGNATURAS.docx
export default {
  id: 'politica',
  num: 5,
  name: 'Política y gobierno',
  short: 'Política',
  icon: 'scale',
  tone: 'violet',
  origin: 'original',
  added: '2026-12-01',
  description: 'Cómo se organiza y legitima el poder: ideologías, instituciones, elecciones, políticas públicas y la relación entre ciudadanía y Estado.',
  related: ['geopolitica', 'derecho', 'economia', 'filosofia'],
  subjects: [
    {
      id: 'teoria-politica',
      name: 'Teoría política e ideologías',
      level: 'Intermedio',
      hours: 26,
      description: 'Estudia las ideas que justifican o cuestionan el poder, los tipos de régimen y los fenómenos que hoy tensionan las democracias.',
      objectives: [
        'Comparar las principales ideologías políticas y sus valores centrales.',
        'Distinguir regímenes democráticos, híbridos y autoritarios.',
        'Analizar populismo, polarización y propaganda con evidencia comparada.'
      ],
      resources: [
        ['Political Ideologies: An Introduction', 'Andrew Heywood', '1992', 'Libro'],
        ['La democracia y sus críticos', 'Robert A. Dahl', '1989', 'Libro'],
        ['Cómo mueren las democracias', 'Steven Levitsky y Daniel Ziblatt', '2018', 'Libro'],
        ['Los orígenes del totalitarismo', 'Hannah Arendt', '1951', 'Libro']
      ],
      topics: [
        ['Ideologías políticas', 'Sistemas de ideas sobre cómo debería organizarse la sociedad: liberalismo, conservadurismo, socialismo, anarquismo, ecologismo y otras.', [
          ['Liberalismo', 'Ideología centrada en la libertad individual, los derechos y el gobierno limitado.'],
          ['Conservadurismo', 'Ideología que valora la tradición, el orden y el cambio gradual.'],
          ['Socialismo', 'Ideología que prioriza la igualdad y el control colectivo de la economía.']
        ]],
        ['Democracia y autoritarismo', 'Qué define a una democracia, cómo se distingue de los regímenes autoritarios y por qué algunas democracias se erosionan.', [
          ['Poliarquía', 'Término de Dahl para democracias reales con elecciones libres y libertades.'],
          ['Autoritarismo competitivo', 'Régimen con elecciones reales pero desiguales y sesgadas a favor del poder.'],
          ['Retroceso democrático', 'Debilitamiento gradual de las instituciones democráticas.']
        ]],
        ['Legitimidad política', 'Por qué la gente acepta la autoridad: las fuentes de legitimidad y las consecuencias de su pérdida.', [
          ['Legitimidad', 'Creencia de que una autoridad tiene derecho a gobernar.'],
          ['Tipos de dominación', 'Clasificación de Weber: tradicional, carismática y legal-racional.'],
          ['Contrato social', 'Idea de que el poder legítimo nace del acuerdo de los gobernados.']
        ]],
        ['Populismo y nacionalismo', 'Discursos que oponen un pueblo virtuoso a élites corruptas o que priorizan la nación como comunidad política suprema.', [
          ['Populismo', 'Ideología delgada que divide la sociedad entre pueblo puro y élite corrupta.'],
          ['Nacionalismo', 'Doctrina que sostiene que la nación debe ser la base de la organización política.'],
          ['Comunidad imaginada', 'Concepto de Benedict Anderson para describir la nación.']
        ]],
        ['Polarización', 'La creciente distancia y hostilidad entre grupos políticos, sus causas y sus efectos sobre la convivencia democrática.', [
          ['Polarización ideológica', 'Separación creciente de posiciones políticas.'],
          ['Polarización afectiva', 'Antipatía y desconfianza hacia quienes apoyan a otros partidos.'],
          ['Cámara de eco', 'Entorno informativo donde solo circulan opiniones afines.']
        ]],
        ['Propaganda y opinión pública', 'Cómo se forman las opiniones colectivas y cómo gobiernos y actores intentan moldearlas.', [
          ['Opinión pública', 'Conjunto de actitudes de la población sobre asuntos públicos.'],
          ['Encuadre', 'Selección de aspectos de un tema que orienta su interpretación.'],
          ['Desinformación', 'Información falsa difundida deliberadamente para engañar.']
        ]],
        ['Desobediencia civil', 'Violación pública, pacífica y deliberada de una ley considerada injusta para provocar un cambio.', [
          ['Desobediencia civil', 'Infracción abierta y no violenta de la ley por razones de conciencia.'],
          ['Resistencia no violenta', 'Estrategia de acción colectiva sin violencia, como la de Gandhi.'],
          ['Objeción de conciencia', 'Negativa individual a cumplir un deber legal por convicciones morales.']
        ]],
        ['Libertades civiles y derechos humanos', 'Derechos que protegen a las personas frente al poder y su reconocimiento nacional e internacional.', [
          ['Libertades civiles', 'Derechos que limitan la intervención estatal, como expresión o reunión.'],
          ['Declaración Universal de Derechos Humanos', 'Documento adoptado por la ONU en 1948.'],
          ['Estado de derecho', 'Principio por el que gobernantes y gobernados están sometidos a la ley.']
        ]]
      ]
    },
    {
      id: 'instituciones-derecho-constitucional',
      name: 'Instituciones y derecho constitucional',
      level: 'Avanzado',
      hours: 28,
      description: 'Analiza el diseño institucional del Estado: división de poderes, constitución, control judicial, organización territorial, sistemas electorales y representación.',
      objectives: [
        'Explicar la lógica de la separación de poderes y los controles mutuos.',
        'Comparar sistemas presidenciales, parlamentarios y formas territoriales del Estado.',
        'Evaluar los efectos de distintos sistemas electorales sobre la representación.'
      ],
      resources: [
        ['Del espíritu de las leyes', 'Montesquieu', '1748', 'Fuente clásica'],
        ['El Federalista', 'Alexander Hamilton, James Madison y John Jay', '1788', 'Fuente clásica'],
        ['Modelos de democracia', 'Arend Lijphart', '1999', 'Libro']
      ],
      topics: [
        ['Instituciones y separación de poderes', 'El principio que reparte el poder del Estado entre órganos distintos que se vigilan y equilibran mutuamente para prevenir la tiranía.', [
          ['Separación de poderes', 'División de funciones estatales entre órganos independientes.'],
          ['Frenos y contrapesos', 'Mecanismos por los que cada poder limita a los demás.'],
          ['Institución', 'Regla o estructura estable que organiza la conducta política.']
        ]],
        ['Derecho constitucional', 'La rama del derecho que estudia la constitución como norma suprema que organiza el Estado y garantiza derechos.', [
          ['Constitución', 'Norma fundamental que organiza el poder y reconoce derechos.'],
          ['Supremacía constitucional', 'Prevalencia de la constitución sobre cualquier otra norma.'],
          ['Poder constituyente', 'Poder originario de crear o reformar la constitución.']
        ]],
        ['Legislativo, Ejecutivo y Judicial', 'Funciones, composición y relaciones de los tres poderes clásicos del Estado.', [
          ['Poder legislativo', 'Órgano que elabora leyes y controla al gobierno.'],
          ['Poder ejecutivo', 'Órgano que dirige la administración y ejecuta las leyes.'],
          ['Poder judicial', 'Órgano que interpreta y aplica las leyes en casos concretos.']
        ]],
        ['Control de constitucionalidad', 'Mecanismos para verificar que leyes y actos del poder respeten la constitución, y quién tiene la última palabra.', [
          ['Revisión judicial', 'Facultad judicial de invalidar normas contrarias a la constitución.'],
          ['Marbury contra Madison', 'Caso de 1803 que consolidó la revisión judicial en Estados Unidos.'],
          ['Tribunal constitucional', 'Órgano especializado en el control concentrado, según el modelo de Kelsen.']
        ]],
        ['Federalismo y Estado unitario', 'Dos formas de distribuir el poder en el territorio: entre niveles de gobierno con soberanía compartida o desde un centro único.', [
          ['Federalismo', 'Reparto constitucional del poder entre gobierno central y unidades federadas.'],
          ['Estado unitario', 'Estado en que el poder soberano reside en el gobierno central.'],
          ['Subsidiariedad', 'Principio de que las decisiones se tomen en el nivel más cercano posible.']
        ]],
        ['Descentralización', 'Transferencia de competencias, recursos y autoridad del gobierno central a niveles regionales o locales.', [
          ['Descentralización política', 'Traspaso de poder decisorio a gobiernos subnacionales electos.'],
          ['Descentralización fiscal', 'Transferencia de capacidad de recaudar y gastar.'],
          ['Desconcentración', 'Delegación administrativa sin autonomía política.']
        ]],
        ['Sistemas electorales', 'Reglas que convierten votos en escaños y moldean el número de partidos, la gobernabilidad y la representación.', [
          ['Sistema mayoritario', 'Sistema en que gana el candidato con más votos en cada distrito.'],
          ['Representación proporcional', 'Reparto de escaños en proporción a los votos de cada partido.'],
          ['Ley de Duverger', 'Tendencia de los sistemas mayoritarios a generar bipartidismo.']
        ]],
        ['Representación política', 'Cómo y en qué sentido los elegidos representan a la ciudadanía, y quiénes quedan dentro o fuera.', [
          ['Mandato representativo', 'El representante actúa según su criterio, no por instrucciones.'],
          ['Representación descriptiva', 'Grado en que los representantes reflejan la composición social.'],
          ['Cuotas', 'Reservas de candidaturas o escaños para grupos infrarrepresentados.']
        ]]
      ]
    },
    {
      id: 'gobierno-politicas-publicas',
      name: 'Gobierno y políticas públicas',
      level: 'Intermedio',
      hours: 26,
      description: 'Examina cómo se gobierna en la práctica: diseño de políticas, administración, corrupción, rendición de cuentas, grupos de presión y Estado de bienestar.',
      objectives: [
        'Describir el ciclo de las políticas públicas y sus actores.',
        'Analizar causas y remedios de la corrupción y la captura del Estado.',
        'Comparar modelos de Estado de bienestar y sus resultados.'
      ],
      resources: [
        ['La lógica de la acción colectiva', 'Mancur Olson', '1965', 'Libro'],
        ['Los tres mundos del Estado del bienestar', 'Gøsta Esping-Andersen', '1990', 'Libro'],
        ['Corruption and Government', 'Susan Rose-Ackerman', '1999', 'Libro']
      ],
      topics: [
        ['Políticas públicas', 'Decisiones y acciones del gobierno para resolver problemas colectivos, desde la agenda hasta la evaluación.', [
          ['Ciclo de políticas', 'Etapas de agenda, formulación, decisión, implementación y evaluación.'],
          ['Evaluación de impacto', 'Medición de los efectos causales de una política.'],
          ['Ventana de oportunidad', 'Momento en que confluyen problema, solución y voluntad política.']
        ]],
        ['Economía política', 'Interacción entre poder político y procesos económicos: quién obtiene qué, cuándo y cómo.', [
          ['Elección pública', 'Enfoque que aplica supuestos económicos a la conducta política.'],
          ['Búsqueda de rentas', 'Uso de recursos para obtener privilegios en lugar de crear valor.'],
          ['Ciclo político-económico', 'Manipulación de la economía en función del calendario electoral.']
        ]],
        ['Corrupción y gobernanza', 'El abuso del poder público para beneficio privado y las condiciones institucionales que lo facilitan o lo frenan.', [
          ['Corrupción', 'Abuso de un cargo confiado para obtener beneficio privado.'],
          ['Captura del Estado', 'Influencia indebida de intereses privados sobre las reglas del juego.'],
          ['Buena gobernanza', 'Gobierno transparente, eficaz, responsable y respetuoso de la ley.']
        ]],
        ['Rendición de cuentas', 'Mecanismos por los que los gobernantes deben explicar sus actos y responder por ellos ante la ciudadanía y otras instituciones.', [
          ['Rendición vertical', 'Control de la ciudadanía sobre los gobernantes, sobre todo mediante elecciones.'],
          ['Rendición horizontal', 'Control entre instituciones del Estado, como tribunales o auditorías.'],
          ['Transparencia', 'Acceso público a la información sobre la gestión estatal.']
        ]],
        ['Burocracia', 'La administración profesional del Estado: sus virtudes de previsibilidad y sus riesgos de rigidez.', [
          ['Burocracia weberiana', 'Administración basada en reglas, jerarquía y mérito.'],
          ['Servicio civil', 'Cuerpo de funcionarios seleccionados por mérito.'],
          ['Nueva gestión pública', 'Corriente que importa técnicas de gestión privada al sector público.']
        ]],
        ['Grupos de interés y lobby', 'Organizaciones que intentan influir en las decisiones públicas, y cómo regular su actividad.', [
          ['Grupo de interés', 'Organización que defiende intereses compartidos ante el poder.'],
          ['Cabildeo', 'Actividad de influir directamente sobre legisladores o funcionarios.'],
          ['Puerta giratoria', 'Paso de cargos públicos a empresas del sector que regulaban, o a la inversa.']
        ]],
        ['Campañas electorales', 'Estrategias, financiamiento y comunicación con que candidatos y partidos buscan el voto.', [
          ['Financiamiento de campañas', 'Origen y regulación de los fondos electorales.'],
          ['Microsegmentación', 'Mensajes adaptados a grupos pequeños a partir de datos.'],
          ['Votante medio', 'Teorema según el cual los candidatos convergen hacia el centro.']
        ]],
        ['Estado de bienestar', 'Conjunto de políticas que protegen frente a riesgos sociales como enfermedad, desempleo o vejez.', [
          ['Estado de bienestar', 'Estado que garantiza protección social y servicios básicos.'],
          ['Desmercantilización', 'Grado en que las personas pueden vivir sin depender del mercado.'],
          ['Universalismo', 'Prestaciones para toda la población, no solo para quienes las necesitan.']
        ]]
      ]
    }
  ]
};
