import type { OfficialSymbol } from './types';

export const SYMBOLS_SAFETY: OfficialSymbol[] = [
  {
    slug: 'iso-peligro-general-exclamacion',
    name: 'Advertencia de peligro general',
    shortName: 'Peligro general',
    aliases: ['triángulo exclamación', 'atención peligro', 'W001', 'signo de admiración amarillo'],
    category: 'seguridad-iso',
    standard: 'ISO 7010 · W001',
    color: 'ambar',
    shape: 'triangulo',
    urgency: 'precaucion',
    glyph: 'iso-general',
    summary: 'Advierte un riesgo no especificado por otro pictograma y remite al texto o señal complementaria.',
    meaning:
      'El triángulo amarillo con borde negro y signo de exclamación (ISO 7010 W001) señala la existencia de un peligro general que requiere atención inmediata. Casi siempre va acompañado de un cartel adicional con texto que detalla la naturaleza exacta del riesgo, como maquinaria automática, desniveles o sustancias irritantes.',
    immediateAction:
      'Detente, lee la leyenda o señal complementaria junto al triángulo y aplica las medidas de precaución antes de avanzar o manipular el equipo.',
    commonCauses: [
      'Equipos industriales o paneles que encierran varios riesgos simultáneos',
      'Zonas en mantenimiento temporal, obras o accesos con condiciones cambiantes',
      'Etiquetas de productos con advertencias específicas detalladas en el manual',
    ],
    doNot:
      'No ignores el pictograma por ser genérico ni accedas a la zona sin verificar qué riesgo concreto describe el aviso adjunto.',
    relatedSlugs: [
      'iso-piso-resbaladizo',
      'iso-riesgo-electrico-alta-tension',
      'iso-prohibido-el-paso',
    ],
  },
  {
    slug: 'iso-riesgo-electrico-alta-tension',
    name: 'Riesgo eléctrico / Alta tensión',
    shortName: 'Riesgo eléctrico',
    aliases: ['rayo amarillo', 'alta tensión', 'peligro electricidad', 'W012', 'electrocución'],
    category: 'seguridad-iso',
    standard: 'ISO 7010 · W012',
    color: 'ambar',
    shape: 'triangulo',
    urgency: 'critico',
    glyph: 'iso-electric',
    summary: 'Advierte peligro grave de descarga eléctrica o arco eléctrico en instalaciones energizadas.',
    meaning:
      'El triángulo amarillo con un rayo negro (ISO 7010 W012) identifica tableros, transformadores, subestaciones, cercas eléctricas o carcasas con partes bajo tensión peligrosa. El contacto directo o la aproximación excesiva a conductores energizados puede provocar electrocución, quemaduras severas o paro cardíaco.',
    immediateAction:
      'Mantén distancia de seguridad, no abras el gabinete ni toques cables expuestos y avisa a personal eléctrico cualificado si detectas chispas, humo o cubiertas dañadas.',
    commonCauses: [
      'Cuadros eléctricos generales, centros de transformación y cuartos técnicos',
      'Maquinaria industrial con motores trifásicos o fuentes de alto voltaje',
      'Equipos electrónicos con condensadores internos que retienen carga tras desconectarse',
    ],
    doNot:
      'No manipules el equipo con las manos mojadas, no uses herramientas sin aislamiento certificado y nunca apagues un fuego eléctrico con agua.',
    relatedSlugs: [
      'iso-peligro-general-exclamacion',
      'iso-prohibido-el-paso',
      'iso-extintor-de-incendios',
    ],
  },
  {
    slug: 'iso-material-inflamable',
    name: 'Material inflamable',
    shortName: 'Inflamable',
    aliases: ['llama amarilla', 'fuego', 'peligro incendio', 'W021', 'GHS02', 'combustible'],
    category: 'seguridad-iso',
    standard: 'ISO 7010 · W021 / SGA GHS02',
    color: 'ambar',
    shape: 'triangulo',
    urgency: 'critico',
    glyph: 'iso-flammable',
    summary: 'Advierte presencia de líquidos, gases o sólidos que arden con facilidad ante calor o chispas.',
    meaning:
      'La silueta de una llama dentro del triángulo amarillo (ISO 7010 W021; equivalente al rombo GHS02 en envases químicos) señala sustancias con bajo punto de inflamación, como solventes, combustibles, aerosoles o gases licuados. Sus vapores pueden inflamarse incluso a distancia si encuentran una fuente de ignición.',
    immediateAction:
      'Elimina cualquier fuente de chispas o llamas abiertas en el área, ventila el espacio y mantén los recipientes cerrados en zonas autorizadas.',
    commonCauses: [
      'Depósitos de gasolina, diésel, gas LP, acetona, alcoholes y diluyentes de pintura',
      'Cabinas de pintura, laboratorios químicos y almacenes de aerosoles',
      'Zonas de carga de baterías o manejo de polvos combustibles en suspensión',
    ],
    doNot:
      'No fumes, no sueldes, no uses encendedores ni conectes herramientas que generen chispas cerca de esta señal.',
    relatedSlugs: [
      'iso-prohibido-fumar',
      'iso-extintor-de-incendios',
      'iso-material-corrosivo',
    ],
  },
  {
    slug: 'iso-sustancia-toxica-veneno',
    name: 'Sustancia tóxica o veneno',
    shortName: 'Tóxico',
    aliases: ['calavera', 'veneno', 'toxicidad aguda', 'W016', 'GHS06'],
    category: 'seguridad-iso',
    standard: 'ISO 7010 · W016 / SGA GHS06',
    color: 'ambar',
    shape: 'triangulo',
    urgency: 'critico',
    glyph: 'iso-toxic',
    summary: 'Advierte productos cuya inhalación, ingestión o contacto cutáneo puede resultar mortal o muy grave.',
    meaning:
      'La calavera sobre tibias cruzadas (ISO 7010 W016; equivalente al rombo GHS06 en etiquetas químicas) identifica sustancias de toxicidad aguda elevada. Pequeñas cantidades absorbidas por vía oral, respiratoria o dérmica pueden causar intoxicación severa o fallo orgánico.',
    immediateAction:
      'Consulta la ficha de datos de seguridad (FDS) antes de manipular el producto, utiliza protección respiratoria y guantes específicos, y trabaja bajo extracción localizada.',
    commonCauses: [
      'Plaguicidas, herbicidas concentrados, rodenticidas y reactivos de laboratorio',
      'Gases tóxicos industriales como cloro, amoníaco anhidro o monóxido de carbono',
      'Disolventes como metanol y sales metálicas pesadas de uso técnico',
    ],
    doNot:
      'No comas, bebas ni guardes alimentos en el área, no trasvases el producto a botellas de bebidas y no lo manipules sin el equipo de protección indicado.',
    relatedSlugs: [
      'iso-material-corrosivo',
      'iso-riesgo-biologico',
      'iso-prohibido-el-paso',
    ],
  },
  {
    slug: 'iso-material-corrosivo',
    name: 'Material corrosivo',
    shortName: 'Corrosivo',
    aliases: ['tubos de ensayo mano', 'ácido', 'sosa cáustica', 'W023', 'GHS05'],
    category: 'seguridad-iso',
    standard: 'ISO 7010 · W023 / SGA GHS05',
    color: 'ambar',
    shape: 'triangulo',
    urgency: 'critico',
    glyph: 'iso-corrosive',
    summary: 'Advierte sustancias que destruyen tejidos vivos (piel y ojos) y corroen metales al contacto.',
    meaning:
      'El pictograma muestra gotas cayendo desde tubos de ensayo sobre una mano y una superficie metálica (ISO 7010 W023; equivalente a GHS05). Señala ácidos fuertes, bases alcalinas u oxidantes capaces de producir quemaduras químicas profundas en segundos y deteriorar tuberías o recipientes metálicos.',
    immediateAction:
      'Utiliza gafas herméticas o pantalla facial, guantes resistentes a químicos y delantal protector; ubica la ducha de emergencia y el lavaojos más cercanos antes de abrir el envase.',
    commonCauses: [
      'Ácido clorhídrico, ácido sulfúrico de baterías y limpiadores desincrustantes industriales',
      'Hidróxido de sodio (sosa cáustica), destapacaños y desengrasantes alcalinos fuertes',
      'Laboratorios de análisis, plantas de tratamiento de agua y galvanoplastia',
    ],
    doNot:
      'No mezcles ácidos con cloro o bases fuertes, no viertas agua directamente sobre ácido concentrado y nunca manipules el producto sin protección ocular.',
    relatedSlugs: [
      'iso-sustancia-toxica-veneno',
      'iso-material-inflamable',
      'iso-peligro-general-exclamacion',
    ],
  },
  {
    slug: 'iso-riesgo-biologico',
    name: 'Riesgo biológico (biohazard)',
    shortName: 'Riesgo biológico',
    aliases: ['biohazard', 'peligro biológico', 'residuos infecciosos', 'W009', 'RPBI'],
    category: 'seguridad-iso',
    standard: 'ISO 7010 · W009',
    color: 'ambar',
    shape: 'triangulo',
    urgency: 'critico',
    glyph: 'iso-biohazard',
    summary: 'Advierte presencia de agentes biológicos infecciosos, muestras clínicas o residuos biocontaminados.',
    meaning:
      'El símbolo internacional de bioseguridad formado por tres medias lunas entrelazadas sobre un círculo central (ISO 7010 W009) señala áreas, contenedores o equipos con microorganismos patógenos, toxinas biológicas o material contaminado con sangre y fluidos corporales.',
    immediateAction:
      'Restringe el acceso únicamente a personal autorizado con protocolos de bioseguridad y utiliza guantes, bata y protección ocular o respiratoria según el nivel de contención.',
    commonCauses: [
      'Contenedores rígidos para punzocortantes, agujas y residuos peligrosos biológico-infecciosos',
      'Laboratorios de microbiología, bancos de sangre y salas de aislamiento hospitalario',
      'Transporte refrigerado de muestras clínicas y cultivos celulares',
    ],
    doNot:
      'No abras contenedores sellados de residuos biológicos, no reencapuches agujas usadas ni deseches material contaminado en basura común.',
    relatedSlugs: [
      'iso-sustancia-toxica-veneno',
      'iso-radiacion-ionizante',
      'iso-prohibido-el-paso',
    ],
  },
  {
    slug: 'iso-radiacion-ionizante',
    name: 'Radiación ionizante (material radiactivo)',
    shortName: 'Radiación',
    aliases: ['trébol radiactivo', 'rayos X', 'material radiactivo', 'W003', 'radiactividad'],
    category: 'seguridad-iso',
    standard: 'ISO 7010 · W003',
    color: 'ambar',
    shape: 'triangulo',
    urgency: 'critico',
    glyph: 'iso-radiation',
    summary: 'Advierte fuentes de radiación ionizante capaces de dañar células y tejidos por exposición.',
    meaning:
      'El trébol de tres aspas alrededor de un círculo central (ISO 7010 W003) identifica recintos o equipos con emisores de rayos X, rayos gamma o isótopos radiactivos. La protección se basa en tres principios: minimizar el tiempo de exposición, maximizar la distancia y emplear blindaje adecuado.',
    immediateAction:
      'Permanece fuera de la zona controlada si no cuentas con autorización, dosímetro personal y blindaje reglamentario.',
    commonCauses: [
      'Salas de radiología médica, tomografía, medicina nuclear y radioterapia',
      'Equipos industriales de gammagrafía, medidores de densidad y control de soldaduras',
      'Transporte señalizado de fuentes radiactivas selladas y laboratorios nucleares',
    ],
    doNot:
      'No ingreses cuando la luz de aviso de disparo esté encendida ni manipules cápsulas o contenedores con este símbolo sin formación en protección radiológica.',
    relatedSlugs: [
      'iso-riesgo-biologico',
      'iso-prohibido-el-paso',
      'iso-peligro-general-exclamacion',
    ],
  },
  {
    slug: 'iso-piso-resbaladizo',
    name: 'Superficie o piso resbaladizo',
    shortName: 'Piso resbaladizo',
    aliases: ['persona cayendo', 'suelo mojado', 'piso mojado', 'W011', 'riesgo de caída'],
    category: 'seguridad-iso',
    standard: 'ISO 7010 · W011',
    color: 'ambar',
    shape: 'triangulo',
    urgency: 'precaucion',
    glyph: 'iso-slippery',
    summary: 'Advierte falta de adherencia en el suelo por agua, cera, aceite o hielo con riesgo de caída.',
    meaning:
      'El triángulo amarillo con una figura humana perdiendo el equilibrio (ISO 7010 W011) alerta sobre superficies con bajo coeficiente de fricción. Se utiliza tanto en señales fijas en zonas húmedas como en caballetes portátiles durante tareas de limpieza o derrames.',
    immediateAction:
      'Reduce la velocidad al caminar, da pasos cortos, rodea el área mojada si hay ruta alternativa y sujétate a pasamanos si existen.',
    commonCauses: [
      'Pasillos recién fregados o encerados en comercios, oficinas y hospitales',
      'Entradas de edificios en días de lluvia, vestuarios y áreas de piscinas',
      'Talleres mecánicos o cocinas industriales con salpicaduras de aceite o grasa',
    ],
    doNot:
      'No corras, no cargues bultos que impidan ver el suelo ni retires la señal portátil hasta que la superficie esté completamente seca.',
    relatedSlugs: [
      'iso-peligro-general-exclamacion',
      'iso-uso-obligatorio-casco',
      'iso-salida-de-emergencia',
    ],
  },
  {
    slug: 'iso-prohibido-fumar',
    name: 'Prohibido fumar',
    shortName: 'No fumar',
    aliases: ['cigarrillo tachado', 'no smoking', 'espacio libre de humo', 'P002'],
    category: 'seguridad-iso',
    standard: 'ISO 7010 · P002',
    color: 'rojo',
    shape: 'circulo',
    urgency: 'precaucion',
    glyph: 'iso-nosmoking',
    summary: 'Prohíbe encender cigarrillos o tabaco por riesgo de incendio, explosión o normativa sanitaria.',
    meaning:
      'El círculo rojo con banda diagonal sobre un cigarrillo encendido (ISO 7010 P002) establece una prohibición estricta. En entornos industriales y estaciones de servicio previene la ignición de gases o vapores inflamables; en edificios públicos y transporte protege la salud de las personas expuestas al humo.',
    immediateAction:
      'Apaga por completo cualquier cigarrillo antes de entrar en la zona señalizada y utiliza únicamente las áreas exteriores habilitadas.',
    commonCauses: [
      'Gasolineras, depósitos de combustibles, talleres de pintura y plantas químicas',
      'Hospitales, escuelas, oficinas, restaurantes y transporte público',
      'Áreas cercanas a cilindros de oxígeno medicinal o sistemas de almacenamiento de gas',
    ],
    doNot:
      'No fumes ni uses vapeadores o encendedores en la zona, y nunca arrojes colillas en papeleras cercanas a materiales combustibles.',
    relatedSlugs: [
      'iso-material-inflamable',
      'iso-extintor-de-incendios',
      'iso-prohibido-el-paso',
    ],
  },
  {
    slug: 'iso-prohibido-el-paso',
    name: 'Prohibido el paso a peatones',
    shortName: 'Prohibido el paso',
    aliases: ['peatón tachado', 'acceso restringido', 'no pasar', 'P004'],
    category: 'seguridad-iso',
    standard: 'ISO 7010 · P004',
    color: 'rojo',
    shape: 'circulo',
    urgency: 'critico',
    glyph: 'iso-noentry',
    summary: 'Restringe la entrada a personas a pie por presencia de vehículos pesados, maquinaria o peligros graves.',
    meaning:
      'El círculo rojo con barra diagonal sobre la silueta de una persona caminando (ISO 7010 P004) prohíbe el tránsito peatonal en la zona demarcada. Se instala para evitar atropellos, atrapamientos o exposición de personal no autorizado a procesos peligrosos.',
    immediateAction:
      'Detente antes de la línea o barrera, utiliza el pasillo peatonal señalizado y solicita autorización al responsable de área si necesitas ingresar por trabajo.',
    commonCauses: [
      'Pasillos exclusivos para montacargas, muelles de carga y patios de maniobras',
      'Zonas de operación de robots industriales, grúas puente o maquinaria sin resguardo',
      'Obras civiles, excavaciones y cuartos técnicos de acceso restringido',
    ],
    doNot:
      'No cruces para acortar camino ni levantes cintas o barreras de seguridad aunque no escuches maquinaria en marcha.',
    relatedSlugs: [
      'iso-peligro-general-exclamacion',
      'iso-uso-obligatorio-casco',
      'iso-riesgo-electrico-alta-tension',
    ],
  },
  {
    slug: 'iso-salida-de-emergencia',
    name: 'Salida de emergencia / Ruta de evacuación',
    shortName: 'Salida emergencia',
    aliases: ['hombre corriendo verde', 'ruta de evacuación', 'exit', 'E001', 'E002'],
    category: 'seguridad-iso',
    standard: 'ISO 7010 · E001 / E002',
    color: 'verde',
    shape: 'cuadrado',
    urgency: 'informativo',
    glyph: 'iso-exit',
    summary: 'Señala la puerta o dirección segura hacia el exterior durante una evacuación.',
    meaning:
      'El recuadro verde con la silueta blanca de una persona avanzando hacia una puerta abierta (ISO 7010 E001 hacia la izquierda, E002 hacia la derecha) identifica rutas de escape y salidas de emergencia. Suele fabricarse con material fotoluminiscente o iluminación autónoma para seguir visible en caso de corte eléctrico o humo.',
    immediateAction:
      'En caso de alarma de incendio, sismo o fuga, sigue la dirección de la señal con calma hasta alcanzar el exterior y dirígete al punto de encuentro.',
    commonCauses: [
      'Pasillos, escaleras presurizadas y puertas con barra antipánico en edificios públicos',
      'Centros comerciales, hoteles, cines, hospitales y naves industriales',
      'Estaciones de transporte subterráneo y túneles peatonales',
    ],
    doNot:
      'No bloquees nunca puertas ni pasillos de evacuación con cajas o mobiliario, y no utilices ascensores durante una emergencia.',
    relatedSlugs: [
      'iso-punto-de-encuentro',
      'iso-extintor-de-incendios',
      'iso-piso-resbaladizo',
    ],
  },
  {
    slug: 'iso-extintor-de-incendios',
    name: 'Ubicación de extintor de incendios',
    shortName: 'Extintor',
    aliases: ['matafuegos', 'equipo contra incendios', 'F001', 'extinguidor rojo'],
    category: 'seguridad-iso',
    standard: 'ISO 7010 · F001',
    color: 'rojo',
    shape: 'cuadrado',
    urgency: 'informativo',
    glyph: 'iso-extinguisher',
    summary: 'Indica el punto exacto donde se encuentra instalado un extintor portátil contra incendios.',
    meaning:
      'El recuadro rojo con la silueta blanca de un extintor y una pequeña llama (ISO 7010 F001) permite localizar rápidamente el equipo de primera intervención ante un conato de incendio. Debe colocarse a una altura visible y mantenerse libre de obstáculos en todo momento.',
    immediateAction:
      'Ante un fuego incipiente, verifica que el tipo de extintor corresponda a la clase de fuego (A, B, C o K), retira el pasador, apunta a la base de las llamas y presiona la maneta manteniendo una ruta de escape a tu espalda.',
    commonCauses: [
      'Pasillos de oficinas, locales comerciales, cocinas y estacionamientos',
      'Talleres, almacenes con material inflamable y cuartos eléctricos',
      'Vehículos de transporte de pasajeros y mercancías peligrosas',
    ],
    doNot:
      'No uses un extintor de agua sobre equipos eléctricos energizados ni sobre aceite hirviendo, y no intentes combatir un incendio propagado si el humo compromete tu salida.',
    relatedSlugs: [
      'iso-material-inflamable',
      'iso-salida-de-emergencia',
      'iso-punto-de-encuentro',
    ],
  },
  {
    slug: 'iso-punto-de-encuentro',
    name: 'Punto de encuentro / Reunión en emergencia',
    shortName: 'Punto encuentro',
    aliases: ['punto de reunión', 'zona segura', 'assembly point', 'E007'],
    category: 'seguridad-iso',
    standard: 'ISO 7010 · E007',
    color: 'verde',
    shape: 'cuadrado',
    urgency: 'informativo',
    glyph: 'iso-assembly',
    summary: 'Marca la zona exterior segura donde deben reunirse las personas tras evacuar un edificio.',
    meaning:
      'El cuadrado verde con cuatro flechas apuntando hacia un grupo de figuras humanas en el centro (ISO 7010 E007) señala el área designada para el conteo de personal y visitantes tras una evacuación. Se ubica lejos de fachadas vidriadas, cables eléctricos, tanques de gas y accesos de bomberos.',
    immediateAction:
      'Tras salir del inmueble por la ruta de evacuación, acude directamente a este punto, repórtate con el brigadista o responsable y permanece ahí hasta recibir la orden de regreso.',
    commonCauses: [
      'Plazas exteriores, patios amplios y estacionamientos despejados de edificios y escuelas',
      'Plantas industriales, parques logísticos y campus universitarios',
      'Planes de evacuación ante incendios, sismos o fugas de gas',
    ],
    doNot:
      'No regreses al edificio a buscar objetos personales ni abandones el punto de encuentro sin avisar, para evitar que los equipos de rescate busquen personas ausentes.',
    relatedSlugs: [
      'iso-salida-de-emergencia',
      'iso-extintor-de-incendios',
      'iso-peligro-general-exclamacion',
    ],
  },
  {
    slug: 'iso-uso-obligatorio-casco',
    name: 'Uso obligatorio de casco de seguridad',
    shortName: 'Casco obligatorio',
    aliases: ['casco azul', 'protección de la cabeza', 'EPI cabeza', 'M014'],
    category: 'seguridad-iso',
    standard: 'ISO 7010 · M014',
    color: 'azul',
    shape: 'circulo',
    urgency: 'precaucion',
    glyph: 'iso-helmet',
    summary: 'Exige llevar casco de protección certificado para ingresar o trabajar en el área.',
    meaning:
      'El círculo azul con la silueta blanca de una cabeza protegida por un casco (ISO 7010 M014) indica obligación estricta de usar protección craneal. Previene lesiones graves por caída de objetos, golpes contra estructuras bajas o contacto accidental con conductores eléctricos cuando se usa casco dieléctrico.',
    immediateAction:
      'Colócate un casco certificado en buen estado, ajusta el arnés interior y abrocha el barboquejo si trabajas en altura antes de cruzar el acceso.',
    commonCauses: [
      'Obras de construcción, demoliciones, andamios y excavaciones',
      'Almacenes con estanterías altas, grúas puente y manejo de cargas suspendidas',
      'Plantas industriales, minas, astilleros y mantenimiento eléctrico',
    ],
    doNot:
      'No ingreses sin casco ni utilices uno agrietado, deformado, vencido o que haya recibido un impacto fuerte previamente.',
    relatedSlugs: [
      'iso-prohibido-el-paso',
      'iso-peligro-general-exclamacion',
      'iso-riesgo-electrico-alta-tension',
    ],
  },
];
