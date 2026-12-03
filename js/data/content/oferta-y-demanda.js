export default {
  updated: '2026-12-03',
  intro: '¿Por qué sube el precio de los pasajes en vacaciones, por qué baja el de un teléfono un año después de su lanzamiento o por qué un control de alquileres puede reducir la oferta de viviendas? El modelo de oferta y demanda es la herramienta más usada de la economía para responder a estas preguntas. Describe cómo las decisiones descentralizadas de compradores y vendedores determinan precios y cantidades, y permite anticipar qué ocurre cuando algo cambia.',
  explanation: [
    { h: 'La demanda', p: [
      'La curva de demanda relaciona el precio de un bien con la cantidad que los compradores desean adquirir, manteniendo todo lo demás constante. Su pendiente negativa expresa la ley de la demanda: si el precio sube, la cantidad demandada baja, porque algunos compradores sustituyen el bien por otros y porque el mismo ingreso alcanza para menos.',
      'Otros factores desplazan la curva completa: el ingreso de los consumidores, los precios de bienes sustitutos (té y café) y complementarios (impresoras y tinta), las preferencias, las expectativas y el número de compradores. Distinguir entre moverse a lo largo de la curva (cambia el precio) y desplazar la curva (cambia otro factor) es la clave para razonar bien.'
    ]},
    { h: 'La oferta', p: [
      'La curva de oferta relaciona el precio con la cantidad que los productores desean vender. Suele tener pendiente positiva: a precios más altos resulta rentable producir más, incluso con costos crecientes. Se desplaza cuando cambian el costo de los insumos, la tecnología, las expectativas, los impuestos o el número de vendedores.'
    ]},
    { h: 'El equilibrio', p: [
      'El equilibrio es el precio al que la cantidad demandada coincide con la ofrecida. Si el precio está por encima, hay excedente y los vendedores tienden a bajarlo; si está por debajo, hay escasez y los compradores compiten elevándolo. Alfred Marshall, que sistematizó el modelo en 1890, comparó oferta y demanda con las dos hojas de una tijera: es inútil preguntar cuál de ellas corta el papel.',
      'Ejemplo numérico: si la demanda es Qd = 100 − 2P y la oferta Qs = 20 + 2P, igualando ambas se obtiene P = 20 y Q = 60. Si el Estado fija un precio máximo de 15, la cantidad demandada sube a 70 y la ofrecida baja a 50: aparece una escasez de 20 unidades.'
    ]},
    { h: 'Elasticidad', p: [
      'La elasticidad precio mide cuánto responde la cantidad, en porcentaje, ante un cambio porcentual del precio. La demanda de bienes sin sustitutos cercanos, como la gasolina a corto plazo o ciertos medicamentos, es inelástica; la de bienes con muchos sustitutos, como una marca concreta de refresco, es elástica. La elasticidad decide quién soporta un impuesto: recae sobre todo en el lado del mercado que menos puede reaccionar.'
    ]}
  ],
  concepts: [
    ['Ley de la demanda', 'Con lo demás constante, un precio mayor reduce la cantidad demandada.'],
    ['Desplazamiento de la curva', 'Cambio de toda la curva por un factor distinto del precio del propio bien.'],
    ['Equilibrio', 'Precio y cantidad en que coinciden los planes de compradores y vendedores.'],
    ['Excedente del consumidor', 'Diferencia entre lo que el comprador estaría dispuesto a pagar y lo que paga.'],
    ['Elasticidad precio', 'Variación porcentual de la cantidad dividida por la variación porcentual del precio.'],
    ['Precio máximo', 'Tope legal al precio; si queda por debajo del equilibrio genera escasez.'],
    ['Incidencia fiscal', 'Reparto real de la carga de un impuesto entre compradores y vendedores.']
  ],
  examples: [
    { t: 'Una helada en Brasil', p: 'Una helada destruye parte de la cosecha de café: la oferta se desplaza a la izquierda, el precio sube y la cantidad consumida baja. Los consumidores de té pueden ver también subir su precio, porque parte de la demanda se desplaza hacia el sustituto.' },
    { t: 'Teléfonos tras el lanzamiento', p: 'Con el tiempo bajan los costos de producción y aparecen modelos nuevos que restan atractivo al anterior: la oferta se desplaza a la derecha y la demanda a la izquierda, y ambos efectos empujan el precio hacia abajo.' },
    { t: 'Entradas de concierto', p: 'Cuando el precio oficial está muy por debajo del que equilibra el mercado, aparece la reventa: la escasez generada por un precio bajo se resuelve en un mercado secundario a precios mucho mayores.' }
  ],
  cases: [
    { t: 'Las filas de gasolina en Estados Unidos', p: 'Entre 1971 y 1981 Estados Unidos mantuvo controles de precios sobre el petróleo y la gasolina. Cuando los shocks de oferta de 1973 y 1979 elevaron el precio internacional, el precio controlado quedó por debajo del equilibrio y se formaron largas filas en las estaciones. El costo real para el consumidor incluía el tiempo perdido esperando.' },
    { t: 'Control de alquileres en San Francisco', p: 'Un estudio de Diamond, McQuade y Qian publicado en 2019 analizó la ampliación del control de alquileres de 1994. Los inquilinos protegidos se beneficiaron de mayor estabilidad, pero los propietarios afectados redujeron en un 15 % la oferta de viviendas en alquiler, convirtiéndolas en condominios o renovándolas, lo que tendió a encarecer el resto del mercado.' },
    { t: 'El debate del salario mínimo', p: 'El modelo básico predice que un precio mínimo por encima del equilibrio reduce el empleo. En 1994, David Card y Alan Krueger compararon restaurantes de comida rápida de Nueva Jersey, que subió su salario mínimo, y de Pensilvania, que no lo hizo, y no encontraron caídas de empleo. El estudio abrió un largo debate y mostró la importancia del poder de mercado de los empleadores, ausente en el modelo competitivo simple.' }
  ],
  applications: [
    'Fijación de precios dinámicos en aerolíneas, hoteles y plataformas de transporte.',
    'Evaluación de impuestos y subsidios según la elasticidad de cada mercado.',
    'Predicción de efectos de sequías, guerras o pandemias sobre precios de alimentos y energía.',
    'Diseño de políticas de vivienda, salario mínimo y control de precios.',
    'Planificación de producción e inventarios en empresas.'
  ],
  debate: [
    { t: 'Supuestos exigentes', p: 'El modelo competitivo supone muchos compradores y vendedores, información suficiente y productos comparables. Cuando hay poder de mercado, externalidades o asimetrías de información, sus predicciones deben matizarse.' },
    { t: 'Eficiencia frente a equidad', p: 'El equilibrio de mercado puede ser eficiente sin ser justo. Muchas políticas, como los subsidios a la vivienda, aceptan cierta pérdida de eficiencia a cambio de objetivos distributivos; el debate es cómo lograrlos con menor costo.' },
    { t: 'Conducta real', p: 'La economía del comportamiento muestra que los compradores reaccionan a precios de referencia, a la percepción de justicia y al encuadre, lo que explica, por ejemplo, la resistencia social a subir precios tras un desastre.' }
  ],
  summary: [
    'La demanda tiene pendiente negativa y la oferta, por lo general, positiva.',
    'El equilibrio surge donde coinciden ambas; los desvíos generan excedentes o escasez.',
    'Hay que distinguir movimientos a lo largo de la curva de desplazamientos de la curva.',
    'La elasticidad determina la magnitud de las respuestas y la incidencia de los impuestos.',
    'Los controles de precios tienen efectos previsibles, pero su evaluación exige considerar poder de mercado y objetivos distributivos.'
  ],
  questions: [
    { q: 'Si sube el precio del café, ¿qué ocurre con la demanda de té, un sustituto?', options: ['Se desplaza a la derecha', 'Se desplaza a la izquierda', 'No cambia', 'Se vuelve perfectamente inelástica'], answer: 0, why: 'Parte de los consumidores sustituye café por té, aumentando su demanda a cada precio.' },
    { q: 'Con Qd = 100 − 2P y Qs = 20 + 2P, ¿cuál es el precio de equilibrio?', options: ['15', '20', '30', '40'], answer: 1, why: '100 − 2P = 20 + 2P implica 4P = 80, es decir, P = 20.' },
    { q: 'Un precio máximo fijado por debajo del equilibrio provoca…', options: ['Excedente', 'Escasez', 'Equilibrio estable', 'Más producción'], answer: 1, why: 'La cantidad demandada supera a la ofrecida al precio controlado.' },
    { q: '¿Sobre quién recae principalmente un impuesto?', options: ['Siempre sobre el vendedor', 'Siempre sobre el comprador', 'Sobre el lado menos elástico del mercado', 'Se reparte siempre a partes iguales'], answer: 2, why: 'Quien tiene menos alternativas no puede evitar la carga del impuesto.' }
  ],
  bibliography: [
    ['Principios de economía', 'Alfred Marshall', '1890', 'Obra que sistematizó el análisis de oferta y demanda.'],
    ['Principios de economía', 'N. Gregory Mankiw', '1998', 'Manual introductorio de referencia, capítulos 4 a 6.'],
    ['La economía (proyecto CORE)', 'CORE Econ', '2017', 'Curso abierto con datos y casos reales.'],
    ['Minimum Wages and Employment', 'David Card y Alan B. Krueger', '1994', 'American Economic Review, 84(4). Caso Nueva Jersey y Pensilvania.']
  ]
};
