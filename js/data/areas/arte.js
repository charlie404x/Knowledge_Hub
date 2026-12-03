// Área 16 · Contenido complementario (no forma parte del documento original)
export default {
  id: 'arte',
  num: 16,
  name: 'Arte, diseño y creatividad',
  short: 'Arte y diseño',
  icon: 'palette',
  tone: 'violet',
  origin: 'complementario',
  added: '2026-12-03',
  description: 'Cómo crean y comunican las imágenes, los espacios, los sonidos y los objetos, desde la historia del arte hasta el diseño de interfaces.',
  related: ['lengua', 'historia', 'tecnologia', 'ingenieria'],
  subjects: [
    {
      id: 'arte-artes-visuales',
      name: 'Arte y lenguajes audiovisuales',
      level: 'Inicial',
      hours: 30,
      description: 'Recorre la historia del arte y los lenguajes de la imagen, el espacio y el sonido, con herramientas para analizarlos.',
      objectives: [
        'Reconocer los grandes estilos y periodos de la historia del arte.',
        'Analizar obras visuales, arquitectónicas, cinematográficas y musicales.',
        'Relacionar la creación artística con su contexto social y técnico.'
      ],
      resources: [
        ['La historia del arte', 'Ernst H. Gombrich', '1950', 'Libro'],
        ['Modos de ver', 'John Berger', '1972', 'Libro'],
        ['El cine según Hitchcock', 'François Truffaut', '1966', 'Libro']
      ],
      topics: [
        ['Historia del arte', 'La evolución de las artes visuales a través de periodos, estilos y obras fundamentales.', [
          ['Renacimiento', 'Movimiento de los siglos XV y XVI que recuperó modelos clásicos.'],
          ['Perspectiva lineal', 'Técnica para representar profundidad con un punto de fuga.'],
          ['Vanguardias artísticas', 'Movimientos rupturistas de principios del siglo XX.']
        ]],
        ['Fotografía', 'La técnica y el arte de crear imágenes con luz, y su papel como documento y expresión.', [
          ['Exposición', 'Cantidad de luz que recibe el sensor, según diafragma, velocidad e ISO.'],
          ['Profundidad de campo', 'Zona de la imagen que aparece nítida.'],
          ['Composición', 'Organización de los elementos dentro del encuadre.']
        ]],
        ['Arquitectura', 'El arte y la técnica de proyectar espacios habitables que responden a necesidades funcionales, estéticas y sociales.', [
          ['Firmitas, utilitas, venustas', 'Solidez, utilidad y belleza, según Vitruvio.'],
          ['Movimiento moderno', 'Arquitectura del siglo XX basada en la función y los nuevos materiales.'],
          ['Arquitectura bioclimática', 'Diseño que aprovecha el clima para el confort.']
        ]],
        ['Cine', 'El lenguaje audiovisual del cine: encuadre, montaje, sonido y narrativa, y su historia como arte e industria.', [
          ['Plano', 'Unidad de imagen continua entre dos cortes.'],
          ['Montaje', 'Selección y orden de los planos para construir sentido.'],
          ['Efecto Kuleshov', 'El significado de un plano cambia según el plano que lo acompaña.']
        ]],
        ['Música', 'La organización del sonido en el tiempo: elementos, formas y su dimensión cultural.', [
          ['Ritmo', 'Organización de la duración de los sonidos en el tiempo.'],
          ['Armonía', 'Combinación simultánea de sonidos y su encadenamiento.'],
          ['Timbre', 'Cualidad que distingue sonidos de igual altura e intensidad.']
        ]]
      ]
    },
    {
      id: 'diseno-comunicacion',
      name: 'Diseño y comunicación visual',
      level: 'Intermedio',
      hours: 30,
      description: 'Estudia el diseño como disciplina que resuelve problemas de comunicación y uso, en medios impresos, digitales, objetos y animación.',
      objectives: [
        'Aplicar principios de composición, tipografía y color.',
        'Diseñar interfaces centradas en las personas usuarias.',
        'Desarrollar conceptos de producto y piezas animadas.'
      ],
      resources: [
        ['Sistemas de retículas', 'Josef Müller-Brockmann', '1981', 'Libro'],
        ['No me hagas pensar', 'Steve Krug', '2000', 'Libro'],
        ['The Illusion of Life: Disney Animation', 'Frank Thomas y Ollie Johnston', '1981', 'Libro']
      ],
      topics: [
        ['Diseño gráfico', 'La creación de soluciones visuales que comunican mensajes mediante tipografía, imagen, color y composición.', [
          ['Jerarquía visual', 'Orden de importancia percibido entre los elementos.'],
          ['Retícula', 'Estructura de columnas y márgenes que organiza el diseño.'],
          ['Tipografía', 'Arte de elegir y disponer letras para la lectura.']
        ]],
        ['Diseño UX/UI', 'El diseño de la experiencia y la interfaz de productos digitales a partir de la investigación con usuarios.', [
          ['Investigación de usuarios', 'Métodos para comprender necesidades y conductas.'],
          ['Arquitectura de la información', 'Organización y etiquetado del contenido.'],
          ['Prueba de usabilidad', 'Observación de usuarios reales realizando tareas.']
        ]],
        ['Diseño industrial', 'El diseño de productos fabricados en serie que equilibran función, forma, ergonomía y producción.', [
          ['La forma sigue a la función', 'Principio asociado a Louis Sullivan.'],
          ['Prototipo', 'Modelo preliminar para probar un concepto.'],
          ['Diseño para la fabricación', 'Diseñar considerando cómo se producirá el objeto.']
        ]],
        ['Animación digital', 'La creación de imágenes en movimiento por medios digitales, en 2D y 3D.', [
          ['Fotograma clave', 'Imagen que define un momento importante de un movimiento.'],
          ['Doce principios de la animación', 'Fundamentos descritos por animadores de Disney.'],
          ['Rigging', 'Creación de un esqueleto controlable para animar un modelo.']
        ]],
        ['Comunicación visual', 'Cómo las imágenes y los signos transmiten información e ideas, y cómo los interpretamos.', [
          ['Semiótica', 'Estudio de los signos y la producción de significado.'],
          ['Leyes de la Gestalt', 'Principios de organización perceptiva como proximidad y semejanza.'],
          ['Psicología del color', 'Estudio de los efectos perceptivos y culturales del color.']
        ]]
      ]
    }
  ]
};
