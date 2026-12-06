// Cours 10 complet (Catégorie 01 — Fundamentos) : Introducción a la estructura de la lengua española.

export const CURSO_INTRODUCCION_LENGUA = {
  id: 'fund-10-introduccion-lengua',
  categoria: 'fundamentos',
  titulo: 'Introducción a la estructura de la lengua española',
  nivel: 'A1',
  duracion: '25 min',
  descripcion:
    'Mapa panorámico de cómo funciona el español: origen latino, orden de la frase, omisión del sujeto, tratamiento tú/usted y el puente hacia las categorías siguientes.',
  objetivos: [
    'Entender por qué el español resulta transparente y cercano para un hablante de francés.',
    'Dominar las diferencias estructurales esenciales (omisión del sujeto, signos ¿ ¡, tú vs. usted).',
    'Preparar la transición hacia las nueve clases de palabras y la conjugación verbal.',
  ],
  introduccion: [
    'Antes de entrar en el detalle de cada categoría gramatical (sustantivos, verbos, pronombres, tiempos pasados…), conviene tener una visión panorámica del edificio completo del idioma español.',
    'El español es una lengua romance nacida del latín, igual que el francés, el italiano o el portugués, enriquecida históricamente por el árabe (más de 4.000 palabras como almohada, ojalá, azúcar, aceite) y por las lenguas originarias americanas (tomate, chocolate, aguacate, canoa). ¡Ya conoces cientos de palabras españolas aunque acabes de empezar!',
  ],
  definicionEs:
    'La estructura de la lengua española se organiza mediante una morfología flexiva clara (género, número y terminaciones verbales) y un orden sintáctico flexible centrado en el verbo.',
  definicionFr:
    'La structure de l’espagnol repose sur des marques claires (genre, nombre, terminaisons verbales) et une syntaxe souple articulée autour du verbe.',
  explicacionFr: [
    'Pour un francophone, l’espagnol offre quatre grands avantages : 1) Un vocabulaire très proche grâce au latin commun (« nación / nation », « importante / important »). 2) L’absence de pronom sujet obligatoire parce que la fin du verbe indique déjà la personne (« Hablo / Hablas / Hablamos »). 3) Deux degrés de politesse très clairs : « tú » (tutoiement) et « usted » (vouvoiement, qui utilise le verbe à la 3e personne). 4) Une négation ultra simple : on place « no » devant le verbe (« No hablo »).',
    'Cette leçon clôt le module « Fundamentos » : vous avez désormais les bases de lecture, d’accentuation et d’accord nécessaires pour explorer les neuf classes de mots et la conjugaison.',
  ],
  reglas: [
    'Orden básico: Sujeto (opcional) + Verbo + Complementos (Ana lee un libro en la biblioteca).',
    'El sujeto pronominal se omite por defecto y solo se añade para enfatizar o aclarar.',
    'Negación simple: «no» delante del verbo (y delante de los pronombres átonos: No me gusta).',
    'Interrogación y exclamación con signos dobles: ¿…? y ¡…!.',
    'Tratamiento: «tú» / «vosotros» (informal en España; «vos» en Río de la Plata) frente a «usted» / «ustedes» (formal; «ustedes» también informal en América Latina).',
  ],
  tablas: [
    {
      titulo: 'Comparativa rápida: Francés vs. Español',
      conAudio: true,
      columnaAudio: 2,
      cabeceras: ['Aspecto', 'Francés', 'Español', 'Nota útil'],
      filas: [
        ['Sujeto pronominal', 'Je parle espagnol.', 'Hablo español.', 'La terminación «-o» ya indica «yo».'],
        ['Negación', 'Je ne sais pas.', 'No lo sé.', 'Solo «no» antes del verbo y pronombres.'],
        ['Pregunta cerrada', 'Est-ce que tu viens ?', '¿Vienes?', 'Sin equivalente de «est-ce que»; usa ¿…? y entonación.'],
        ['Tratamiento formal', 'Vous parlez (2.ª pl.)', 'Usted habla (3.ª sg.) / Ustedes hablan (3.ª pl.)', '«Usted» usa la conjugación de él/ella.'],
        ['Expresión de existencia', 'Il y a deux hôtels.', 'Hay dos hoteles.', '«Hay» es invariable para singular y plural.'],
      ],
    },
  ],
  comparacion: {
    titulo: 'Cognados y falsos amigos con el francés',
    texto: 'Miles de palabras comparten raíz latina (familia, cultura, turismo), pero vigila algunos falsos amigos clásicos:',
    puntos: [
      '«Embarazada» significa enceinte (no gênée → avergonzada / incómoda).',
      '«Largo» significa long (no large → ancho).',
      '«Salir» significa sortir (no salir → ensuciar).',
      '«Soportar» significa supporter/tolérer (no soutenir → apoyar).',
    ],
  },
  ejemplos: [
    { es: '¿Habla usted español? — Sí, un poco, estudio cada mañana.', fr: 'Parlez-vous espagnol ? — Oui, un peu, j’étudie chaque matin.' },
    { es: 'Hay tres museos interesantes cerca de la plaza.', fr: 'Il y a trois musées intéressants près de la place.' },
    { es: '¡Qué alegría! Mañana empezamos las nueve clases de palabras.', fr: 'Quelle joie ! Demain nous commençons les neuf classes de mots.' },
  ],
  errores: [
    { mal: '*¿Es que tienes un mapa?', bien: '¿Tienes un mapa?', porque: 'En español no existe la fórmula «est-ce que» para hacer preguntas.' },
    { mal: '*Hay un problema? (sin abrir ¿)', bien: '¿Hay un problema?', porque: 'En español los signos ¿ y ¡ siempre se abren y se cierran.' },
  ],
  ejerciciosFaciles: [
    { pregunta: '¿Qué frase suena más natural para decir «J’habite à Madrid»?', opciones: ['Vivo en Madrid.', 'Yo vivir en Madrid.', 'Soy en Madrid.'], correcta: 0, explicacion: 'El verbo conjugado en 1.ª persona («vivo») hace innecesario repetir «yo», y la ubicación usa «en».' },
    { pregunta: '¿Cómo se dice «Il y a trois livres» en español?', opciones: ['Hay tres libros.', 'Hacen tres libros.', 'Son tres libros.'], correcta: 0, explicacion: 'El verbo impersonal «hay» sirve para singular y plural.' },
  ],
  ejerciciosIntermedios: [
    { pregunta: '¿Qué persona del verbo acompaña a «usted»?', opciones: ['3.ª persona del singular (usted tiene)', '2.ª persona del singular (usted tienes)', '2.ª persona del plural (usted tenéis)'], correcta: 0, explicacion: '«Usted» se conjuga siempre en 3.ª persona del singular.' },
    { pregunta: '¿Qué significa el falso amigo «una calle larga»?', opciones: ['Una calle larga (longue)', 'Una calle ancha (large)', 'Una calle sucia'], correcta: 0, explicacion: '«Largo» equivale a «long» en francés; «large» es «ancho».' },
  ],
  ejerciciosAvanzados: [
    { pregunta: 'Elige la traducción exacta de «Vous ne comprenez pas cette règle ?» dirigido con cortesía a una sola persona:', opciones: ['¿No entiende usted esta regla?', '¿No entiendes usted esta regla?', '¿Es que usted no entiende esta regla?'], correcta: 0, explicacion: 'Tratamiento formal singular = «usted» + 3.ª persona («entiende»), con signos ¿…? y sin «est-ce que».' },
  ],
  ejercicios: [
    { pregunta: '¿Qué signo falta en «Cómo te llamas?»?', opciones: ['El signo de apertura «¿»', 'Un punto al final', 'Nada'], correcta: 0, explicacion: 'En español toda pregunta lleva apertura «¿» y cierre «?».' },
    { pregunta: '¿Cuál es el orden habitual de una frase declarativa?', opciones: ['Sujeto (opcional) + Verbo + Complementos', 'Verbo + Complementos + Sujeto obligatorio'], correcta: 0, explicacion: 'El español sigue normalmente el esquema SVO con sujeto pronominal opcional.' },
  ],
  testFinal: [
    { pregunta: '¿Cuál de estas frases es 100% natural y correcta?', opciones: ['No entiendo bien esta palabra; ¿me la puedes repetir, por favor?', 'Yo no entiendo bien esta palabra; ¿es que tú me la puedes repetir?'], correcta: 0, explicacion: 'Omite el «yo» innecesario, coloca «no» ante el verbo y pregunta directamente con ¿…?.' },
  ],
  actividadOral: {
    instruccion: 'Practica la entonación ascendente de pregunta y la naturalidad al omitir el «yo».',
    palabras: [
      { es: 'Hablo español', fr: 'Je parle espagnol' },
      { es: '¿Cómo está usted?', fr: 'Comment allez-vous ?' },
      { es: '¡Mucho gusto!', fr: 'Enchanté !' },
    ],
    frases: [
      'Me llamo Clara, vivo en Lyon y aprendo español paso a paso.',
      '¿Hay una estación de metro cerca de aquí?',
    ],
  },
  resumen:
    'El español se apoya en terminaciones verbales claras (omisión del sujeto), negación directa con «no», signos dobles ¿¡ y distinción entre tú y usted.',
  disponible: true,
}
