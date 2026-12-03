// Área 10 · Contenido complementario (no forma parte del documento original)
export default {
  id: 'matematicas',
  num: 10,
  name: 'Matemáticas y estadística',
  short: 'Matemáticas',
  icon: 'sigma',
  tone: 'blue',
  origin: 'complementario',
  added: '2026-12-03',
  description: 'El lenguaje de la cantidad, la forma y la incertidumbre: de las ecuaciones y el cálculo a la probabilidad, la estadística y la optimización.',
  related: ['tecnologia', 'economia', 'ciencia', 'ingenieria'],
  subjects: [
    {
      id: 'matematica-fundamental',
      name: 'Matemática fundamental',
      level: 'Intermedio',
      hours: 40,
      description: 'Construye las bases del razonamiento matemático: estructuras algebraicas, cambio y acumulación, forma y medida, y las propiedades de los números enteros.',
      objectives: [
        'Manipular expresiones algebraicas y resolver ecuaciones.',
        'Interpretar derivadas e integrales como tasas de cambio y acumulación.',
        'Construir demostraciones sencillas en geometría y teoría de números.'
      ],
      resources: [
        ['Calculus', 'Michael Spivak', '1967', 'Libro'],
        ['Elementos', 'Euclides', 'c. 300 a. C.', 'Fuente clásica'],
        ['An Introduction to the Theory of Numbers', 'G. H. Hardy y E. M. Wright', '1938', 'Libro']
      ],
      topics: [
        ['Álgebra', 'El estudio de las operaciones y relaciones mediante símbolos, desde las ecuaciones hasta las estructuras abstractas.', [
          ['Ecuación', 'Igualdad entre expresiones que contiene incógnitas.'],
          ['Función', 'Regla que asigna a cada elemento de un conjunto exactamente uno de otro.'],
          ['Grupo', 'Conjunto con una operación asociativa, elemento neutro e inversos.']
        ]],
        ['Cálculo diferencial e integral', 'Las herramientas para estudiar el cambio continuo y la acumulación, desarrolladas por Newton y Leibniz.', [
          ['Límite', 'Valor al que se aproxima una función cuando la variable se acerca a un punto.'],
          ['Derivada', 'Tasa de cambio instantánea de una función.'],
          ['Teorema fundamental del cálculo', 'Resultado que vincula derivación e integración como operaciones inversas.']
        ]],
        ['Geometría', 'El estudio de las formas, el espacio y sus propiedades, desde Euclides hasta las geometrías no euclidianas.', [
          ['Axioma', 'Proposición aceptada sin demostración como punto de partida.'],
          ['Teorema de Pitágoras', 'En un triángulo rectángulo, el cuadrado de la hipotenusa es la suma de los cuadrados de los catetos.'],
          ['Geometría no euclidiana', 'Geometría que no cumple el postulado de las paralelas.']
        ]],
        ['Trigonometría', 'Relaciones entre ángulos y lados de triángulos, y funciones periódicas que describen ondas y rotaciones.', [
          ['Seno y coseno', 'Razones entre catetos e hipotenusa en un triángulo rectángulo.'],
          ['Radián', 'Unidad de ángulo que subtiende un arco igual al radio.'],
          ['Identidad pitagórica', 'Relación por la que seno al cuadrado más coseno al cuadrado vale uno.']
        ]],
        ['Teoría de números', 'Las propiedades de los números enteros, en especial de los primos, con aplicaciones directas en criptografía.', [
          ['Número primo', 'Entero mayor que uno divisible solo por uno y por sí mismo.'],
          ['Teorema fundamental de la aritmética', 'Todo entero mayor que uno se factoriza de forma única en primos.'],
          ['Aritmética modular', 'Aritmética de los restos de la división por un número fijo.']
        ]]
      ]
    },
    {
      id: 'matematica-aplicada-estadistica',
      name: 'Matemática aplicada y estadística',
      level: 'Avanzado',
      hours: 40,
      description: 'Aplica la matemática a la incertidumbre y a la toma de decisiones: probabilidad, inferencia estadística, estructuras discretas y optimización.',
      objectives: [
        'Calcular e interpretar probabilidades, incluidas las condicionadas.',
        'Resumir datos y realizar inferencias con su incertidumbre.',
        'Formular problemas de optimización y resolverlos con métodos adecuados.'
      ],
      resources: [
        ['Introduction to Probability', 'Joseph K. Blitzstein y Jessica Hwang', '2014', 'Libro'],
        ['Matemática discreta y sus aplicaciones', 'Kenneth H. Rosen', '1988', 'Libro'],
        ['Investigación de operaciones', 'Frederick S. Hillier y Gerald J. Lieberman', '1967', 'Libro']
      ],
      topics: [
        ['Probabilidad', 'La matemática de la incertidumbre: cómo cuantificar la posibilidad de los sucesos y razonar con ella sin caer en trampas intuitivas.', [
          ['Espacio muestral', 'Conjunto de todos los resultados posibles de un experimento.'],
          ['Probabilidad condicionada', 'Probabilidad de un suceso sabiendo que ha ocurrido otro.'],
          ['Teorema de Bayes', 'Regla para actualizar una probabilidad con nueva evidencia.']
        ]],
        ['Estadística descriptiva e inferencial', 'Cómo resumir datos y cómo extraer conclusiones sobre una población a partir de una muestra.', [
          ['Media y mediana', 'Medidas de tendencia central: promedio y valor central.'],
          ['Intervalo de confianza', 'Rango de valores plausibles para un parámetro con un nivel de confianza.'],
          ['Valor p', 'Probabilidad de observar datos tan extremos si la hipótesis nula fuera cierta.']
        ]],
        ['Matemática discreta', 'Estructuras matemáticas finitas o numerables, fundamento de la informática: lógica, conjuntos, combinatoria y grafos.', [
          ['Grafo', 'Conjunto de vértices unidos por aristas.'],
          ['Combinatoria', 'Técnicas para contar configuraciones posibles.'],
          ['Inducción matemática', 'Método de demostración para propiedades de los números naturales.']
        ]],
        ['Optimización', 'La búsqueda del mejor valor posible de una función bajo restricciones, base de la ingeniería, la economía y el aprendizaje automático.', [
          ['Función objetivo', 'Expresión que se desea maximizar o minimizar.'],
          ['Restricción', 'Condición que deben cumplir las soluciones admisibles.'],
          ['Descenso de gradiente', 'Método iterativo que avanza en la dirección de mayor descenso.']
        ]],
        ['Investigación de operaciones', 'Métodos analíticos para mejorar decisiones en sistemas complejos: programación lineal, colas, inventarios y redes.', [
          ['Programación lineal', 'Optimización de una función lineal con restricciones lineales.'],
          ['Método símplex', 'Algoritmo de Dantzig para resolver programas lineales.'],
          ['Teoría de colas', 'Estudio matemático de las líneas de espera.']
        ]]
      ]
    }
  ]
};
