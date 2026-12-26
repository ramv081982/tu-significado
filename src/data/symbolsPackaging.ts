import type { OfficialSymbol } from './types';

export const SYMBOLS_PACKAGING: OfficialSymbol[] = [
  {
    slug: 'cosmetico-pao-tarro-abierto',
    name: 'PAO: Plazo tras apertura (tarro abierto)',
    shortName: 'PAO (6M / 12M)',
    aliases: ['tarro abierto', '12M', '6M', '24M', 'caducidad cosmético', 'period after opening'],
    category: 'empaques-cosmeticos',
    standard: 'Reglamento (CE) 1223/2009 · Anexo VII',
    color: 'negro',
    shape: 'silueta',
    urgency: 'precaucion',
    glyph: 'pkg-pao',
    summary: 'Indica cuántos meses sigue siendo seguro usar un cosmético después de abrirlo por primera vez.',
    meaning:
      'El ícono de un tarro con la tapa abierta acompañado de un número y la letra "M" (por ejemplo, 6M, 12M o 24M) corresponde al Period After Opening (PAO). Se aplica a cosméticos cuya durabilidad mínima sin abrir supera los 30 meses. Una vez roto el sello, el contacto con el aire y las manos degrada conservantes y principios activos.',
    immediateAction:
      'Anota la fecha de apertura en la base del envase o en una etiqueta pequeña y desecha el producto al cumplirse los meses indicados.',
    commonCauses: [
      'Cremas faciales, sérums, protectores solares y bases de maquillaje con vida útil cerrada superior a 30 meses',
      'Champús, geles de ducha y lociones corporales de uso frecuente',
      'Máscaras de pestañas y delineadores líquidos, que suelen llevar plazos cortos (3M o 6M) por riesgo microbiano',
    ],
    doNot:
      'No sigas aplicando un cosmético vencido tras su PAO si presenta cambio de olor, separación de fases o textura alterada, ya que puede causar irritación o infecciones oculares y cutáneas.',
    relatedSlugs: [
      'cosmetico-reloj-arena-caducidad',
      'consultar-folleto-instrucciones',
      'marcado-ce-conformidad-europea',
    ],
  },
  {
    slug: 'cosmetico-reloj-arena-caducidad',
    name: 'Fecha de duración mínima (reloj de arena)',
    shortName: 'Reloj de arena',
    aliases: ['reloj de arena', 'fecha caducidad cosmético', 'best before end', 'duración mínima'],
    category: 'empaques-cosmeticos',
    standard: 'Reglamento (CE) 1223/2009 · Anexo VII',
    color: 'negro',
    shape: 'silueta',
    urgency: 'precaucion',
    glyph: 'pkg-hourglass',
    summary: 'Señala la fecha límite de uso seguro del producto, incluso si permanece cerrado.',
    meaning:
      'El símbolo del reloj de arena sustituye o acompaña a la mención "Utilícese preferentemente antes del final de...". Es obligatorio en cosméticos cuya vida útil total es igual o inferior a 30 meses, siempre que se conserven en condiciones adecuadas. Junto al ícono aparece el mes y el año (o día, mes y año) de vencimiento.',
    immediateAction:
      'Verifica la fecha impresa junto al reloj de arena antes de comprar o usar el envase y guárdalo lejos de fuentes de calor y luz solar directa.',
    commonCauses: [
      'Cosmética natural o con baja carga de conservantes sintéticos',
      'Fórmulas con activos inestables como vitamina C pura, retinol o filtros solares',
      'Productos monodosis o en aerosol presurizado donde el PAO no resulta aplicable',
    ],
    doNot:
      'No confundas este símbolo con la fecha de fabricación ni asumas que el producto dura más por estar sin abrir.',
    relatedSlugs: [
      'cosmetico-pao-tarro-abierto',
      'consultar-folleto-instrucciones',
      'envio-proteger-del-calor-sol',
    ],
  },
  {
    slug: 'consultar-folleto-instrucciones',
    name: 'Consultar folleto o información adjunta',
    shortName: 'Ver folleto',
    aliases: ['mano señalando libro', 'leer prospecto', 'información adjunta', 'etiqueta desplegable'],
    category: 'empaques-cosmeticos',
    standard: 'Reglamento (CE) 1223/2009 · Anexo VII',
    color: 'negro',
    shape: 'silueta',
    urgency: 'informativo',
    glyph: 'pkg-book',
    summary: 'Remite a un prospecto, tarjeta o etiqueta desplegable donde figuran ingredientes y advertencias.',
    meaning:
      'La silueta de una mano apuntando hacia un libro abierto avisa que, por falta de espacio en el envase primario o secundario, parte de la información obligatoria se incluye en un folleto adjunto, una etiqueta de varias capas o una tarjeta dentro de la caja. Suele contener la lista completa de ingredientes (INCI), precauciones de empleo y modo de aplicación.',
    immediateAction:
      'Despega la etiqueta multipágina o busca el prospecto dentro de la caja para revisar alérgenos, tiempos de exposición y advertencias antes del primer uso.',
    commonCauses: [
      'Envases pequeños como labiales, sombras individuales, esmaltes o muestras de viaje',
      'Tintes capilares y productos químicos con instrucciones detalladas de prueba de sensibilidad',
      'Dispositivos electrónicos compactos que remiten al manual de seguridad impreso',
    ],
    doNot:
      'No tires la caja ni el folleto antes de leer las advertencias de uso, especialmente en tintes, exfoliantes ácidos o productos para uso infantil.',
    relatedSlugs: [
      'cosmetico-pao-tarro-abierto',
      'cosmetico-reloj-arena-caducidad',
      'marcado-ce-conformidad-europea',
    ],
  },
  {
    slug: 'marcado-ce-conformidad-europea',
    name: 'Marcado CE de conformidad europea',
    shortName: 'Marcado CE',
    aliases: ['CE', 'conformidad europea', 'certificación CE', 'marcado europeo'],
    category: 'empaques-cosmeticos',
    standard: 'Reglamento (CE) 765/2008',
    color: 'negro',
    shape: 'silueta',
    urgency: 'informativo',
    glyph: 'pkg-ce',
    summary: 'Declara que el fabricante cumple las directivas europeas de seguridad, salud y medio ambiente.',
    meaning:
      'Las letras "CE" trazadas con geometría exacta (dos semicírculos con una separación específica entre ambas letras) constituyen la declaración del fabricante de que el producto satisface los requisitos esenciales de las directivas o reglamentos aplicables en el Espacio Económico Europeo. No es un sello de origen geográfico ni un certificado de calidad comercial, sino un requisito legal de comercialización.',
    immediateAction:
      'Comprueba que las proporciones del logotipo sean correctas y que figuren los datos del fabricante o importador en el envase o manual cuando adquieras juguetes, equipos eléctricos o EPI.',
    commonCauses: [
      'Electrodomésticos, cargadores, fuentes de alimentación y equipos electrónicos',
      'Juguetes infantiles, gafas de sol, mascarillas y equipos de protección individual',
      'Productos sanitarios y maquinaria comercializados en la Unión Europea',
    ],
    doNot:
      'No confundas el marcado CE legítimo con trazos demasiado juntos y sin espaciado proporcional que imitan el logotipo sin respaldar una declaración de conformidad real.',
    relatedSlugs: [
      'contenedor-tachado-raee-weee',
      'consultar-folleto-instrucciones',
      'certificado-fsc-papel-responsable',
    ],
  },
  {
    slug: 'contenedor-tachado-raee-weee',
    name: 'Contenedor tachado (RAEE / WEEE)',
    shortName: 'RAEE / WEEE',
    aliases: ['basura tachada', 'contenedor con ruedas tachado', 'residuo electrónico', 'WEEE', 'RAEE'],
    category: 'empaques-cosmeticos',
    standard: 'Directiva 2012/19/UE · EN 50419',
    color: 'negro',
    shape: 'silueta',
    urgency: 'precaucion',
    glyph: 'pkg-weee',
    summary: 'Prohíbe desechar el equipo o batería en la basura doméstica común y exige recogida selectiva.',
    meaning:
      'El contenedor de basura con ruedas cruzado por un aspa identifica residuos de aparatos eléctricos y electrónicos (RAEE / WEEE), así como pilas y acumuladores. Cuando lleva una barra negra horizontal debajo, indica que el equipo se comercializó después del 13 de agosto de 2005. Estos productos contienen metales pesados y componentes recuperables que deben tratarse en centros autorizados.',
    immediateAction:
      'Lleva el aparato o la batería agotada a un punto limpio, centro de reciclaje municipal o tienda de electrónica con programa de recogida gratuita.',
    commonCauses: [
      'Teléfonos móviles, ordenadores, cables, cargadores y pequeños electrodomésticos',
      'Pilas alcalinas, baterías de litio y luminarias LED o fluorescentes',
      'Juguetes con circuitos electrónicos o sonido alimentados por batería',
    ],
    doNot:
      'No arrojes aparatos con este símbolo al contenedor de residuos orgánicos ni al de envases domésticos, y nunca perfores ni incineres sus baterías.',
    relatedSlugs: [
      'marcado-ce-conformidad-europea',
      'consultar-folleto-instrucciones',
      'certificado-fsc-papel-responsable',
    ],
  },
  {
    slug: 'envio-fragil-copa-rota',
    name: 'Frágil: manipular con cuidado (copa)',
    shortName: 'Frágil',
    aliases: ['copa rota', 'copa de vidrio', 'paquete frágil', 'fragile', 'ISO 780'],
    category: 'empaques-cosmeticos',
    standard: 'ISO 780 · Símbolo 1',
    color: 'negro',
    shape: 'silueta',
    urgency: 'precaucion',
    glyph: 'pkg-fragile',
    summary: 'Advierte que el contenido puede romperse por golpes, caídas o presión excesiva.',
    meaning:
      'La silueta de una copa de cristal (en ocasiones con una grieta) es el pictograma internacional de la norma ISO 780 para mercancía frágil. Indica a transportistas, operarios de almacén y destinatarios que el paquete debe manipularse sin lanzarlo, golpearlo ni someterlo a cargas pesadas encima.',
    immediateAction:
      'Sujeta la caja por la base con ambas manos, colócala sobre una superficie estable y evita apoyar otros bultos pesados sobre ella.',
    commonCauses: [
      'Envíos con vidrio, cerámica, porcelana o botellas de bebidas y cosméticos',
      'Pantallas, televisores, discos duros y equipos electrónicos sensibles a impactos',
      'Instrumentos ópticos, de laboratorio o piezas moldeadas delicadas',
    ],
    doNot:
      'No dejes caer el paquete desde altura, no lo lances durante la carga ni lo coloques en la base de una pila de cajas pesadas.',
    relatedSlugs: [
      'envio-este-lado-arriba',
      'envio-apilamiento-maximo',
      'envio-no-usar-cuter-cuchilla',
    ],
  },
  {
    slug: 'envio-este-lado-arriba',
    name: 'Este lado hacia arriba (doble flecha)',
    shortName: 'Este lado arriba',
    aliases: ['dos flechas arriba', 'this side up', 'posición vertical', 'no voltear'],
    category: 'empaques-cosmeticos',
    standard: 'ISO 780 · Símbolo 3',
    color: 'negro',
    shape: 'silueta',
    urgency: 'precaucion',
    glyph: 'pkg-up',
    summary: 'Indica la orientación vertical obligatoria en la que debe transportarse y almacenarse la caja.',
    meaning:
      'Dos flechas paralelas apuntando hacia arriba sobre una línea horizontal base señalan la postura correcta del embalaje durante todo el ciclo logístico. Mantener esta orientación evita derrames de líquidos, desplazamientos de piezas internas o esfuerzos estructurales sobre lados no reforzados del empaque.',
    immediateAction:
      'Mantén el bulto siempre con las flechas apuntando al techo durante la carga, el traslado, el almacenamiento y la apertura.',
    commonCauses: [
      'Botellas, bidones, pinturas y envases con líquidos o válvulas de ventilación',
      'Electrodomésticos con compresor (refrigeradores, aires portátiles) donde el aceite puede desplazarse',
      'Equipos electrónicos o muebles con protecciones internas diseñadas solo para apoyo inferior',
    ],
    doNot:
      'No acuestes, inclines ni pongas boca abajo la caja, aunque el embalaje parezca rígido por fuera.',
    relatedSlugs: [
      'envio-fragil-copa-rota',
      'envio-apilamiento-maximo',
      'envio-proteger-de-la-lluvia',
    ],
  },
  {
    slug: 'envio-proteger-de-la-lluvia',
    name: 'Proteger de la humedad y la lluvia (paraguas)',
    shortName: 'Proteger de lluvia',
    aliases: ['paraguas con gotas', 'mantener seco', 'keep dry', 'proteger humedad'],
    category: 'empaques-cosmeticos',
    standard: 'ISO 780 · Símbolo 6',
    color: 'negro',
    shape: 'silueta',
    urgency: 'precaucion',
    glyph: 'pkg-rain',
    summary: 'Indica que el embalaje y su contenido deben mantenerse secos y resguardados de la humedad.',
    meaning:
      'El pictograma de un paraguas abierto bajo gotas de agua advierte que la exposición a lluvia, salpicaduras o ambientes muy húmedos daña la mercancía o debilita el cartón corrugado hasta hacerlo colapsar. Exige almacenamiento bajo techo y transporte en vehículos cerrados.',
    immediateAction:
      'Guarda el paquete en un lugar cubierto, seco y elevado del suelo húmedo; si llega mojado, revisa el interior antes de firmar la recepción.',
    commonCauses: [
      'Cajas de cartón con libros, papelería, textiles o muebles de tablero aglomerado',
      'Equipos eléctricos, componentes electrónicos y piezas metálicas propensas a corrosión',
      'Alimentos secos, polvos, harinas, medicamentos y cosméticos higroscópicos',
    ],
    doNot:
      'No dejes la caja a la intemperie, sobre pisos mojados ni en sótanos con condensación elevada.',
    relatedSlugs: [
      'envio-proteger-del-calor-sol',
      'envio-fragil-copa-rota',
      'envio-este-lado-arriba',
    ],
  },
  {
    slug: 'envio-proteger-del-calor-sol',
    name: 'Proteger del calor y radiación solar',
    shortName: 'Proteger del calor',
    aliases: ['sol y techo', 'mantener lejos del calor', 'keep away from heat', 'no exponer al sol'],
    category: 'empaques-cosmeticos',
    standard: 'ISO 780 · Símbolo 4',
    color: 'negro',
    shape: 'silueta',
    urgency: 'precaucion',
    glyph: 'pkg-sun',
    summary: 'Advierte que las altas temperaturas o la luz solar directa deterioran el contenido.',
    meaning:
      'El símbolo muestra un sol incidiendo sobre un techo que protege un paquete debajo. Según la norma ISO 780, indica que la carga debe mantenerse alejada de radiadores, motores, contenedores recalentados y exposición solar directa para evitar deformaciones, pérdida de propiedades químicas o sobrepresión.',
    immediateAction:
      'Almacena el paquete a la sombra, en un espacio ventilado y lejos de calefactores, ventanas soleadas o carrocerías expuestas al sol.',
    commonCauses: [
      'Cosméticos, cremas, chocolates, ceras y productos termosensibles',
      'Adhesivos, tintas, películas fotográficas y medicamentos con límite de temperatura',
      'Envases presurizados o plásticos que se deforman con el calor acumulado',
    ],
    doNot:
      'No dejes la mercancía dentro de un vehículo cerrado al sol ni apoyada junto a calderas o conductos calientes.',
    relatedSlugs: [
      'envio-proteger-de-la-lluvia',
      'cosmetico-reloj-arena-caducidad',
      'envio-este-lado-arriba',
    ],
  },
  {
    slug: 'envio-no-usar-cuter-cuchilla',
    name: 'No usar cúter ni cuchilla al abrir',
    shortName: 'No usar cúter',
    aliases: ['cúter tachado', 'no cortar con cuchilla', 'do not use blade', 'abrir sin navaja'],
    category: 'empaques-cosmeticos',
    standard: 'Estándar logístico de embalaje',
    color: 'rojo',
    shape: 'silueta',
    urgency: 'precaucion',
    glyph: 'pkg-nocutter',
    summary: 'Advierte que cortar la caja con navaja o cúter puede dañar directamente el producto interior.',
    meaning:
      'Una cuchilla o cúter cruzado por un círculo o trazo de prohibición en rojo señala que el contenido va muy pegado a las paredes o solapas de la caja, sin espacio de holgura. Introducir una hoja afilada para rasgar la cinta adhesiva suele provocar cortes irreparables en telas, cables o acabados.',
    immediateAction:
      'Retira la cinta adhesiva con la mano, usa la lengüeta de apertura fácil si la caja dispone de una, o emplea un abridor de seguridad con tope superficial.',
    commonCauses: [
      'Colchones enrollados al vacío, textiles, tapicería, calzado y prendas de vestir',
      'Embalajes de productos con cables, mangueras o bolsas interiores pegadas al cartón',
      'Cajas de exhibición o coleccionables cuya cubierta interior no debe rayarse',
    ],
    doNot:
      'No claves la punta de un cúter, tijera o cuchillo a lo largo de la junta superior de la caja.',
    relatedSlugs: [
      'envio-fragil-copa-rota',
      'envio-este-lado-arriba',
      'envio-apilamiento-maximo',
    ],
  },
  {
    slug: 'envio-apilamiento-maximo',
    name: 'Límite máximo de apilamiento',
    shortName: 'Apilamiento máx.',
    aliases: ['límite de apilado', 'máximo de cajas', 'stacking limit', 'peso máximo apilado'],
    category: 'empaques-cosmeticos',
    standard: 'ISO 780 · Símbolos 14 y 15',
    color: 'negro',
    shape: 'cuadrado',
    urgency: 'precaucion',
    glyph: 'pkg-stack',
    summary: 'Fija la cantidad máxima de cajas iguales o el peso límite que puede apilarse encima.',
    meaning:
      'El pictograma representa dos cajas superpuestas con un número en la caja superior (por ejemplo, "4" o "50 kg max") o dos barras paralelas con un valor numérico. Indica cuántas unidades idénticas o qué carga máxima soporta el embalaje inferior sin aplastarse ni perder estabilidad durante el transporte o almacenaje.',
    immediateAction:
      'Respeta el número máximo de niveles indicado y alinea las esquinas de las cajas entre sí para distribuir el peso en las aristas más resistentes.',
    commonCauses: [
      'Paletización de electrodomésticos, bebidas o cajas de cartón de resistencia definida',
      'Cargas voluminosas con huecos internos que ceden ante exceso de peso vertical',
      'Almacenes logísticos donde se apilan varios lotes del mismo producto',
    ],
    doNot:
      'No superes el número de cajas indicado ni coloques cargas más pesadas o de menor base sobre el centro de la tapa.',
    relatedSlugs: [
      'envio-fragil-copa-rota',
      'envio-este-lado-arriba',
      'envio-proteger-de-la-lluvia',
    ],
  },
  {
    slug: 'certificado-fsc-papel-responsable',
    name: 'Certificación FSC (gestión forestal responsable)',
    shortName: 'Certificado FSC',
    aliases: ['árbol con palomita', 'FSC', 'bosques responsables', 'papel certificado'],
    category: 'empaques-cosmeticos',
    standard: 'Forest Stewardship Council (FSC-STD-50-001)',
    color: 'verde',
    shape: 'silueta',
    urgency: 'informativo',
    glyph: 'pkg-fsc',
    summary: 'Garantiza que el papel, cartón o madera procede de bosques gestionados de forma responsable o reciclada.',
    meaning:
      'El logotipo del árbol formado con un trazo de verificación junto a las siglas FSC certifica la cadena de custodia del material celulósico. Existen tres etiquetas principales: FSC 100% (fibra virgen de bosques certificados), FSC Reciclado (material recuperado) y FSC Mixto (combinación controlada de fuentes certificadas, recicladas y madera controlada).',
    immediateAction:
      'Al terminar el producto, pliega el envase de cartón o papel limpio y deposítalo en el contenedor de reciclaje de papel y cartón.',
    commonCauses: [
      'Cajas de cosméticos, envases de cartón para alimentos y bolsas de papel comercial',
      'Cuadernos, libros, papel de oficina y pañuelos desechables',
      'Muebles, lápices y utensilios de madera de origen trazable',
    ],
    doNot:
      'No mezcles el cartón limpio con restos de grasa o líquidos si planeas reciclarlo, ya que la fibra manchada pierde aprovechamiento en planta.',
    relatedSlugs: [
      'marcado-ce-conformidad-europea',
      'contenedor-tachado-raee-weee',
      'consultar-folleto-instrucciones',
    ],
  },
];
