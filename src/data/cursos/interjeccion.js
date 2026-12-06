// Curso Completo: La Interjección (Nivel A1–B2)
// Basado en la Nueva Gramática de la Lengua Española (RAE y ASALE)

export const CURSO_INTERJECCION = {
  id: 'interjeccion',
  titulo: 'La interjección',
  tituloCompleto: 'Curso Completo de Expresividad y Pragmática: Las Interjecciones en Español',
  subtitulo: 'Aprende las interjecciones propias e impropias, las reglas de puntuación ¡! y el uso de ¡Ojalá!',

  // A. INTRODUCCIÓN
  introduccion: {
    presentacion: 'La interjección es una clase de palabra invariable muy singular. Constituye por sí misma un acto de habla completo y autónomo capaz de exteriorizar emociones vivas, reacciones afectivas inmediatas o llamadas directas al interlocutor.',
    rolEnLaLengua: 'A diferencia de las demás clases de palabras, la interjección no se integra habitualmente en la estructura sintáctica de sujeto y predicado. Funciona como un enunciado independiente (oración unimembre) que aporta una enorme fuerza expresiva y pragmática a la lengua oral y coloquial.',
    importancia: 'Sin interjecciones, el idioma sonaría mecánico, plano y carente de emoción. Son el vehículo primordial para exclamar sorpresa («¡oh!»), dolor («¡ay!»), desahogo («¡uf!»), entusiasmo («¡bravo!») o anhelo («¡ojalá!»).',
    ejemplosIntroductivos: [
      { palabra: '¡Hola!', traduccion: 'Salut ! / Bonjour !', oracion: '¡Hola! ¿Cómo estás hoy?' },
      { palabra: '¡Ay!', traduccion: 'Aïe !', oracion: '¡Ay! Me he golpeado el dedo con la mesa.' },
      { palabra: '¡Ojalá!', traduccion: 'Pourvu que... / Si seulement !', oracion: '¡Ojalá tengamos buen tiempo durante el viaje!' },
    ],
  },

  // B. DEFINICIÓN DETALLADA
  definicionDetallada: {
    academica: 'Clase de palabras invariables, con entonación exclamativa propia, que forman por sí solas enunciados independientes que expresan sentimientos, impresiones súbitas, o apelan al receptor del mensaje.',
    sencilla: 'La interjección es un grito o exclamación corta que suelta el hablante de forma espontánea para reaccionar ante lo que ve, siente o escucha. Se escribe obligatoriamente entre signos de exclamación: ¡!.',
    traduccionFr: 'L\'interjection est un mot invariable prononcé avec une intonation exclamative pour exprimer une émotion soudaine (douleur, joie, soulagement) ou pour interpeller l\'interlocuteur. En espagnol, elle s\'encadre obligatoirement entre un point d\'exclamation ouvrant inversé et un point fermant (¡ !).',
    truco: 'Truco para principiantes: Si una palabra va entre signos ¡! y por sí sola ya comunica un mensaje completo sin necesitar sujeto ni verbo («¡Cuidado!», «¡Bravo!», «¡Ay!»), es una interjección.',
    trucoFr: 'Astuce : Tout mot ou formule qui forme à lui seul un message complet encadré par ¡ ! est une interjection.',
  },

  // C. CARACTERÍSTICAS GRAMATICALES
  caracteristicas: [
    {
      titulo: 'Autonomía sintáctica de enunciado',
      descripcion: 'Equivale a una oración completa en sí misma, sin necesidad de verbo explícito.',
      detalles: [
        '«¡Fuego!» equivale a «¡Hay un incendio, salgan todos!».',
        '«¡Silencio!» equivale a «¡Les pido que se callen!».',
      ],
    },
    {
      titulo: 'Obligatoriedad de los signos dobles ¡!',
      descripcion: 'En la ortografía normativa española, es rigurosamente obligatorio escribir tanto el signo de apertura (¡) como el de cierre (!). Omitir el signo de apertura es una falta ortográfica común.',
      detalles: [
        'Correcto: ¡Hola!, ¡Qué maravilla!',
        'Incorrecto: *Hola!, *Qué maravilla!',
      ],
    },
    {
      titulo: 'Entonación exclamativa marcada',
      descripcion: 'Fonéticamente, se emite con un contorno melódico agudo y una intensidad enfática que refleja el estado emocional del emisor.',
      detalles: ['La pausa posterior es obligatoria en el habla.'],
    },
    {
      titulo: 'Especialización comunicativa (funciones del lenguaje)',
      descripcion: 'Desempeña principalmente tres funciones pragmáticas:',
      detalles: [
        'Función expresiva / emotiva: ¡ay! (dolor), ¡uf! (alivio o cansancio), ¡bah! (desdén).',
        'Función conativa / apelativa: ¡ojo! (advertencia), ¡oye! (llamada), ¡ánimo! (estímulo).',
        'Función fática: ¡hola! (saludo), ¡adiós! (despedida), ¿eh? (comprobación de contacto).',
      ],
    },
  ],

  // D. CLASIFICACIÓN Y TIPOS
  tiposCompletos: [
    {
      nombre: 'Interjecciones propias',
      nombreFr: 'Interjections propres',
      definicion: 'Palabras que solo existen y se emplean como interjecciones. No pertenecen a ninguna otra clase gramatical.',
      ejemplos: ['¡ah!', '¡oh!', '¡ay!', '¡eh!', '¡uf!', '¡bah!', '¡guau!', '¡puf!', '¡ole! (¡olé!)', '¡ojalá!'],
      frase: '¡Uf! Por fin hemos terminado todos los exámenes del cuatrimestre.',
      fraseFr: 'Ouf ! Nous avons enfin terminé tous les examens du semestre.',
    },
    {
      nombre: 'Interjecciones impropias',
      nombreFr: 'Interjections impropres',
      definicion: 'Palabras procedentes de otras categorías gramaticales (sustantivos, verbos, adjetivos, adverbios) que adquieren valor interjectivo cuando se pronuncian con entonación exclamativa.',
      ejemplos: [
        'De sustantivos: ¡ojo!, ¡cuidado!, ¡ánimo!, ¡hombre!, ¡Dios mío!',
        'De verbos: ¡vaya!, ¡mira!, ¡oye!, ¡anda!, ¡venga!, ¡calla!',
        'De adjetivos: ¡bravo!, ¡bueno!, ¡claro!',
        'De adverbios: ¡adelante!, ¡fuera!, ¡arriba!',
      ],
      frase: '¡Cuidado! El suelo está recién fregado y resbala.',
      fraseFr: 'Attention ! Le sol vient d\'être lavé et il glisse.',
    },
    {
      nombre: 'Locuciones interjectivas',
      nombreFr: 'Locutions interjectives',
      definicion: 'Combinaciones fijas y fosilizadas de dos o más palabras que funcionan conjuntamente como una sola interjección.',
      ejemplos: ['¡Madre mía!', '¡menos mal!', '¡ni hablar!', '¡por Dios!', '¡faltaría más!', '¡vaya por Dios!'],
      frase: '¡Menos mal que no llovió durante la ceremonia!',
      fraseFr: 'Heureusement qu\'il n\'a pas plu pendant la cérémonie !',
    },
  ],

  // E. REGLAS GRAMATICALES Y PARTICULARIDADES
  reglasYParticularidades: [
    {
      tipo: 'Regla ortográfica',
      titulo: 'Puntuación y mayúsculas con los signos de exclamación',
      contenido: '1. NUNCA se escribe punto tras el signo de cierre (!) porque este ya hace las veces de punto final: *¡Hola!. ¿Cómo estás?* es un error.\n2. La palabra siguiente se inicia con mayúscula si no hay coma de separación: «¡Qué sorpresa! No te esperaba».\n3. Si entre la interjección y la oración hay una coma, la palabra siguiente se escribe con minúscula: «¡Ay!, me he hecho daño».',
    },
    {
      tipo: 'Regla esencial',
      titulo: 'El régimen especial de ¡OJALÁ! (Obligatoriamente con Subjuntivo)',
      contenido: '«¡Ojalá!» procede de la fórmula árabe law šā\' Allāh («si Dios quiere»). En español rige de manera OBLIGATORIA el modo subjuntivo:\n• Deseo realizable en presente/futuro: ¡Ojalá + presente de subjuntivo! («¡Ojalá apruebes!», «¡Ojalá haga sol!»).\n• Deseo hipotético o de difícil realización: ¡Ojalá + imperfecto de subjuntivo! («¡Ojalá tuviera más tiempo!»).\n• Deseo no cumplido en el pasado: ¡Ojalá + pluscuamperfecto de subjuntivo! («¡Ojalá hubieras venido!»).',
    },
    {
      tipo: 'Curiosidad cultural',
      titulo: '«¡Hombre!» y «¡Mujer!» como interjecciones de cortesía coloquial',
      contenido: 'En el español de España, «¡Hombre!» y «¡Mujer!» se emplean cotidianamente como interjecciones discursivas para matizar una respuesta, expresar sorpresa, desacuerdo o cortesía: «—¿Vienes al cine? —¡Hombre, claro que sí!». No se dirigen literalmente al género de la persona, sino que son marcas enfáticas del discurso.',
    },
    {
      tipo: 'Regla combinatoria',
      titulo: 'Combinación de signos de interrogación y exclamación: ¿¡ !?',
      contenido: 'Cuando una frase expresa simultáneamente pregunta y asombro extremo, la RAE admite combinar ambos signos: «¿¡Cómo has podido hacer eso!?» o «¡¿Qué estás diciendo?!». Deben abrirse y cerrarse simétricamente.',
    },
  ],

  // F. EJEMPLOS DETALLADOS CON ANÁLISIS
  ejemplosDetallados: [
    {
      palabra: '¡ojalá!',
      oracion: '¡Ojalá alcancemos todas nuestras metas académicas este año!',
      traduccionFr: 'Pourvu que nous atteignions tous nos objectifs universitaires cette année !',
      explicacionGramatical: '«Ojalá» es una interjección propia desiderativa que rige de manera obligatoria el verbo en modo presente de subjuntivo («alcancemos»).',
    },
    {
      palabra: '¡menos mal!',
      oracion: '¡Menos mal! El tren se retrasó cinco minutos y pudimos subir a tiempo.',
      traduccionFr: 'Heureusement ! Le train a eu cinq minutes de retard et nous avons pu monter à temps.',
      explicacionGramatical: 'Locución interjectiva que expresa alivio ante una situación adversa que finalmente se resolvió favorablemente.',
    },
    {
      palabra: '¡ojo!',
      oracion: '¡Ojo con las excepciones gramaticales de la lección!',
      traduccionFr: 'Attention aux exceptions grammaticales de la leçon !',
      explicacionGramatical: 'Interjección impropia derivada del sustantivo anatómico «ojo». Adquiere valor conativo de advertencia o llamada de atención cautelar.',
    },
    {
      palabra: '¡ay!',
      oracion: '¡Ay! Qué dolor de cabeza tengo esta tarde.',
      traduccionFr: 'Aïe ! Quel mal de tête j\'ai cet après-midi.',
      explicacionGramatical: 'Interjección propia expresiva por excelencia para manifestar dolor físico o queja súbita.',
    },
  ],

  // G. TABLAS PEDAGÓGICAS
  tablas: [
    {
      titulo: 'Tabla 1: Repertorio de las interjecciones propias más usuales en español',
      cabeceras: ['Interjección', 'Emoción o función comunicativa', 'Ejemplo de uso', 'Equivalente francés'],
      filas: [
        ['¡Ah!', 'Comprensión súbita, sorpresa o satisfacción', '¡Ah, ya lo entiendo todo!', 'Ah !'],
        ['¡Ay!', 'Dolor físico, aflicción o temor', '¡Ay! Me quemé con la sartén.', 'Aïe !'],
        ['¡Uf!', 'Alivio tras un esfuerzo, cansancio o sofoco', '¡Uf! Qué calor hace aquí.', 'Ouf !'],
        ['¡Bah!', 'Indiferencia, desprecio o desdén', '¡Bah! No tiene ninguna importancia.', 'Bof ! / Bah !'],
        ['¡Oh!', 'Admiración, asombro o deleite', '¡Oh! Qué paisaje tan hermoso.', 'Oh !'],
        ['¡Ojalá!', 'Deseo vehemente (+ subjuntivo)', '¡Ojalá tengamos suerte!', 'Pourvu que...!'],
        ['¡Guau!', 'Asombro extremo o admiración coloquial', '¡Guau! Menudo coche te has comprado.', 'Wouah !'],
        ['¡Ole! (¡Olé!)', 'Entusiasmo, ánimo y aplauso artístico', '¡Ole el arte andaluz!', 'Bravo !'],
      ],
    },
    {
      titulo: 'Tabla 2: Interjecciones impropias organizadas por su categoría de origen',
      cabeceras: ['Categoría de origen', 'Interjecciones impropias frecuentes', 'Significado / Uso'],
      filas: [
        ['Sustantivos', '¡ojo!, ¡cuidado!, ¡ánimo!, ¡fuego!, ¡hombre!', 'Advertencia, estímulo o peligro'],
        ['Verbos', '¡vaya!, ¡mira!, ¡oye!, ¡venga!, ¡anda!', 'Sorpresa, llamada o apremio'],
        ['Adjetivos', '¡bravo!, ¡claro!, ¡bueno!', 'Aprobación, certeza o aplauso'],
        ['Adverbios', '¡adelante!, ¡fuera!, ¡arriba!', 'Dirección, orden o ánimo'],
      ],
    },
    {
      titulo: 'Tabla 3: Reglas de puntuación de las interjecciones',
      cabeceras: ['Caso ortográfico', 'Puntuación correcta', '¿Lleva punto después?', 'Ejemplo normativo'],
      filas: [
        ['Seguida de otra frase independiente', '¡Interjección! Frase con mayúscula', 'NO (el signo ! ya cierra)', '¡Bravo! Has cantado muy bien.'],
        ['Seguida de coma', '¡Interjección!, frase con minúscula', 'NO', '¡Ay!, qué susto me has dado.'],
        ['Doble signo pregunta/exclamación', '¿¡...!? o ¡¿...?!', 'NO', '¿¡De verdad has aprobado todo!?'],
      ],
    },
  ],

  // H. ERRORES FRECUENTES
  erroresFrecuentes: [
    {
      mal: 'Hola! como estás?',
      bien: '¡Hola! ¿Cómo estás?',
      explicacion: 'En la norma ortográfica del español es OBLIGATORIO abrir con el signo de exclamación invertido (¡) y de interrogación (¿).',
      explicacionFr: 'En espagnol, il est obligatoire d\'utiliser le point d\'exclamation ouvrant inversé : « ¡Hola! ».',
    },
    {
      mal: '¡Ojalá tengo suerte mañana!',
      bien: '¡Ojalá tenga suerte mañana!',
      explicacion: '«¡Ojalá!» exige obligatoriamente el modo SUBJUNTIVO («tenga»), nunca el modo indicativo (*tengo).',
      explicacionFr: '« ¡Ojalá! » est toujours suivi du SUBJONCTIF : « ¡Ojalá tenga suerte! ».',
    },
    {
      mal: '¡Bravo!. Has ganado.',
      bien: '¡Bravo! Has ganado.',
      explicacion: 'Detrás del signo de exclamación de cierre (!) nunca se debe colocar un punto, pues el signo ya cumple esa función.',
      explicacionFr: 'On ne met JAMAIS de point après un point d\'exclamation fermente (!).',
    },
    {
      mal: '¡Hay! me duele la mano',
      bien: '¡Ay! Me duele la mano',
      explicacion: 'La interjección de dolor se escribe «¡Ay!» (sin hache). «Hay» con hache es la forma impersonal del verbo haber («hay pan»).',
      explicacionFr: 'L\'interjection de douleur s\'écrit « ¡Ay! » sans h. « Hay » avec h est le verbe haber.',
    },
  ],

  // J. AUTOEVALUACIÓN Y EJERCICIOS MULTI-NIVEL
  autoevaluacion: {
    principiante: [
      {
        id: 'int-a1-1',
        tipo: 'qcm',
        pregunta: '¿Cómo se escribe correctamente la interjección que expresa dolor físico súbito?',
        opciones: ['¡Hay!', '¡Ay!', '¡Ahí!', '¡Ahy!'],
        correcta: 1,
        explicacion: 'Se escribe «¡Ay!» sin hache. «Hay» es del verbo haber y «ahí» es un adverbio de lugar.',
      },
      {
        id: 'int-a1-2',
        tipo: 'vf',
        pregunta: 'Verdadero o Falso: En español solo es obligatorio poner el signo de exclamación final (!), igual que en francés.',
        opciones: ['Verdadero', 'Falso'],
        correcta: 1,
        explicacion: 'Falso. En español la norma exige obligatoriamente los dos signos: apertura (¡) y cierre (!).',
      },
      {
        id: 'int-a1-3',
        tipo: 'completar',
        pregunta: 'Completa con la interjección adecuada: «¡___! Menos mal que llegaste a tiempo».',
        opciones: ['Uf', 'Bah', 'Ay', 'Ojo'],
        correcta: 0,
        explicacion: '«¡Uf!» expresa alivio o desahogo tras una situación de tensión.',
      },
    ],
    intermedio: [
      {
        id: 'int-a2-1',
        tipo: 'completar',
        pregunta: 'Elige la forma verbal correcta tras la interjección: «¡Ojalá ___ sol este fin de semana!»',
        opciones: ['hace', 'haga', 'hizo', 'hacía'],
        correcta: 1,
        explicacion: '«¡Ojalá!» rige de forma estricta el modo subjuntivo: «haga».',
      },
      {
        id: 'int-a2-2',
        tipo: 'identificar',
        pregunta: 'En «¡Cuidado con el escalón!», ¿a qué tipo de interjección corresponde «¡Cuidado!»?',
        opciones: [
          'Interjección propia',
          'Interjección impropia (derivada del sustantivo cuidado)',
          'Locución preposicional',
          'Adverbio de modo',
        ],
        correcta: 1,
        explicacion: 'Es una interjección impropia porque procede de un sustantivo común («el cuidado») empleado con valor exclamativo.',
      },
      {
        id: 'int-a2-3',
        tipo: 'corregir',
        pregunta: 'Señala la frase con la puntuación ortográfica CORRECTA:',
        opciones: [
          '¡Bravo!. Has cantado muy bien.',
          '¡Bravo! Has cantado muy bien.',
          'Bravo! Has cantado muy bien.',
          '¡Bravo! has cantado muy bien.',
        ],
        correcta: 1,
        explicacion: 'Lleva signos dobles ¡!, no lleva punto tras el cierre y la palabra siguiente comienza con mayúscula.',
      },
    ],
    avanzado: [
      {
        id: 'int-b1-1',
        tipo: 'analisis',
        pregunta: '¿Cuál es el origen etimológico de la interjección desiderativa «¡Ojalá!»?',
        opciones: [
          'Procede del latín opto illa («deseo aquello»).',
          'Procede del árabe hispánico law šā\' Allāh («si Dios quiere»).',
          'Procede del griego clásico eu-kalo.',
          'Es un acrónimo inventado por los poetas del Siglo de Oro.',
        ],
        correcta: 1,
        explicacion: 'Procede de la fórmula del árabe andalusí law šā\' Allāh, lo que explica históricamente por qué exige el modo subjuntivo de deseo.',
      },
      {
        id: 'int-b1-2',
        tipo: 'qcm',
        pregunta: '¿Cuál de las siguientes es una locución interjectiva y no una interjección simple?',
        opciones: ['¡bah!', '¡menos mal!', '¡eh!', '¡bravo!'],
        correcta: 1,
        explicacion: '«¡Menos mal!» es una locución interjectiva porque está compuesta por una secuencia fija de varias palabras.',
      },
    ],
  },

  // K. FICHA DE RESUMEN DESCARGABLE E IMPRIMIBLE A4
  resumenDescargable: {
    titulo: 'Ficha de Síntesis: La Interjección',
    nivel: 'Niveles A1–B2',
    definicionClave: 'Palabra invariable que constituye por sí misma un enunciado exclamativo autónomo, transmitiendo emociones vivas, reacciones o llamadas al oyente.',
    puntosClave: [
      'Oraciones unimembres autónomas: transmiten un mensaje completo sin necesitar sujeto ni verbo explícito («¡Fuego!», «¡Silencio!»).',
      'Interjecciones propias: solo existen como interjecciones (¡ah!, ¡oh!, ¡ay!, ¡uf!, ¡bah!, ¡ojalá!).',
      'Interjecciones impropias: proceden de sustantivos (¡ojo!), verbos (¡vaya!, ¡oye!) o adjetivos (¡bravo!).',
      'Signos dobles obligatorios: siempre se escribe apertura y cierre (¡...!).',
      'Regla de oro de ¡OJALÁ!: exige siempre el modo SUBJUNTIVO («¡Ojalá apruebes!», «¡Ojalá haga sol!»).',
      'Puntuación: NUNCA se escribe punto detrás del signo ! de cierre.',
    ],
    reglasDeOro: [
      'NUNCA escribas *Hola!*: escribe siempre «¡Hola!».',
      'NUNCA digas «¡Ojalá tengo!»: di siempre «¡Ojalá tenga!» (subjuntivo).',
      'No confundas «¡Ay!» (dolor) con «hay» (verbo haber) ni con «ahí» (lugar).',
    ],
    ejemplosMemoria: [
      { esp: '¡hola! / ¡adiós!', fr: 'salut / au revoir' },
      { esp: '¡ay! me dolió', fr: 'aïe ! ça m\'a fait mal' },
      { esp: '¡uf! qué alivio', fr: 'ouf ! quel soulagement' },
      { esp: '¡ojalá haga buen tiempo!', fr: 'pourvu qu\'il fasse beau !' },
    ],
  },

  // Propiedades de retrocompatibilidad
  definicion: 'La interjección es la palabra que expresa una emoción, una reacción o un saludo.',
  definicionFr: 'L\'interjection est le mot qui exprime une émotion, une réaction ou une salutation.',
  truco: 'Truco para principiantes: se escriben casi siempre entre signos de exclamación (¡!): «¡Hola!», «¡Ay!», «¡Bravo!». Expresan sentimientos inmediatos.',
  trucoFr: 'Astuce débutant : elles s\'écrivent presque toujours entre points d\'exclamation (¡ !).',
  explicacion: [
    'Las interjecciones son palabras invariables que equivalen a una frase completa.',
    'En español se escriben obligatoriamente con el signo de apertura (¡) y el de cierre (!).',
    'Pueden ser propias (palabras que solo son interjecciones, como «¡ay!», «¡uf!») o impropias (palabras que vienen de otra clase, como «¡cuidado!», «¡ojo!»).',
  ],
  explicacionFr: [
    'Les interjections équivalent à une phrase entière.',
    'L\'espagnol exige le point d\'exclamation ouvrant (¡) et fermant (!).',
    'Elles sont dites propres (¡ay!, ¡uf!) ou impropres (¡cuidado!, ¡ojo!).',
  ],
  ejemplos: ['¡Ay!', '¡Eh!', '¡Hola!', '¡Uf!', '¡Bravo!', '¡Ojalá!'],
  frases: [
    { pre: '', palabra: '¡Hola!', post: ' ¿Cómo estás?', traduccionFr: 'Bonjour ! Comment vas-tu ?' },
    { pre: '', palabra: '¡Ay!', post: ' Me he hecho daño en la mano.', traduccionFr: 'Aïe ! Je me suis fait mal à la main.' },
    { pre: '', palabra: '¡Uf!', post: ' Qué calor hace hoy.', traduccionFr: 'Ouf ! Quelle chaleur aujourd\'hui.' },
    { pre: '', palabra: '¡Bravo!', post: ' El concierto fue magnífico.', traduccionFr: 'Bravo ! Le concert a été magnifique.' },
  ],
  tipos: [
    { nombre: 'Interjecciones propias', nombreFr: 'Interjections propres', descripcion: 'Palabras que solo funcionan como interjecciones.', descripcionFr: 'Mots servant uniquement d\'interjections.', ejemplos: ['¡ah!', '¡ay!', '¡uf!', '¡ojalá!'] },
    { nombre: 'Interjecciones impropias', nombreFr: 'Interjections impropres', descripcion: 'Palabras que proceden de sustantivos, verbos o adjetivos.', descripcionFr: 'Mots issus d\'autres catégories.', ejemplos: ['¡cuidado!', '¡ojo!', '¡vaya!', '¡bravo!'] },
    { nombre: 'De saludo y despedida', nombreFr: 'Salutations', descripcion: 'Fórmulas para abrir o cerrar una conversación.', descripcionFr: 'Pour saluer ou prendre congé.', ejemplos: ['¡hola!', '¡adiós!', '¡hasta luego!'] },
    { nombre: 'De dolor o alivio', nombreFr: 'Douleur ou soulagement', descripcion: 'Expresan sensaciones físicas inmediatas.', descripcionFr: 'Sensations physiques.', ejemplos: ['¡ay!', '¡uf!'] },
  ],
  tabla: {
    cabeceras: ['Interjección', 'Significado / Emoción', 'Ejemplo en español'],
    filas: [
      ['¡Ay!', 'Dolor físico o susto', '¡Ay! Me duele la cabeza.'],
      ['¡Uf!', 'Alivio, cansancio o calor', '¡Uf! Qué alivio terminar.'],
      ['¡Hola!', 'Saludo amable', '¡Hola! Buenos días.'],
      ['¡Bravo!', 'Felicitación y aplauso', '¡Bravo por tu examen!'],
      ['¡Ojalá!', 'Deseo intenso (+ subjuntivo)', '¡Ojalá haga buen tiempo!'],
    ],
  },
  tablaTitulo: 'Interjecciones más usuales en español',
  errores: [
    { mal: 'Hola! como estás?', bien: '¡Hola! ¿Cómo estás?', explicacion: 'En español es obligatorio utilizar el signo de exclamación e interrogación de apertura (¡ y ¿).', explicacionFr: 'Le point d\'exclamation ouvrant (¡) est obligatoire.' },
    { mal: '¡Ojalá tengo suerte!', bien: '¡Ojalá tenga suerte!', explicacion: '«¡Ojalá!» exige obligatoriamente el modo subjuntivo («tenga»), nunca el presente de indicativo.', explicacionFr: '« ¡Ojalá! » est toujours suivi du subjonctif : « ¡Ojalá tenga suerte! ».' },
  ],
  ejercicio: [
    { pregunta: '¿Cuál es la interjección que expresa dolor?', opciones: ['¡Hola!', '¡Ay!', '¡Uf!', '¡Bravo!'], correcta: 1, explicacion: '«¡Ay!» expresa dolor o queja.' },
    { pregunta: '¿Qué signo falta al principio de: «___Buen viaje!»?', opciones: ['¿', '¡', '!', '?'], correcta: 1, explicacion: 'En español se abre la exclamación con el signo invertido «¡».' },
    { pregunta: 'Completa: «¡Ojalá ___ mañana!»', opciones: ['llueve', 'llueva', 'llover', 'llovió'], correcta: 1, explicacion: '«¡Ojalá!» va siempre seguido de un verbo en modo subjuntivo (llueva).' },
  ],
}

