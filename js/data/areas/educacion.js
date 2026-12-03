// Área 17 · Contenido complementario (no forma parte del documento original)
export default {
  id: 'educacion',
  num: 17,
  name: 'Educación y aprendizaje',
  short: 'Educación',
  icon: 'graduation-cap',
  tone: 'blue',
  origin: 'complementario',
  added: '2026-12-03',
  description: 'Cómo aprendemos y cómo enseñar mejor: teorías pedagógicas, cerebro y aprendizaje, evaluación, tecnología e inclusión.',
  related: ['psicologia', 'filosofia', 'lengua', 'medicina'],
  subjects: [
    {
      id: 'pedagogia-didactica',
      name: 'Pedagogía y didáctica',
      level: 'Intermedio',
      hours: 30,
      description: 'Estudia las teorías de la educación y su traducción en métodos de enseñanza, evaluación y atención a la diversidad.',
      objectives: [
        'Comparar corrientes pedagógicas y sus supuestos sobre el aprendizaje.',
        'Diseñar secuencias didácticas coherentes con objetivos y evaluación.',
        'Aplicar principios de educación inclusiva.'
      ],
      resources: [
        ['Pedagogía del oprimido', 'Paulo Freire', '1968', 'Libro'],
        ['Democracia y educación', 'John Dewey', '1916', 'Libro'],
        ['Visible Learning', 'John Hattie', '2008', 'Libro']
      ],
      topics: [
        ['Pedagogía', 'La disciplina que estudia la educación como fenómeno social y propone fines, principios y modelos educativos.', [
          ['Escuela nueva', 'Movimiento que situó al estudiante y su actividad en el centro.'],
          ['Pedagogía crítica', 'Corriente que vincula educación, poder y emancipación, como en Freire.'],
          ['Currículo', 'Selección organizada de contenidos, objetivos y experiencias de aprendizaje.']
        ]],
        ['Didáctica', 'El estudio de los procesos de enseñanza y aprendizaje y de los métodos para hacerlos eficaces.', [
          ['Secuencia didáctica', 'Serie ordenada de actividades para lograr un aprendizaje.'],
          ['Transposición didáctica', 'Transformación del saber académico en saber enseñable.'],
          ['Alineamiento constructivo', 'Coherencia entre objetivos, actividades y evaluación.']
        ]],
        ['Metodologías de enseñanza', 'Enfoques para organizar la enseñanza: exposición, aprendizaje basado en proyectos, aula invertida, aprendizaje cooperativo y otros.', [
          ['Aprendizaje basado en proyectos', 'Aprender resolviendo un proyecto complejo y auténtico.'],
          ['Aula invertida', 'Estudio previo en casa y práctica guiada en clase.'],
          ['Aprendizaje cooperativo', 'Trabajo en grupos con interdependencia positiva.']
        ]],
        ['Evaluación educativa', 'Cómo obtener evidencias del aprendizaje para valorarlo y mejorarlo.', [
          ['Evaluación formativa', 'Evaluación durante el proceso para retroalimentar.'],
          ['Evaluación sumativa', 'Evaluación final que certifica el nivel alcanzado.'],
          ['Rúbrica', 'Instrumento con criterios y niveles de desempeño.']
        ]],
        ['Educación inclusiva', 'Un enfoque que busca garantizar el aprendizaje y la participación de todas las personas, eliminando barreras.', [
          ['Diseño universal para el aprendizaje', 'Marco que ofrece múltiples formas de representación, expresión y compromiso.'],
          ['Barreras para el aprendizaje', 'Obstáculos del entorno que limitan la participación.'],
          ['Ajustes razonables', 'Adaptaciones necesarias para garantizar la igualdad de condiciones.']
        ]]
      ]
    },
    {
      id: 'aprendizaje-mente',
      name: 'Aprendizaje, mente y tecnología',
      level: 'Inicial',
      hours: 26,
      description: 'Examina lo que la psicología y la neurociencia dicen sobre cómo aprendemos, y cómo usar ese conocimiento al estudiar y al enseñar con tecnología.',
      objectives: [
        'Explicar los principios del aprendizaje significativo y su base cognitiva.',
        'Aplicar técnicas de estudio con respaldo empírico.',
        'Evaluar herramientas de educación digital con criterios pedagógicos.'
      ],
      resources: [
        ['Make It Stick: The Science of Successful Learning', 'Peter C. Brown, Henry L. Roediger III y Mark A. McDaniel', '2014', 'Libro'],
        ['Psicología educativa: un punto de vista cognoscitivo', 'David P. Ausubel', '1968', 'Libro'],
        ['Neuroeducación: solo se puede aprender aquello que se ama', 'Francisco Mora', '2013', 'Libro']
      ],
      topics: [
        ['Neuroeducación', 'El diálogo entre neurociencia, psicología y educación para fundamentar mejor la enseñanza.', [
          ['Neuromito', 'Creencia errónea sobre el cerebro aplicada a la educación, como los estilos de aprendizaje.'],
          ['Consolidación', 'Estabilización de la memoria, favorecida por el sueño.'],
          ['Carga cognitiva', 'Demanda que una tarea impone a la memoria de trabajo.']
        ]],
        ['Psicología educativa', 'El estudio de cómo aprenden las personas en contextos educativos y de los factores que influyen en ello.', [
          ['Zona de desarrollo próximo', 'Distancia entre lo que se logra solo y con ayuda, según Vygotsky.'],
          ['Andamiaje', 'Apoyo temporal que se retira a medida que se gana autonomía.'],
          ['Etapas de Piaget', 'Fases del desarrollo cognitivo propuestas por Jean Piaget.']
        ]],
        ['Aprendizaje significativo', 'Teoría de Ausubel según la cual aprendemos de verdad cuando relacionamos lo nuevo con lo que ya sabemos.', [
          ['Conocimiento previo', 'Lo que el estudiante ya sabe, factor clave del aprendizaje.'],
          ['Organizador previo', 'Material introductorio que tiende un puente hacia lo nuevo.'],
          ['Aprendizaje memorístico', 'Retención literal sin conexión con conocimientos previos.']
        ]],
        ['Técnicas de estudio', 'Estrategias con respaldo empírico para aprender más y mejor, como la práctica de recuperación y la práctica espaciada.', [
          ['Práctica de recuperación', 'Recordar activamente lo aprendido, por ejemplo con autoevaluaciones.'],
          ['Práctica espaciada', 'Distribuir el estudio en sesiones separadas en el tiempo.'],
          ['Práctica intercalada', 'Alternar tipos de problemas en lugar de practicarlos en bloque.']
        ]],
        ['Educación digital', 'El uso de tecnologías digitales para enseñar y aprender, y las competencias necesarias para hacerlo de forma crítica.', [
          ['Aprendizaje en línea', 'Formación mediada por internet, sincrónica o asincrónica.'],
          ['Competencia digital', 'Uso seguro, crítico y creativo de las tecnologías.'],
          ['Analítica del aprendizaje', 'Uso de datos de los estudiantes para mejorar la enseñanza.']
        ]]
      ]
    }
  ]
};
