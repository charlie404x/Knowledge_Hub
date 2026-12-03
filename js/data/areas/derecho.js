// Área 13 · Contenido complementario (no forma parte del documento original)
export default {
  id: 'derecho',
  num: 13,
  name: 'Derecho y legislación',
  short: 'Derecho',
  icon: 'gavel',
  tone: 'blue',
  origin: 'complementario',
  added: '2026-12-03',
  description: 'Las normas que organizan la convivencia: derechos y obligaciones privadas, delitos y penas, trabajo, comercio, entorno digital y medio ambiente.',
  related: ['politica', 'geopolitica', 'negocios', 'tecnologia'],
  subjects: [
    {
      id: 'derecho-publico-privado',
      name: 'Fundamentos del derecho público y privado',
      level: 'Intermedio',
      hours: 34,
      description: 'Presenta las grandes ramas del ordenamiento jurídico y sus instituciones básicas, desde la persona y los contratos hasta la constitución y el orden internacional.',
      objectives: [
        'Distinguir las ramas del derecho y sus fuentes.',
        'Explicar instituciones básicas del derecho civil, penal y laboral.',
        'Relacionar el derecho constitucional e internacional con los derechos de las personas.'
      ],
      resources: [
        ['Teoría pura del derecho', 'Hans Kelsen', '1934', 'Libro'],
        ['El concepto de derecho', 'H. L. A. Hart', '1961', 'Libro'],
        ['De los delitos y de las penas', 'Cesare Beccaria', '1764', 'Fuente clásica']
      ],
      topics: [
        ['Derecho civil', 'La rama que regula las relaciones entre particulares: personas, familia, bienes, contratos, obligaciones y sucesiones.', [
          ['Capacidad jurídica', 'Aptitud de una persona para ser titular de derechos y obligaciones.'],
          ['Contrato', 'Acuerdo de voluntades que crea obligaciones exigibles.'],
          ['Responsabilidad civil', 'Obligación de reparar el daño causado a otro.']
        ]],
        ['Derecho penal', 'Las normas que definen los delitos y establecen las penas, con garantías para limitar el poder punitivo del Estado.', [
          ['Principio de legalidad', 'No hay delito ni pena sin ley previa que los establezca.'],
          ['Dolo y culpa', 'Intención de causar el resultado frente a negligencia.'],
          ['Presunción de inocencia', 'Toda persona es inocente mientras no se pruebe su culpabilidad.']
        ]],
        ['Derecho laboral', 'Las normas que regulan las relaciones entre trabajadores y empleadores y protegen a la parte más débil.', [
          ['Contrato de trabajo', 'Acuerdo por el que una persona presta servicios subordinados a cambio de salario.'],
          ['Negociación colectiva', 'Acuerdo de condiciones laborales entre sindicatos y empleadores.'],
          ['Principio protector', 'Criterio de interpretación favorable al trabajador.']
        ]],
        ['Derecho constitucional', 'Visto desde el derecho: la constitución como norma jurídica que fundamenta todo el ordenamiento y garantiza los derechos fundamentales.', [
          ['Derechos fundamentales', 'Derechos reconocidos por la constitución con protección reforzada.'],
          ['Amparo', 'Acción judicial para proteger derechos fundamentales vulnerados.'],
          ['Jerarquía normativa', 'Orden de prevalencia entre las normas de un sistema jurídico.']
        ]],
        ['Derecho internacional', 'Visto desde el derecho: fuentes, sujetos y ramas del derecho internacional público y privado.', [
          ['Derecho internacional privado', 'Normas que resuelven conflictos de leyes entre países en relaciones privadas.'],
          ['Ius cogens', 'Normas imperativas que no admiten acuerdo en contrario, como la prohibición de la tortura.'],
          ['Ratificación', 'Acto por el que un Estado consiente obligarse por un tratado.']
        ]]
      ]
    },
    {
      id: 'derecho-economico-digital',
      name: 'Derecho económico, digital y ambiental',
      level: 'Avanzado',
      hours: 30,
      description: 'Estudia las áreas jurídicas vinculadas a la empresa, la tecnología, la creatividad y la protección del entorno.',
      objectives: [
        'Identificar las formas societarias y los actos de comercio.',
        'Aplicar principios de protección de datos y propiedad intelectual.',
        'Explicar los principios del derecho ambiental.'
      ],
      resources: [
        ['Reglamento General de Protección de Datos (UE) 2016/679', 'Unión Europea', '2016', 'Norma'],
        ['El código 2.0', 'Lawrence Lessig', '1999', 'Libro'],
        ['Convenio de Berna para la Protección de las Obras Literarias y Artísticas', 'OMPI', '1886', 'Tratado']
      ],
      topics: [
        ['Derecho comercial', 'Las normas que regulan la actividad de los comerciantes, las sociedades y los actos de comercio.', [
          ['Sociedad anónima', 'Sociedad con capital dividido en acciones y responsabilidad limitada.'],
          ['Título valor', 'Documento que incorpora un derecho transmisible, como un pagaré.'],
          ['Concurso mercantil', 'Procedimiento ante la insolvencia de una empresa.']
        ]],
        ['Derecho digital', 'La regulación de internet, las plataformas, el comercio electrónico, la ciberdelincuencia y la responsabilidad en entornos digitales.', [
          ['Firma electrónica', 'Datos electrónicos que identifican al firmante y garantizan integridad.'],
          ['Responsabilidad de intermediarios', 'Régimen de responsabilidad de plataformas por contenidos de terceros.'],
          ['Ciberdelito', 'Conducta delictiva cometida mediante sistemas informáticos.']
        ]],
        ['Protección de datos', 'Los derechos de las personas sobre su información personal y las obligaciones de quienes la tratan.', [
          ['Dato personal', 'Información sobre una persona identificada o identificable.'],
          ['Consentimiento', 'Manifestación libre, informada y específica de voluntad para un tratamiento.'],
          ['Derechos ARCO', 'Acceso, rectificación, cancelación y oposición sobre los propios datos.']
        ]],
        ['Propiedad intelectual', 'La protección jurídica de las creaciones del intelecto: obras, invenciones, marcas y diseños.', [
          ['Derecho de autor', 'Protección de obras originales literarias, artísticas y científicas.'],
          ['Patente', 'Derecho exclusivo temporal sobre una invención.'],
          ['Dominio público', 'Situación de obras que pueden usarse libremente al expirar su protección.']
        ]],
        ['Derecho ambiental', 'Las normas que protegen el medio ambiente y regulan el uso de los recursos naturales.', [
          ['Principio precautorio', 'Ante riesgo grave, la falta de certeza no justifica la inacción.'],
          ['Quien contamina paga', 'El causante de la contaminación asume sus costos.'],
          ['Evaluación de impacto ambiental', 'Análisis previo de los efectos de un proyecto sobre el entorno.']
        ]]
      ]
    }
  ]
};
