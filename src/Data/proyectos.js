const modulosFotos = import.meta.glob(
  '../assets/img-proyectos/*/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}',
  { eager: true, import: 'default' }
);

// Agrupa esas fotos por carpeta
const fotosPorCarpeta = {};
for (const ruta in modulosFotos) {
  const match = ruta.match(/img-proyectos\/([^/]+)\/([^/]+)$/);
  if (!match) continue;
  const [, carpeta, archivo] = match;
  if (!fotosPorCarpeta[carpeta]) fotosPorCarpeta[carpeta] = [];
  fotosPorCarpeta[carpeta].push({ archivo, url: modulosFotos[ruta] });
}
// Orden numérico "natural" por nombre de archivo dentro de cada carpeta

Object.values(fotosPorCarpeta).forEach((fotos) =>
  fotos.sort((a, b) => a.archivo.localeCompare(b.archivo, undefined, { numeric: true, sensitivity: 'base' }))
);

// Dado el nombre de una carpeta, devuelve imagenes parausar
function fotosDe(carpeta) {
  const fotos = fotosPorCarpeta[carpeta] || [];
  if (fotos.length === 0) return { cover: null, imagenes: [] };

  const portada = fotos.find((f) => /^cover\.(jpg|jpeg|png|webp)$/i.test(f.archivo));

  return {
    cover: (portada || fotos[0]).url,
    imagenes: fotos.map((f) => f.url),
  };
}

export const proyectos = [
  {
    id: 'desierto_nazca',
    nombre: 'nazca',
    nombre_en: 'nazca',
    ubicacion: 'desierto de nazca (400km al sur de lima), perú.',
    ubicacion_en: 'nazca desert (400km south of lima), peru.',
    superficieTerreno: '1ha',
    superficieConstruida: '1400 m2',
    anio: '2005',
    rama: 'arquitectura',
    tipo: 'comercial',
    cliente: 'arquitectum.com.',
    cliente_en: 'arquitectum.com.',
    memoria: 'este albergue destinado a turistas que visitan las famosas "líneas de nazca" -que dispongan de un equipaje mínimo- puedan disfrutar de un lugar higiénico, seguro y económico donde pernoctar y despertar frente a "las pampas de nazca", haciendo de su estadía algo efímero y pasajero, pero precisamente por esto, mucho más trascendente y vital. \n consta de recepción, salón de estar, comedor, 20 habitaciones dobles, sanitarios comunes, cocina y lavandería industrial, administración, 3 habitaciones para personal, enfermería, depósitos varios, balcones-mirador, azotea-terraza-mirador, mirador sobre cumbre de meseta y mirador elevado a través de globo aerostático (entre 100 a 200 mts de altura) y cocheras.',
    memoria_en: 'this lodge designed for tourists visiting the famous "nazca lines" -who have minimal luggage- allows them to enjoy a hygienic, safe, and economical place to spend the night and wake up facing the "nazca pampas", making their stay something ephemeral and fleeting, but precisely because of this, much more transcendent and vital. \n it consists of a reception, living room, dining room, 20 double rooms, shared bathrooms, industrial kitchen and laundry, administration, 3 staff rooms, infirmary, various storage rooms, balcony-viewpoints, roof-terrace-viewpoint, viewpoint on the plateau summit and an elevated viewpoint via a hot air balloon (between 100 to 200 meters high) and parking.',
    carpeta: 'nazca',
    ...fotosDe('nazca'),
  },
  {
    id: 'proyecto-2',
    nombre: 'Concurso Nazca',
    nombre_en: 'Nazca Competition',
    ubicacion: 'desierto de nazca (400km al sur de lima), perú.',
    ubicacion_en: 'nazca desert (400km south of lima), peru.',
    superficieTerreno: '1ha',
    superficieConstruida: '1400 m2',
    anio: '2005',
    rama: 'arquitectura',
    tipo: 'concursos',
    cliente: 'arquitectum.com.',
    cliente_en: 'arquitectum.com.',
    memoria: "concurso de ideas organizado por arquitectum.com.\nel objetivo del observatorio-albergue intenta ser un nuevo modelo de prototipo de hospedaje a nivel mundial, uno en el que lo importante sea el disfrute del paisaje, del medio ambiente y no tanto del confort que pueda brindarle.\nel objetivo de este albergue es en que los turistas -que dispongan de un equipaje mínimo- puedan disfrutar de un lugar higiénico, seguro y económico donde pernoctar y despertar frente a “las pampas de nazca”, haciendo de su estadía algo efímero y pasajero, pero precisamente por esto, mucho más trascendente y vital.\nel concepto básico es evitar un impacto ecológico importante en el lugar. la belleza natural y el paisaje único constituyen las premisas básicas de partida, las cuales serán preservadas, sino que es el principal punto de referencia del proyecto: la arquitectura es creada a partir de la particular atmósfera del lugar, el intenso diálogo con la impresionante escenografía del paisaje y con el clima estático y homogéneo.\ncreo que una torre impacta agresivamente al paisaje, propongo un globo ecológico que respete el ambiente, crea nuevas experiencias y el logro de mayores alturas para la observación.\nedificio escultórico y armónico con el entorno, poderoso por su forma, pero amable porque no agrede. monumental por su grandeza y sereno ya que levita sobre su lecho.\nun objeto que atrae su curiosidad y espíritu aventurero sin distraer su poderío y grandeza.",
    memoria_en: "ideas competition organized by arquitectum.com.\nthe objective of the observatory-lodge attempts to be a new prototype model for lodging worldwide, one in which the important thing is the enjoyment of the landscape, the environment, and not so much the comfort it can provide.\nthe objective of this lodge is that tourists -who have minimal luggage- can enjoy a hygienic, safe and economical place to spend the night and wake up facing the 'nazca pampas', making their stay something ephemeral and fleeting, but precisely because of this, much more transcendent and vital.\nthe basic concept is to avoid a major ecological impact on the site. the natural beauty and the unique landscape constitute the basic starting premises, which will be preserved, but it is also the main reference point of the project: the architecture is created from the particular atmosphere of the place, the intense dialogue with the impressive scenery of the landscape and with the static and homogeneous climate.\ni believe that a tower aggressively impacts the landscape, i propose an ecological balloon that respects the environment, creates new experiences and achieves greater heights for observation.\nsculptural building harmonious with the environment, powerful for its form, but friendly because it does not attack. monumental for its greatness and serene as it levitates over its bed.\nan object that attracts their curiosity and adventurous spirit without distracting its power and greatness.",
    carpeta: 'concurso_nazca',
    ...fotosDe('concurso_nazca'),
  },
  {
    id: 'proyecto-4',
    nombre: 'tienda jungle',
    nombre_en: 'jungle store',
    ubicacion: 'corrientes capital, provincia de corrientes, argentina.',
    ubicacion_en: 'corrientes city, province of corrientes, argentina.',
    superficieConstruida: '30,50m2',
    anio: '2010',
    rama: 'arquitectura',
    tipo: 'comercial',
    cliente: 'jungle.',
    cliente_en: 'jungle.',
    colaboracion: 'en el proyecto colaboro el arquitecto carlos josé alemis.',
    colaboracion_en: 'architect carlos josé alemis collaborated on the project.',
    memoria: "el rediseño y funcionalización de una pequeña tienda de ropas y accesorios para jóvenes.\nla tarea consistía en adaptar lo que fuera un viejo local de comidas al nuevo uso, local sobre la importante peatonal de la capital provincial.\nla variada y numerosa competencia existente exige creatividad en el diseño de fachada con elementos alusivos a la imagen corporativa de la empresa y su prolongación hacia el interior; logrando un resultado novedoso y atractivo para la zona.\nla primera propuesta de fachada consiste en un tratamiento austero del edificio concentrando el diseño en la gráfica de la empresa; otra alternativa más exclusiva requiere el tratamiento de la fachada con revestimiento de madera y acero.",
    memoria_en: "the redesign and functional adaptation of a small clothing and accessories store for young people.\nthe task involved converting a former food establishment—located on a prominent pedestrian street in the provincial capital—for its new purpose.\ngiven the significant and diverse local competition, the design required a creative approach to the storefront, incorporating elements that reflect the company’s corporate identity and extending this aesthetic into the interior. the result is a fresh, innovative space that stands out in the area.\nthe first facade proposal involves an austere treatment of the building, focusing the design on the company’s branding; another, more exclusive alternative entails treating the facade with wood and steel cladding.",
    carpeta: 'tienda_jungle',
    coverContain: true,
    ...fotosDe('tienda_jungle'),
  },
  {
    id: 'proyecto-5',
    nombre: 'club ruta 11',
    nombre_en: 'route 11 club',
    ubicacion: 'resistencia, provincia del chaco, argentina.',
    ubicacion_en: 'resistencia, province of chaco, argentina.',
    superficieTerreno: '7,46ha',
    superficieConstruida: '5.744,75m2',
    anio: '2009',
    rama: 'arquitectura',
    tipo: 'comercial',
    cliente: 'comercial industrial y agropecuaria lange sa.',
    cliente_en: 'commercial, industrial, and agricultural lange sa.',
    memoria: "programa de necesidades\nen los últimos años, en este sector de la ciudad, se fueron construyendo una gran variedad y cantidad de barrios de vivienda, consolidando la zona como residencial de densidad baja.\na este crecimiento lo complementa una necesidad faltante de: esparcimiento y recreación.\nla tarea consiste en el diseño de un club deportivo y social para satisfacer y concentrar dichas actividades sociales.\nprograma de actividades:\nlas actividades principales a desarrollar para satisfacer las necesidades, serán:\nrecepción, estacionamiento, piscinas, quinchos con asadores, buffet, canchas de fútbol, rugby, basketball, hockey, tenis y voley.\ntodas estas necesidades irán acompañadas de sus correspondientes áreas de servicios como ser: oficinas de administración, vestuarios, sanitarios, depósitos, salas de máquinas, etc.-\nmemoria descriptiva:\nla propiedad tiene forma de prisma rectangular alargado con una importante entrada que lo divide en dos sectores importantes (el de menor superficie sobre ruta 11).\norganizamos el programa de forma longitudinal a los lados de un camino serpenteante de vinculación. en el sector sobre la ruta 11 se encuentra el acceso principal en forma diagonal, en una parte el edificio de la recepción con las oficinas administrativas del complejo en dos plantas, sobre la otra mitad los quinchos con asadores rodeados de un importante parquizado.\navanzando hacia el segundo sector de la propiedad, y el más importante en cuanto a superficie, desarrolle el resto de las actividades deportivas y sociales. comenzando por la margen izquierda del camino, viniendo desde el acceso, se encuentra el edificio del “buffet” que consta de dos salones de usos múltiples para aproximadamente 400 personas cada uno, con la posibilidad de unirlos para mayor capacidad, con terrazas para actividades al aire libre, recepción con entrada vehicular, sanitarios, cocinas y áreas de servicios y apoyo.\ncontinua una cancha de hockey/futbol 5 sobre césped con una tribuna, vestuarios, sanitarios y locales de apoyo. a ella continua la zona de piscinas, una para niños, otra de mayores y una olímpica (de mediana dimensión) para nados y salto con trampolín, rodeadas de terrazas soleadas, completa un importante edificio de vestuarios, sanitarios, enfermería, oficinas, salones de juegos de mesa, mini locales comerciales, sala de máquinas para el tratamiento del agua de las piletas y locales de apoyo todo en dos plantas para mayor comodidad.\nen la vereda de enfrente dispuse de dos canchas de tenis sobre polvo de ladrillos, luego quinchos extras con asadores rodeados de parque. es esta línea continua dos canchas de baloncesto con piso de cemento y para terminar y como remate del predio las canchas superpuestas de fútbol y rugby europeo sobre césped con tribuna y local de vestuario, sanitario, enfermería, oficina, depósitos y locales de servicio y apoyo.\ndada la naturaleza de las actividades tratamos de que todas ellas se encuentren rodeadas de parque natural con tratamiento paisajístico prevaleciendo las actividades al aire libre.\ncompleta el complejo una torre-mirador, que aloja los tanques de agua, ubicado sobre el paso entre los dos sectores del predio y espacios de estacionamiento en forma de “espina” sobre el camino vehicular.",
    memoria_en: "program of requirements\nin recent years, a wide variety of residential neighborhoods have been built in this part of the city, establishing the area as a low-density residential zone.\nthis growth has created a need for spaces dedicated to leisure and recreation.\nthe project entails the design of a sports and social club to accommodate and centralize these types of activities.\nprogram of activities:\nthe primary activities to be accommodated include:\nreception, parking, swimming pools, outdoor pavilions with barbecue areas, a snack bar/café, and courts/fields for soccer, rugby, basketball, hockey, tennis, and volleyball.\nthese facilities will be supported by necessary service areas, such as administrative offices, locker rooms, restrooms, storage rooms, mechanical/utility rooms, etc.\ndescriptive overview:\nthe site is shaped like an elongated rectangular prism, with a prominent entrance that divides it into two main sections (the smaller of which fronts route 11).\nthe program is organized longitudinally along a winding, connecting pathway. the main entrance is located on the side facing route 11, positioned diagonally; one part houses the reception building—which includes the complex’s two-story administrative offices—while the other half features outdoor pavilions with barbecue areas, set within extensive landscaped grounds.\nmoving toward the second—and largest—section of the property, the remaining sports and social activities are situated here. starting on the left side of the path (as one approach from the entrance), there is a \"buffet\" building featuring two multi-purpose halls, each accommodating approximately 400 people—with the option to combine them for greater capacity. this building also includes outdoor terraces, a reception area with vehicle access, restrooms, kitchens, and various service and support areas.\nnext is a grass field for hockey and 5-a-side soccer, complete with a grandstand, changing rooms, restrooms, and support facilities.\nadjoining this is the swimming pool complex, which includes a children’s pool, a pool for adults, and an olympic-style (mid-sized) pool for lap swimming and diving. these are surrounded by sun-drenched terraces and a substantial building—spanning two floors for added convenience—that house changing rooms, restrooms, an infirmary, offices, game rooms, small retail spaces, a mechanical room for pool water treatment, and other support facilities.\non the opposite side of the path, i have placed two red-clay tennis courts, followed by several quinchos (open-air pavilions) equipped with grills and set within a landscaped park. further along this same line are two concrete-floored basketball courts. finally, at the far end of the property, there are overlapping grass fields for soccer and rugby, accompanied by a grandstand and a building containing changing rooms, restrooms, an infirmary, an office, storage areas, and various service and support facilities.\ngiven the nature of these activities, the entire area is integrated into a natural, landscaped park setting, with an emphasis on outdoor recreation.\nthe complex is completed by an observation tower—which houses the water tanks—positioned over the passageway between the two sections of the property, along with \"spine-style\" parking spaces arranged along the access road.",
    coverContain: true,
    carpeta: 'club_ruta11',
    ...fotosDe('club_ruta11'),
  },
  {
    id: 'proyecto-6',
    nombre: 'edificio huberto 1°',
    nombre_en: 'huberto 1° building',
    ubicacion: 'resistencia, provincia del chaco, argentina.',
    ubicacion_en: 'resistencia city, chaco province, argentina.',
    superficieTerreno: '775m2 (25m de frente por 31m fondo)',
    superficieTerreno_en: '775 m2 (25m frontage by 31m depth)',
    superficieConstruida: '761,52m2',
    anio: '1993',
    rama: 'arquitectura',
    tipo: 'viviendas',
    cliente: 'familia huberto',
    cliente_en: 'huberto family',
    memoria: "inmueble en zona residencial exclusivo más antigua de la ciudad, con edificaciones bajas o un piso alto, de buenas cualidades constructivas, sobre una de las avenidas principales de acceso y de mejor arquitectura paisajista.\nprograma de necesidades para una misma familia, matrimonio mayor retirados con dos hijos con sus respectivas familias.\nconsta de: una planta baja con cocheras, vestíbulo, salón de usos múltiples y dependencias, asador, piscina y servicios comunes y en altura dos apartamentos de dos dormitorios y otro de tres dormitorios en dúplex.\nse adoptó un partido longitudinal – semi circular de planta libre abierta que conforma buenas superficies de jardinería y espacios circundantes, permitiendo buenas ventilaciones e iluminación natural en todos los locales de todas las plantas.\nel escalonamiento de las plantas sobre el frente y al suroeste permite buenas terrazas para expansiones de las salas de estar hacia la avenida principal.\nsobre la fachada opuesta (medianera noroeste) en edificio se halla separado de la medianera y en todas las plantas de los apartamentos se ubican los lavaderos (abiertos con cerramiento virtual) a efectos de amortiguar el asoleamiento de esa orientación.\nsobre la fachada oeste, en las plantas de los apartamentos se ubican las circulaciones verticales y horizontales, lo que amortigua el asoleamiento de la orientación.\nel acceso principal al edificio es claro y directo, bien diferenciado del salón de usos múltiples y de los espacios comunes.\nla materialidad es tradicional/convencional partiendo de una estructura resistente de tipo independiente con una modulación clara y sencilla en columnas, vigas y losas de h°a°, con los muros solamente de cerramiento del tipo de ladrillos comunes macizos a la vista, todo en color blanco.",
    memoria_en: "the property is located in the city’s oldest exclusive residential area, characterized by low-rise buildings (up to one upper floor) of high-quality construction.\nit is located on one of the main access avenues, which also features the best landscape architecture in the city.\nthe program addresses the needs of a single family—an older, retired couple and their two adult children, each with their own family.\nit comprises a ground floor featuring garages, an entrance lobby, a multi-purpose room with ancillary spaces, a barbecue area, a swimming pool, and shared amenities.\nthe upper levels contain two two-bedroom apartments and one three-bedroom duplex apartment.\nthe design adopts a longitudinal, semi-circular, open-plan layout, which creates generous garden areas and surrounding open space, ensuring effective natural ventilation and daylighting throughout all rooms on every floor.\nthe stepped arrangement of the floor plates along the front (southwest) side creates spacious terraces, allowing the living areas to extend toward the main avenue.\non the opposite side (the northwest boundary), the building is set back from the property line. laundry areas—designed as open spaces with \"virtual\" enclosures—are positioned on each apartment level to provide a buffer against direct sunlight from this orientation.\non the west facade, the vertical and horizontal circulation elements are located along the apartment levels, serving as a buffer against solar exposure from that direction.\nthe main entrance to the building is clear and direct, distinctly separated from the multi-purpose room and the shared common areas.\nthe materiality is traditional/conventional, based on an independent structural system with a clear, simple modulation of reinforced concrete columns, beams, and slabs; the walls serve solely as enclosures and are constructed of exposed solid common brick, all finished in white.",
    carpeta: 'edificio_huberto1ro',
    ...fotosDe('edificio_huberto1ro'),
  },
  {
    id: 'proyecto-7',
    nombre: 'viviendas colectivas',
    nombre_en: 'collective housing',
    ubicacion: 'a designar dentro de la provincia del chaco, argentina.',
    ubicacion_en: 'to be designated within the province of chaco, argentina.',
    superficieTerreno: 'a designar (lote estimado 1200m2)',
    superficieTerreno_en: 'to be determined (estimated lot 1,200 m²)',
    superficieConstruida: '1065m2',
    anio: '1958',
    rama: 'arquitectura',
    tipo: 'viviendas',
    cliente: 'gobierno de la provincia del chaco.',
    cliente_en: 'government of the province of chaco.',
    memoria: "proyecto destinado a varias ciudades de la provincia, en zona residencial, a través de programas de vivienda colectiva, con servicios completos (agua, cloaca, electricidad y calles pavimentadas o con tierra consolida con ripio).\nprograma de necesidades: conjunto de departamentos para una familia tipo, matrimonio con dos hijos escolarizados (dos adultos y dos menores).\nconsta de: una planta baja con tres departamentos de tres ambientes y uno de dos ambientes, vestíbulo, tres pisos de cuatro departamentos de tres ambientes, estar/comedor, dos dormitorios, baño completo, cocina, balcón lavadero y balcón/terraza; subsuelo con servicios y azotea.\ncomo particularidad posee recolección de basura en cada piso con conducto de descarga y compactador de basura en el sótano.\nse adoptó un partido compacto para ser insertado en lotes tipos ubicados en ciudades a designar en el interior de la provincia para atender necesidades de vivienda dentro de los distintos programas de vivienda del estado.\nde forma rectangular de planta cerrada de perímetro libre que forma buenas superficies de jardinería y espacios circundantes, permitiendo buenas ventilaciones e iluminación natural en todos los locales.\nel acceso principal al edificio es claro y directo, bien diferenciado.\nla materialidad es tradicional/convencional partiendo de una estructura resistente de tipo independiente con una modulación clara y sencilla en columnas, vigas y losas de h°a°, con los muros solamente de cerramiento del tipo de ladrillos comunes macizos revocados en su perímetro y ladrillos cerámicos huecos en muros interiores.",
    memoria_en: "a development intended for various cities within the province, located in residential areas. it is part of a collective housing program and includes full utility services (water, sewage, electricity, and paved or gravel-stabilized roads).\nprogram requirements: a collection of apartments designed for a typical family—a couple with two school-age children (two adults and two minors).\nthe building consists of: a ground floor featuring three 3-room apartments and one 2-room apartment, along with a lobby; three upper floors, each containing four 3-room apartments (comprising a living/dining area, two bedrooms, a full bathroom, a kitchen, a laundry balcony, and a terrace/balcony); a basement for utility services; and a rooftop.\na notable feature is the waste collection system, which includes a disposal chute on every floor leading to a trash compactor in the basement.\na compact design was adopted, suitable for standard lots in various cities across the province, to address housing needs under state-sponsored residential programs.\nthe building has a rectangular, enclosed footprint with an open perimeter, creating ample space for gardens and surrounding grounds, while ensuring effective natural ventilation and daylighting in all rooms.\nthe main entrance to the building is clear, direct, and well-defined.\nthe construction follows traditional, conventional methods, utilizing an independent structural system with a clear, simple grid of reinforced concrete columns, beams, and slabs. the exterior envelope consists of solid brick masonry with a rendered finish, while interior walls are constructed using hollow ceramic bricks.",
    carpeta: 'viviendas_colectivas',
    ...fotosDe('viviendas_colectivas'),
  },
  {
    id: 'proyecto-8',
    nombre: 'patio urbano',
    nombre_en: 'urban courtyard',
    ubicacion: 'resistencia, provincia del chaco, argentina.',
    ubicacion_en: 'resistencia city, chaco province, argentina.',
    superficieTerreno: '1581m2',
    superficieConstruida: '200,15m2',
    anio: '1992',
    rama: 'arquitectura',
    tipo: 'comercial',
    cliente: 'empresa comercial',
    cliente_en: 'commercial enterprise',
    memoria: "inmueble en zona residencial exclusivo más antigua de la ciudad, con edificaciones bajas o un piso alto, de buenas cualidades constructivas, sobre una de las avenidas principales de acceso y de mejor arquitectura paisajista.\nprograma de necesidades para desarrollar un espacio de actividades comerciales y recreativas consistente en locales comerciales varios para renta, local gastronómico, salón de usos múltiples destinado a actividades culturales y “patio” al aire libre para las actividades de variada naturaleza, oficinas administrativas y servicios comunes.\nse adoptó un partido central con espacios perimetrales rodeados de grandes espacios verdes de muy buena calidad paisajística, siendo que la provincia se encuentra en la zona térmica muy calidad húmeda se trató de privilegiar los jardines y el arbolado para proveer de sombras y bajar las temperaturas en épocas de verano; con ingresos por ambas calles.\nel escalonamiento de las plantas sobre el frente y al suroeste permite buenas terrazas para expansiones de las salas de estar hacia la avenida principal.\nla materialidad es tradicional/convencional partiendo de una estructura resistente de tipo muro portantes con una modulación clara y sencilla, vigas y losas de h°a°, con los muros portantes del tipo de ladrillos comunes macizos a la vista, todo natural crudo y a la vista.",
    memoria_en: "a property located in one of the city’s oldest, most exclusive residential areas—characterized by low-rise or single-story buildings and high-quality construction—situated along a major access avenue known for its superior landscape architecture.\nthe project brief calls for a space dedicated to commercial and recreational activities, comprising various retail units for lease, a dining establishment, a multi-purpose hall for cultural events, an open-air \"courtyard\" for diverse activities, administrative offices, and shared amenities.\nthe design adopts a central layout with peripheral spaces, all surrounded by extensive, high-quality green areas. given the province’s hot, humid climate, the design prioritizes gardens and tree cover to provide shade and lower temperatures during the summer; access points are provided from both streets.\nthe stepped configuration of the floor levels along the front and the southwest side creates spacious terraces, allowing indoor areas to extend outward toward the main avenue.\nthe material palette is traditional and conventional, featuring a load-bearing wall structure with a clear, simple modular design. it incorporates reinforced concrete beams and slabs, with exposed solid brick load-bearing walls—all left in their raw, natural, and visible state.",
    carpeta: 'patio_urbano',
    ...fotosDe('patio_urbano'),
  },
  
];