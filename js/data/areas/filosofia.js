// Área 11 · Contenido complementario (no forma parte del documento original)
export default {
  id: 'filosofia',
  num: 11,
  name: 'Filosofía y pensamiento crítico',
  short: 'Filosofía',
  icon: 'lightbulb',
  tone: 'violet',
  origin: 'complementario',
  added: '2026-12-03',
  description: 'Las grandes preguntas sobre la realidad, el conocimiento y la vida buena, y las herramientas para razonar con rigor y evaluar argumentos.',
  related: ['psicologia', 'politica', 'ciencia', 'educacion'],
  subjects: [
    {
      id: 'historia-filosofia',
      name: 'Historia de la filosofía',
      level: 'Intermedio',
      hours: 32,
      description: 'Recorre las principales tradiciones filosóficas occidentales, de los presocráticos al existencialismo, a través de sus problemas y autores clave.',
      objectives: [
        'Situar las principales escuelas y autores en su contexto histórico.',
        'Explicar los problemas centrales que abordó cada tradición.',
        'Relacionar ideas filosóficas clásicas con debates actuales.'
      ],
      resources: [
        ['Historia de la filosofía occidental', 'Bertrand Russell', '1945', 'Libro'],
        ['Meditaciones', 'Marco Aurelio', 's. II', 'Fuente clásica'],
        ['El existencialismo es un humanismo', 'Jean-Paul Sartre', '1946', 'Fuente clásica']
      ],
      topics: [
        ['Filosofía antigua', 'De los presocráticos a Platón y Aristóteles: el nacimiento del pensamiento racional sobre la naturaleza, el conocimiento y la ciudad.', [
          ['Arjé', 'Principio originario de todas las cosas buscado por los presocráticos.'],
          ['Teoría de las ideas', 'Doctrina platónica de formas eternas e inmutables.'],
          ['Mayéutica', 'Método socrático de hacer surgir el conocimiento mediante preguntas.']
        ]],
        ['Filosofía moderna', 'De Descartes a Kant: el giro hacia el sujeto, el debate entre racionalismo y empirismo y la crítica de la razón.', [
          ['Cogito', 'Fórmula cartesiana «pienso, luego existo».'],
          ['Empirismo', 'Corriente que sitúa el origen del conocimiento en la experiencia.'],
          ['Giro copernicano', 'Propuesta kantiana de que el sujeto estructura la experiencia.']
        ]],
        ['Existencialismo', 'Corriente del siglo XX centrada en la existencia concreta, la libertad, la angustia y la responsabilidad de dar sentido a la vida.', [
          ['La existencia precede a la esencia', 'Tesis de Sartre: el ser humano se define por sus actos.'],
          ['Angustia', 'Experiencia de la libertad y la responsabilidad radicales.'],
          ['Absurdo', 'Choque entre la búsqueda de sentido y un mundo indiferente, según Camus.']
        ]],
        ['Estoicismo', 'Escuela helenística que enseña a distinguir lo que depende de nosotros, vivir según la razón y cultivar la serenidad.', [
          ['Dicotomía del control', 'Distinguir lo que depende de uno de lo que no.'],
          ['Virtud', 'Único bien verdadero para los estoicos: sabiduría, justicia, coraje y templanza.'],
          ['Apatheia', 'Estado de libertad frente a pasiones perturbadoras.']
        ]],
        ['Metafísica', 'La investigación sobre la naturaleza última de la realidad: ser, identidad, causalidad, tiempo y mente.', [
          ['Ontología', 'Estudio de qué existe y de las categorías del ser.'],
          ['Problema mente-cuerpo', 'Pregunta por la relación entre lo mental y lo físico.'],
          ['Libre albedrío', 'Capacidad de elegir que algunos consideran incompatible con el determinismo.']
        ]]
      ]
    },
    {
      id: 'etica-logica-ciencia',
      name: 'Ética, lógica y pensamiento crítico',
      level: 'Intermedio',
      hours: 30,
      description: 'Desarrolla las herramientas del razonamiento riguroso y la reflexión moral: lógica, teoría del conocimiento, filosofía de la ciencia y ética.',
      objectives: [
        'Evaluar la validez de argumentos e identificar falacias.',
        'Comparar teorías éticas y aplicarlas a dilemas concretos.',
        'Explicar cómo se justifica el conocimiento científico.'
      ],
      resources: [
        ['Ética a Nicómaco', 'Aristóteles', 's. IV a. C.', 'Fuente clásica'],
        ['Introducción a la lógica', 'Irving M. Copi', '1953', 'Libro'],
        ['La estructura de las revoluciones científicas', 'Thomas S. Kuhn', '1962', 'Libro']
      ],
      topics: [
        ['Ética', 'La reflexión sistemática sobre lo que está bien y mal, lo justo y la vida buena, y las teorías que lo fundamentan.', [
          ['Utilitarismo', 'Teoría que juzga las acciones por sus consecuencias para el bienestar general.'],
          ['Deontología', 'Teoría que juzga las acciones por su conformidad con deberes, como en Kant.'],
          ['Ética de la virtud', 'Enfoque aristotélico centrado en el carácter.']
        ]],
        ['Epistemología', 'La teoría del conocimiento: qué es saber, cómo se justifica una creencia y cuáles son los límites del conocimiento.', [
          ['Creencia verdadera justificada', 'Definición clásica del conocimiento.'],
          ['Problema de Gettier', 'Casos de creencias justificadas y verdaderas que no parecen conocimiento.'],
          ['Escepticismo', 'Postura que duda de la posibilidad de conocer con certeza.']
        ]],
        ['Lógica formal', 'El estudio de la forma válida de los razonamientos, independientemente de su contenido.', [
          ['Validez', 'Propiedad de un argumento cuya conclusión se sigue necesariamente de las premisas.'],
          ['Modus ponens', 'Regla: si P implica Q y se da P, entonces Q.'],
          ['Lógica proposicional', 'Sistema que estudia conectivas entre proposiciones.']
        ]],
        ['Filosofía de la ciencia', 'Qué distingue a la ciencia de otras formas de conocimiento y cómo cambian las teorías científicas.', [
          ['Falsacionismo', 'Criterio de Popper: una teoría científica debe poder ser refutada.'],
          ['Paradigma', 'Marco compartido de teorías y prácticas, según Kuhn.'],
          ['Problema de la inducción', 'Dificultad para justificar generalizaciones a partir de casos.']
        ]],
        ['Pensamiento crítico', 'La capacidad de analizar información, evaluar argumentos y evidencias y llegar a conclusiones razonadas.', [
          ['Falacia', 'Razonamiento defectuoso que parece válido.'],
          ['Carga de la prueba', 'Obligación de justificar una afirmación por parte de quien la hace.'],
          ['Navaja de Ockham', 'Preferir la explicación con menos supuestos innecesarios.']
        ]]
      ]
    }
  ]
};
