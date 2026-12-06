// Curso Completo: El Adverbio (Nivel A1–B2)
// Basado en la Nueva Gramática de la Lengua Española (RAE y ASALE)

export const CURSO_ADVERBIO = {
  id: 'adverbio',
  titulo: 'El adverbio',
  tituloCompleto: 'Curso Completo de Morfosintaxis: El Adverbio y su Invariabilidad',
  subtitulo: 'Aprende las clases de adverbios, la formación en -mente y la diferencia entre Muy y Mucho',

  // A. INTRODUCCIÓN
  introduccion: {
    presentacion: 'El adverbio es la clase de palabra invariable encargada de matizar, precisar o graduar el significado de un verbo, de un adjetivo o de otro adverbio en la oración.',
    rolEnLaLengua: 'En la sintaxis oracional, funciona típicamente como complemento circunstancial (de tiempo, lugar, modo, causa o cantidad) o como modificador directo de un adjetivo («muy claro») o de otro adverbio («bastante cerca»).',
    importancia: 'Sin adverbios no podríamos situar los acontecimientos con exactitud en el tiempo ni en el espacio («ayer», «aquí»), ni graduar la intensidad de nuestras afirmaciones o sentimientos («demasiado», «apenas»).',
    ejemplosIntroductivos: [
      { palabra: 'rápidamente', traduccion: 'rapidement', oracion: 'El atleta corrió rápidamente hacia la meta.' },
      { palabra: 'muy', traduccion: 'très', oracion: 'Esta explicación es muy clara para los estudiantes.' },
      { palabra: 'aquí', traduccion: 'ici', oracion: 'Nosotros nos quedaremos aquí hasta mañana.' },
    ],
  },

  // B. DEFINICIÓN DETALLADA
  definicionDetallada: {
    academica: 'Clase de palabras invariable y tónica cuyos elementos modifican a un verbo, a un adjetivo, a otro adverbio o a un enunciado completo, aportando nociones de lugar, tiempo, modo, cantidad, afirmación, negación o duda.',
    sencilla: 'El adverbio es una palabra comodín que nunca cambia (no tiene masculino, femenino, singular ni plural). Sirve para indicar cómo, cuándo, dónde o en qué medida ocurre una acción.',
    traduccionFr: 'L\'adverbe est un mot invariable (il ne s\'accorde jamais en genre ni en nombre) qui modifie un verbe, un adjectif ou un autre adverbe. Il précise les circonstances de temps, de lieu, de manière ou de quantité.',
    truco: 'Truco para principiantes: Prueba a cambiar la frase al plural: «El chico habla [rápido]» → «Los chicos hablan [rápido]». Si la palabra se queda exactamente igual, ¡es un adverbio invariable!',
    trucoFr: 'Astuce : Mettez la phrase au pluriel. Si le mot ne change pas (pas de -s, pas d\'accord), c\'est un adverbe.',
  },

  // C. CARACTERÍSTICAS GRAMATICALES
  caracteristicas: [
    {
      titulo: 'Invariabilidad morfológica absoluta',
      descripcion: 'Carece de desinencias de género y número. Permanece idéntico tanto si el sujeto es masculino, femenino, singular o plural.',
      detalles: [
        '«Ellas llegaron tarde» (nunca *tardas).',
        '«Comieron mucho» (aquí «mucho» es adverbio invariable, a diferencia del determinante «muchas manzanas»).',
      ],
    },
    {
      titulo: 'Triple función modificadora',
      descripcion: 'El adverbio puede incidir sobre tres categorías gramaticales diferentes.',
      detalles: [
        'Modifica a un verbo: «Camina despacio» (explica la manera de caminar).',
        'Modifica a un adjetivo: «Es muy inteligente» (gradúa la cualidad).',
        'Modifica a otro adverbio: «Vive bastante lejos» (gradúa la distancia).',
      ],
    },
    {
      titulo: 'Modificador oracional o del enunciado',
      descripcion: 'Ciertos adverbios pueden modificar a toda la oración completa, expresando la actitud del hablante.',
      detalles: [
        '«Afortunadamente, no llovió durante la excursión».',
        '«Sinceramente, no creo que esa sea la mejor opción».',
      ],
    },
    {
      titulo: 'Gradación en los adverbios',
      descripcion: 'Aunque invariables, muchos adverbios admiten grados comparativos y superlativos mediante sufijos o cuantificadores.',
      detalles: [
        'Diminutivos afectivos (muy frecuentes en español): cerquita, despacito, prontito, ahorita.',
        'Superlativos en -ísimo: tardísimo, lejísimos, prontísimo.',
      ],
    },
  ],

  // D. CLASIFICACIÓN Y TIPOS
  tiposCompletos: [
    {
      nombre: 'Adverbios de lugar',
      nombreFr: 'Adverbes de lieu',
      definicion: 'Responden a la pregunta «¿Dónde?». Señalan la ubicación o distancia de la acción.',
      ejemplos: ['aquí', 'allí', 'ahí', 'cerca', 'lejos', 'arriba', 'abajo', 'delante', 'detrás'],
      frase: 'El museo está muy cerca de la estación central.',
      fraseFr: 'Le musée est très près de la gare centrale.',
    },
    {
      nombre: 'Adverbios de tiempo',
      nombreFr: 'Adverbes de temps',
      definicion: 'Responden a la pregunta «¿Cuándo?». Sitúan la acción en la línea cronológica.',
      ejemplos: ['hoy', 'ayer', 'mañana', 'ahora', 'después', 'siempre', 'nunca', 'temprano', 'tarde'],
      frase: 'Mañana repasaremos los tiempos verbales.',
      fraseFr: 'Demain nous réviserons les temps verbaux.',
    },
    {
      nombre: 'Adverbios de modo',
      nombreFr: 'Adverbes de manière',
      definicion: 'Responden a la pregunta «¿Cómo?». Indican la manera en que se desarrolla la acción verbal.',
      ejemplos: ['bien', 'mal', 'así', 'despacio', 'deprisa', 'rápidamente', 'fácilmente'],
      frase: 'Resolvió el enigma fácilmente gracias a su astucia.',
      fraseFr: 'Il a résolu l\'énigme facilement grâce à son astuce.',
    },
    {
      nombre: 'Adverbios de cantidad',
      nombreFr: 'Adverbes de quantité',
      definicion: 'Responden a la pregunta «¿Cuánto?». Gradúan la intensidad o magnitud.',
      ejemplos: ['muy', 'mucho', 'poco', 'bastante', 'demasiado', 'más', 'menos', 'casi', 'nada'],
      frase: 'Hemos trabajado mucho para preparar esta lección.',
      fraseFr: 'Nous avons beaucoup travaillé pour préparer cette leçon.',
    },
    {
      nombre: 'Adverbios de afirmación',
      nombreFr: 'Adverbes d\'affirmation',
      definicion: 'Confirman la veracidad de una proposición.',
      ejemplos: ['sí', 'también', 'ciertamente', 'efectivamente', 'seguro'],
      frase: 'Yo también quiero participar en el debate.',
      fraseFr: 'Moi aussi je veux participer au débat.',
    },
    {
      nombre: 'Adverbios de negación',
      nombreFr: 'Adverbes de négation',
      definicion: 'Niegan la acción o rechazan la proposición.',
      ejemplos: ['no', 'tampoco', 'nunca', 'jamás'],
      frase: 'Ella tampoco conoce la ciudad de Toledo.',
      fraseFr: 'Elle non plus ne connaît la ville de Tolède.',
    },
    {
      nombre: 'Adverbios de duda o posibilidad',
      nombreFr: 'Adverbes de doute',
      definicion: 'Expresan incertidumbre o probabilidad sobre el enunciado.',
      ejemplos: ['quizás (quizá)', 'tal vez', 'probablemente', 'acaso', 'seguramente'],
      frase: 'Quizás visitemos el Museo del Prado el sábado.',
      fraseFr: 'Peut-être visiterons-nous le Musée du Prado samedi.',
    },
  ],

  // E. REGLAS GRAMATICALES Y PARTICULARIDADES
  reglasYParticularidades: [
    {
      tipo: 'Regla esencial',
      titulo: 'Regla de formación de adverbios en -mente',
      contenido: 'Se forman tomando la forma FEMENINA singular del adjetivo y añadiendo el sufijo -mente: claro → clara → claramente; rápido → rápida → rápidamente; lento → lenta → lentamente. Si el adjetivo tiene una sola forma, se añade directamente: fácil → fácilmente; dulce → dulcemente; feliz → felizmente.',
    },
    {
      tipo: 'Regla ortográfica',
      titulo: 'Conservación de la tilde en los adverbios en -mente',
      contenido: 'Los adverbios en -mente son las únicas palabras en español con dos acentos fonéticos. Conservan la tilde original del adjetivo base si este la llevaba: fácil → fácilmente; rápida → rápidamente; cortés → cortésmente. Si el adjetivo no llevaba tilde, el adverbio tampoco: suave → suavemente; sincera → sinceramente.',
    },
    {
      tipo: 'Regla de estilo',
      titulo: 'Coordinación de dos o más adverbios en -mente',
      contenido: 'Para evitar la repetición cacofónica de -mente, cuando se coordinan dos adverbios consecutivos solo el último lleva el sufijo: «Habló clara y pausadamente» (y no *claramente y pausadamente*).',
    },
    {
      tipo: 'Caso difícil',
      titulo: 'La gran distinción: MUY frente a MUCHO',
      contenido: 'MUY es un adverbio invariable que se coloca EXCLUSIVAMENTE delante de adjetivos («muy alto») o de otros adverbios («muy bien»). NUNCA se usa con verbos ni como respuesta aislada. MUCHO se coloca DESPUÉS de un verbo como adverbio («trabaja mucho»), o DELANTE de un sustantivo como determinante variable («muchos libros», «mucha paciencia»). ¡Nunca digas *muy me gusta* ni *es mucho simpático*!',
    },
    {
      tipo: 'Regla particular',
      titulo: 'También frente a Tampoco',
      contenido: '«También» se utiliza para concordar con una afirmación previa («Me gusta el café. —A mí también»). «Tampoco» se utiliza para concordar con una negación previa («No me gusta el café. —A mí tampoco»). Decir *yo también no* es un calco erróneo de otras lenguas.',
    },
  ],

  // F. EJEMPLOS DETALLADOS CON ANÁLISIS
  ejemplosDetallados: [
    {
      palabra: 'muy / mucho',
      oracion: 'Este examen es muy difícil y por eso los alumnos estudian mucho.',
      traduccionFr: 'Cet examen est très difficile et c\'est pourquoi les élèves étudient beaucoup.',
      explicacionGramatical: 'Ilustra con precisión el contraste: «muy» modifica al adjetivo «difícil» intensificándolo; «mucho» es el adverbio invariable que acompaña al verbo «estudian».',
    },
    {
      palabra: 'fácilmente',
      oracion: 'Los estudiantes aprendieron la regla fácilmente.',
      traduccionFr: 'Les étudiants ont appris la règle facilement.',
      explicacionGramatical: 'Adverbio de modo formado con el adjetivo «fácil» + sufijo -mente. Conserva la tilde original en la primera a.',
    },
    {
      palabra: 'tampoco',
      oracion: 'No tengo tiempo para viajar y mi amigo tampoco.',
      traduccionFr: 'Je n\'ai pas le temps de voyager et mon ami non plus.',
      explicacionGramatical: 'Adverbio de negación que expresa adición negativa. Equivale al francés «non plus».',
    },
    {
      palabra: 'clara y serenamente',
      oracion: 'La profesora expuso los argumentos clara y serenamente.',
      traduccionFr: 'La professeure a exposé les arguments clairement et sereinement.',
      explicacionGramatical: 'Aplica la regla de elisión de -mente en el primer término coordinado para conservar la elegancia estilística.',
    },
  ],

  // G. TABLAS PEDAGÓGICAS
  tablas: [
    {
      titulo: 'Tabla 1: Regla de oro: MUY frente a MUCHO',
      cabeceras: ['Elemento', '¿Qué acompaña?', '¿Varía?', 'Ejemplos en español', 'Traducción francesa'],
      filas: [
        ['MUY', 'Adjetivo o adverbio', 'Invariable (siempre «muy»)', 'muy contento / muy tarde', 'très content / très tard'],
        ['MUCHO', 'Después de un verbo', 'Invariable (siempre «mucho»)', 'Llueve mucho. / Te quiero mucho.', 'Il pleut beaucoup. / Je t\'aime beaucoup.'],
        ['MUCHO/A/OS/AS', 'Delante de un sustantivo', 'Variable en género y número', 'mucho dinero / muchas gracias', 'beaucoup d\'argent / merci beaucoup'],
        ['Excepciones con «mucho»', 'Ante comparativos (mejor, peor, más, menos)', 'Invariable («mucho»)', 'mucho mejor / mucho más caro', 'bien meilleur / beaucoup plus cher'],
      ],
    },
    {
      titulo: 'Tabla 2: Formación y acentuación de adverbios en -mente',
      cabeceras: ['Adjetivo masculino', 'Adjetivo femenino', 'Adverbio resultante', '¿Lleva tilde?'],
      filas: [
        ['rápido', 'rápida', 'rápidamente', 'Sí (mantiene la tilde de rápido)'],
        ['fácil', 'fácil (invariable)', 'fácilmente', 'Sí (mantiene la tilde de fácil)'],
        ['lento', 'lenta', 'lentamente', 'No (lento no lleva tilde)'],
        ['feliz', 'feliz (invariable)', 'felizmente', 'No (feliz es aguda en -z sin tilde)'],
        ['cortés', 'cortés (invariable)', 'cortésmente', 'Sí (mantiene la tilde de cortés)'],
      ],
    },
    {
      titulo: 'Tabla 3: Locuciones adverbiales frecuentes (fórmulas fijas)',
      cabeceras: ['Locución adverbial', 'Significado / Tipo', 'Ejemplo de uso'],
      filas: [
        ['a menudo', 'con frecuencia (tiempo)', 'Voy a menudo a la biblioteca.'],
        ['de repente', 'súbitamente (modo/tiempo)', 'De repente, se apagaron las luces.'],
        ['tal vez', 'quizás (duda)', 'Tal vez lleguemos antes de las ocho.'],
        ['por fin', 'finalmente (tiempo)', 'Por fin hemos terminado el proyecto.'],
        ['sin duda', 'seguramente (afirmación)', 'Es, sin duda, la mejor opción.'],
      ],
    },
  ],

  // H. ERRORES FRECUENTES
  erroresFrecuentes: [
    {
      mal: 'me gusta muy la música española',
      bien: 'me gusta mucho la música española',
      explicacion: '«Muy» nunca puede modificar directamente a un verbo. Con verbos se utiliza siempre «mucho».',
      explicacionFr: 'Ne jamais utiliser « muy » après un verbe. On dit « me gusta mucho ».',
    },
    {
      mal: 'el coche es mucho rápido',
      bien: 'el coche es muy rápido',
      explicacion: 'Delante de un adjetivo simple en grado positivo se utiliza siempre «muy», nunca «mucho».',
      explicacionFr: 'Devant un adjectif, on utilise « muy » (« très ») : « muy rápido ».',
    },
    {
      mal: 'ella tampoco no vino a la fiesta',
      bien: 'ella tampoco vino a la fiesta (o «no vino tampoco»)',
      explicacion: 'Si «tampoco» va delante del verbo, no se añade la partícula «no». La doble negación solo se produce si «tampoco» va pospuesto al verbo («no vino tampoco»).',
      explicacionFr: 'Si « tampoco » est placé devant le verbe, ne pas ajouter « no » : « tampoco vino ».',
    },
    {
      mal: 'habló claromente con el director',
      bien: 'habló claramente con el director',
      explicacion: 'Los adverbios en -mente se forman sobre la forma FEMENINA del adjetivo (clara + mente), nunca sobre el masculino.',
      explicacionFr: 'L\'adverbe en -mente se forme à partir du féminin de l\'adjectif : « claramente ».',
    },
  ],

  // J. AUTOEVALUACIÓN Y EJERCICIOS MULTI-NIVEL
  autoevaluacion: {
    principiante: [
      {
        id: 'adv-a1-1',
        tipo: 'completar',
        pregunta: 'Completa correctamente: «Esta lección es ___ interesante».',
        opciones: ['mucho', 'muy', 'mucha', 'muchos'],
        correcta: 1,
        explicacion: 'Delante del adjetivo «interesante» se usa el adverbio «muy».',
      },
      {
        id: 'adv-a1-2',
        tipo: 'qcm',
        pregunta: '¿Cuál de las siguientes palabras es un adverbio de tiempo?',
        opciones: ['aquí', 'mañana', 'bien', 'bastante'],
        correcta: 1,
        explicacion: '«Mañana» sitúa la acción en el tiempo futuro.',
      },
      {
        id: 'adv-a1-3',
        tipo: 'vf',
        pregunta: 'Verdadero o Falso: Los adverbios cambian al plural cuando el sujeto es plural (ej. *«Ellas corren rápidas» como adverbio).',
        opciones: ['Verdadero', 'Falso'],
        correcta: 1,
        explicacion: 'Falso. Los adverbios son absolutamente invariables en género y número («Ellas corren rápidamente / rápido»).',
      },
    ],
    intermedio: [
      {
        id: 'adv-a2-1',
        tipo: 'corregir',
        pregunta: 'Señala la frase gramaticalmente CORRECTA:',
        opciones: [
          'Me gusta muy el chocolate negro.',
          'Me gusta mucho el chocolate negro.',
          'Me gusta mucha el chocolate negro.',
          'Me gusta muy bien el chocolate negro.',
        ],
        correcta: 1,
        explicacion: 'Con el verbo gustar se emplea el adverbio de cantidad invariable «mucho».',
      },
      {
        id: 'adv-a2-2',
        tipo: 'qcm',
        pregunta: '¿Cómo se escribe correctamente el adverbio derivado de «difícil»?',
        opciones: ['dificilmente', 'difícilmente', 'dificilamente', 'difíclamente'],
        correcta: 1,
        explicacion: 'Conserva la tilde que tenía el adjetivo original «difícil»: «difícilmente».',
      },
      {
        id: 'adv-a2-3',
        tipo: 'identificar',
        pregunta: 'Si tu amigo te dice «No quiero ir al cine», ¿cómo respondes para decir que tú tampoco quieres?',
        opciones: ['Yo también.', 'Yo tampoco.', 'Yo también no.', 'Yo no tampoco.'],
        correcta: 1,
        explicacion: 'Para concordar con una negación previa se dice siempre «Yo tampoco».',
      },
    ],
    avanzado: [
      {
        id: 'adv-b1-1',
        tipo: 'analisis',
        pregunta: 'En «El tren viaja mucho más rápido hoy», ¿qué función sintáctica desempeña «mucho»?',
        opciones: [
          'Determinante cuantificador del sustantivo tren',
          'Adverbio modificador del adverbio comparativo «más»',
          'Adjetivo atributivo',
          'Pronombre neutro objeto',
        ],
        correcta: 1,
        explicacion: '«Mucho» funciona aquí como adverbio que intensifica al adverbio comparativo «más».',
      },
      {
        id: 'adv-b1-2',
        tipo: 'qcm',
        pregunta: '¿Cuál es la forma estilísticamente correcta para coordinar «rápida» y «eficaz» en adverbios?',
        opciones: [
          'rápidamente y eficazmente',
          'rápida y eficazmente',
          'rápido y eficazmente',
          'rápidamente y eficaz',
        ],
        correcta: 1,
        explicacion: 'En español culto, cuando se coordinan adverbios en -mente, solo el último recibe el sufijo: «rápida y eficazmente».',
      },
    ],
  },

  // K. FICHA DE RESUMEN DESCARGABLE E IMPRIMIBLE A4
  resumenDescargable: {
    titulo: 'Ficha de Síntesis: El Adverbio',
    nivel: 'Niveles A1–B2',
    definicionClave: 'Palabra invariable que complementa o gradúa a un verbo, a un adjetivo o a otro adverbio, indicando circunstancias de modo, tiempo, lugar o cantidad.',
    puntosClave: [
      'Invariable al 100%: no tiene género ni número («Ella camina despacio» / «Ellas caminan despacio»).',
      'Clasificación: lugar (aquí, lejos), tiempo (hoy, tarde), modo (bien, rápidamente), cantidad (muy, mucho), afirmación (sí, también), negación (no, tampoco), duda (quizás).',
      'Formación en -mente: Adjetivo femenino singular + -mente (clara → claramente). Mantiene la tilde original si la tenía (fácil → fácilmente).',
      'Regla de oro Muy vs. Mucho: MUY + adjetivo / adverbio («muy alto»); MUCHO después de verbo («trabaja mucho») o antes de comparativo («mucho mejor»).',
      'Concordancia negativa: responde «Yo tampoco» (nunca *yo también no).',
    ],
    reglasDeOro: [
      'NUNCA digas «muy me gusta»: di «me gusta mucho».',
      'NUNCA digas «mucho rápido»: di «muy rápido».',
      'Al coordinar dos adverbios en -mente, solo el último lleva el sufijo («lenta y pacientemente»).',
    ],
    ejemplosMemoria: [
      { esp: 'muy inteligente / habla mucho', fr: 'très intelligent / il parle beaucoup' },
      { esp: 'lo resolvió fácilmente', fr: 'il l\'a résolu facilement' },
      { esp: 'a mí tampoco me gusta', fr: 'moi non plus je n\'aime pas' },
      { esp: 'quizás lleguemos a tiempo', fr: 'peut-être arriverons-nous à temps' },
    ],
  },

  // Propiedades de retrocompatibilidad
  definicion: 'El adverbio es la palabra que indica cómo, cuándo, dónde o cuánto.',
  definicionFr: 'L\'adverbe est le mot qui indique la manière, le temps, le lieu ou la quantité.',
  truco: 'Truco para principiantes: los adverbios nunca cambian (no tienen masculino ni plural). Si la palabra termina en «-mente», casi seguro es un adverbio.',
  trucoFr: 'Astuce débutant : les adverbes sont invariables. La plupart des mots en « -mente » sont des adverbes.',
  explicacion: [
    'Los adverbios son palabras invariables: no tienen género ni número.',
    'Pueden modificar a un verbo («corre rápido»), a un adjetivo («muy bonito») o a otro adverbio («bastante bien»).',
    'Muchos adverbios de modo se forman añadiendo «-mente» a la forma femenina del adjetivo: clara → claramente.',
  ],
  explicacionFr: [
    'Les adverbes sont invariables.',
    'Ils peuvent modifier un verbe, un adjectif ou un autre adverbe.',
    'Beaucoup d\'adverbes de manière se forment avec le féminin de l\'adjectif + « -mente ».',
  ],
  ejemplos: ['bien', 'aquí', 'rápidamente', 'muy', 'siempre', 'ayer', 'tampoco'],
  frases: [
    { pre: 'Ella canta ', palabra: 'bien', post: '.', traduccionFr: 'Elle chante bien.' },
    { pre: 'El gato duerme ', palabra: 'aquí', post: '.', traduccionFr: 'Le chat dort ici.' },
    { pre: 'El tren llegó ', palabra: 'rápidamente', post: '.', traduccionFr: 'Le train est arrivé rapidement.' },
    { pre: 'Este libro es ', palabra: 'muy', post: ' interesante.', traduccionFr: 'Ce livre est très intéressant.' },
  ],
  tipos: [
    { nombre: 'Lugar', nombreFr: 'Lieu', descripcion: 'Indica dónde se realiza la acción.', descripcionFr: 'Indique où se passe l\'action.', ejemplos: ['aquí', 'allí', 'cerca', 'lejos'] },
    { nombre: 'Tiempo', nombreFr: 'Temps', descripcion: 'Indica cuándo ocurre la acción.', descripcionFr: 'Indique quand a lieu l\'action.', ejemplos: ['hoy', 'ayer', 'mañana', 'ahora'] },
    { nombre: 'Modo', nombreFr: 'Manière', descripcion: 'Indica de qué manera se realiza.', descripcionFr: 'Indique de quelle manière.', ejemplos: ['bien', 'mal', 'despacio', 'claramente'] },
    { nombre: 'Cantidad', nombreFr: 'Quantité', descripcion: 'Indica la intensidad o medida.', descripcionFr: 'Indique l\'intensité ou la mesure.', ejemplos: ['muy', 'mucho', 'poco', 'bastante'] },
  ],
  tabla: {
    cabeceras: ['Tipo', 'Pregunta', 'Ejemplos en español'],
    filas: [
      ['Lugar', '¿Dónde?', 'aquí, allí, cerca, lejos, delante'],
      ['Tiempo', '¿Cuándo?', 'hoy, ayer, pronto, tarde, siempre'],
      ['Modo', '¿Cómo?', 'bien, mal, despacio, fácilmente'],
      ['Cantidad', '¿Cuánto?', 'muy, mucho, poco, bastante, demasiado'],
      ['Afirmación / Negación', '¿Confirmación?', 'sí, también / no, tampoco, jamás'],
    ],
  },
  tablaTitulo: 'Clasificación semántica de los adverbios',
  errores: [
    { mal: 'me gusta muy', bien: 'me gusta mucho', explicacion: '«Muy» solo se usa delante de adjetivos o de otros adverbios («muy bien»). Con verbos se usa «mucho».', explicacionFr: 'Avec un verbe, on utilise « mucho », jamais « muy ».' },
    { mal: 'ellas corren rápidas', bien: 'ellas corren rápido (o rápidamente)', explicacion: 'Cuando funciona como adverbio, la palabra es invariable y no toma la marca de plural ni femenino.', explicacionFr: 'En tant qu\'adverbe, le mot est invariable : « corren rápido ».' },
  ],
  ejercicio: [
    { pregunta: 'En «El perro corre rápidamente», ¿cuál es el adverbio?', opciones: ['El', 'perro', 'corre', 'rápidamente'], correcta: 3, explicacion: '«Rápidamente» es un adverbio de modo que indica cómo corre el perro.' },
    { pregunta: 'Completa: «Este ejercicio es ___ difícil».', opciones: ['mucho', 'muy', 'mucha', 'muchos'], correcta: 1, explicacion: 'Delante de un adjetivo (difícil) se utiliza «muy».' },
    { pregunta: '¿Cuál de estos es un adverbio de lugar?', opciones: ['mañana', 'bien', 'aquí', 'siempre'], correcta: 2, explicacion: '«Aquí» indica un lugar.' },
  ],
}

