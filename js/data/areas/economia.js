// Área 02 · Fuente: documento ASIGNATURAS.docx
export default {
  id: 'economia',
  num: 2,
  name: 'Economía y sistemas económicos',
  short: 'Economía',
  icon: 'trending-up',
  tone: 'blue',
  origin: 'original',
  added: '2026-12-01',
  description: 'Cómo las sociedades asignan recursos escasos: mercados, precios, dinero, crecimiento, crisis y las ideas que han intentado explicarlos.',
  related: ['politica', 'geopolitica', 'negocios', 'matematicas', 'psicologia'],
  subjects: [
    {
      id: 'fundamentos-economia',
      name: 'Fundamentos de economía y mercados',
      level: 'Inicial',
      hours: 30,
      description: 'Introduce el razonamiento económico: escasez, elección, precios y funcionamiento de los mercados, con atención a sus fallos y a la conducta real de los consumidores.',
      objectives: [
        'Usar el modelo de oferta y demanda para predecir efectos de cambios en precios y políticas.',
        'Comparar estructuras de mercado según su poder de fijación de precios.',
        'Identificar externalidades y bienes públicos como fallos de mercado.'
      ],
      resources: [
        ['Principios de economía', 'N. Gregory Mankiw', '1998', 'Libro'],
        ['La economía (proyecto CORE)', 'CORE Econ', '2017', 'Curso abierto'],
        ['Economía en una lección', 'Henry Hazlitt', '1946', 'Libro']
      ],
      topics: [
        ['Escasez', 'El problema económico fundamental: los recursos son limitados y los deseos no. De ahí surge la necesidad de elegir y renunciar.', [
          ['Escasez', 'Situación en que los recursos disponibles no alcanzan para satisfacer todos los usos deseados.'],
          ['Frontera de posibilidades de producción', 'Combinaciones máximas de bienes que una economía puede producir con sus recursos.'],
          ['Factores de producción', 'Recursos usados para producir: tierra, trabajo, capital y capacidad empresarial.']
        ]],
        ['Microeconomía y macroeconomía', 'Las dos grandes escalas del análisis económico: decisiones de hogares y empresas frente al comportamiento agregado de la economía.', [
          ['Microeconomía', 'Estudio de decisiones individuales y de la interacción en mercados concretos.'],
          ['Macroeconomía', 'Estudio de agregados como producción total, empleo, inflación y crecimiento.'],
          ['Equilibrio parcial', 'Análisis de un mercado suponiendo constantes los demás.']
        ]],
        ['Oferta y demanda', 'El modelo central de la economía de mercado: cómo compradores y vendedores determinan precios y cantidades, y qué ocurre cuando algo los altera.', [
          ['Ley de la demanda', 'Con lo demás constante, al subir el precio disminuye la cantidad demandada.'],
          ['Equilibrio de mercado', 'Precio en que la cantidad ofrecida coincide con la demandada.'],
          ['Elasticidad precio', 'Sensibilidad porcentual de la cantidad ante un cambio porcentual en el precio.']
        ]],
        ['Tasas de interés y costo de oportunidad', 'Toda elección tiene un costo en lo que se deja de hacer, y el interés es el precio de disponer de dinero hoy en lugar de mañana.', [
          ['Costo de oportunidad', 'Valor de la mejor alternativa a la que se renuncia al elegir.'],
          ['Tasa de interés real', 'Interés nominal descontada la inflación esperada.'],
          ['Valor presente', 'Valor actual de un pago futuro descontado a una tasa de interés.']
        ]],
        ['Estructuras de mercado', 'Clasificación de los mercados según el número de empresas, el tipo de producto y las barreras de entrada, del mercado competitivo al monopolio.', [
          ['Competencia perfecta', 'Muchas empresas, producto homogéneo y ninguna capacidad individual de fijar precios.'],
          ['Competencia monopolística', 'Muchas empresas con productos diferenciados y cierto poder de precio.'],
          ['Barreras de entrada', 'Obstáculos que dificultan que nuevas empresas entren en un mercado.']
        ]],
        ['Monopolios y oligopolios', 'Mercados dominados por una o pocas empresas: cómo fijan precios, por qué pueden reducir el bienestar y cómo responden las autoridades de competencia.', [
          ['Monopolio natural', 'Mercado en que una sola empresa produce a menor costo que varias, por economías de escala.'],
          ['Cártel', 'Acuerdo entre competidores para fijar precios o repartirse el mercado.'],
          ['Pérdida irrecuperable de eficiencia', 'Excedente que desaparece cuando se produce menos que en competencia.']
        ]],
        ['Comportamiento del consumidor', 'Cómo los hogares reparten su ingreso entre bienes, según preferencias, precios y restricciones presupuestarias.', [
          ['Restricción presupuestaria', 'Combinaciones de bienes que un consumidor puede pagar con su ingreso.'],
          ['Utilidad marginal decreciente', 'Cada unidad adicional de un bien aporta menos satisfacción que la anterior.'],
          ['Efecto sustitución', 'Cambio en el consumo cuando un bien se abarata respecto a otro.']
        ]],
        ['Bienes públicos y externalidades', 'Casos en que el mercado no asigna bien los recursos: beneficios o costos que recaen en terceros y bienes que nadie paga voluntariamente.', [
          ['Externalidad', 'Efecto de una actividad sobre terceros que no se refleja en el precio.'],
          ['Bien público', 'Bien no rival y no excluible, como la defensa nacional o un faro.'],
          ['Problema del polizón', 'Incentivo a beneficiarse de un bien sin contribuir a su costo.']
        ]],
        ['Poder adquisitivo', 'Lo que el dinero permite comprar realmente, y cómo se compara el nivel de vida entre épocas y países.', [
          ['Ingreso real', 'Ingreso ajustado por el nivel de precios.'],
          ['Paridad de poder adquisitivo', 'Tipo de cambio que iguala el costo de una misma cesta de bienes entre países.'],
          ['Índice de precios al consumidor', 'Medida del costo de una cesta representativa de consumo a lo largo del tiempo.']
        ]]
      ]
    },
    {
      id: 'macroeconomia-politica',
      name: 'Macroeconomía y política económica',
      level: 'Intermedio',
      hours: 28,
      description: 'Analiza el funcionamiento de la economía en su conjunto: producción, precios, empleo y ciclos, y las herramientas que gobiernos y bancos centrales usan para estabilizarla.',
      objectives: [
        'Interpretar indicadores como PIB, inflación y desempleo.',
        'Distinguir los canales de la política fiscal y de la política monetaria.',
        'Explicar las causas de las recesiones y de la desigualdad de ingresos.'
      ],
      resources: [
        ['Macroeconomía', 'Olivier Blanchard', '1997', 'Libro'],
        ['Teoría general del empleo, el interés y el dinero', 'John Maynard Keynes', '1936', 'Libro'],
        ['El capital en el siglo XXI', 'Thomas Piketty', '2013', 'Libro']
      ],
      topics: [
        ['Inflación y deflación', 'Subidas y caídas sostenidas del nivel general de precios: cómo se miden, qué las causa y por qué ambas pueden ser dañinas.', [
          ['Inflación', 'Aumento sostenido y generalizado del nivel de precios.'],
          ['Deflación', 'Caída sostenida del nivel de precios, que puede frenar el consumo y la inversión.'],
          ['Hiperinflación', 'Inflación extremadamente alta y acelerada que destruye la función del dinero.']
        ]],
        ['Política fiscal y monetaria', 'Las dos grandes palancas de la política macroeconómica: el gasto y los impuestos del Estado, y el control del dinero y los tipos de interés.', [
          ['Política fiscal', 'Uso del gasto público y los impuestos para influir en la economía.'],
          ['Política monetaria', 'Gestión de tasas de interés y oferta monetaria por el banco central.'],
          ['Multiplicador fiscal', 'Variación del PIB por cada unidad de cambio en el gasto público.']
        ]],
        ['PIB y crecimiento económico', 'Cómo se mide la producción de un país y qué factores explican que unas economías crezcan durante décadas y otras se estanquen.', [
          ['Producto interno bruto', 'Valor de mercado de los bienes y servicios finales producidos en un periodo.'],
          ['Productividad', 'Producción por unidad de insumo, motor principal del crecimiento a largo plazo.'],
          ['Modelo de Solow', 'Modelo que explica el crecimiento por capital, trabajo y progreso tecnológico.']
        ]],
        ['Recesiones y ciclos económicos', 'Las economías alternan expansiones y contracciones. Se estudian sus causas, su medición y casos como la Gran Depresión y la crisis de 2008.', [
          ['Ciclo económico', 'Fluctuaciones de la actividad alrededor de su tendencia de largo plazo.'],
          ['Recesión', 'Caída significativa y generalizada de la actividad que dura varios meses.'],
          ['Estabilizadores automáticos', 'Mecanismos fiscales que amortiguan el ciclo sin decisiones nuevas, como el seguro de desempleo.']
        ]],
        ['Economía laboral', 'El mercado de trabajo: salarios, empleo, desempleo, capital humano y las instituciones que regulan las relaciones laborales.', [
          ['Capital humano', 'Conocimientos y habilidades que aumentan la productividad de una persona.'],
          ['Tasa de desempleo', 'Porcentaje de la población activa que busca empleo y no lo encuentra.'],
          ['Salario mínimo', 'Remuneración más baja permitida legalmente por unidad de tiempo trabajado.']
        ]],
        ['Desigualdad de ingresos', 'Cómo se distribuye el ingreso dentro de un país, cómo se mide y qué factores la aumentan o reducen.', [
          ['Coeficiente de Gini', 'Medida de desigualdad entre 0, igualdad total, y 1, concentración total.'],
          ['Curva de Lorenz', 'Gráfico que muestra el porcentaje acumulado de ingreso por porcentaje de población.'],
          ['Movilidad social', 'Posibilidad de cambiar de posición económica entre generaciones o a lo largo de la vida.']
        ]],
        ['Economía informal', 'Actividades económicas que escapan a la regulación y los impuestos, muy extendidas en países en desarrollo, con efectos ambiguos sobre el bienestar.', [
          ['Sector informal', 'Producción legal no registrada ni regulada por el Estado.'],
          ['Formalización', 'Proceso de incorporar empresas y trabajadores al sistema legal y fiscal.'],
          ['Protección social', 'Sistemas que cubren riesgos como enfermedad o vejez, a menudo ausentes en la informalidad.']
        ]]
      ]
    },
    {
      id: 'economia-global-pensamiento',
      name: 'Economía global y pensamiento económico',
      level: 'Avanzado',
      hours: 30,
      description: 'Recorre la economía mundial y las grandes escuelas de pensamiento, desde Adam Smith hasta la economía del comportamiento y la teoría de juegos.',
      objectives: [
        'Comparar sistemas económicos y escuelas de pensamiento con sus supuestos.',
        'Analizar el funcionamiento del sistema monetario internacional.',
        'Aplicar la teoría de juegos a situaciones de interacción estratégica.'
      ],
      resources: [
        ['La riqueza de las naciones', 'Adam Smith', '1776', 'Libro'],
        ['Por qué fracasan los países', 'Daron Acemoglu y James A. Robinson', '2012', 'Libro'],
        ['Un pequeño empujón', 'Richard H. Thaler y Cass R. Sunstein', '2008', 'Libro']
      ],
      topics: [
        ['Economía global', 'La integración de las economías nacionales mediante comercio, inversión, finanzas y migración, con sus ganancias y sus tensiones.', [
          ['Globalización económica', 'Creciente interdependencia de economías por flujos de bienes, capital y personas.'],
          ['Cadena global de valor', 'Fragmentación de la producción de un bien entre varios países.'],
          ['Ventaja comparativa', 'Capacidad de producir un bien con menor costo de oportunidad que otro país.']
        ]],
        ['Sistemas monetarios internacionales', 'Las reglas que organizan los tipos de cambio y los pagos entre países, del patrón oro a Bretton Woods y las monedas flotantes.', [
          ['Patrón oro', 'Sistema en que el valor de las monedas se fija en una cantidad de oro.'],
          ['Bretton Woods', 'Sistema de tipos de cambio fijos vinculados al dólar acordado en 1944.'],
          ['Trilema monetario', 'Imposibilidad de tener a la vez tipo fijo, libre movilidad de capital y política monetaria propia.']
        ]],
        ['Desarrollo económico', 'Por qué algunos países son ricos y otros pobres, y qué combinación de instituciones, geografía, capital humano y políticas favorece el desarrollo.', [
          ['Instituciones inclusivas', 'Reglas que protegen derechos y permiten participar a amplias capas de la sociedad.'],
          ['Trampa de pobreza', 'Mecanismo que se autorrefuerza y mantiene la pobreza sin intervención externa.'],
          ['Índice de desarrollo humano', 'Indicador del PNUD que combina salud, educación e ingreso.']
        ]],
        ['Sistemas económicos comparados', 'Economía de mercado, planificación central y economías mixtas: cómo asignan recursos y qué enseñan sus resultados históricos.', [
          ['Economía de mercado', 'Sistema en que precios y decisiones descentralizadas asignan los recursos.'],
          ['Planificación central', 'Sistema en que una autoridad decide qué, cómo y para quién producir.'],
          ['Economía mixta', 'Combinación de mercado y Estado en la asignación de recursos.']
        ]],
        ['Economía clásica y keynesiana', 'Dos visiones sobre si los mercados se autorregulan: la confianza clásica en el ajuste de precios frente al énfasis keynesiano en la demanda agregada.', [
          ['Ley de Say', 'Idea clásica de que la oferta crea su propia demanda.'],
          ['Demanda agregada', 'Gasto total en bienes y servicios de una economía.'],
          ['Rigidez de precios', 'Lentitud de salarios y precios para ajustarse, central en el análisis keynesiano.']
        ]],
        ['Economía del comportamiento', 'Integra hallazgos de la psicología en el análisis económico para explicar desviaciones sistemáticas del modelo de agente racional.', [
          ['Aversión a la pérdida', 'Las pérdidas pesan psicológicamente más que ganancias de igual tamaño.'],
          ['Arquitectura de la elección', 'Diseño del contexto en que se presentan las opciones.'],
          ['Contabilidad mental', 'Tratar el dinero de forma distinta según su origen o destino.']
        ]],
        ['Teoría de juegos', 'Herramienta matemática para analizar decisiones cuando el resultado de cada participante depende de lo que hagan los demás.', [
          ['Equilibrio de Nash', 'Situación en que nadie mejora cambiando su estrategia si los demás mantienen la suya.'],
          ['Dilema del prisionero', 'Juego en que la búsqueda individual del beneficio lleva a un resultado peor para todos.'],
          ['Juego repetido', 'Interacción que se repite y permite estrategias de cooperación y castigo.']
        ]]
      ]
    }
  ]
};
