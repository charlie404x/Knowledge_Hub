export default {
  updated: '2026-12-03',
  intro: 'La probabilidad es la matemática de la incertidumbre. Nació en el siglo XVII para resolver problemas de juegos de azar y hoy sostiene la medicina basada en evidencia, los seguros, las predicciones meteorológicas y el aprendizaje automático. También es un terreno donde la intuición falla con frecuencia: razonar bien con probabilidades es una de las habilidades intelectuales más útiles y menos naturales.',
  explanation: [
    { h: 'Origen y fundamentos', p: [
      'En 1654 Blaise Pascal y Pierre de Fermat intercambiaron cartas sobre el «problema de los puntos»: cómo repartir de forma justa las apuestas de una partida interrumpida. Esa correspondencia se considera el inicio de la teoría matemática de la probabilidad. Jacob Bernoulli demostró en Ars Conjectandi (1713) la primera versión de la ley de los grandes números, y Pierre-Simon Laplace sistematizó la disciplina a comienzos del siglo XIX.',
      'En 1933 Andréi Kolmogórov dio a la probabilidad una base axiomática: toda probabilidad está entre 0 y 1, la del espacio muestral completo es 1, y la de la unión de sucesos incompatibles es la suma de sus probabilidades. De estos axiomas se derivan todas las reglas.'
    ]},
    { h: '¿Qué significa «probable»?', p: [
      'La interpretación clásica define la probabilidad como el cociente entre casos favorables y posibles cuando todos son igual de probables. La frecuentista la entiende como la frecuencia relativa a la que tiende un suceso tras muchas repeticiones. La bayesiana la interpreta como un grado de creencia racional que se actualiza con la evidencia. Las tres comparten las mismas reglas matemáticas, pero difieren en lo que esas reglas describen.'
    ]},
    { h: 'Reglas esenciales', p: [
      'La probabilidad de que un suceso no ocurra es 1 menos la de que ocurra. La de que ocurra A o B es la suma de ambas menos la de que ocurran a la vez. La probabilidad condicionada P(A|B) es la de A sabiendo que ha ocurrido B. Dos sucesos son independientes si saber que uno ocurrió no cambia la probabilidad del otro; solo entonces la probabilidad conjunta es el producto de ambas.',
      'El teorema de Bayes, publicado de forma póstuma en 1763, relaciona P(A|B) con P(B|A): permite pasar de la probabilidad de un síntoma dada una enfermedad a la probabilidad de la enfermedad dado el síntoma, teniendo en cuenta la frecuencia base de la enfermedad.'
    ]},
    { h: 'Cuando la intuición falla', p: [
      'La falacia del jugador consiste en creer que, tras una racha, el resultado contrario «se debe»: en el casino de Montecarlo, en 1913, la bola cayó en negro 26 veces seguidas y muchos apostadores perdieron grandes sumas confiando en el rojo. Pero una ruleta no tiene memoria. La ley de los grandes números habla de frecuencias a largo plazo, no de compensaciones a corto plazo.'
    ]}
  ],
  concepts: [
    ['Espacio muestral', 'Conjunto de todos los resultados posibles de un experimento aleatorio.'],
    ['Suceso', 'Subconjunto del espacio muestral al que se asigna una probabilidad.'],
    ['Independencia', 'Propiedad de dos sucesos cuando saber de uno no altera la probabilidad del otro.'],
    ['Probabilidad condicionada', 'Probabilidad de un suceso dado que otro ha ocurrido: P(A|B).'],
    ['Teorema de Bayes', 'Regla para actualizar probabilidades con evidencia nueva considerando la frecuencia base.'],
    ['Ley de los grandes números', 'Al repetir un experimento, la frecuencia observada tiende a la probabilidad.'],
    ['Falacia del jugador', 'Creer que los resultados pasados de un proceso aleatorio independiente influyen en los futuros.']
  ],
  examples: [
    { t: 'La prueba médica', p: 'Una enfermedad afecta al 1 % de la población. Una prueba la detecta en el 90 % de los enfermos y da falso positivo en el 9 % de los sanos. Si alguien da positivo, ¿qué probabilidad tiene de estar enfermo? De cada 1.000 personas, 10 están enfermas y 9 darán positivo; de las 990 sanas, unas 89 también darán positivo. Solo 9 de 98 positivos están enfermos: alrededor del 9 %, no del 90 %. Ignorar la frecuencia base es uno de los errores más comunes, incluso entre profesionales.' },
    { t: 'El problema del cumpleaños', p: 'En un grupo de solo 23 personas, la probabilidad de que al menos dos compartan cumpleaños supera el 50 % (un 50,7 %). Parece poco porque pensamos en coincidir con nosotros, pero lo relevante es el número de parejas posibles: 253.' },
    { t: 'Monty Hall', p: 'En un concurso hay tres puertas; tras una hay un premio. Eliges una; el presentador, que sabe dónde está el premio, abre otra vacía y te ofrece cambiar. Cambiar gana con probabilidad 2/3. Cuando Marilyn vos Savant lo explicó en 1990 en la revista Parade, recibió miles de cartas, muchas de matemáticos, asegurando que se equivocaba. No se equivocaba.' }
  ],
  cases: [
    { t: 'El caso Sally Clark', p: 'En 1999 Sally Clark fue condenada en el Reino Unido por la muerte de sus dos hijos. Un perito afirmó que la probabilidad de dos muertes súbitas del lactante en una familia así era de 1 entre 73 millones, multiplicando las probabilidades como si fueran independientes, cuando factores genéticos y ambientales comunes las hacen dependientes. Además, se confundió la probabilidad de la evidencia dada la inocencia con la probabilidad de la inocencia dada la evidencia. La Royal Statistical Society advirtió públicamente del error en 2001 y la condena fue anulada en 2003.' },
    { t: 'Pronósticos meteorológicos', p: 'Un «70 % de probabilidad de lluvia» significa que, en situaciones atmosféricas similares, llovió aproximadamente siete de cada diez veces en la zona pronosticada. Los servicios meteorológicos evalúan su calibración comparando las probabilidades anunciadas con las frecuencias observadas.' }
  ],
  applications: [
    'Medicina: interpretación de pruebas diagnósticas y ensayos clínicos.',
    'Seguros y finanzas: cálculo de primas, gestión del riesgo y valoración de opciones.',
    'Aprendizaje automático: modelos probabilísticos, clasificadores bayesianos e incertidumbre de predicciones.',
    'Justicia: evaluación de pruebas forenses como el ADN.',
    'Ingeniería: fiabilidad de sistemas y control de calidad.'
  ],
  debate: [
    { t: 'Frecuentistas y bayesianos', p: 'La disputa sobre la interpretación de la probabilidad tiene consecuencias prácticas en estadística: cómo construir intervalos, cómo contrastar hipótesis y si es legítimo incorporar conocimiento previo. Hoy ambos enfoques conviven y se usan según el problema.' },
    { t: 'Comunicar el riesgo', p: 'Gerd Gigerenzer y otros han mostrado que expresar los riesgos en frecuencias naturales («9 de cada 98») en lugar de porcentajes condicionados mejora drásticamente la comprensión, tanto del público como de médicos y jueces.' },
    { t: 'Modelos y realidad', p: 'Un modelo probabilístico es tan bueno como sus supuestos. La crisis financiera de 2008 mostró los peligros de subestimar la dependencia entre riesgos y los sucesos extremos.' }
  ],
  summary: [
    'La probabilidad nació con Pascal y Fermat en 1654 y se axiomatizó con Kolmogórov en 1933.',
    'Hay interpretaciones clásica, frecuentista y bayesiana con las mismas reglas matemáticas.',
    'La probabilidad condicionada y el teorema de Bayes son esenciales para razonar con evidencia.',
    'Ignorar la frecuencia base o suponer independencia sin justificación produce errores graves.',
    'Expresar los riesgos en frecuencias naturales mejora su comprensión.'
  ],
  questions: [
    { q: 'Con prevalencia del 1 %, sensibilidad del 90 % y 9 % de falsos positivos, ¿qué probabilidad aproximada hay de estar enfermo tras un positivo?', options: ['90 %', '50 %', '9 %', '1 %'], answer: 2, why: 'Solo 9 de cada 98 positivos corresponden a personas enfermas.' },
    { q: 'En el problema de Monty Hall, ¿qué probabilidad de ganar tiene cambiar de puerta?', options: ['1/3', '1/2', '2/3', '1'], answer: 2, why: 'La puerta inicial conserva 1/3; la restante concentra los 2/3.' },
    { q: 'Tras 10 resultados negros seguidos en una ruleta justa, la probabilidad de rojo en la siguiente tirada…', options: ['Aumenta', 'Disminuye', 'No cambia', 'Es exactamente 1/2'], answer: 2, why: 'Las tiradas son independientes; creer otra cosa es la falacia del jugador. Además, el cero hace que no sea exactamente 1/2.' },
    { q: '¿Qué error estadístico se cometió en el caso Sally Clark?', options: ['Usar frecuencias naturales', 'Suponer independencia entre sucesos dependientes', 'Aplicar correctamente el teorema de Bayes', 'Ignorar la ley de los grandes números'], answer: 1, why: 'Se multiplicaron probabilidades como si las dos muertes fueran independientes.' }
  ],
  bibliography: [
    ['Introduction to Probability', 'Joseph K. Blitzstein y Jessica Hwang', '2014', 'Manual moderno con abundantes ejemplos.'],
    ['Calculated Risks: How to Know When Numbers Deceive You', 'Gerd Gigerenzer', '2002', 'Sobre la comunicación de riesgos y las frecuencias naturales.'],
    ['Ensayo filosófico sobre las probabilidades', 'Pierre-Simon Laplace', '1814', 'Exposición clásica de la interpretación clásica.'],
    ['Grundbegriffe der Wahrscheinlichkeitsrechnung', 'Andréi N. Kolmogórov', '1933', 'Fundamentación axiomática de la probabilidad.']
  ]
};
