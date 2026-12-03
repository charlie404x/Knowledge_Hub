// Área 14 · Contenido complementario (no forma parte del documento original)
export default {
  id: 'ingenieria',
  num: 14,
  name: 'Ingeniería',
  short: 'Ingeniería',
  icon: 'cog',
  tone: 'violet',
  origin: 'complementario',
  added: '2026-12-03',
  description: 'Aplicar la ciencia para diseñar y construir: software, estructuras, máquinas, circuitos, sistemas productivos y dispositivos conectados.',
  related: ['tecnologia', 'matematicas', 'ciencia', 'negocios'],
  subjects: [
    {
      id: 'ingenierias-clasicas',
      name: 'Ingenierías y diseño de sistemas',
      level: 'Intermedio',
      hours: 36,
      description: 'Presenta las grandes ramas de la ingeniería y el enfoque de sistemas para diseñar soluciones complejas, fiables y eficientes.',
      objectives: [
        'Describir el objeto y los métodos de las principales ramas de la ingeniería.',
        'Aplicar el ciclo de diseño de ingeniería a un problema concreto.',
        'Analizar sistemas complejos considerando requisitos, restricciones y ciclo de vida.'
      ],
      resources: [
        ['The Mythical Man-Month', 'Frederick P. Brooks Jr.', '1975', 'Libro'],
        ['El sistema de producción Toyota', 'Taiichi Ohno', '1978', 'Libro'],
        ['Shigley\'s Mechanical Engineering Design', 'Joseph E. Shigley', '1963', 'Libro']
      ],
      topics: [
        ['Ingeniería de software', 'La aplicación de principios de ingeniería al desarrollo, mantenimiento y evolución de sistemas de software.', [
          ['Ciclo de vida del software', 'Etapas desde los requisitos hasta el mantenimiento.'],
          ['Deuda técnica', 'Costo futuro de elegir soluciones rápidas en lugar de adecuadas.'],
          ['Pruebas automatizadas', 'Verificación del software mediante programas que se ejecutan repetidamente.']
        ]],
        ['Ingeniería industrial', 'El diseño y la mejora de sistemas que integran personas, materiales, equipos e información para producir con eficiencia.', [
          ['Estudio de tiempos', 'Medición del tiempo necesario para realizar una tarea.'],
          ['Control estadístico de procesos', 'Uso de estadística para vigilar la calidad de un proceso.'],
          ['Ergonomía', 'Adaptación del trabajo a las capacidades humanas.']
        ]],
        ['Ingeniería civil', 'El diseño, la construcción y el mantenimiento de infraestructuras: edificios, puentes, carreteras, presas y redes de agua.', [
          ['Análisis estructural', 'Cálculo de esfuerzos y deformaciones en una estructura.'],
          ['Mecánica de suelos', 'Estudio del comportamiento del terreno bajo cargas.'],
          ['Factor de seguridad', 'Margen entre la resistencia de diseño y la carga esperada.']
        ]],
        ['Ingeniería mecánica', 'El diseño y análisis de máquinas, mecanismos y sistemas térmicos.', [
          ['Mecánica de materiales', 'Estudio de la respuesta de los sólidos a las fuerzas.'],
          ['Fatiga', 'Fallo de un material por cargas repetidas inferiores a su resistencia.'],
          ['Transferencia de calor', 'Intercambio de energía térmica por conducción, convección y radiación.']
        ]],
        ['Ingeniería de sistemas', 'Enfoque interdisciplinario para concebir, desarrollar y gestionar sistemas complejos a lo largo de todo su ciclo de vida.', [
          ['Pensamiento sistémico', 'Análisis de las partes en relación con el todo y sus interacciones.'],
          ['Requisito', 'Condición o capacidad que el sistema debe cumplir.'],
          ['Verificación y validación', 'Comprobar que se construye bien el sistema y que es el sistema correcto.']
        ]]
      ]
    },
    {
      id: 'electronica-automatizacion',
      name: 'Electrónica, robótica y automatización',
      level: 'Avanzado',
      hours: 34,
      description: 'Estudia los sistemas que perciben, procesan y actúan: circuitos, microcontroladores, robots, control automático y dispositivos conectados.',
      objectives: [
        'Analizar circuitos electrónicos básicos.',
        'Explicar la arquitectura de sistemas embebidos y del internet de las cosas.',
        'Describir los componentes de un sistema robótico y de control.'
      ],
      resources: [
        ['The Art of Electronics', 'Paul Horowitz y Winfield Hill', '1980', 'Libro'],
        ['Introduction to Robotics: Mechanics and Control', 'John J. Craig', '1986', 'Libro'],
        ['Making Embedded Systems', 'Elecia White', '2011', 'Libro']
      ],
      topics: [
        ['Ingeniería electrónica', 'El diseño de circuitos y dispositivos que controlan señales eléctricas para procesar información y energía.', [
          ['Ley de Ohm', 'La tensión es igual a la corriente por la resistencia.'],
          ['Transistor', 'Componente semiconductor que amplifica o conmuta señales.'],
          ['Señal digital', 'Señal con valores discretos, normalmente dos niveles.']
        ]],
        ['Robótica', 'El diseño de máquinas que perciben su entorno, deciden y actúan físicamente con cierto grado de autonomía.', [
          ['Cinemática', 'Estudio del movimiento de un robot sin considerar fuerzas.'],
          ['Actuador', 'Componente que produce movimiento, como un motor.'],
          ['Grados de libertad', 'Número de movimientos independientes que puede realizar un mecanismo.']
        ]],
        ['Automatización', 'El uso de sistemas de control para operar procesos con mínima intervención humana.', [
          ['Lazo de control cerrado', 'Sistema que mide la salida y corrige la acción para alcanzar un objetivo.'],
          ['Controlador PID', 'Controlador proporcional, integral y derivativo.'],
          ['PLC', 'Controlador lógico programable usado en la industria.']
        ]],
        ['Sistemas embebidos', 'Computadoras dedicadas integradas en dispositivos para cumplir funciones específicas con recursos limitados.', [
          ['Microcontrolador', 'Circuito integrado con procesador, memoria y periféricos.'],
          ['Sistema en tiempo real', 'Sistema cuya corrección depende también de cumplir plazos.'],
          ['Firmware', 'Software de bajo nivel grabado en el dispositivo.']
        ]],
        ['Internet de las cosas', 'La conexión de objetos físicos a internet para recoger datos y actuar sobre el entorno.', [
          ['Sensor', 'Dispositivo que convierte una magnitud física en una señal.'],
          ['Computación en el borde', 'Procesamiento de datos cerca de donde se generan.'],
          ['MQTT', 'Protocolo ligero de mensajería muy usado en dispositivos conectados.']
        ]]
      ]
    }
  ]
};
