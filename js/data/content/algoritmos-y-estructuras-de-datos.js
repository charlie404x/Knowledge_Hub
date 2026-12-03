export default {
  updated: '2026-12-03',
  intro: 'Buscar una palabra en el diccionario, calcular la ruta más corta en un mapa o recomendar una canción son problemas que se resuelven con algoritmos: secuencias finitas de pasos precisos. La palabra procede del nombre del matemático persa al-Juarismi, del siglo IX. Las estructuras de datos son la otra mitad: las formas de organizar la información para que esos pasos sean eficientes. Elegir bien ambas cosas puede convertir un programa que tarda horas en otro que responde en milisegundos.',
  explanation: [
    { h: 'Corrección y eficiencia', p: [
      'Un buen algoritmo debe ser correcto —producir la respuesta adecuada para toda entrada válida— y eficiente en tiempo y memoria. Para comparar algoritmos con independencia de la máquina se usa el análisis asintótico: cómo crece el número de operaciones cuando crece el tamaño de la entrada, n.',
      'La notación O grande expresa ese crecimiento en el peor caso. O(1) es constante; O(log n), logarítmico; O(n), lineal; O(n log n), típico de los buenos algoritmos de ordenación; O(n²), cuadrático; O(2ⁿ), exponencial. Con un millón de elementos, la diferencia entre O(n log n) y O(n²) equivale a pasar de unos 20 millones de operaciones a un billón.'
    ]},
    { h: 'Estructuras de datos fundamentales', p: [
      'Un arreglo guarda elementos contiguos y permite acceder a cualquiera por su posición en tiempo constante, pero insertar en medio es costoso. Una lista enlazada facilita inserciones, pero obliga a recorrerla para encontrar un elemento. Las pilas (último en entrar, primero en salir) y las colas (primero en entrar, primero en salir) organizan el orden de procesamiento.',
      'Una tabla hash asocia claves a valores mediante una función que calcula dónde guardar cada clave, logrando búsquedas en tiempo medio constante. Los árboles binarios de búsqueda equilibrados mantienen datos ordenados con operaciones O(log n). Los montículos permiten obtener siempre el elemento prioritario. Los grafos representan redes de relaciones: carreteras, amistades, enlaces web.'
    ]},
    { h: 'Estrategias de diseño', p: [
      'Divide y vencerás descompone un problema en subproblemas, como en la ordenación por mezcla, descrita por John von Neumann en 1945, o en quicksort, de Tony Hoare. Los algoritmos voraces toman en cada paso la mejor decisión local. La programación dinámica guarda soluciones de subproblemas para no recalcularlas. La búsqueda en grafos recorre redes en anchura o en profundidad.'
    ]},
    { h: 'Límites de lo computable eficientemente', p: [
      'Para algunos problemas no se conoce ningún algoritmo eficiente. La pregunta de si todo problema cuya solución puede verificarse rápidamente puede también resolverse rápidamente —P contra NP— sigue abierta y es uno de los siete Problemas del Milenio del Instituto Clay, dotado con un millón de dólares.'
    ]}
  ],
  concepts: [
    ['Algoritmo', 'Secuencia finita y precisa de pasos que resuelve un problema.'],
    ['Complejidad temporal', 'Crecimiento del número de operaciones según el tamaño de la entrada.'],
    ['Notación O grande', 'Cota superior del crecimiento del costo en el peor caso.'],
    ['Tabla hash', 'Estructura que ubica cada clave mediante una función hash para acceder en tiempo medio constante.'],
    ['Árbol binario de búsqueda', 'Árbol donde cada nodo es mayor que su subárbol izquierdo y menor que el derecho.'],
    ['Grafo', 'Conjunto de nodos conectados por aristas, con o sin peso y dirección.'],
    ['Programación dinámica', 'Técnica que resuelve problemas combinando soluciones guardadas de subproblemas.']
  ],
  examples: [
    { t: 'Búsqueda binaria', p: 'Para encontrar un número en una lista ordenada de un millón de elementos, la búsqueda lineal puede requerir un millón de comparaciones. La búsqueda binaria compara con el elemento central y descarta la mitad en cada paso: basta con un máximo de 20 comparaciones, porque 2²⁰ supera el millón.' },
    { t: 'Detectar duplicados', p: 'Comparar cada elemento con todos los demás cuesta O(n²). Recorrer la lista una vez guardando cada elemento visto en un conjunto basado en tabla hash cuesta O(n) en promedio. Con diez millones de registros, la diferencia es la que separa segundos de días.' },
    { t: 'Deshacer en un editor', p: 'La función deshacer de un editor de texto se implementa naturalmente con una pila: cada acción se apila y deshacer retira la más reciente.' }
  ],
  cases: [
    { t: 'Rutas en mapas digitales', p: 'El algoritmo de Edsger Dijkstra, publicado en 1959, calcula caminos mínimos en grafos con pesos no negativos usando una cola de prioridad. Los servicios de navegación modernos emplean variantes como A* y técnicas de preprocesamiento que permiten responder consultas sobre redes viales de millones de nodos en milisegundos.' },
    { t: 'PageRank y la búsqueda web', p: 'En 1998 Sergey Brin y Larry Page describieron PageRank, que trata la web como un grafo y estima la importancia de cada página según cuántas páginas importantes enlazan a ella. Fue una aplicación a gran escala de algoritmos sobre grafos y álgebra lineal.' },
    { t: 'Índices en bases de datos', p: 'Las bases de datos relacionales usan árboles B, presentados por Rudolf Bayer y Edward McCreight a comienzos de los años setenta, para localizar registros entre miles de millones con pocas lecturas de disco. Sin índices, cada consulta requeriría recorrer la tabla completa.' }
  ],
  applications: [
    'Navegación y logística: rutas, repartos y planificación de horarios.',
    'Bases de datos y motores de búsqueda: índices, ordenación y recuperación de información.',
    'Redes y telecomunicaciones: enrutamiento de paquetes en internet.',
    'Bioinformática: alineamiento de secuencias de ADN mediante programación dinámica.',
    'Inteligencia artificial: búsqueda, optimización y estructuras para entrenar modelos.'
  ],
  debate: [
    { t: 'La teoría frente a la máquina real', p: 'La notación O grande ignora constantes y efectos de memoria caché. En la práctica, un algoritmo teóricamente peor puede ser más rápido para tamaños reales. Por eso se combina el análisis asintótico con mediciones.' },
    { t: 'Optimizar en el momento adecuado', p: 'Donald Knuth advirtió en 1974 que la optimización prematura es la raíz de muchos males: conviene primero escribir código correcto y claro, medir y optimizar solo donde realmente importa.' },
    { t: 'Algoritmos y sociedad', p: 'Cuando los algoritmos deciden créditos, contrataciones o qué información vemos, la eficiencia no basta. Transparencia, sesgo en los datos y rendición de cuentas se han convertido en preocupaciones centrales.' }
  ],
  summary: [
    'Un algoritmo es una secuencia precisa de pasos; una estructura de datos, una forma de organizar la información.',
    'La notación O grande permite comparar la eficiencia con independencia de la máquina.',
    'Arreglos, listas, tablas hash, árboles y grafos ofrecen distintos equilibrios de costo.',
    'Divide y vencerás, algoritmos voraces y programación dinámica son estrategias clave de diseño.',
    'P contra NP sigue siendo una de las grandes preguntas abiertas de la computación.'
  ],
  questions: [
    { q: '¿Cuántas comparaciones necesita como máximo la búsqueda binaria en un millón de elementos ordenados?', options: ['Unas 20', 'Unas 1.000', 'Unas 500.000', 'Un millón'], answer: 0, why: 'Cada paso descarta la mitad; 2²⁰ ya supera el millón.' },
    { q: '¿Qué estructura permite búsquedas en tiempo medio constante por clave?', options: ['Lista enlazada', 'Tabla hash', 'Pila', 'Arreglo sin ordenar'], answer: 1, why: 'La función hash calcula directamente la ubicación de la clave.' },
    { q: '¿Qué complejidad tienen los buenos algoritmos de ordenación por comparación?', options: ['O(1)', 'O(log n)', 'O(n log n)', 'O(2ⁿ)'], answer: 2, why: 'Es además la cota inferior para ordenar comparando elementos.' },
    { q: '¿Qué resuelve el algoritmo de Dijkstra?', options: ['Ordenar números', 'Caminos mínimos en grafos con pesos no negativos', 'Cifrar mensajes', 'Comprimir archivos'], answer: 1, why: 'Calcula la distancia mínima desde un origen a los demás nodos.' }
  ],
  bibliography: [
    ['Introduction to Algorithms', 'Thomas H. Cormen, Charles E. Leiserson, Ronald L. Rivest y Clifford Stein', '1990', 'Manual de referencia universitario.'],
    ['The Art of Computer Programming, vol. 1', 'Donald E. Knuth', '1968', 'Obra clásica sobre algoritmos fundamentales.'],
    ['Algorithms', 'Robert Sedgewick', '1983', 'Enfoque práctico con implementaciones.'],
    ['Grokking Algorithms', 'Aditya Y. Bhargava', '2016', 'Introducción visual y accesible.']
  ]
};
