// Área 01 · Fuente: documento ASIGNATURAS.docx
// Formato de tema: [nombre, resumen, [[concepto, definición], ...]]
export default {
  id: 'psicologia',
  num: 1,
  name: 'Psicología y comportamiento humano',
  short: 'Psicología',
  icon: 'brain',
  tone: 'violet',
  origin: 'original',
  added: '2026-12-01',
  description: 'Cómo percibimos, recordamos, sentimos y decidimos, y cómo los demás moldean lo que pensamos y hacemos. De la neurona al grupo social.',
  related: ['educacion', 'filosofia', 'economia', 'medicina'],
  subjects: [
    {
      id: 'psicologia-cognitiva',
      name: 'Psicología cognitiva y percepción',
      level: 'Intermedio',
      hours: 24,
      description: 'Estudia los procesos mentales que transforman la información del entorno en conocimiento: atención, memoria, percepción, emoción y la base cerebral que los hace posibles y modificables.',
      objectives: [
        'Distinguir entre procesamiento consciente y automático y reconocer cuándo domina cada uno.',
        'Explicar cómo la plasticidad cerebral permite aprender y recuperarse de lesiones.',
        'Relacionar atención, memoria y emoción con la calidad de nuestros razonamientos.'
      ],
      resources: [
        ['Pensar rápido, pensar despacio', 'Daniel Kahneman', '2011', 'Libro'],
        ['El cerebro que se cambia a sí mismo', 'Norman Doidge', '2007', 'Libro'],
        ['El error de Descartes', 'Antonio Damasio', '1994', 'Libro']
      ],
      topics: [
        ['Conciencia y procesos automáticos', 'La mayor parte de lo que hacemos ocurre sin supervisión consciente. Este tema examina la frontera entre el control deliberado y los automatismos que ahorran esfuerzo mental.', [
          ['Procesamiento automático', 'Operación mental rápida, involuntaria y de bajo esfuerzo, como leer una palabra conocida.'],
          ['Control ejecutivo', 'Conjunto de funciones que planifican, inhiben respuestas y dirigen la atención hacia metas.'],
          ['Efecto Stroop', 'Interferencia que aparece al nombrar el color de la tinta de una palabra que nombra otro color.']
        ]],
        ['Neuroplasticidad', 'El cerebro cambia su estructura y conectividad con la experiencia a lo largo de toda la vida, lo que explica el aprendizaje, la recuperación tras lesiones y la formación de hábitos.', [
          ['Plasticidad sináptica', 'Fortalecimiento o debilitamiento de las conexiones entre neuronas según su actividad.'],
          ['Ley de Hebb', 'Principio según el cual las neuronas que se activan juntas tienden a conectarse con más fuerza.'],
          ['Periodo sensible', 'Ventana del desarrollo en la que ciertas experiencias tienen un efecto especialmente grande.']
        ]],
        ['Procesamiento de la información', 'Modelo que describe la mente como un sistema que codifica, almacena y recupera información por etapas, con capacidades y cuellos de botella medibles.', [
          ['Codificación', 'Transformación de un estímulo en una representación que la memoria puede almacenar.'],
          ['Memoria de trabajo', 'Sistema de capacidad limitada que mantiene y manipula información durante segundos.'],
          ['Procesamiento descendente', 'Interpretación guiada por expectativas y conocimiento previo, no solo por el estímulo.']
        ]],
        ['Emoción y razonamiento', 'Las emociones no son el opuesto de la razón: aportan señales de valor que orientan las decisiones, aunque también pueden distorsionar el juicio.', [
          ['Hipótesis del marcador somático', 'Propuesta de Damasio: señales corporales asociadas a experiencias pasadas guían la elección.'],
          ['Regulación emocional', 'Estrategias para modificar la intensidad o duración de una emoción, como la reevaluación.'],
          ['Heurística del afecto', 'Tendencia a juzgar riesgos y beneficios según la emoción que provoca algo.']
        ]],
        ['Memoria y atención', 'Lo que recordamos depende de aquello a lo que atendimos. Se analizan los tipos de memoria, el olvido y la atención selectiva como filtro de la experiencia.', [
          ['Memoria episódica', 'Recuerdo de experiencias personales situadas en un tiempo y lugar concretos.'],
          ['Atención selectiva', 'Capacidad de concentrarse en un estímulo e ignorar otros, como en el efecto cóctel.'],
          ['Curva del olvido', 'Descripción de Ebbinghaus de la pérdida rápida y luego gradual de lo aprendido.']
        ]],
        ['Percepción de la realidad', 'Percibir no es registrar el mundo tal cual: el cerebro construye una interpretación a partir de datos incompletos, expectativas y contexto.', [
          ['Constancia perceptiva', 'Percibir tamaño, forma o color estables aunque cambie la imagen en la retina.'],
          ['Ilusión perceptiva', 'Discrepancia sistemática entre lo percibido y las propiedades físicas del estímulo.'],
          ['Ceguera por falta de atención', 'No advertir un objeto visible cuando la atención está ocupada en otra tarea.']
        ]]
      ]
    },
    {
      id: 'psicologia-social',
      name: 'Psicología social',
      level: 'Intermedio',
      hours: 28,
      description: 'Analiza cómo la presencia real o imaginada de otras personas influye en pensamientos, emociones y conductas, desde la obediencia hasta la identidad de grupo.',
      objectives: [
        'Identificar mecanismos de influencia social en situaciones cotidianas y en medios digitales.',
        'Explicar los experimentos clásicos de conformidad, obediencia y ayuda, con sus límites.',
        'Aplicar teorías de identidad y atribución para interpretar conflictos entre grupos.'
      ],
      resources: [
        ['Influencia: la psicología de la persuasión', 'Robert B. Cialdini', '1984', 'Libro'],
        ['El animal social', 'Elliot Aronson', '1972', 'Libro'],
        ['Obediencia a la autoridad', 'Stanley Milgram', '1974', 'Libro']
      ],
      topics: [
        ['Conformidad y pensamiento de grupo', 'Las personas ajustan juicios y conductas a la mayoría, y los grupos cohesionados pueden suprimir el disenso hasta tomar decisiones desastrosas.', [
          ['Experimento de Asch', 'Estudio de 1951 en que muchos participantes aceptaron una respuesta visual errónea dada por la mayoría.'],
          ['Pensamiento de grupo', 'Término de Irving Janis para la búsqueda de consenso que anula la evaluación crítica.'],
          ['Influencia normativa', 'Conformarse para ser aceptado o evitar el rechazo, aunque no se esté convencido.']
        ]],
        ['Prueba social y presión de grupo', 'Ante la incertidumbre usamos la conducta de los demás como guía de lo correcto, un atajo útil que también se explota en publicidad y redes sociales.', [
          ['Prueba social', 'Inferir qué es adecuado observando lo que hacen otras personas similares.'],
          ['Influencia informativa', 'Aceptar la opinión ajena porque se cree que refleja mejor la realidad.'],
          ['Presión de pares', 'Influencia directa de compañeros para adoptar actitudes o conductas del grupo.']
        ]],
        ['Identidad social', 'Parte del autoconcepto proviene de los grupos a los que pertenecemos, lo que explica el favoritismo hacia el propio grupo y muchos conflictos intergrupales.', [
          ['Teoría de la identidad social', 'Modelo de Tajfel y Turner sobre cómo la pertenencia grupal sostiene la autoestima.'],
          ['Paradigma del grupo mínimo', 'Experimentos que muestran favoritismo incluso con grupos asignados al azar.'],
          ['Endogrupo y exogrupo', 'Distinción entre el grupo propio y los demás, base de comparaciones sociales.']
        ]],
        ['Efecto espectador', 'La probabilidad de que alguien ayude en una emergencia puede disminuir cuando hay más testigos, por difusión de la responsabilidad y ambigüedad.', [
          ['Difusión de la responsabilidad', 'Sensación de que el deber de actuar se reparte entre todos los presentes.'],
          ['Ignorancia pluralista', 'Cada persona interpreta la pasividad ajena como señal de que no pasa nada grave.'],
          ['Modelo de intervención', 'Secuencia de Latané y Darley: notar, interpretar, asumir responsabilidad, saber ayudar y actuar.']
        ]],
        ['Atribución y apego', 'Cómo explicamos las causas de la conducta propia y ajena, y cómo los vínculos tempranos configuran expectativas sobre las relaciones.', [
          ['Error fundamental de atribución', 'Sobrestimar rasgos personales y subestimar la situación al explicar la conducta ajena.'],
          ['Estilos de apego', 'Patrones seguro, ansioso y evitativo descritos a partir de los trabajos de Bowlby y Ainsworth.'],
          ['Sesgo de autoservicio', 'Atribuir éxitos a uno mismo y fracasos a factores externos.']
        ]],
        ['Condicionamiento social', 'Normas, recompensas y sanciones del entorno moldean conductas desde la infancia mediante aprendizaje asociativo y observacional.', [
          ['Condicionamiento operante', 'Aprendizaje en que la conducta cambia según sus consecuencias.'],
          ['Aprendizaje vicario', 'Adquirir conductas observando a otros y las consecuencias que reciben.'],
          ['Norma social', 'Regla compartida, a menudo implícita, sobre lo que se espera en un grupo.']
        ]],
        ['Psicología conductual y social', 'Integra el estudio de la conducta observable con el contexto social que la provoca y la mantiene, desde Skinner hasta Bandura.', [
          ['Conductismo', 'Enfoque que estudia la conducta observable y su relación con el ambiente.'],
          ['Teoría del aprendizaje social', 'Propuesta de Bandura que añade la observación y la autoeficacia al aprendizaje.'],
          ['Autoeficacia', 'Creencia en la propia capacidad para realizar con éxito una tarea concreta.']
        ]],
        ['Influencia social', 'Panorama de las vías por las que las personas cambian actitudes y conductas ajenas: persuasión, obediencia, normas y principios de influencia.', [
          ['Obediencia a la autoridad', 'Cumplir órdenes de una figura percibida como legítima, estudiado por Milgram.'],
          ['Principio de reciprocidad', 'Tendencia a devolver favores, base de muchas técnicas de persuasión.'],
          ['Influencia minoritaria', 'Capacidad de una minoría consistente para cambiar la opinión de la mayoría.']
        ]]
      ]
    },
    {
      id: 'mente-decision-conducta',
      name: 'Mente, decisión y conducta',
      level: 'Avanzado',
      hours: 26,
      description: 'Examina por qué decidimos como decidimos: atajos mentales, rasgos de personalidad, motivaciones y hábitos que explican conductas estables y errores sistemáticos.',
      objectives: [
        'Reconocer sesgos cognitivos frecuentes y aplicar estrategias para mitigarlos.',
        'Comparar modelos de personalidad y motivación con evidencia empírica.',
        'Diseñar un plan de cambio de hábitos basado en principios conductuales.'
      ],
      resources: [
        ['Teoría de la disonancia cognoscitiva', 'Leon Festinger', '1957', 'Libro'],
        ['La sorprendente verdad sobre qué nos motiva', 'Daniel H. Pink', '2009', 'Libro'],
        ['Hábitos atómicos', 'James Clear', '2018', 'Libro']
      ],
      topics: [
        ['Sesgos cognitivos', 'Errores sistemáticos de juicio que surgen de atajos mentales útiles pero imperfectos. Comprenderlos es la base para decidir mejor.', [
          ['Heurística', 'Regla mental simple que permite juzgar con rapidez a costa de cierta precisión.'],
          ['Sesgo de confirmación', 'Buscar e interpretar la información de forma que confirme lo que ya se cree.'],
          ['Anclaje', 'Influencia desproporcionada de un valor inicial sobre estimaciones posteriores.']
        ]],
        ['Personalidad', 'Patrones relativamente estables de pensamiento, emoción y conducta. Se estudian los grandes modelos de rasgos y su relación con la vida real.', [
          ['Cinco grandes', 'Modelo de rasgos: apertura, responsabilidad, extraversión, amabilidad y neuroticismo.'],
          ['Rasgo', 'Disposición duradera que predice la conducta en distintas situaciones.'],
          ['Interaccionismo', 'Postura que explica la conducta por la combinación de persona y situación.']
        ]],
        ['Disonancia cognitiva', 'El malestar que produce sostener creencias o conductas contradictorias nos empuja a reducirlo, a menudo cambiando la creencia en lugar de la conducta.', [
          ['Disonancia', 'Tensión psicológica entre cogniciones incompatibles, según Festinger.'],
          ['Justificación del esfuerzo', 'Valorar más aquello que costó mucho conseguir.'],
          ['Racionalización', 'Construir razones aceptables para una decisión tomada por otros motivos.']
        ]],
        ['Toma de decisiones', 'Cómo elegimos bajo incertidumbre: modelos normativos de elección racional frente a la evidencia descriptiva de cómo decidimos en realidad.', [
          ['Utilidad esperada', 'Modelo normativo que pondera cada resultado por su probabilidad.'],
          ['Teoría prospectiva', 'Modelo de Kahneman y Tversky en que las pérdidas pesan más que ganancias equivalentes.'],
          ['Racionalidad limitada', 'Idea de Herbert Simon: decidimos con información, tiempo y capacidad limitados.']
        ]],
        ['Indefensión aprendida', 'Tras experiencias repetidas de falta de control, los organismos dejan de intentar escapar incluso cuando podrían, un hallazgo clave para entender la depresión.', [
          ['Indefensión aprendida', 'Pasividad adquirida tras percibir que las acciones no influyen en los resultados.'],
          ['Estilo atribucional', 'Forma habitual de explicar los sucesos negativos: interna, estable y global o lo contrario.'],
          ['Optimismo aprendido', 'Propuesta de Seligman para modificar el estilo explicativo pesimista.']
        ]],
        ['Motivación interna y externa', 'Distingue entre actuar por interés propio y actuar por recompensas o presiones, y cómo ambos tipos de motivación interactúan.', [
          ['Motivación intrínseca', 'Impulso de realizar una actividad por el placer o interés que genera.'],
          ['Teoría de la autodeterminación', 'Modelo de Deci y Ryan basado en autonomía, competencia y relación.'],
          ['Efecto de sobrejustificación', 'Pérdida de interés intrínseco cuando se introduce una recompensa externa.']
        ]],
        ['Formación de hábitos', 'Los hábitos son conductas automatizadas por la repetición en contextos estables. Entender su estructura permite crearlos y modificarlos.', [
          ['Bucle del hábito', 'Secuencia de señal, rutina y recompensa que consolida una conducta.'],
          ['Automaticidad', 'Grado en que una conducta se ejecuta sin deliberación consciente.'],
          ['Diseño del entorno', 'Modificar el contexto para facilitar conductas deseadas y dificultar las indeseadas.']
        ]]
      ]
    }
  ]
};
