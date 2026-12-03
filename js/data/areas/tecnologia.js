// Área 08 · Fuente: documento ASIGNATURAS.docx
export default {
  id: 'tecnologia',
  num: 8,
  name: 'Tecnología de la información',
  short: 'Tecnología',
  icon: 'cpu',
  tone: 'violet',
  origin: 'original',
  added: '2026-12-01',
  description: 'Los fundamentos de la computación y las tecnologías que transforman la sociedad: algoritmos, inteligencia artificial, datos, seguridad e infraestructura.',
  related: ['ingenieria', 'matematicas', 'ciencia', 'arte'],
  subjects: [
    {
      id: 'fundamentos-computacion',
      name: 'Fundamentos de la computación',
      level: 'Inicial',
      hours: 30,
      description: 'Introduce las ideas centrales de la informática: qué es computar, cómo se razona al programar, cómo se diseñan algoritmos eficientes y cómo interactúan las personas con los sistemas.',
      objectives: [
        'Expresar soluciones a problemas como algoritmos claros.',
        'Elegir estructuras de datos adecuadas y analizar su eficiencia.',
        'Aplicar principios de usabilidad al diseño de interfaces.'
      ],
      resources: [
        ['Structure and Interpretation of Computer Programs', 'Harold Abelson y Gerald Jay Sussman', '1985', 'Libro'],
        ['Introduction to Algorithms', 'Thomas H. Cormen, Charles E. Leiserson, Ronald L. Rivest y Clifford Stein', '1990', 'Libro'],
        ['La psicología de los objetos cotidianos', 'Donald A. Norman', '1988', 'Libro']
      ],
      topics: [
        ['Ciencia de la computación', 'El estudio de la computación, la información y la automatización: qué problemas pueden resolverse con algoritmos y a qué costo.', [
          ['Máquina de Turing', 'Modelo abstracto de computación propuesto por Alan Turing en 1936.'],
          ['Computabilidad', 'Estudio de qué problemas pueden resolverse mediante un algoritmo.'],
          ['Abstracción', 'Ocultar detalles para trabajar con ideas de mayor nivel.']
        ]],
        ['Lógica de programación', 'Las estructuras de pensamiento que permiten traducir un problema en instrucciones precisas: secuencia, decisión, repetición y descomposición.', [
          ['Variable', 'Nombre que referencia un valor almacenado que puede cambiar.'],
          ['Estructura condicional', 'Instrucción que ejecuta código distinto según se cumpla una condición.'],
          ['Bucle', 'Estructura que repite un bloque de instrucciones.']
        ]],
        ['Algoritmos y estructuras de datos', 'Cómo organizar la información y diseñar procedimientos que resuelvan problemas de forma correcta y eficiente.', [
          ['Notación O grande', 'Forma de describir cómo crece el costo de un algoritmo con el tamaño de la entrada.'],
          ['Tabla hash', 'Estructura que asocia claves a valores con acceso en tiempo medio constante.'],
          ['Búsqueda binaria', 'Algoritmo que halla un elemento en una lista ordenada dividiendo a la mitad.']
        ]],
        ['Interacción humano-computadora', 'El diseño y la evaluación de sistemas interactivos centrados en las capacidades y necesidades de las personas.', [
          ['Usabilidad', 'Grado en que un sistema permite lograr objetivos con eficacia, eficiencia y satisfacción.'],
          ['Affordance', 'Propiedad que sugiere cómo puede usarse un objeto.'],
          ['Ley de Fitts', 'Modelo que predice el tiempo para alcanzar un objetivo según su distancia y tamaño.']
        ]]
      ]
    },
    {
      id: 'inteligencia-artificial-datos',
      name: 'Inteligencia artificial y datos',
      level: 'Avanzado',
      hours: 36,
      description: 'Estudia cómo las máquinas aprenden de los datos y cómo se extrae conocimiento útil de grandes volúmenes de información, con atención a sus límites y riesgos.',
      objectives: [
        'Distinguir inteligencia artificial, aprendizaje automático y aprendizaje profundo.',
        'Describir el ciclo de un proyecto de ciencia de datos.',
        'Evaluar sesgos, errores y usos responsables de los modelos.'
      ],
      resources: [
        ['Inteligencia artificial: un enfoque moderno', 'Stuart Russell y Peter Norvig', '1995', 'Libro'],
        ['Deep Learning', 'Ian Goodfellow, Yoshua Bengio y Aaron Courville', '2016', 'Libro'],
        ['The Elements of Statistical Learning', 'Trevor Hastie, Robert Tibshirani y Jerome Friedman', '2001', 'Libro']
      ],
      topics: [
        ['Inteligencia artificial', 'El campo que busca construir sistemas capaces de realizar tareas que requieren inteligencia: percibir, razonar, aprender y actuar.', [
          ['Agente inteligente', 'Sistema que percibe su entorno y actúa para alcanzar objetivos.'],
          ['IA simbólica', 'Enfoque basado en reglas y representaciones lógicas explícitas.'],
          ['Prueba de Turing', 'Criterio propuesto en 1950 para evaluar si una máquina conversa como un humano.']
        ]],
        ['Aprendizaje automático', 'Métodos que permiten a los sistemas mejorar en una tarea a partir de datos, sin programar cada regla explícitamente.', [
          ['Aprendizaje supervisado', 'Entrenamiento con ejemplos etiquetados con la respuesta correcta.'],
          ['Sobreajuste', 'Modelo que memoriza el entrenamiento y generaliza mal a datos nuevos.'],
          ['Validación cruzada', 'Técnica que evalúa un modelo con particiones alternas de los datos.']
        ]],
        ['Aprendizaje profundo', 'Redes neuronales con muchas capas que aprenden representaciones jerárquicas y han impulsado avances en visión, voz y lenguaje.', [
          ['Red neuronal artificial', 'Modelo de unidades conectadas cuyos pesos se ajustan con datos.'],
          ['Retropropagación', 'Algoritmo que calcula cómo ajustar los pesos para reducir el error.'],
          ['Transformer', 'Arquitectura basada en mecanismos de atención presentada en 2017.']
        ]],
        ['Ciencia de datos', 'Disciplina que combina estadística, programación y conocimiento del dominio para extraer conclusiones de los datos.', [
          ['Análisis exploratorio', 'Inspección inicial de datos con resúmenes y gráficos.'],
          ['Limpieza de datos', 'Corrección de errores, duplicados y valores ausentes.'],
          ['Correlación y causalidad', 'Que dos variables covaríen no implica que una cause la otra.']
        ]]
      ]
    },
    {
      id: 'seguridad-infraestructura',
      name: 'Seguridad e infraestructura digital',
      level: 'Intermedio',
      hours: 28,
      description: 'Analiza cómo se protegen los sistemas y la información, y las infraestructuras distribuidas sobre las que funciona la economía digital.',
      objectives: [
        'Explicar los principios de confidencialidad, integridad y disponibilidad.',
        'Describir los fundamentos de la criptografía moderna.',
        'Evaluar modelos de computación en la nube y cadenas de bloques.'
      ],
      resources: [
        ['Los códigos secretos', 'Simon Singh', '1999', 'Libro'],
        ['Security Engineering', 'Ross Anderson', '2001', 'Libro'],
        ['Bitcoin: un sistema de efectivo electrónico entre pares', 'Satoshi Nakamoto', '2008', 'Artículo']
      ],
      topics: [
        ['Ciberseguridad', 'La protección de sistemas, redes y datos frente a ataques, accesos no autorizados y fallos.', [
          ['Tríada CIA', 'Confidencialidad, integridad y disponibilidad de la información.'],
          ['Ingeniería social', 'Manipulación de personas para obtener acceso o información, como el phishing.'],
          ['Defensa en profundidad', 'Varias capas de protección para que el fallo de una no comprometa todo.']
        ]],
        ['Criptografía', 'Técnicas matemáticas para proteger la información, garantizar su autenticidad y permitir comunicaciones seguras.', [
          ['Cifrado simétrico', 'Uso de la misma clave para cifrar y descifrar.'],
          ['Criptografía de clave pública', 'Sistema con una clave pública y otra privada, como RSA.'],
          ['Función hash criptográfica', 'Función que produce un resumen fijo difícil de invertir.']
        ]],
        ['Computación en la nube', 'El acceso bajo demanda a recursos de cómputo, almacenamiento y servicios a través de internet.', [
          ['IaaS, PaaS y SaaS', 'Modelos de servicio: infraestructura, plataforma y software.'],
          ['Elasticidad', 'Capacidad de ajustar recursos automáticamente según la demanda.'],
          ['Modelo de responsabilidad compartida', 'Reparto de obligaciones de seguridad entre proveedor y cliente.']
        ]],
        ['Blockchain', 'Registros distribuidos e inmutables mantenidos por consenso entre participantes que no necesitan confiar entre sí.', [
          ['Libro mayor distribuido', 'Registro replicado entre muchos nodos.'],
          ['Mecanismo de consenso', 'Procedimiento para acordar el estado del registro, como prueba de trabajo.'],
          ['Contrato inteligente', 'Programa que se ejecuta automáticamente en una cadena de bloques.']
        ]]
      ]
    }
  ]
};
