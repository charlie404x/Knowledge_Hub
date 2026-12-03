// Área 09 · Fuente: documento ASIGNATURAS.docx
export default {
  id: 'tierra',
  num: 9,
  name: 'Ciencias de la Tierra',
  short: 'Tierra',
  icon: 'mountain',
  tone: 'sky',
  origin: 'original',
  added: '2026-12-01',
  description: 'El planeta como sistema: rocas, suelos, océanos, hielo y atmósfera, su historia profunda y los riesgos que plantea a las sociedades.',
  related: ['ciencia', 'geopolitica', 'ingenieria', 'derecho'],
  subjects: [
    {
      id: 'geologia-materiales',
      name: 'Geología y materiales terrestres',
      level: 'Intermedio',
      hours: 30,
      description: 'Estudia la composición de la Tierra y otros planetas: rocas, minerales, sedimentos y estratos, y la química que los forma y transforma.',
      objectives: [
        'Clasificar rocas según su origen y explicar el ciclo de las rocas.',
        'Leer la historia geológica en secuencias de estratos y sedimentos.',
        'Relacionar procesos geoquímicos con la formación de recursos.'
      ],
      resources: [
        ['Ciencias de la Tierra: una introducción a la geología física', 'Edward J. Tarbuck y Frederick K. Lutgens', '1984', 'Libro'],
        ['Principios de geología', 'Charles Lyell', '1830', 'Fuente clásica'],
        ['Understanding Earth', 'Frank Press y Raymond Siever', '1994', 'Libro']
      ],
      topics: [
        ['Petrología', 'El estudio del origen, composición y estructura de las rocas ígneas, sedimentarias y metamórficas.', [
          ['Roca ígnea', 'Roca formada por enfriamiento de magma o lava.'],
          ['Metamorfismo', 'Transformación de una roca por presión y temperatura sin fundirse.'],
          ['Ciclo de las rocas', 'Conjunto de procesos que transforman unos tipos de roca en otros.']
        ]],
        ['Sedimentología', 'Cómo se producen, transportan y depositan los sedimentos, y qué revelan sobre ambientes pasados.', [
          ['Sedimento', 'Partículas producidas por meteorización y erosión.'],
          ['Ambiente sedimentario', 'Lugar con condiciones particulares de depósito, como un delta.'],
          ['Diagénesis', 'Cambios que convierten sedimentos en roca sedimentaria.']
        ]],
        ['Estratigrafía', 'La lectura de las capas de roca para reconstruir el orden de los acontecimientos geológicos.', [
          ['Principio de superposición', 'En una secuencia no alterada, las capas inferiores son más antiguas.'],
          ['Discordancia', 'Superficie que representa un hiato en el registro sedimentario.'],
          ['Bioestratigrafía', 'Datación relativa de estratos mediante fósiles.']
        ]],
        ['Geoquímica', 'La distribución y el comportamiento de los elementos químicos en la Tierra y sus ciclos.', [
          ['Isótopo', 'Variante de un elemento con distinto número de neutrones.'],
          ['Datación radiométrica', 'Determinación de la edad mediante desintegración radiactiva.'],
          ['Elemento traza', 'Elemento presente en concentraciones muy bajas, útil como indicador.']
        ]],
        ['Geología marina', 'El estudio de los fondos oceánicos, su formación y los procesos que los modelan.', [
          ['Dorsal oceánica', 'Cordillera submarina donde se forma nueva corteza.'],
          ['Fosa oceánica', 'Depresión profunda asociada a zonas de subducción.'],
          ['Expansión del fondo oceánico', 'Separación de placas que genera nueva litosfera oceánica.']
        ]],
        ['Geología planetaria', 'La aplicación de la geología a otros planetas, lunas y asteroides para entender la formación del sistema solar.', [
          ['Cráter de impacto', 'Depresión producida por el choque de un cuerpo.'],
          ['Diferenciación planetaria', 'Separación de un planeta en capas por densidad.'],
          ['Criovolcanismo', 'Erupción de sustancias volátiles como agua en cuerpos helados.']
        ]]
      ]
    },
    {
      id: 'sistemas-superficiales-clima',
      name: 'Sistemas superficiales y clima',
      level: 'Intermedio',
      hours: 30,
      description: 'Analiza la superficie terrestre y su envoltura: suelos, hielo, atmósfera, costas y ciclos biogeoquímicos, así como los climas del pasado.',
      objectives: [
        'Describir la interacción entre atmósfera, hidrosfera, criosfera y suelo.',
        'Explicar cómo se reconstruyen los climas del pasado.',
        'Analizar ciclos biogeoquímicos y su alteración humana.'
      ],
      resources: [
        ['The Two-Mile Time Machine', 'Richard B. Alley', '2000', 'Libro'],
        ['Meteorology Today', 'C. Donald Ahrens', '1982', 'Libro'],
        ['The Nature and Properties of Soils', 'Nyle C. Brady y Ray R. Weil', '2016', 'Libro']
      ],
      topics: [
        ['Ciencia del suelo', 'El suelo como recurso vivo: su formación, propiedades, clasificación y conservación.', [
          ['Horizonte del suelo', 'Capa con características propias dentro del perfil del suelo.'],
          ['Edafogénesis', 'Proceso de formación del suelo.'],
          ['Materia orgánica', 'Fracción del suelo derivada de restos de seres vivos.']
        ]],
        ['Glaciología', 'El estudio del hielo terrestre: glaciares, casquetes y su papel en el clima y el nivel del mar.', [
          ['Balance de masa glaciar', 'Diferencia entre acumulación y pérdida de hielo.'],
          ['Morrena', 'Acumulación de sedimentos transportados por un glaciar.'],
          ['Testigo de hielo', 'Cilindro extraído del hielo que conserva información climática.']
        ]],
        ['Ciencias atmosféricas', 'La física y la química de la atmósfera: tiempo, clima, circulación y composición del aire.', [
          ['Troposfera', 'Capa inferior de la atmósfera donde ocurren los fenómenos meteorológicos.'],
          ['Efecto Coriolis', 'Desviación aparente de los movimientos por la rotación terrestre.'],
          ['Frente', 'Zona de contacto entre masas de aire de distinta temperatura.']
        ]],
        ['Paleoclimatología', 'La reconstrucción de los climas del pasado a partir de registros naturales.', [
          ['Proxy climático', 'Registro natural que conserva información climática indirecta.'],
          ['Ciclos de Milankovitch', 'Variaciones orbitales que influyen en las glaciaciones.'],
          ['Isótopos de oxígeno', 'Indicador de temperatura y volumen de hielo en el pasado.']
        ]],
        ['Biogeoquímica', 'Los ciclos de elementos como carbono, nitrógeno y fósforo entre seres vivos, rocas, agua y aire.', [
          ['Ciclo del carbono', 'Intercambio de carbono entre atmósfera, océanos, biosfera y litosfera.'],
          ['Sumidero de carbono', 'Reservorio que absorbe más carbono del que emite.'],
          ['Ciclo del nitrógeno', 'Transformaciones del nitrógeno mediadas en gran parte por microorganismos.']
        ]],
        ['Hidrometeorología', 'El estudio de la transferencia de agua y energía entre la superficie y la atmósfera, base de la predicción de lluvias e inundaciones.', [
          ['Ciclo hidrológico', 'Circulación continua del agua entre océanos, atmósfera y continentes.'],
          ['Evapotranspiración', 'Suma de la evaporación y la transpiración de las plantas.'],
          ['Precipitación', 'Agua que cae de la atmósfera en forma líquida o sólida.']
        ]],
        ['Geomorfología costera', 'Las formas del litoral y los procesos de olas, mareas y corrientes que las crean y transforman.', [
          ['Deriva litoral', 'Transporte de sedimentos a lo largo de la costa.'],
          ['Acantilado', 'Relieve costero abrupto modelado por la erosión marina.'],
          ['Erosión costera', 'Retroceso de la línea de costa por acción del mar.']
        ]]
      ]
    },
    {
      id: 'geologia-aplicada',
      name: 'Geología aplicada y observación de la Tierra',
      level: 'Avanzado',
      hours: 24,
      description: 'Aplica las ciencias de la Tierra a problemas humanos: evaluación de riesgos, protección ambiental y observación del planeta desde el espacio.',
      objectives: [
        'Distinguir amenaza, exposición, vulnerabilidad y riesgo.',
        'Interpretar imágenes satelitales para estudiar el territorio.',
        'Proponer medidas de gestión ambiental basadas en evidencia geológica.'
      ],
      resources: [
        ['Marco de Sendai para la Reducción del Riesgo de Desastres 2015-2030', 'Naciones Unidas', '2015', 'Documento oficial'],
        ['At Risk: Natural Hazards, People\'s Vulnerability and Disasters', 'Piers Blaikie, Terry Cannon, Ian Davis y Ben Wisner', '1994', 'Libro'],
        ['Remote Sensing and Image Interpretation', 'Thomas M. Lillesand y Ralph W. Kiefer', '1979', 'Libro']
      ],
      topics: [
        ['Riesgos naturales', 'Terremotos, volcanes, tsunamis, deslizamientos e inundaciones: por qué una misma amenaza produce desastres muy distintos según la sociedad que la recibe.', [
          ['Amenaza', 'Fenómeno natural potencialmente dañino.'],
          ['Vulnerabilidad', 'Condiciones que aumentan la susceptibilidad al daño.'],
          ['Sistema de alerta temprana', 'Conjunto de capacidades para avisar con tiempo de un peligro.']
        ]],
        ['Geología ambiental', 'La interacción entre las actividades humanas y el medio geológico: recursos, residuos, contaminación y ordenamiento del territorio.', [
          ['Acuífero', 'Formación geológica que almacena y transmite agua subterránea.'],
          ['Drenaje ácido de minas', 'Agua contaminada por oxidación de minerales sulfurados.'],
          ['Ordenamiento territorial', 'Planificación del uso del suelo según sus condiciones.']
        ]],
        ['Teledetección', 'La obtención de información sobre la Tierra sin contacto directo, mediante sensores en satélites, aviones y drones.', [
          ['Firma espectral', 'Forma característica en que una superficie refleja la radiación.'],
          ['Resolución espacial', 'Tamaño del objeto más pequeño que un sensor distingue.'],
          ['Índice de vegetación', 'Combinación de bandas, como el NDVI, que estima el vigor vegetal.']
        ]]
      ]
    }
  ]
};
