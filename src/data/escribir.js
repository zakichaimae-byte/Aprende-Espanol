// Ejercicios de expresión escrita: traducción, construcción y redacción guiada (A1–B2).

export const TRADUCCIONES_ESCRIBIR = [
  {
    id: 'esc-tr-01',
    nivel: 'A1',
    contexto: 'Turismo',
    fr: 'Je voudrais réserver une chambre pour deux nuits.',
    pista: 'Usa «Quisiera reservar...» o «Quiero reservar...»',
    respuestasValidas: [
      'quisiera reservar una habitacion para dos noches',
      'quiero reservar una habitacion para dos noches',
      'me gustaria reservar una habitacion para dos noches',
    ],
    modelo: 'Quisiera reservar una habitación para dos noches.',
  },
  {
    id: 'esc-tr-02',
    nivel: 'A1',
    contexto: 'Presentación',
    fr: 'Je m’appelle Clara et j’habite à Lyon.',
    pista: 'Verbos «llamarse» y «vivir».',
    respuestasValidas: [
      'me llamo clara y vivo en lyon',
      'me llamo clara y habito en lyon',
    ],
    modelo: 'Me llamo Clara y vivo en Lyon.',
  },
  {
    id: 'esc-tr-03',
    nivel: 'A2',
    contexto: 'General',
    fr: 'Hier, mes amis ont visité le musée avec un guide.',
    pista: 'Pretérito perfecto simple del verbo «visitar» (visitaron).',
    respuestasValidas: [
      'ayer mis amigos visitaron el museo con un guia',
      'ayer mis amigos visitaron el museo con una guia',
    ],
    modelo: 'Ayer mis amigos visitaron el museo con un guía.',
  },
  {
    id: 'esc-tr-04',
    nivel: 'B1',
    contexto: 'Tecnología y Datos',
    fr: 'Le tableau de bord affiche les données en temps réel.',
    pista: '«El cuadro de mando muestra...»',
    respuestasValidas: [
      'el cuadro de mando muestra los datos en tiempo real',
      'el panel muestra los datos en tiempo real',
    ],
    modelo: 'El cuadro de mando muestra los datos en tiempo real.',
  },
  {
    id: 'esc-tr-05',
    nivel: 'B2',
    contexto: 'Data y Turismo',
    fr: 'La tarification dynamique s’adapte à la demande prévue.',
    pista: 'Verbo pronominal «adaptarse a».',
    respuestasValidas: [
      'la tarificacion dinamica se adapta a la demanda prevista',
    ],
    modelo: 'La tarificación dinámica se adapta a la demanda prevista.',
  },
]

export const TALLERES_REDACCION = [
  {
    id: 'red-01',
    tipo: 'Presentación personal',
    nivel: 'A1',
    titulo: 'Escribir una presentación personal',
    consignaFr:
      'Rédigez un court texte de présentation (4 à 5 phrases) : prénom, ville, études ou travail, langues parlées et ce que vous aimez faire.',
    vocabularioUtil: ['me llamo', 'soy de', 'estudio / trabajo en', 'hablo', 'en mi tiempo libre'],
    consejos: 'Usa el presente de indicativo y conectores sencillos como «y», «también» y «porque».',
    palabrasClave: ['llamo', 'años', 'vivo', 'estudio', 'gusta'],
    conectores: ['Hola a todos,', 'Me llamo', 'También me gusta', 'Mucho gusto'],
    modelo:
      'Hola a todos,\n\nMe llamo Claire, tengo veinte años y vivo en Lyon. Estudio lingüística y turismo porque me encanta aprender idiomas. Hablo francés, inglés y un poco de español.\n\nEn mi tiempo libre me gusta leer, viajar y cocinar. ¡Mucho gusto!',
  },
  {
    id: 'red-02',
    tipo: 'Mensaje cotidiano',
    nivel: 'A1–A2',
    titulo: 'Redactar un mensaje a un amigo',
    consignaFr:
      'Écrivez un message amical pour proposer d’aller prendre un café samedi après-midi et visiter une exposition.',
    vocabularioUtil: ['quedar', '¿te apetece?', 'el sábado por la tarde', 'tomar un café', 'nos vemos'],
    consejos: 'En un mensaje informal utiliza «tú» y signos de apertura (¿, ¡) al empezar preguntas y exclamaciones.',
    palabrasClave: ['hola', 'sábado', 'café', 'exposición', 'abrazo'],
    conectores: ['¿Qué tal?', '¿Te apetece…?', 'Podemos quedar a las…', 'Un abrazo'],
    modelo:
      '¡Hola, Sofía! ¿Qué tal?\n\n¿Te apetece quedar este sábado por la tarde? Podemos tomar un café en el centro y luego visitar la exposición de fotografía en el museo.\n\nSi te parece bien, nos vemos a las cinco en la plaza. ¡Un abrazo!',
  },
  {
    id: 'red-03',
    tipo: 'Email turístico',
    nivel: 'A2',
    titulo: 'Escribir un email de confirmación de reserva',
    consignaFr:
      'Rédigez un court e-mail à un hôtel à Madrid pour confirmer votre arrivée tardive (22h30) et demander si le transfert depuis l’aéroport est disponible.',
    vocabularioUtil: ['confirmar la reserva', 'llegada tardía', 'traslado al aeropuerto', 'de antemano'],
    consejos: 'En un correo formal emplea «ustedes» y cierra con una fórmula cortés como «Un cordial saludo».',
    palabrasClave: ['estimados', 'reserva', 'llegada', 'traslado', 'gracias'],
    conectores: ['Por favor', 'Además', 'Muchas gracias de antemano', 'Un cordial saludo'],
    modelo:
      'Estimados señores:\n\nLes escribo para confirmar mi reserva a nombre de Claire Moreau del 12 al 15 de mayo. Mi vuelo aterriza por la noche, por lo que mi llegada será alrededor de las 22:30.\n\nAdemás, quisiera saber si ofrecen servicio de traslado privado desde el aeropuerto.\n\nMuchas gracias de antemano.\nUn cordial saludo,\nClaire Moreau',
  },
  {
    id: 'red-04',
    tipo: 'Descripción',
    nivel: 'A2',
    titulo: 'Describir a una persona cercana',
    consignaFr:
      'Décrivez un membre de votre famille ou un ami proche : apparence, caractère et ce que vous aimez partager ensemble.',
    vocabularioUtil: ['tiene el pelo…', 'es muy amable', 'siempre sonríe', 'nos gusta', 'compartimos'],
    consejos: 'Distingue bien «es» (cualidades permanentes: es simpático, es alto) de «tiene» (rasgos físicos: tiene los ojos verdes).',
    palabrasClave: ['es', 'tiene', 'pelo', 'carácter', 'juntos'],
    conectores: ['En cuanto a su carácter', 'Además', 'Lo que más valoro es', 'Siempre'],
    modelo:
      'Mi mejor amigo se llama Lucas. Es alto, tiene el pelo castaño y siempre lleva una sonrisa.\n\nEn cuanto a su carácter, es muy paciente, alegre y generoso. Además, escucha con mucha atención cuando alguien tiene un problema.\n\nLos fines de semana compartimos caminatas por la montaña y cocinamos platos nuevos juntos.',
  },
  {
    id: 'red-05',
    tipo: 'Relato cotidiano',
    nivel: 'A2–B1',
    titulo: 'Contar una jornada o un viaje reciente',
    consignaFr:
      'Racontez une journée de voyage mémorable en utilisant le passé simple (indefinido) et quelques marqueurs temporels.',
    vocabularioUtil: ['primero', 'a mediodía', 'por la tarde', 'visitamos', 'probamos', 'fue inolvidable'],
    consejos: 'Ordena el relato cronológicamente con «por la mañana», «después», «al final del día».',
    palabrasClave: ['primero', 'luego', 'tarde', 'probamos', 'viaje'],
    conectores: ['El primer día', 'Por la mañana', 'Al mediodía', 'Finalmente'],
    modelo:
      'El primer día de mi viaje a Granada fue inolvidable. Por la mañana caminé por las calles blancas del Albaicín y saqué muchas fotos.\n\nAl mediodía probamos unas tapas deliciosas en una plaza tranquila. Por la tarde visitamos la Alhambra y vimos el atardecer frente a Sierra Nevada.\n\nFinalmente regresamos al hotel cansados pero muy felices.',
  },
  {
    id: 'red-06',
    tipo: 'Párrafo y opinión',
    nivel: 'B1–B2',
    titulo: 'Dar su opinión sobre el aprendizaje de idiomas',
    consignaFr:
      'Rédigez un paragraphe argumenté (5 à 7 lignes) expliquant pourquoi il est utile de pratiquer à la fois l’écrit, l’oral et la culture.',
    vocabularioUtil: ['en mi opinión', 'permite comprender', 'sin embargo', 'en conclusión', 'comunicarse'],
    consejos: 'Presenta una tesis clara, dos argumentos y una conclusión breve.',
    palabrasClave: ['opinión', 'cultura', 'comunicarse', 'práctica', 'conclusión'],
    conectores: ['En mi opinión,', 'En primer lugar,', 'Por otro lado,', 'En conclusión,'],
    modelo:
      'En mi opinión, aprender una lengua extranjera requiere equilibrar la gramática con la práctica comunicativa y cultural. En primer lugar, leer y escuchar contenidos auténticos permite adquirir vocabulario natural en contexto.\n\nPor otro lado, conocer las costumbres y la historia de los países hispanohablantes ayuda a comunicarse con mayor empatía y respeto.\n\nEn conclusión, combinar todas las destrezas hace que el aprendizaje sea más motivador y eficaz.',
  },
  {
    id: 'red-07',
    tipo: 'Reclamación formal',
    nivel: 'B1',
    titulo: 'Reclamación por incidencia en el alojamiento',
    consignaFr:
      'Rédigez un message poli mais ferme à la réception pour signaler que la climatisation ne fonctionne pas et demander une solution rapide.',
    vocabularioUtil: ['incidencia', 'aire acondicionado', 'servicio técnico', 'lo antes posible', 'atentamente'],
    consejos: 'Describe el problema de forma objetiva y formula una petición concreta y educada.',
    palabrasClave: ['habitación', 'aire', 'funciona', 'solución', 'atención'],
    conectores: ['Me pongo en contacto con ustedes porque', 'Sin embargo', 'Les agradecería que', 'Atentamente'],
    modelo:
      'Estimado equipo de recepción:\n\nMe pongo en contacto con ustedes porque el aire acondicionado de mi habitación (308) no funciona desde ayer por la tarde.\n\nLes agradecería que enviaran al servicio técnico o que nos ofrecieran un cambio de habitación lo antes posible.\n\nGracias por su atención.\nAtentamente,\nMarc Dubois',
  },
  {
    id: 'red-08',
    tipo: 'Informe profesional',
    nivel: 'B2',
    titulo: 'Resumen breve sobre ocupación y reseñas',
    consignaFr:
      'Rédigez un court message professionnel pour résumer que le taux d’occupation a atteint 85 % et que les avis clients sont très positifs.',
    vocabularioUtil: ['tasa de ocupación', 'previsión inicial', 'reseñas online', 'estrategia actual'],
    consejos: 'Sé directo, claro y apóyate en datos concretos.',
    palabrasClave: ['ocupación', 'datos', 'reseñas', 'satisfacción', 'equipo'],
    conectores: ['Según los datos', 'Por otro lado', 'En conclusión', 'Saludos cordiales'],
    modelo:
      'Hola Laura:\n\nSegún los datos del último trimestre, la tasa de ocupación alcanzó el 85 %, superando la previsión inicial.\n\nPor otro lado, el análisis de las reseñas online refleja un alto nivel de satisfacción con la atención del equipo.\n\nEn conclusión, recomiendo mantener la estrategia actual.\nSaludos cordiales,\nLucas',
  },
]
