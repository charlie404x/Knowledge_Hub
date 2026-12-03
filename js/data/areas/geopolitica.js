// Área 04 · Fuente: documento ASIGNATURAS.docx
export default {
  id: 'geopolitica',
  num: 4,
  name: 'Geopolítica y relaciones internacionales',
  short: 'Geopolítica',
  icon: 'globe',
  tone: 'blue',
  origin: 'original',
  added: '2026-12-01',
  description: 'Cómo la geografía, el poder y las instituciones condicionan las relaciones entre Estados: alianzas, conflictos, comercio y orden internacional.',
  related: ['politica', 'historia', 'economia', 'derecho'],
  subjects: [
    {
      id: 'fundamentos-geopolitica',
      name: 'Fundamentos de geopolítica',
      level: 'Inicial',
      hours: 24,
      description: 'Relaciona territorio, recursos y rutas con el poder de los Estados, y explica por qué ciertos lugares del mapa concentran tensiones persistentes.',
      objectives: [
        'Explicar la relación entre geografía y poder estatal.',
        'Identificar rutas y puntos estratégicos del comercio mundial.',
        'Analizar disputas territoriales y por recursos con sus actores e intereses.'
      ],
      resources: [
        ['Prisioneros de la geografía', 'Tim Marshall', '2015', 'Libro'],
        ['La venganza de la geografía', 'Robert D. Kaplan', '2012', 'Libro'],
        ['El gran tablero mundial', 'Zbigniew Brzezinski', '1997', 'Libro']
      ],
      topics: [
        ['Geografía política', 'Estudio de cómo se organiza políticamente el espacio: fronteras, territorios, capitales y la relación entre lugar y poder.', [
          ['Territorialidad', 'Control de un espacio delimitado por parte de un actor político.'],
          ['Heartland', 'Teoría de Mackinder sobre la centralidad estratégica de Eurasia.'],
          ['Escala geográfica', 'Nivel de análisis, de lo local a lo global, en que se estudia un fenómeno.']
        ]],
        ['Estados nacionales y soberanía', 'El Estado soberano como actor central del sistema internacional desde la Paz de Westfalia y los desafíos actuales a esa soberanía.', [
          ['Soberanía', 'Autoridad suprema de un Estado dentro de su territorio.'],
          ['Paz de Westfalia', 'Tratados de 1648 asociados al origen del sistema de Estados soberanos.'],
          ['Estado-nación', 'Estado cuyo territorio coincide en gran medida con una comunidad nacional.']
        ]],
        ['Poder geopolítico', 'Las fuentes del poder de un Estado: población, economía, fuerza militar, tecnología, posición geográfica y capacidad de influencia.', [
          ['Poder duro', 'Capacidad de imponerse mediante fuerza militar o presión económica.'],
          ['Poder relativo', 'Poder de un Estado medido en comparación con otros.'],
          ['Proyección de poder', 'Capacidad de desplegar fuerza lejos del propio territorio.']
        ]],
        ['Fronteras y rutas marítimas', 'Las líneas que separan Estados y los corredores oceánicos por donde circula la mayor parte del comercio mundial.', [
          ['Zona económica exclusiva', 'Franja de hasta 200 millas náuticas con derechos sobre recursos.'],
          ['Convención sobre el Derecho del Mar', 'Tratado de 1982 que regula los espacios marítimos.'],
          ['Libertad de navegación', 'Derecho de los buques a transitar aguas internacionales.']
        ]],
        ['Puntos estratégicos de paso', 'Estrechos y canales por los que pasa una gran parte del comercio y la energía mundial, como Ormuz, Malaca, Suez o Panamá.', [
          ['Cuello de botella marítimo', 'Paso estrecho cuyo bloqueo afecta al comercio global.'],
          ['Estrecho de Ormuz', 'Paso entre el golfo Pérsico y el golfo de Omán, clave para el petróleo.'],
          ['Estrecho de Malaca', 'Ruta principal entre el océano Índico y el Pacífico.']
        ]],
        ['Disputas territoriales', 'Conflictos por la soberanía de tierras, islas o aguas, sus causas históricas y las vías para gestionarlos.', [
          ['Reivindicación territorial', 'Reclamación de soberanía de un Estado sobre un espacio.'],
          ['Arbitraje internacional', 'Resolución de controversias por un tribunal acordado por las partes.'],
          ['Statu quo', 'Situación existente que una parte busca mantener y otra cambiar.']
        ]],
        ['Recursos naturales y energía', 'Petróleo, gas, minerales críticos y agua como fuentes de poder, dependencia y conflicto.', [
          ['Seguridad energética', 'Disponibilidad fiable y asequible de energía para un país.'],
          ['Minerales críticos', 'Materiales esenciales con suministro concentrado, como litio o tierras raras.'],
          ['Maldición de los recursos', 'Paradoja de países ricos en recursos con bajo desarrollo.']
        ]],
        ['Hegemonía regional', 'Estados que dominan su entorno regional y cómo esa posición condiciona la política de sus vecinos y de otras potencias.', [
          ['Hegemonía', 'Predominio de un Estado capaz de fijar reglas para otros.'],
          ['Esfera de influencia', 'Región donde una potencia ejerce influencia preponderante.'],
          ['Contrapeso', 'Alianzas o rearme para equilibrar a una potencia dominante.']
        ]]
      ]
    },
    {
      id: 'teoria-relaciones-internacionales',
      name: 'Teoría de las relaciones internacionales',
      level: 'Avanzado',
      hours: 28,
      description: 'Presenta los grandes marcos teóricos para explicar la guerra, la paz y la cooperación, y los aplica a los cambios actuales en la distribución del poder.',
      objectives: [
        'Comparar realismo y liberalismo en sus supuestos y predicciones.',
        'Explicar dinámicas como el dilema de seguridad y la disuasión.',
        'Evaluar hipótesis sobre las transiciones de poder en el siglo XXI.'
      ],
      resources: [
        ['Historia de la guerra del Peloponeso', 'Tucídides', 's. V a. C.', 'Fuente clásica'],
        ['Política entre las naciones', 'Hans J. Morgenthau', '1948', 'Libro'],
        ['Teoría de la política internacional', 'Kenneth N. Waltz', '1979', 'Libro'],
        ['Destined for War', 'Graham Allison', '2017', 'Libro']
      ],
      topics: [
        ['Realismo y liberalismo', 'Las dos tradiciones dominantes de la disciplina: una centrada en el poder y la anarquía, otra en las instituciones, el comercio y la democracia.', [
          ['Anarquía internacional', 'Ausencia de una autoridad superior a los Estados.'],
          ['Realismo estructural', 'Teoría de Waltz que explica la conducta estatal por la distribución del poder.'],
          ['Paz democrática', 'Observación de que las democracias rara vez se hacen la guerra entre sí.']
        ]],
        ['Poder blando y poder coercitivo', 'La distinción entre obtener resultados por atracción y legitimidad o por amenazas y pagos.', [
          ['Poder blando', 'Concepto de Joseph Nye: capacidad de atraer por cultura, valores y políticas.'],
          ['Coerción', 'Uso de amenazas o fuerza para obligar a otro actor.'],
          ['Poder inteligente', 'Combinación estratégica de poder blando y duro.']
        ]],
        ['Dilema de seguridad', 'Las medidas que un Estado toma para protegerse pueden hacer que otros se sientan amenazados, generando una espiral de desconfianza.', [
          ['Dilema de seguridad', 'Situación en que buscar seguridad reduce la seguridad de los demás.'],
          ['Carrera armamentista', 'Acumulación competitiva de armas entre Estados rivales.'],
          ['Medidas de confianza', 'Acuerdos de transparencia que reducen el riesgo de malentendidos.']
        ]],
        ['Trampa de Tucídides', 'Hipótesis según la cual el ascenso de una potencia frente a otra establecida eleva el riesgo de guerra, popularizada por Graham Allison.', [
          ['Transición de poder', 'Cambio en la jerarquía de poder entre una potencia emergente y otra dominante.'],
          ['Potencia revisionista', 'Estado que busca modificar las reglas o el reparto del poder.'],
          ['Gestión de rivalidades', 'Estrategias para competir sin llegar al conflicto armado.']
        ]],
        ['Disuasión nuclear', 'Cómo la amenaza de represalias devastadoras ha condicionado la estrategia de las potencias desde 1945.', [
          ['Destrucción mutua asegurada', 'Situación en que un ataque nuclear garantiza la destrucción de ambas partes.'],
          ['Capacidad de segundo golpe', 'Posibilidad de responder tras sufrir un ataque nuclear.'],
          ['No proliferación', 'Esfuerzos para impedir la expansión de armas nucleares, como el TNP de 1968.']
        ]],
        ['Alianzas militares', 'Por qué los Estados se alían, cómo funcionan las garantías de defensa mutua y qué riesgos implican.', [
          ['Defensa colectiva', 'Compromiso de considerar un ataque a un miembro como ataque a todos.'],
          ['Equilibrio de poder', 'Distribución que impide que un Estado domine a los demás.'],
          ['Riesgo de arrastre', 'Temor a verse envuelto en conflictos de un aliado.']
        ]],
        ['Cambios en el poder global', 'Del orden bipolar de la Guerra Fría al momento unipolar y la creciente multipolaridad del siglo XXI.', [
          ['Bipolaridad', 'Sistema dominado por dos superpotencias.'],
          ['Unipolaridad', 'Sistema con una sola potencia preeminente.'],
          ['Multipolaridad', 'Sistema con varios centros de poder comparables.']
        ]],
        ['Sur Global', 'Término que agrupa a países de África, Asia y América Latina con creciente peso económico y diplomático y agendas propias.', [
          ['Sur Global', 'Conjunto heterogéneo de países en desarrollo y emergentes.'],
          ['Movimiento de Países No Alineados', 'Agrupación surgida en la Guerra Fría fuera de los bloques.'],
          ['Cooperación Sur-Sur', 'Intercambio de recursos y conocimientos entre países en desarrollo.']
        ]]
      ]
    },
    {
      id: 'instituciones-orden-internacional',
      name: 'Instituciones y orden internacional',
      level: 'Intermedio',
      hours: 26,
      description: 'Analiza las organizaciones, normas e instrumentos con los que los Estados cooperan, comercian, resuelven disputas y responden a crisis humanitarias.',
      objectives: [
        'Describir funciones y límites de la ONU, la OMC y el FMI.',
        'Explicar instrumentos de política exterior como la diplomacia y las sanciones.',
        'Analizar la interdependencia económica y sus efectos sobre el conflicto.'
      ],
      resources: [
        ['Orden mundial', 'Henry Kissinger', '2014', 'Libro'],
        ['Poder e interdependencia', 'Robert O. Keohane y Joseph S. Nye', '1977', 'Libro'],
        ['Carta de las Naciones Unidas', 'Naciones Unidas', '1945', 'Documento oficial']
      ],
      topics: [
        ['ONU, OMC y FMI', 'Tres pilares del orden multilateral: seguridad y cooperación, reglas comerciales y estabilidad financiera internacional.', [
          ['Consejo de Seguridad', 'Órgano de la ONU con cinco miembros permanentes con derecho de veto.'],
          ['Organización Mundial del Comercio', 'Organismo creado en 1995 que administra las reglas del comercio.'],
          ['Fondo Monetario Internacional', 'Institución creada en 1944 para la estabilidad monetaria y el apoyo financiero.']
        ]],
        ['Diplomacia y política exterior', 'Cómo los Estados definen sus intereses externos y los persiguen mediante negociación, representación y comunicación.', [
          ['Política exterior', 'Conjunto de objetivos y acciones de un Estado hacia el exterior.'],
          ['Diplomacia bilateral', 'Relaciones directas entre dos Estados.'],
          ['Inmunidad diplomática', 'Protección legal de los agentes diplomáticos según la Convención de Viena de 1961.']
        ]],
        ['Multilateralismo', 'Coordinación de políticas entre tres o más Estados mediante reglas e instituciones comunes.', [
          ['Multilateralismo', 'Cooperación institucionalizada entre varios Estados.'],
          ['Bienes públicos globales', 'Beneficios compartidos internacionalmente, como la estabilidad climática.'],
          ['Gobernanza global', 'Conjunto de instituciones y normas que regulan asuntos transnacionales.']
        ]],
        ['Derecho internacional', 'Normas que regulan las relaciones entre Estados y otros sujetos internacionales, y los mecanismos para aplicarlas.', [
          ['Tratado', 'Acuerdo escrito entre Estados regido por el derecho internacional.'],
          ['Costumbre internacional', 'Práctica general aceptada como derecho.'],
          ['Corte Internacional de Justicia', 'Principal órgano judicial de la ONU, con sede en La Haya.']
        ]],
        ['Comercio internacional', 'Por qué comercian los países, quién gana y quién pierde, y cómo las políticas comerciales afectan a la economía mundial.', [
          ['Arancel', 'Impuesto sobre bienes importados.'],
          ['Acuerdo de libre comercio', 'Tratado que reduce o elimina barreras comerciales entre sus miembros.'],
          ['Proteccionismo', 'Políticas que limitan importaciones para proteger la producción nacional.']
        ]],
        ['Sanciones económicas', 'Restricciones comerciales y financieras usadas para presionar a gobiernos, con resultados y costos humanitarios discutidos.', [
          ['Embargo', 'Prohibición de comerciar con un país o en ciertos bienes.'],
          ['Sanciones selectivas', 'Medidas dirigidas a personas o entidades concretas.'],
          ['Efecto de concentración', 'Unión de la población en torno a su gobierno ante presiones externas.']
        ]],
        ['Interdependencia económica', 'Los vínculos económicos entre Estados pueden reducir el conflicto o convertirse en instrumentos de presión.', [
          ['Interdependencia compleja', 'Marco de Keohane y Nye con múltiples canales de conexión entre sociedades.'],
          ['Vulnerabilidad', 'Costo de ajustarse cuando se corta una relación económica.'],
          ['Coerción económica', 'Uso de la dependencia económica ajena para obtener concesiones.']
        ]],
        ['Refugiados', 'Personas que huyen de persecución o conflicto, el régimen internacional que las protege y los desafíos de su acogida.', [
          ['Refugiado', 'Persona protegida por la Convención de 1951 por temor fundado de persecución.'],
          ['No devolución', 'Prohibición de expulsar a alguien a un lugar donde corra peligro.'],
          ['ACNUR', 'Agencia de la ONU para los refugiados, creada en 1950.']
        ]]
      ]
    }
  ]
};
