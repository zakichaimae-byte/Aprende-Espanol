// Biblioteca de textos graduados para la comprensión lectora (A1–C1).

export const DOMINIOS_LECTURA = [
  'Vida cotidiana',
  'Historias',
  'Diálogos',
  'Turismo',
  'Países hispanos',
  'Cultura',
  'Actualidad',
  'Tecnología',
  'Profesional',
]
export const LONGITUDES_LECTURA = ['Corto', 'Medio', 'Largo']
export const NIVELES_LECTURA = ['A1', 'A2', 'B1', 'B2', 'C1']

const BASE = import.meta.env.BASE_URL || '/'
const imgLeer = (archivo) => (archivo ? `${BASE}images/LEER/${encodeURIComponent(archivo)}` : null)

const IMAGENES_LEER = {
  'leer-01': {
    archivo: 'Un sábado en el mercado de Madrid.png',
    alt: 'Ilustración de lectura: Un sábado en el mercado de Madrid, compradora eligiendo naranjas frescas en un puesto tradicional',
  },
  'leer-02': {
    archivo: 'Primer día en la escuela de idiomas.png',
    alt: 'Ilustración de lectura: Primer día en la escuela de idiomas en Madrid con profesores y estudiantes internacionales',
  },
  'leer-03': {
    archivo: 'El reloj olvidado en el tren.png',
    alt: 'Ilustración de lectura: El reloj olvidado en un asiento rojo del tren de alta velocidad hacia Sevilla',
  },
  'leer-04': {
    archivo: 'Colombia café, montañas y dos océanos.png',
    alt: 'Ilustración de lectura: Recolección de café en las montañas andinas de Colombia entre valles y dos océanos',
  },
  'leer-05': {
    archivo: 'Turismo sostenible en la costa andaluza.png',
    alt: 'Ilustración de lectura: Viajeros practicando turismo sostenible en un pueblo blanco de la costa andaluza',
  },
  'leer-06': {
    archivo: 'El ritual compartido del mate en el Cono Sur.png',
    alt: 'Ilustración de lectura: Amigos compartiendo el ritual tradicional del mate al aire libre en el Cono Sur',
  },
  'leer-07': {
    archivo: 'Gestión de una incidencia en una agencia receptiva.png',
    alt: 'Ilustración de lectura: Viajero revisando su reserva con una asesora en una agencia de viajes receptiva',
  },
  'leer-08': {
    archivo: 'Las ciudades hispanas apuestan por barrios caminables.png',
    alt: 'Ilustración de lectura: Plaza soleada de una ciudad hispana con zonas peatonales, terrazas y carril bici',
  },
  'leer-09': {
    archivo: 'Cómo los datos mejoran la experiencia del viajero.png',
    alt: 'Ilustración de lectura: Viajera usando una aplicación inteligente conectada a hoteles, restaurantes y transporte en una ciudad hispana',
  },
  'leer-10': {
    archivo: 'Ética algorítmica e inteligencia artificial en destinos inteligentes.png',
    alt: 'Ilustración de lectura: Especialista y viajera analizando datos urbanos e inteligencia artificial ética en un destino inteligente',
  },
}

const TEXTOS_BASE = [
  {
    id: 'leer-01',
    titulo: 'Un sábado en el mercado de Madrid',
    tipo: 'Vida cotidiana',
    nivel: 'A1',
    dominio: 'Vida cotidiana',
    longitud: 'Corto',
    tiempoLectura: '2 min',
    resumenFr: 'Lucía visite un marché de quartier à Madrid pour acheter des fruits frais et discuter avec les commerçants.',
    parrafos: [
      'Cada sábado por la mañana, Lucía camina hasta el mercado de su barrio en Madrid. El lugar siempre está lleno de colores, aromas de café y voces alegres.',
      'Primero compra naranjas dulces y tomates rojos en el puesto de Antonio. Después, pide una barra de pan caliente en la panadería de la esquina.',
      'Antes de volver a casa, se sienta en una terraza tranquila para leer el periódico y tomar un zumo natural.',
    ],
    vocabulario: [
      { es: 'el puesto', fr: 'l’étal / le stand' },
      { es: 'la esquina', fr: 'le coin de rue' },
      { es: 'zumo natural', fr: 'jus de fruits frais' },
    ],
    preguntas: [
      {
        pregunta: '¿Qué día de la semana va Lucía al mercado?',
        opciones: ['El sábado por la mañana', 'El domingo por la tarde', 'El lunes al mediodía'],
        correcta: 0,
        explicacion: 'El texto comienza indicando: «Cada sábado por la mañana, Lucía camina hasta el mercado».',
      },
      {
        pregunta: '¿Qué compra en la panadería?',
        opciones: ['Una barra de pan caliente', 'Un café con leche', 'Naranjas dulces'],
        correcta: 0,
        explicacion: 'En el segundo párrafo se dice que pide una barra de pan caliente en la panadería.',
      },
    ],
    ejercicioInteractivo: {
      consigna: 'Completa la frase según el texto: «Lucía toma un ___ en una terraza tranquila.»',
      opciones: ['zumo natural', 'té helado', 'batido de fresa'],
      correcta: 0,
      explicacion: 'Al final del texto se indica que toma un zumo natural mientras lee el periódico.',
    },
  },
  {
    id: 'leer-02',
    titulo: 'Primer día en la escuela de idiomas',
    tipo: 'Diálogo',
    nivel: 'A1',
    dominio: 'Diálogos',
    longitud: 'Corto',
    tiempoLectura: '2 min',
    resumenFr: 'Deux nouveaux étudiants se présentent devant la salle de classe le premier jour du cours d’espagnol.',
    parrafos: [
      '— ¡Hola! Buenos días. ¿Es aquí la clase de español A1? —pregunta Hugo con una sonrisa.',
      '— Sí, pasa. Me llamo Sofía y soy de Lyon. ¿Y tú cómo te llamas? —responde la estudiante.',
      '— Soy Hugo, vivo en Bruselas y estudio arquitectura. Tengo muchas ganas de aprender español para viajar por América Latina.',
    ],
    vocabulario: [
      { es: 'con una sonrisa', fr: 'avec un sourire' },
      { es: 'tengo muchas ganas', fr: 'j’ai très envie' },
      { es: 'arquitectura', fr: 'architecture' },
    ],
    preguntas: [
      {
        pregunta: '¿Qué estudia Hugo?',
        opciones: ['Arquitectura', 'Medicina', 'Turismo'],
        correcta: 0,
        explicacion: 'Hugo dice explícitamente: «estudio arquitectura».',
      },
      {
        pregunta: '¿Por qué quiere aprender español Hugo?',
        opciones: ['Para viajar por América Latina', 'Para vivir en Lyon', 'Para cambiar de profesión'],
        correcta: 0,
        explicacion: 'Explica que tiene ganas de aprender español para viajar por América Latina.',
      },
    ],
    ejercicioInteractivo: {
      consigna: '¿De dónde es Sofía?',
      opciones: ['De Lyon', 'De Bruselas', 'De Madrid'],
      correcta: 0,
      explicacion: 'Sofía se presenta diciendo: «Me llamo Sofía y soy de Lyon».',
    },
  },
  {
    id: 'leer-03',
    titulo: 'El reloj olvidado en el tren',
    tipo: 'Pequeña historia',
    nivel: 'A2',
    dominio: 'Historias',
    longitud: 'Medio',
    tiempoLectura: '3 min',
    resumenFr: 'Un voyageur retrouve une montre ancienne dans un train entre Séville et Cordoue et cherche son propriétaire.',
    parrafos: [
      'Cuando Mateo subió al tren de alta velocidad entre Sevilla y Córdoba, encontró un pequeño reloj de bolsillo sobre el asiento de la ventana.',
      'En la parte trasera había una fecha grabada: «14 de mayo de 1984». Mateo decidió entregar el objeto en la oficina de objetos perdidos al llegar a la estación.',
      'Dos días más tarde recibió una llamada inesperada. Era un señor mayor muy emocionado que llevaba años buscando aquel recuerdo familiar y quiso invitarlo a comer para darle las gracias.',
    ],
    vocabulario: [
      { es: 'reloj de bolsillo', fr: 'montre à gousset' },
      { es: 'objetos perdidos', fr: 'objets trouvés' },
      { es: 'emocionado', fr: 'ému' },
    ],
    preguntas: [
      {
        pregunta: '¿Dónde encontró Mateo el reloj?',
        opciones: ['Sobre el asiento del tren', 'En la oficina de la estación', 'En un restaurante de Córdoba'],
        correcta: 0,
        explicacion: 'Mateo encontró el reloj sobre el asiento de la ventana al subir al tren.',
      },
      {
        pregunta: '¿Por qué era importante el reloj para el señor mayor?',
        opciones: ['Era un recuerdo familiar', 'Costaba mucho dinero', 'Lo necesitaba para trabajar'],
        correcta: 0,
        explicacion: 'El texto explica que llevaba años buscando aquel recuerdo familiar.',
      },
    ],
    ejercicioInteractivo: {
      consigna: '¿Qué hizo Mateo con el reloj al llegar a Córdoba?',
      opciones: ['Lo entregó en objetos perdidos', 'Se lo quedó en su maleta', 'Lo vendió en la estación'],
      correcta: 0,
      explicacion: 'Decidió entregar el objeto en la oficina de objetos perdidos.',
    },
  },
  {
    id: 'leer-04',
    titulo: 'Colombia: café, montañas y dos océanos',
    tipo: 'Presentación de país',
    nivel: 'A2',
    dominio: 'Países hispanos',
    longitud: 'Medio',
    tiempoLectura: '3 min',
    resumenFr: 'Découverte de la géographie variée de la Colombie, de Bogotá à la région du café et à la côte caraïbe.',
    parrafos: [
      'Colombia es el único país de América del Sur con costas en el océano Pacífico y en el mar Caribe. Su capital, Bogotá, se encuentra en lo alto de la cordillera de los Andes.',
      'En el Eje Cafetero, las laderas verdes producen uno de los cafés más suaves del mundo. Los visitantes pueden recorrer fincas tradicionales y conocer el proceso del grano desde la cosecha hasta la taza.',
      'En la costa norte, la ciudad amurallada de Cartagena de Indias sorprende por sus balcones llenos de flores, su historia colonial y el ritmo alegre de la cumbia.',
    ],
    vocabulario: [
      { es: 'laderas verdes', fr: 'versants verdoyants' },
      { es: 'cosecha', fr: 'récolte' },
      { es: 'ciudad amurallada', fr: 'ville fortifiée / entourée de remparts' },
    ],
    preguntas: [
      {
        pregunta: '¿Qué característica geográfica distingue a Colombia en Sudamérica?',
        opciones: ['Tiene costas en el Pacífico y el Caribe', 'No tiene montañas', 'Está rodeada únicamente de selva'],
        correcta: 0,
        explicacion: 'Es el único país sudamericano con costas en ambos océanos.',
      },
    ],
    ejercicioInteractivo: {
      consigna: '¿Qué bebida emblemática se cultiva en el Eje Cafetero?',
      opciones: ['El café', 'El mate', 'El té verde'],
      correcta: 0,
      explicacion: 'Las fincas tradicionales del Eje Cafetero producen uno de los cafés más suaves del mundo.',
    },
  },
  {
    id: 'leer-05',
    titulo: 'Turismo sostenible en la costa andaluza',
    tipo: 'Turismo',
    nivel: 'B1',
    dominio: 'Turismo',
    longitud: 'Medio',
    tiempoLectura: '4 min',
    resumenFr: 'Des hôtels côtiers adoptent l’énergie solaire et des circuits locaux pour réduire leur impact environnemental.',
    parrafos: [
      'En los últimos años, varios alojamientos de la costa andaluza han transformado su modelo de gestión para atraer a viajeros comprometidos con el medioambiente.',
      'Estos establecimientos sustituyen los plásticos de un solo uso por materiales reciclables, instalan placas solares y colaboran con productores locales para ofrecer desayunos de kilómetro cero.',
      'Además, los guías turísticos promueven rutas a pie y en bicicleta por senderos señalizados, demostrando que el descanso y la conservación del entorno pueden avanzar juntos.',
    ],
    vocabulario: [
      { es: 'placas solares', fr: 'panneaux solaires' },
      { es: 'kilómetro cero', fr: 'circuit court / local' },
      { es: 'senderos señalizados', fr: 'sentiers balisés' },
    ],
    preguntas: [
      {
        pregunta: '¿Qué medida alimentaria aplican estos hoteles?',
        opciones: ['Colaboran con productores locales', 'Importan productos exóticos', 'Eliminan el desayuno'],
        correcta: 0,
        explicacion: 'Colaboran con productores locales para ofrecer desayunos de kilómetro cero.',
      },
      {
        pregunta: '¿Cómo fomentan la movilidad limpia los guías?',
        opciones: ['Con rutas a pie y en bicicleta', 'Alquilando coches eléctricos de lujo', 'Mediante cruceros diarios'],
        correcta: 0,
        explicacion: 'Los guías promueven rutas a pie y en bicicleta por senderos señalizados.',
      },
    ],
    ejercicioInteractivo: {
      consigna: 'Según el texto, ¿qué sustituyen los hoteles para reducir residuos?',
      opciones: ['Los plásticos de un solo uso', 'Las bicicletas públicas', 'Las ventanas tradicionales'],
      correcta: 0,
      explicacion: 'Sustituyen los plásticos de un solo uso por materiales reciclables.',
    },
  },
  {
    id: 'leer-06',
    titulo: 'El ritual compartido del mate en el Cono Sur',
    tipo: 'Cultura y tradiciones',
    nivel: 'B1',
    dominio: 'Cultura',
    longitud: 'Medio',
    tiempoLectura: '3 min',
    resumenFr: 'Plus qu’une boisson, le maté incarne l’hospitalité et le dialogue en Argentine et en Uruguay.',
    parrafos: [
      'Quien pasea por Montevideo o Buenos Aires descubre rápidamente una escena cotidiana: personas caminando por el parque o sentadas frente al río con un termo bajo el brazo y un mate en la mano.',
      'Esta infusión de yerba mate, heredada de los pueblos guaraníes, sigue un ritual preciso cuando se toma en grupo. Una persona llamada «cebador» prepara la calabaza y la pasa en ronda, siguiendo siempre el mismo orden.',
      'Aceptar un mate significa sumarse a la conversación sin prisas. Por eso, en el Río de la Plata suele decirse que el mate no es solo una bebida, sino una excusa para compartir tiempo.',
    ],
    vocabulario: [
      { es: 'calabaza', fr: 'calebasse (récipient du maté)' },
      { es: 'en ronda', fr: 'en cercle / à tour de rôle' },
      { es: 'sin prisas', fr: 'sans se presser' },
    ],
    preguntas: [
      {
        pregunta: '¿De qué pueblos procede la tradición de la yerba mate?',
        opciones: ['De los pueblos guaraníes', 'De los navegantes fenicios', 'De los artesanos andaluces'],
        correcta: 0,
        explicacion: 'El segundo párrafo señala que es una infusión heredada de los pueblos guaraníes.',
      },
    ],
    ejercicioInteractivo: {
      consigna: '¿Cómo se llama la persona encargada de preparar y servir el mate en grupo?',
      opciones: ['Cebador', 'Anfitrión', 'Camarero'],
      correcta: 0,
      explicacion: 'La persona que prepara y pasa el mate recibe el nombre de «cebador».',
    },
  },
  {
    id: 'leer-07',
    titulo: 'Gestión de una incidencia en una agencia receptiva',
    tipo: 'Artículo profesional',
    nivel: 'B1',
    dominio: 'Profesional',
    longitud: 'Medio',
    tiempoLectura: '3 min',
    resumenFr: 'Procédure professionnelle pour gérer un retard de vol et réorganiser le transfert privé d’un groupe.',
    parrafos: [
      'Cuando un vuelo internacional sufre un retraso superior a dos horas, el equipo de operaciones de la agencia receptiva activa un protocolo inmediato.',
      'En primer lugar, el coordinador verifica la nueva hora estimada de llegada y avisa al conductor del traslado privado para evitar costes innecesarios de espera.',
      'A continuación, informa al hotel sobre la entrada tardía del grupo y envía un mensaje claro y tranquilizador a los viajeros con el nuevo punto de encuentro.',
    ],
    vocabulario: [
      { es: 'agencia receptiva', fr: 'agence réceptive' },
      { es: 'entrada tardía', fr: 'arrivée tardive (late check-in)' },
      { es: 'tranquilizador', fr: 'rassurant' },
    ],
    preguntas: [
      {
        pregunta: '¿Qué hace primero el coordinador ante el retraso del vuelo?',
        opciones: ['Verifica la nueva hora y avisa al conductor', 'Cancela las habitaciones del hotel', 'Pide una compensación a la aerolínea'],
        correcta: 0,
        explicacion: 'En primer lugar verifica la nueva hora estimada de llegada y avisa al conductor.',
      },
    ],
    ejercicioInteractivo: {
      consigna: '¿Qué tipo de mensaje se envía a los viajeros?',
      opciones: ['Claro y tranquilizador con el punto de encuentro', 'Una factura adicional', 'Un cuestionario técnico'],
      correcta: 0,
      explicacion: 'El coordinador envía un mensaje claro y tranquilizador con el nuevo punto de encuentro.',
    },
  },
  {
    id: 'leer-08',
    titulo: 'Las ciudades hispanas apuestan por barrios caminables',
    tipo: 'Actualidad adaptada',
    nivel: 'B2',
    dominio: 'Actualidad',
    longitud: 'Medio',
    tiempoLectura: '4 min',
    resumenFr: 'Plusieurs villes d’Espagne et d’Amérique latine réaménagent leurs quartiers pour favoriser la marche et les transports propres.',
    parrafos: [
      'Desde las «supermanzanas» de Barcelona hasta la ampliación de ciclovías en Bogotá y Ciudad de México, numerosas urbes del mundo hispano están reduciendo el tráfico privado en sus centros históricos.',
      'El objetivo de estos proyectos urbanos es devolver espacio a los peatones, plantar más árboles para combatir las islas de calor y dinamizar el comercio de proximidad.',
      'Aunque al principio algunos conductores mostraron dudas, los estudios posteriores revelan menos contaminación acústica y una mejora notable en la calidad de vida de los vecinos.',
    ],
    vocabulario: [
      { es: 'ciclovías', fr: 'pistes cyclables' },
      { es: 'peatones', fr: 'piétons' },
      { es: 'contaminación acústica', fr: 'pollution sonore' },
    ],
    preguntas: [
      {
        pregunta: '¿Qué beneficio concreto mostraron los estudios posteriores?',
        opciones: ['Menos contaminación acústica y mejor calidad de vida', 'Más atascos en el centro', 'Cierre de los comercios locales'],
        correcta: 0,
        explicacion: 'Los estudios señalan menos contaminación acústica y una mejora de la calidad de vida.',
      },
    ],
    ejercicioInteractivo: {
      consigna: '¿Qué buscan combatir plantando más árboles en las ciudades?',
      opciones: ['Las islas de calor', 'Las lluvias de invierno', 'El turismo rural'],
      correcta: 0,
      explicacion: 'Se plantan más árboles para combatir las islas de calor urbanas.',
    },
  },
  {
    id: 'leer-09',
    titulo: 'Cómo los datos mejoran la experiencia del viajero',
    tipo: 'Artículo tecnológico',
    nivel: 'B2',
    dominio: 'Tecnología',
    longitud: 'Largo',
    tiempoLectura: '5 min',
    resumenFr: 'L’analyse des données de réservation et des avis en ligne permet aux hôtels d’anticiper les attentes des clients.',
    parrafos: [
      'La transformación digital del sector turístico se apoya cada vez más en la ciencia de datos. Hoy en día, las cadenas hoteleras analizan millones de registros anónimos para comprender cuándo reservan los clientes y qué servicios valoran más.',
      'Gracias a los modelos predictivos, un establecimiento puede anticipar picos de demanda, ajustar su tarificación dinámica y reforzar los equipos de recepción en las franjas horarias de mayor llegada.',
      'Por otro lado, el procesamiento del lenguaje natural permite examinar las reseñas publicadas en portales internacionales. Si varios huéspedes mencionan lentitud en el registro o ruido nocturno, la dirección recibe una alerta temprana y puede corregir el problema antes de que afecte a su reputación online.',
    ],
    vocabulario: [
      { es: 'picos de demanda', fr: 'pics de demande' },
      { es: 'franjas horarias', fr: 'créneaux horaires' },
      { es: 'alerta temprana', fr: 'alerte précoce' },
    ],
    preguntas: [
      {
        pregunta: '¿Para qué sirven los modelos predictivos en un hotel según el texto?',
        opciones: ['Anticipar picos de demanda y ajustar precios y turnos', 'Sustituir por completo al personal humano', 'Eliminar las reseñas negativas'],
        correcta: 0,
        explicacion: 'Permiten anticipar picos de demanda, ajustar la tarificación dinámica y reforzar los equipos de recepción.',
      },
      {
        pregunta: '¿Qué aporta el procesamiento del lenguaje natural?',
        opciones: ['Detectar problemas frecuentes en las reseñas de huéspedes', 'Traducir automáticamente los menús', 'Acelerar el wifi de las habitaciones'],
        correcta: 0,
        explicacion: 'Examina las reseñas para detectar incidencias recurrentes y generar alertas tempranas.',
      },
    ],
    ejercicioInteractivo: {
      consigna: '¿Qué analiza el hotel para reforzar los turnos de recepción?',
      opciones: ['Las franjas horarias de mayor llegada', 'Los menús de los restaurantes', 'Las postales turísticas'],
      correcta: 0,
      explicacion: 'Refuerzan la recepción en las franjas horarias con mayor llegada prevista.',
    },
  },
  {
    id: 'leer-10',
    titulo: 'Ética algorítmica e inteligencia artificial en destinos inteligentes',
    tipo: 'Artículo avanzado',
    nivel: 'C1',
    dominio: 'Tecnología',
    longitud: 'Largo',
    tiempoLectura: '5 min',
    resumenFr: 'Réflexion sur la transparence des algorithmes de recommandation et la protection des données dans les Smart Destinations.',
    parrafos: [
      'El concepto de destino turístico inteligente integra sensores urbanos, analítica en tiempo real y sistemas de recomendación basados en inteligencia artificial para distribuir mejor los flujos de visitantes.',
      'Sin embargo, la recopilación masiva de información plantea retos éticos ineludibles: la privacidad de los ciudadanos, el sesgo en los algoritmos que priorizan ciertos comercios y la transparencia en el uso de datos biométricos o de geolocalización.',
      'Por ello, las administraciones públicas europeas exigen arquitecturas basadas en datos agregados y anonimizados, garantizando que la innovación tecnológica sirva al bienestar local y no únicamente al rendimiento comercial.',
    ],
    vocabulario: [
      { es: 'retos éticos ineludibles', fr: 'défis éthiques incontournables' },
      { es: 'sesgo', fr: 'biais' },
      { es: 'datos anonimizados', fr: 'données anonymisées' },
    ],
    preguntas: [
      {
        pregunta: '¿Qué exigen las administraciones europeas para proteger la privacidad?',
        opciones: ['Usar datos agregados y anonimizados', 'Prohibir los sensores urbanos', 'Publicar los datos personales en abierto'],
        correcta: 0,
        explicacion: 'El último párrafo indica que exigen arquitecturas basadas en datos agregados y anonimizados.',
      },
    ],
    ejercicioInteractivo: {
      consigna: '¿Qué problema ético puede aparecer en los sistemas de recomendación turística?',
      opciones: ['El sesgo en los algoritmos que priorizan ciertos comercios', 'La falta de hoteles de lujo', 'El exceso de mapas impresos'],
      correcta: 0,
      explicacion: 'El texto cita el sesgo algorítmico al priorizar ciertos comercios frente a otros.',
    },
  },
]

export const TEXTOS_LECTURA = TEXTOS_BASE.map((t) => {
  const meta = IMAGENES_LEER[t.id]
  return meta
    ? {
        ...t,
        archivoImagen: meta.archivo,
        imagen: imgLeer(meta.archivo),
        altImagen: meta.alt,
      }
    : t
})
