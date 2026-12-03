// Área 03 · Fuente: documento ASIGNATURAS.docx
export default {
  id: 'historia',
  num: 3,
  name: 'Historia y civilizaciones',
  short: 'Historia',
  icon: 'landmark',
  tone: 'sky',
  origin: 'original',
  added: '2026-12-01',
  description: 'Grandes civilizaciones, imperios y transformaciones que explican el mundo actual, de las primeras ciudades de Mesopotamia a la economía global.',
  related: ['geopolitica', 'politica', 'economia', 'arte'],
  subjects: [
    {
      id: 'civilizaciones-imperios',
      name: 'Civilizaciones e imperios del mundo antiguo y medieval',
      level: 'Inicial',
      hours: 32,
      description: 'Recorre civilizaciones que crearon la escritura, el Estado, las grandes religiones y redes comerciales intercontinentales, en Asia, Europa y América.',
      objectives: [
        'Situar en el tiempo y el espacio las principales civilizaciones e imperios.',
        'Comparar formas de organización política, económica y religiosa.',
        'Valorar el legado cultural y científico de cada civilización.'
      ],
      resources: [
        ['Armas, gérmenes y acero', 'Jared Diamond', '1997', 'Libro'],
        ['El mundo de la Antigüedad tardía', 'Peter Brown', '1971', 'Libro'],
        ['Gengis Kan y el inicio del mundo moderno', 'Jack Weatherford', '2004', 'Libro'],
        ['The Maya', 'Michael D. Coe', '1966', 'Libro']
      ],
      topics: [
        ['Mesopotamia', 'Entre el Tigris y el Éufrates surgieron las primeras ciudades, la escritura cuneiforme y códigos legales que influyeron en civilizaciones posteriores.', [
          ['Escritura cuneiforme', 'Sistema de signos en tablillas de arcilla desarrollado en Sumer hacia el 3200 a. C.'],
          ['Ciudad-estado', 'Unidad política formada por una ciudad y su territorio, como Ur o Uruk.'],
          ['Código de Hammurabi', 'Compilación de leyes babilónicas grabada hacia el 1750 a. C.']
        ]],
        ['Imperio persa', 'El Imperio aqueménida unió territorios desde el Indo hasta el Egeo con una administración eficaz, caminos reales y tolerancia hacia los pueblos sometidos.', [
          ['Satrapía', 'Provincia del imperio gobernada por un sátrapa en nombre del rey.'],
          ['Camino real', 'Red de rutas con postas que unía Susa con Sardes.'],
          ['Cilindro de Ciro', 'Documento del siglo VI a. C. sobre la conquista de Babilonia por Ciro el Grande.']
        ]],
        ['Imperio gupta', 'Entre los siglos IV y VI la India gupta vivió un florecimiento en matemáticas, astronomía, literatura y arte, a menudo llamado edad clásica.', [
          ['Sistema decimal posicional', 'Notación con cero y valor de posición desarrollada en la India.'],
          ['Aryabhata', 'Matemático y astrónomo del siglo V autor del Aryabhatiya.'],
          ['Sánscrito clásico', 'Lengua literaria de la época, con autores como Kalidasa.']
        ]],
        ['Dinastía Han', 'Durante cuatro siglos la dinastía Han consolidó el Estado imperial chino, el confucianismo oficial y la Ruta de la Seda.', [
          ['Ruta de la Seda', 'Red de rutas comerciales que conectaba China con Asia central y el Mediterráneo.'],
          ['Confucianismo de Estado', 'Adopción de la doctrina confuciana como base de la administración.'],
          ['Exámenes imperiales', 'Mecanismo de selección de funcionarios cuyos antecedentes se sitúan en época Han.']
        ]],
        ['Imperio bizantino', 'La continuación del Imperio romano en Oriente durante mil años, con capital en Constantinopla, derecho romano codificado y cristianismo ortodoxo.', [
          ['Corpus iuris civilis', 'Compilación del derecho romano ordenada por Justiniano en el siglo VI.'],
          ['Constantinopla', 'Capital fundada por Constantino en 330 y conquistada por los otomanos en 1453.'],
          ['Cisma de 1054', 'Ruptura entre las Iglesias de Roma y Constantinopla.']
        ]],
        ['Imperio mongol', 'En el siglo XIII los mongoles crearon el mayor imperio terrestre contiguo de la historia, que conectó Eurasia como nunca antes.', [
          ['Gengis Kan', 'Fundador del imperio, proclamado gran kan en 1206.'],
          ['Pax mongolica', 'Periodo de relativa estabilidad que facilitó el comercio euroasiático.'],
          ['Yam', 'Sistema de postas y relevos para comunicaciones a gran distancia.']
        ]],
        ['Imperio otomano', 'Imperio multiétnico que durante seis siglos unió Anatolia, los Balcanes, Oriente Medio y el norte de África.', [
          ['Sistema de millet', 'Organización de comunidades religiosas con autonomía en asuntos internos.'],
          ['Jenízaros', 'Cuerpo de infantería de élite del ejército otomano.'],
          ['Tanzimat', 'Reformas modernizadoras del siglo XIX.']
        ]],
        ['Civilización maya', 'Civilización mesoamericana con ciudades-estado, escritura jeroglífica plena, calendarios precisos y conocimientos astronómicos avanzados.', [
          ['Cuenta larga', 'Sistema calendárico maya para fechar acontecimientos en largos periodos.'],
          ['Escritura jeroglífica maya', 'Sistema logosilábico capaz de registrar la lengua hablada.'],
          ['Periodo clásico', 'Etapa de máximo desarrollo urbano, aproximadamente entre 250 y 900.']
        ]],
        ['Civilización azteca', 'Los mexicas fundaron Tenochtitlan en 1325 y construyeron una potencia tributaria en el centro de México hasta la conquista española de 1521.', [
          ['Tenochtitlan', 'Capital mexica construida sobre el lago de Texcoco.'],
          ['Triple Alianza', 'Coalición de Tenochtitlan, Texcoco y Tlacopan.'],
          ['Chinampa', 'Parcela agrícola artificial construida sobre zonas lacustres.']
        ]]
      ]
    },
    {
      id: 'transformaciones-modernas',
      name: 'Transformaciones de la era moderna',
      level: 'Intermedio',
      hours: 24,
      description: 'Estudia procesos que crearon el mundo moderno: rupturas religiosas, el comercio atlántico de personas esclavizadas, la formación de Estados nacionales y la integración comercial mundial.',
      objectives: [
        'Explicar las causas y consecuencias de grandes transformaciones de los siglos XVI a XIX.',
        'Analizar el impacto humano y económico de la trata atlántica.',
        'Comparar procesos de modernización y unificación nacional.'
      ],
      resources: [
        ['La Reforma: una historia', 'Diarmaid MacCulloch', '2003', 'Libro'],
        ['La trata de esclavos', 'Hugh Thomas', '1997', 'Libro'],
        ['The Making of Modern Japan', 'Marius B. Jansen', '2000', 'Libro'],
        ['A Splendid Exchange: How Trade Shaped the World', 'William J. Bernstein', '2008', 'Libro']
      ],
      topics: [
        ['Reforma protestante', 'Movimiento religioso iniciado en 1517 que fracturó la cristiandad occidental y transformó la política, la cultura y la educación europeas.', [
          ['Noventa y cinco tesis', 'Texto de Martín Lutero de 1517 contra la venta de indulgencias.'],
          ['Sola scriptura', 'Principio que sitúa la Biblia como única autoridad de fe.'],
          ['Paz de Augsburgo', 'Acuerdo de 1555 que permitió a cada príncipe elegir la confesión de su territorio.']
        ]],
        ['Tráfico transatlántico de personas esclavizadas', 'Entre los siglos XVI y XIX más de 12 millones de africanos fueron deportados a América, un crimen que moldeó economías y sociedades a ambos lados del Atlántico.', [
          ['Comercio triangular', 'Circuito entre Europa, África y América de manufacturas, personas y materias primas.'],
          ['Paso medio', 'Travesía atlántica en condiciones atroces y con alta mortalidad.'],
          ['Abolicionismo', 'Movimiento que logró prohibir la trata y luego la esclavitud en el siglo XIX.']
        ]],
        ['Restauración Meiji', 'Desde 1868 Japón pasó de un régimen feudal aislado a un Estado industrial y militar moderno en apenas una generación.', [
          ['Shogunato Tokugawa', 'Gobierno militar que dirigió Japón entre 1603 y 1868.'],
          ['Juramento de los cinco artículos', 'Declaración de 1868 con los principios del nuevo gobierno.'],
          ['Fukoku kyōhei', 'Lema «país rico, ejército fuerte» de la modernización.']
        ]],
        ['Unificación de Alemania', 'Bajo el liderazgo de Prusia y Otto von Bismarck, los Estados alemanes se unificaron en 1871 tras tres guerras breves.', [
          ['Zollverein', 'Unión aduanera de Estados alemanes creada en 1834.'],
          ['Realpolitik', 'Política basada en intereses y poder más que en principios ideológicos.'],
          ['Imperio alemán', 'Estado proclamado en Versalles en enero de 1871.']
        ]],
        ['Historia del comercio mundial', 'De las rutas caravaneras a los contenedores: cómo el intercambio de bienes ha conectado civilizaciones y redistribuido la riqueza.', [
          ['Mercantilismo', 'Doctrina que buscaba acumular metales preciosos mediante superávit comercial.'],
          ['Compañías de las Indias', 'Empresas privilegiadas que dominaron el comercio asiático desde el siglo XVII.'],
          ['Contenedorización', 'Uso de contenedores estándar que abarató el transporte desde los años sesenta.']
        ]]
      ]
    }
  ]
};
