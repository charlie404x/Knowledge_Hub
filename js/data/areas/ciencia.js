// Área 07 · Fuente: documento ASIGNATURAS.docx
export default {
  id: 'ciencia',
  num: 7,
  name: 'Ciencia',
  short: 'Ciencia',
  icon: 'flask-conical',
  tone: 'blue',
  origin: 'original',
  added: '2026-12-01',
  description: 'Las leyes de la vida y de la materia: genes, evolución, cerebro, inmunidad, energía, el universo y el clima del planeta.',
  related: ['medicina', 'tierra', 'tecnologia', 'matematicas'],
  subjects: [
    {
      id: 'ciencias-vida',
      name: 'Ciencias de la vida',
      level: 'Intermedio',
      hours: 34,
      description: 'Estudia los seres vivos desde la molécula al organismo: herencia, evolución, funcionamiento del cuerpo, microorganismos y biotecnología.',
      objectives: [
        'Explicar los mecanismos de la herencia y la evolución.',
        'Describir el funcionamiento integrado de sistemas fisiológicos e inmunitarios.',
        'Evaluar aplicaciones y dilemas de la biotecnología.'
      ],
      resources: [
        ['El origen de las especies', 'Charles Darwin', '1859', 'Fuente clásica'],
        ['El gen egoísta', 'Richard Dawkins', '1976', 'Libro'],
        ['El gen: una historia personal', 'Siddhartha Mukherjee', '2016', 'Libro'],
        ['Yo contengo multitudes', 'Ed Yong', '2016', 'Libro']
      ],
      topics: [
        ['Genética', 'La ciencia de la herencia: cómo se transmite la información biológica y cómo los genes se expresan en rasgos.', [
          ['Gen', 'Segmento de ADN que contiene información para un producto funcional.'],
          ['Alelo', 'Variante de un gen que ocupa el mismo lugar en el cromosoma.'],
          ['Genotipo y fenotipo', 'Constitución genética frente a rasgos observables resultantes.']
        ]],
        ['Evolución', 'El cambio de las poblaciones a lo largo de las generaciones, cuyo mecanismo central, la selección natural, explica la diversidad de la vida.', [
          ['Selección natural', 'Reproducción diferencial de los individuos según sus rasgos heredables.'],
          ['Deriva genética', 'Cambio aleatorio de frecuencias génicas, mayor en poblaciones pequeñas.'],
          ['Especiación', 'Formación de nuevas especies por aislamiento reproductivo.']
        ]],
        ['Neurociencia', 'El estudio del sistema nervioso, de la neurona al comportamiento, con técnicas que van de la electrofisiología a la neuroimagen.', [
          ['Neurona', 'Célula especializada en transmitir señales eléctricas y químicas.'],
          ['Sinapsis', 'Punto de comunicación entre neuronas.'],
          ['Neurotransmisor', 'Sustancia química que transmite señales en la sinapsis.']
        ]],
        ['Fisiología humana', 'Cómo funcionan e interactúan los sistemas del cuerpo para mantener la vida.', [
          ['Homeostasis', 'Mantenimiento de condiciones internas estables.'],
          ['Retroalimentación negativa', 'Mecanismo que corrige desviaciones respecto a un valor de referencia.'],
          ['Sistema endocrino', 'Conjunto de glándulas que regulan funciones mediante hormonas.']
        ]],
        ['Microbiología', 'El mundo de bacterias, virus, hongos y protistas: su biología, su papel ecológico y su relación con la salud.', [
          ['Procariota', 'Organismo unicelular sin núcleo definido, como las bacterias.'],
          ['Microbioma', 'Comunidad de microorganismos que habita un entorno, como el intestino.'],
          ['Resistencia antimicrobiana', 'Capacidad de microorganismos de sobrevivir a fármacos que antes los eliminaban.']
        ]],
        ['Inmunología', 'Los mecanismos con que el cuerpo reconoce y combate agentes extraños, y cómo se aprovechan en las vacunas.', [
          ['Inmunidad innata', 'Defensa rápida e inespecífica presente desde el nacimiento.'],
          ['Inmunidad adaptativa', 'Respuesta específica con memoria mediada por linfocitos.'],
          ['Anticuerpo', 'Proteína que reconoce y se une a un antígeno concreto.']
        ]],
        ['Biotecnología', 'El uso de organismos y procesos biológicos para crear productos y soluciones en medicina, agricultura e industria.', [
          ['ADN recombinante', 'ADN formado combinando secuencias de distintos orígenes.'],
          ['CRISPR-Cas9', 'Herramienta de edición genética precisa descrita en 2012.'],
          ['Organismo genéticamente modificado', 'Organismo cuyo material genético ha sido alterado artificialmente.']
        ]]
      ]
    },
    {
      id: 'ciencias-fisicas-clima',
      name: 'Ciencias físicas y del clima',
      level: 'Avanzado',
      hours: 30,
      description: 'Aborda las leyes de la materia y la energía a todas las escalas, del átomo a las galaxias, y su aplicación al sistema climático terrestre.',
      objectives: [
        'Explicar los principios básicos de la mecánica cuántica y la termodinámica.',
        'Describir la estructura y evolución del universo.',
        'Interpretar la evidencia científica sobre el cambio climático.'
      ],
      resources: [
        ['Breve historia del tiempo', 'Stephen Hawking', '1988', 'Libro'],
        ['Seis piezas fáciles', 'Richard P. Feynman', '1994', 'Libro'],
        ['Cambio climático 2021: bases físicas (AR6, Grupo de Trabajo I)', 'IPCC', '2021', 'Informe científico']
      ],
      topics: [
        ['Mecánica cuántica', 'La teoría que describe la materia y la energía a escala atómica, donde las partículas se comportan de formas contrarias a la intuición.', [
          ['Dualidad onda-partícula', 'Las entidades cuánticas muestran propiedades de onda y de partícula.'],
          ['Principio de incertidumbre', 'Límite de Heisenberg a la precisión con que se conocen posición y momento.'],
          ['Superposición', 'Estado cuántico que combina varios estados posibles a la vez.']
        ]],
        ['Termodinámica', 'Las leyes que rigen la energía, el calor y el trabajo, y por qué ciertos procesos solo ocurren en una dirección.', [
          ['Primera ley', 'La energía no se crea ni se destruye, solo se transforma.'],
          ['Entropía', 'Magnitud relacionada con el número de configuraciones posibles de un sistema.'],
          ['Segunda ley', 'La entropía de un sistema aislado tiende a aumentar.']
        ]],
        ['Astrofísica', 'La física aplicada al cosmos: estrellas, galaxias, agujeros negros y el origen y evolución del universo.', [
          ['Nucleosíntesis estelar', 'Formación de elementos químicos en el interior de las estrellas.'],
          ['Big Bang', 'Modelo según el cual el universo se expande desde un estado muy denso y caliente.'],
          ['Agujero negro', 'Región donde la gravedad impide que escape incluso la luz.']
        ]],
        ['Cambio climático', 'El calentamiento global causado principalmente por los gases de efecto invernadero de origen humano, sus impactos y las respuestas posibles.', [
          ['Efecto invernadero', 'Retención de calor por gases que absorben radiación infrarroja.'],
          ['Forzamiento radiativo', 'Cambio en el balance energético del planeta por un factor dado.'],
          ['Mitigación y adaptación', 'Reducir emisiones frente a ajustarse a los impactos.']
        ]]
      ]
    }
  ]
};
