// Diálogos y conversaciones graduadas para la comprensión oral (Escuchar).
// Estructura preparada para añadir archivos .mp3 reales en public/audio/ mediante el campo `audioUrl`.

export const CONTEXTOS_ESCUCHAR = ['Cotidiano', 'Turismo', 'Aeropuerto', 'Entrevista', 'Historias', 'Profesional', 'Acentos hispanos']
export const NIVELES_ESCUCHAR = ['A1', 'A2', 'B1', 'B2', 'C1']

const BASE = import.meta.env.BASE_URL || '/'
const imgEscuchar = (archivo) => (archivo ? `${BASE}images/ESCUCHAR/${encodeURIComponent(archivo)}` : null)

const IMAGENES_ESCUCHAR = {
  'esc-01': {
    archivo: 'Presentación personal en un intercambio lingüístico.png',
    alt: 'Ilustración de audio: Dos estudiantes conversando en una cafetería durante un intercambio lingüístico',
  },
  'esc-02': {
    archivo: 'Llegada al hotel registro en recepción.png',
    alt: 'Ilustración de audio: Viajero entregando su documento en la recepción de un hotel para hacer el registro',
  },
  'esc-03': {
    archivo: 'Pidiendo tapas en una terraza.png',
    alt: 'Ilustración de audio: Dos amigos pidiendo tapas a un camarero en una terraza soleada en España',
  },
  'esc-04': {
    archivo: 'En el aeropuerto facturación y embarque.png',
    alt: 'Ilustración de audio: Pasajera con pasaporte y maleta en el mostrador de facturación y embarque del aeropuerto',
  },
  'esc-05': {
    archivo: 'Voseo y café en Buenos Aires.png',
    alt: 'Ilustración de audio: Dos amigos conversando con café y mate en una cafetería tradicional de Buenos Aires',
  },
  'esc-06': {
    archivo: 'Reunión sobre ocupación y tarifas de verano.png',
    alt: 'Ilustración de audio: Equipo directivo analizando gráficos de ocupación y tarifas hoteleras en una reunión',
  },
  'esc-07': {
    archivo: 'Entrevista a una guía de turismo sostenible en Costa Rica.png',
    alt: 'Ilustración de audio: Periodista entrevistando a una guía de ecoturismo en la selva tropical de Costa Rica',
  },
  'esc-08': {
    archivo: 'Despliegue técnico y debate sobre inteligencia artificial.png',
    alt: 'Ilustración de audio: Equipo técnico debatiendo sobre despliegue y sesgo algorítmico de inteligencia artificial',
  },
}

const AUDIOS_BASE = [
  {
    id: 'esc-01',
    titulo: 'Presentación personal en un intercambio lingüístico',
    nivel: 'A1',
    contexto: 'Cotidiano',
    duracion: '1 min',
    acento: 'España (es-ES)',
    lang: 'es-ES',
    audioUrl: null,
    situacionFr: 'Deux étudiants font connaissance lors d’un café linguistique à Salamanque.',
    dialogo: [
      { hablante: 'Lucía', genero: 'F', es: '¡Hola! Soy Lucía, vivo en Salamanca y estudio traducción.', fr: 'Bonjour ! Je suis Lucía, je vis à Salamanque et j’étudie la traduction.' },
      { hablante: 'Tomás', genero: 'M', es: 'Encantado, Lucía. Me llamo Tomás, soy de Toulouse y llevo dos semanas en España.', fr: 'Enchanté, Lucía. Je m’appelle Tomás, je suis de Toulouse et je suis en Espagne depuis deux semaines.' },
      { hablante: 'Lucía', genero: 'F', es: '¡Hablas español muy bien! ¿Qué te gusta hacer en tu tiempo libre?', fr: 'Tu parles très bien espagnol ! Qu’aimes-tu faire pendant ton temps libre ?' },
      { hablante: 'Tomás', genero: 'M', es: 'Me encanta leer novelas cortas, caminar por el centro y escuchar música en español.', fr: 'J’adore lire des romans courts, me promener dans le centre et écouter de la musique en espagnol.' },
    ],
    vocabulario: [
      { es: 'encantado', fr: 'enchanté' },
      { es: 'llevar dos semanas', fr: 'être quelque part depuis deux semaines' },
      { es: 'tiempo libre', fr: 'temps libre' },
    ],
    preguntas: [
      {
        pregunta: '¿Cuánto tiempo lleva Tomás en España?',
        opciones: ['Dos semanas', 'Dos meses', 'Un año'],
        correcta: 0,
        explicacion: 'Tomás indica: «llevo dos semanas en España».',
      },
      {
        pregunta: '¿Qué estudia Lucía?',
        opciones: ['Traducción', 'Medicina', 'Informática'],
        correcta: 0,
        explicacion: 'Lucía explica que estudia traducción en Salamanca.',
      },
    ],
  },
  {
    id: 'esc-02',
    titulo: 'Llegada al hotel: registro en recepción',
    nivel: 'A1',
    contexto: 'Turismo',
    duracion: '1 min',
    acento: 'España (es-ES)',
    lang: 'es-ES',
    audioUrl: null,
    situacionFr: 'Un voyageur arrive à la réception d’un hôtel à Valence et effectue son enregistrement.',
    dialogo: [
      { hablante: 'Recepcionista', genero: 'F', es: '¡Buenas tardes! Bienvenido al Hotel Mirador. ¿Tiene reserva?', fr: 'Bonjour ! Bienvenue à l’Hôtel Mirador. Avez-vous une réservation ?' },
      { hablante: 'Huésped', genero: 'M', es: 'Sí, buenas tardes. Tengo una habitación doble a nombre de Carlos Martín.', fr: 'Oui, bonjour. J’ai une chambre double au nom de Carlos Martín.' },
      { hablante: 'Recepcionista', genero: 'F', es: 'Perfecto, aquí está su reserva para tres noches con desayuno incluido. ¿Me permite su pasaporte, por favor?', fr: 'Parfait, voici votre réservation pour trois nuits avec petit-déjeuner inclus. Puis-je voir votre passeport, s’il vous plaît ?' },
      { hablante: 'Huésped', genero: 'M', es: 'Claro, aquí tiene. ¿A qué hora se sirve el desayuno?', fr: 'Bien sûr, le voici. À quelle heure est servi le petit-déjeuner ?' },
      { hablante: 'Recepcionista', genero: 'F', es: 'De siete y media a diez y media en el comedor de la primera planta. Su habitación es la 204.', fr: 'De 7h30 à 10h30 dans la salle à manger du premier étage. Votre chambre est la 204.' },
    ],
    vocabulario: [
      { es: 'a nombre de', fr: 'au nom de' },
      { es: 'desayuno incluido', fr: 'petit-déjeuner inclus' },
      { es: 'la primera planta', fr: 'le premier étage' },
    ],
    preguntas: [
      {
        pregunta: '¿Para cuántas noches es la reserva de Carlos?',
        opciones: ['Tres noches', 'Dos noches', 'Cuatro noches'],
        correcta: 0,
        explicacion: 'La recepcionista confirma: «aquí está su reserva para tres noches».',
      },
      {
        pregunta: '¿Dónde se sirve el desayuno?',
        opciones: ['En la primera planta', 'En la terraza', 'En la recepción'],
        correcta: 0,
        explicacion: 'El desayuno se sirve en el comedor de la primera planta.',
      },
    ],
  },
  {
    id: 'esc-03',
    titulo: 'Pidiendo tapas en una terraza',
    nivel: 'A2',
    contexto: 'Cotidiano',
    duracion: '1 min 20 s',
    acento: 'España (es-ES)',
    lang: 'es-ES',
    audioUrl: null,
    situacionFr: 'Deux amis commandent des boissons et des tapas dans un restaurant à Grenade.',
    dialogo: [
      { hablante: 'Camarero', genero: 'M', es: 'Hola, ¿qué les pongo para beber?', fr: 'Bonjour, qu’est-ce que je vous sers à boire ?' },
      { hablante: 'Ana', genero: 'F', es: 'Para mí un agua con gas y una rodaja de limón, por favor.', fr: 'Pour moi une eau gazeuse et une rondelle de citron, s’il vous plaît.' },
      { hablante: 'Luis', genero: 'M', es: 'Y yo quiero un zumo de naranja natural. ¿Qué tapas nos recomienda hoy?', fr: 'Et moi je veux un jus d’orange frais. Quelles tapas nous recommandez-vous aujourd’hui ?' },
      { hablante: 'Camarero', genero: 'M', es: 'La tortilla española acaba de salir y las berenjenas con miel están buenísimas.', fr: 'La tortilla espagnole vient de sortir et les aubergines au miel sont délicieuses.' },
      { hablante: 'Ana', genero: 'F', es: 'Genial, pues ponemos una ración de cada una para compartir.', fr: 'Génial, alors nous prenons une portion de chaque à partager.' },
    ],
    vocabulario: [
      { es: '¿qué les pongo?', fr: 'qu’est-ce que je vous sers ?' },
      { es: 'una rodaja de limón', fr: 'une rondelle de citron' },
      { es: 'para compartir', fr: 'à partager' },
    ],
    preguntas: [
      {
        pregunta: '¿Qué pide Ana para beber?',
        opciones: ['Agua con gas y limón', 'Zumo de naranja natural', 'Un café solo'],
        correcta: 0,
        explicacion: 'Ana pide un agua con gas y una rodaja de limón.',
      },
    ],
  },
  {
    id: 'esc-04',
    titulo: 'En el aeropuerto: facturación y embarque',
    nivel: 'A2',
    contexto: 'Aeropuerto',
    duracion: '1 min 30 s',
    acento: 'México (es-MX)',
    lang: 'es-MX',
    audioUrl: null,
    situacionFr: 'Une passagère enregistre son bagage au comptoir de l’aéroport de Mexico.',
    dialogo: [
      { hablante: 'Agente', genero: 'M', es: 'Buenos días, ¿a dónde viaja hoy?', fr: 'Bonjour, où voyagez-vous aujourd’hui ?' },
      { hablante: 'Viajera', genero: 'F', es: 'Buenos días, vuelo a Oaxaca. Aquí están mi boleto y mi pasaporte.', fr: 'Bonjour, je prends l’avion pour Oaxaca. Voici mon billet et mon passeport.' },
      { hablante: 'Agente', genero: 'M', es: '¿Va a documentar esta maleta o la lleva en cabina?', fr: 'Allez-vous enregistrer cette valise en soute ou la garder en cabine ?' },
      { hablante: 'Viajera', genero: 'F', es: 'Prefiero documentarla, por favor. ¿Cuál es la puerta de embarque?', fr: 'Je préfère l’enregistrer, s’il vous plaît. Quelle est la porte d’embarquement ?' },
      { hablante: 'Agente', genero: 'M', es: 'Su vuelo sale por la puerta doce y el abordaje comienza a las once y cuarto.', fr: 'Votre vol part porte 12 et l’embarquement commence à 11h15.' },
    ],
    vocabulario: [
      { es: 'documentar la maleta', fr: 'enregistrer la valise en soute (Mexique)' },
      { es: 'el boleto', fr: 'le billet (Amérique latine)' },
      { es: 'puerta de embarque', fr: 'porte d’embarquement' },
    ],
    preguntas: [
      {
        pregunta: '¿Qué significa «documentar la maleta» en México?',
        opciones: ['Facturarla para la bodega del avión', 'Subirla al asiento de cabina', 'Comprar un seguro de viaje'],
        correcta: 0,
        explicacion: 'En México se usa «documentar el equipaje» equivalente a «facturar» en España.',
      },
    ],
  },
  {
    id: 'esc-05',
    titulo: 'Voseo y café en Buenos Aires',
    nivel: 'B1',
    contexto: 'Acentos hispanos',
    duracion: '1 min 40 s',
    acento: 'Argentina (es-AR)',
    lang: 'es-AR',
    audioUrl: null,
    situacionFr: 'Conversation amicale à Buenos Aires illustrant le « voseo » argentin et le vocabulaire local.',
    dialogo: [
      { hablante: 'Martín', genero: 'M', es: '¡Che, qué alegría verte! ¿Cómo andás?', fr: 'Hé, quel plaisir de te voir ! Comment vas-tu ?' },
      { hablante: 'Valeria', genero: 'F', es: '¡Todo re bien, Martín! ¿Venís del subte?', fr: 'Tout va super bien, Martín ! Tu viens du métro ?' },
      { hablante: 'Martín', genero: 'M', es: 'Sí, bajé en la plaza y traje medialunas para tomar unos mates en el parque.', fr: 'Oui, je suis descendu sur la place et j’ai apporté des croissants (medialunas) pour boire du maté au parc.' },
      { hablante: 'Valeria', genero: 'F', es: '¡Qué bárbaro! Sentémonos cerca de los árboles.', fr: 'Génial ! Asseyons-nous près des arbres.' },
    ],
    vocabulario: [
      { es: '¿cómo andás?', fr: 'comment vas-tu ? (voseo argentin)' },
      { es: 'el subte', fr: 'le métro (Argentine)' },
      { es: 'las medialunas', fr: 'les croissants (Cono Sur)' },
    ],
    preguntas: [
      {
        pregunta: '¿Qué transporte utilizó Martín para llegar?',
        opciones: ['El metro («el subte»)', 'El autobús', 'La bicicleta'],
        correcta: 0,
        explicacion: 'En Argentina, el metro recibe el nombre de «el subte» (subterráneo).',
      },
    ],
  },
  {
    id: 'esc-06',
    titulo: 'Reunión sobre ocupación y tarifas de verano',
    nivel: 'B1',
    contexto: 'Profesional',
    duracion: '2 min',
    acento: 'España (es-ES)',
    lang: 'es-ES',
    audioUrl: null,
    situacionFr: 'Une directrice d’hôtel et son analyste analysent les réservations estivales et le taux d’occupation.',
    dialogo: [
      { hablante: 'Directora', genero: 'F', es: 'Buenos días, Javier. ¿Cómo evolucionan las reservas para el mes de julio?', fr: 'Bonjour Javier. Comment évoluent les réservations pour le mois de juillet ?' },
      { hablante: 'Javier', genero: 'M', es: 'Muy bien. Ya superamos el ochenta y dos por ciento de ocupación, cinco puntos más que el año pasado.', fr: 'Très bien. Nous dépassons déjà 82 % d’occupation, cinq points de plus que l’an dernier.' },
      { hablante: 'Directora', genero: 'F', es: 'Excelente. ¿Y qué pasa con la tarifa media diaria?', fr: 'Excellent. Et qu’en est-il du tarif journalier moyen ?' },
      { hablante: 'Javier', genero: 'M', es: 'Ha subido un ocho por ciento gracias a las reservas directas en nuestra página web.', fr: 'Il a augmenté de 8 % grâce aux réservations directes sur notre site web.' },
      { hablante: 'Directora', genero: 'F', es: 'Perfecto. Mantengamos esa estrategia y revisemos los datos de cancelación el viernes.', fr: 'Parfait. Gardons cette stratégie et examinons les données d’annulation vendredi.' },
    ],
    vocabulario: [
      { es: 'superar el ochenta por ciento', fr: 'dépasser les quatre-vingts pour cent' },
      { es: 'la tarifa media diaria', fr: 'le tarif journalier moyen' },
      { es: 'revisar los datos', fr: 'examiner les données' },
    ],
    preguntas: [
      {
        pregunta: '¿Qué factor impulsó la subida de la tarifa media diaria?',
        opciones: ['Las reservas directas en la web', 'Una feria internacional', 'Un descuento de última hora'],
        correcta: 0,
        explicacion: 'Javier indica que subió gracias a las reservas directas en la página web.',
      },
    ],
  },
  {
    id: 'esc-07',
    titulo: 'Entrevista a una guía de turismo sostenible en Costa Rica',
    nivel: 'B2',
    contexto: 'Entrevista',
    duracion: '2 min 15 s',
    acento: 'América Central (es-CR / es-MX)',
    lang: 'es-MX',
    audioUrl: null,
    situacionFr: 'Un journaliste interroge une guide locale sur l’écotourisme dans les parcs nationaux.',
    dialogo: [
      { hablante: 'Periodista', genero: 'M', es: 'Camila, ¿qué busca hoy el viajero que visita los bosques nubosos de Costa Rica?', fr: 'Camila, que recherche aujourd’hui le voyageur qui visite les forêts de nuages du Costa Rica ?' },
      { hablante: 'Camila', genero: 'F', es: 'Busca experiencias auténticas en grupos pequeños, observar aves sin alterar su hábitat y apoyar proyectos comunitarios.', fr: 'Il cherche des expériences authentiques en petits groupes, observer les oiseaux sans perturber leur habitat et soutenir des projets communautaires.' },
      { hablante: 'Periodista', genero: 'M', es: '¿Cómo regulan la entrada de visitantes?', fr: 'Comment régulez-vous l’entrée des visiteurs ?' },
      { hablante: 'Camila', genero: 'F', es: 'Limitamos el aforo diario y pedimos reservar con antelación para conservar los senderos.', fr: 'Nous limitons la capacité quotidienne et demandons de réserver à l’avance pour préserver les sentiers.' },
    ],
    vocabulario: [
      { es: 'el aforo diario', fr: 'la jauge / capacité quotidienne' },
      { es: 'sin alterar su hábitat', fr: 'sans perturber son habitat' },
      { es: 'con antelación', fr: 'à l’avance' },
    ],
    preguntas: [
      {
        pregunta: '¿Qué medida aplican para proteger los senderos?',
        opciones: ['Limitar el aforo diario y pedir reserva previa', 'Cerrar el parque seis meses', 'Permitir solo vehículos privados'],
        correcta: 0,
        explicacion: 'Camila explica que limitan el aforo diario y piden reservar con antelación.',
      },
    ],
  },
  {
    id: 'esc-08',
    titulo: 'Despliegue técnico y debate sobre inteligencia artificial',
    nivel: 'C1',
    contexto: 'Profesional',
    duracion: '2 min 30 s',
    acento: 'Colombia (es-CO)',
    lang: 'es-CO',
    audioUrl: null,
    situacionFr: 'Deux spécialistes de données évaluent la fiabilité d’un modèle prédictif avant sa mise en ligne.',
    dialogo: [
      { hablante: 'Sofía', genero: 'F', es: '¿Ya pasaron todas las pruebas de validación del nuevo modelo de recomendación?', fr: 'Tous les tests de validation du nouveau modèle de recommandation sont-ils passés ?' },
      { hablante: 'Diego', genero: 'M', es: 'Sí, la latencia se mantiene por debajo de cincuenta milisegundos y hemos mitigado el sesgo en destinos rurales.', fr: 'Oui, la latence reste inférieure à cinquante millisecondes et nous avons atténué le biais sur les destinations rurales.' },
      { hablante: 'Sofía', genero: 'F', es: 'Estupendo. Asegúrate de mantener una copia de seguridad cifrada antes del despliegue en producción.', fr: 'Super. Assure-toi de conserver une sauvegarde chiffrée avant le déploiement en production.' },
      { hablante: 'Diego', genero: 'M', es: 'Hecho. También configuré alertas automáticas ante cualquier anomalía en los datos de entrada.', fr: 'C’est fait. J’ai aussi configuré des alertes automatiques en cas d’anomalie dans les données d’entrée.' },
    ],
    vocabulario: [
      { es: 'mitigar el sesgo', fr: 'atténuer le biais' },
      { es: 'copia de seguridad cifrada', fr: 'sauvegarde chiffrée' },
      { es: 'despliegue en producción', fr: 'déploiement en production' },
    ],
    preguntas: [
      {
        pregunta: '¿Qué aspecto ético mejoró el equipo antes de lanzar el modelo?',
        opciones: ['Mitigó el sesgo en destinos rurales', 'Eliminó el historial de reservas', 'Desactivó las alertas automáticas'],
        correcta: 0,
        explicacion: 'Diego afirma que han mitigado el sesgo en destinos rurales.',
      },
    ],
  },
]

export const AUDIOS_ESCUCHAR = AUDIOS_BASE.map((a) => {
  const meta = IMAGENES_ESCUCHAR[a.id]
  return meta
    ? {
        ...a,
        archivoImagen: meta.archivo,
        imagen: imgEscuchar(meta.archivo),
        altImagen: meta.alt,
      }
    : a
})
