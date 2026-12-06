// Curso Completo: La Preposición (Nivel A1–B2)
// Basado en la Nueva Gramática de la Lengua Española (RAE y ASALE)

export const CURSO_PREPOSICION = {
  id: 'preposicion',
  titulo: 'La preposición',
  tituloCompleto: 'Curso Completo de Enlaces Gramaticales: Las 23 Preposiciones y el Contraste Por vs. Para',
  subtitulo: 'Aprende la lista oficial de la RAE, la «a» personal y la guía definitiva de Por frente a Para',

  // A. INTRODUCCIÓN
  introduccion: {
    presentacion: 'La preposición es una clase de palabra invariable cuya función primordial consiste en introducir un término (generalmente un sustantivo o pronombre) para establecer una relación de dependencia sintáctica y semántica con otro elemento de la oración.',
    rolEnLaLengua: 'En la sintaxis española, la preposición encabeza el Sintagma Preposicional (SPrep = Enlace + Término). Permite conectar verbos con sus complementos («pensar en ti»), nombres con complementos del nombre («el libro de gramática») o adjetivos con sus modificadores («apto para el puesto»).',
    importancia: 'Sin preposiciones, las palabras quedarían aisladas sin nexos lógicos. Son indispensables para indicar dirección, tiempo, causa, finalidad, procedencia, compañía, posesión o instrumento.',
    ejemplosIntroductivos: [
      { palabra: 'de', traduccion: 'de (possession/origine)', oracion: 'Este diccionario de español es de mi hermano.' },
      { palabra: 'en', traduccion: 'en / dans (lieu/temps)', oracion: 'Nos vemos en la cafetería en diez minutos.' },
      { palabra: 'para', traduccion: 'pour (but/destinataire)', oracion: 'Estudiamos con constancia para aprobar el examen.' },
    ],
  },

  // B. DEFINICIÓN DETALLADA
  definicionDetallada: {
    academica: 'Clase de palabras invariables y generalmente átonas que introducen un complemento denominado término, estableciendo una relación de subordinación con respecto al elemento que las precede.',
    sencilla: 'La preposición es una palabra puente o enlace invariable. Une dos partes de la frase para indicar lugar, dirección, origen, tiempo, modo, causa o finalidad («voy A casa», «libro DE historia»).',
    traduccionFr: 'La préposition est un mot invariable qui relie un mot à son complément en précisant la relation logique, temporelle ou spatiale (de, à, dans, pour, par, etc.). En espagnol, la liste officielle compte 23 prépositions.',
    truco: 'Truco para principiantes: Las preposiciones nunca cambian (no tienen plural ni femenino). Son como pequeñas bisagras de unión entre palabras: «café con leche», «viajar en tren».',
    trucoFr: 'Astuce : Les prépositions sont totalement invariables. Elles servent de charnières logiques entre les mots : « café con leche ».',
  },

  // C. CARACTERÍSTICAS GRAMATICALES
  caracteristicas: [
    {
      titulo: 'Invariabilidad morfológica estricta',
      descripcion: 'No admiten morfemas de género, número, persona ni tiempo.',
      detalles: [
        'Son siempre iguales: con, sin, de, en, por, para, sobre.',
      ],
    },
    {
      titulo: 'Naturaleza relacional y subordinante',
      descripcion: 'Siempre exigen un elemento subordinado que funciona como su término (preposición + término).',
      detalles: [
        'El término puede ser un sustantivo («en Madrid»), un pronombre («para ti») o un infinitivo («después de comer»).',
        'Exigen formas tónicas especiales en 1ª y 2ª persona: para mí, para ti (salvo entre, según, hasta, menos, que llevan yo/tú).',
      ],
    },
    {
      titulo: 'La «A» personal obligatoria',
      descripcion: 'Regla característica del español: cuando el Complemento Directo (CD) es una persona determinada o un animal personificado, debe llevar obligatoriamente la preposición «a».',
      detalles: [
        '«Veo la casa» (cosa → sin «a») vs. «Veo a María» (persona → con «a»).',
        '«Llamé a mi madre», «Paseo a mi perro».',
      ],
    },
    {
      titulo: 'Régimen preposicional verbal',
      descripcion: 'Muchos verbos españoles exigen una preposición fija para introducir su complemento de régimen.',
      detalles: [
        'soñar con, pensar en, acordarse de, enamorarse de, acostumbrarse a, confiar en, depender de.',
      ],
    },
  ],

  // D. CLASIFICACIÓN Y TIPOS: LA LISTA OFICIAL DE LAS 23 PREPOSICIONES DE LA RAE
  tiposCompletos: [
    {
      nombre: 'Las 23 preposiciones oficiales de la RAE',
      nombreFr: 'Les 23 prépositions officielles de l\'Académie',
      definicion: 'Lista canónica fijada por la Real Academia Española y la ASALE en la Nueva Gramática:',
      ejemplos: [
        'A (dirección, hora, «a» personal)',
        'ANTE (delante de, en presencia de)',
        'BAJO (debajo de, sumisión)',
        'CABE (arcaica: junto a)',
        'CON (compañía, instrumento)',
        'CONTRA (oposición, choque)',
        'DE (posesión, origen, materia)',
        'DESDE (punto de inicio temporal/espacial)',
        'DURANTE (tiempo, simultaneidad)',
        'EN (lugar estático, tiempo, medio de transporte)',
        'ENTRE (en medio de dos o más)',
        'HACIA (dirección aproximada)',
        'HASTA (límite final)',
        'MEDIANTE (por medio de)',
        'PARA (finalidad, destino, plazo)',
        'POR (causa, duración, paso, intercambio)',
        'SEGÚN (conformidad, opinión)',
        'SIN (carencia, privación)',
        'SO (arcaica: bajo, en fórmulas como «so pena de»)',
        'SOBRE (encima de, tema o asunto)',
        'TRAS (después de, detrás de)',
        'VERSUS (frente a, contra)',
        'VÍA (a través de, pasando por)',
      ],
      frase: 'Caminamos desde el centro hacia la catedral para admirar su arquitectura.',
      fraseFr: 'Nous avons marché depuis le centre vers la cathédrale pour admirer son architecture.',
    },
    {
      nombre: 'Locuciones preposicionales',
      nombreFr: 'Locutions prépositives',
      definicion: 'Grupos de dos o más palabras que funcionan conjuntamente con el valor de una sola preposición.',
      ejemplos: ['gracias a', 'a causa de', 'a pesar de', 'en vez de', 'frente a', 'junto a', 'acerca de'],
      frase: 'Logramos el éxito gracias a nuestro esfuerzo colectivo.',
      fraseFr: 'Nous avons réussi grâce à notre effort collectif.',
    },
  ],

  // E. REGLAS GRAMATICALES Y PARTICULARIDADES: GUÍA DEFINITIVA DE POR VS. PARA
  reglasYParticularidades: [
    {
      tipo: 'Regla esencial',
      titulo: 'La gran distinción: POR frente a PARA',
      contenido: 'Es uno de los temas más examinados en español como lengua extranjera:\n• PARA mira hacia ADELANTE (objetivo, meta, destino, receptor, fecha límite futura): «Estudio para aprender», «Este regalo es para ti», «El trabajo es para el lunes».\n• POR mira hacia ATRÁS o ALREDEDOR (causa, motivo, duración, lugar aproximado, medio, intercambio): «Llegué tarde por el tráfico» (causa), «Paseamos por el parque» (tránsito), «Hablamos por teléfono» (medio), «Te lo cambio por cinco euros» (intercambio).',
    },
    {
      tipo: 'Regla particular',
      titulo: 'La preposición «A» personal (¡Imprescindible en español!)',
      contenido: 'En español es un error garrafal omitir la preposición «a» cuando el objeto directo es una persona o animal querido: «Busco a mi hermana» (nunca *busco mi hermana*); «Conozco a los vecinos» (nunca *conozco los vecinos*). Si el objeto es una cosa inanimada, no lleva «a»: «Busco mi cuaderno», «Conozco la ciudad».',
    },
    {
      tipo: 'Caso difícil',
      titulo: 'Medios de transporte: siempre EN (salvo a pie y a caballo)',
      contenido: 'En español se viaja «EN coche», «EN tren», «EN avión», «EN autobús», «EN barco», «EN bicicleta». La preposición «a» solo se conserva en dos expresiones tradicionales: «a pie» y «a caballo». Nunca digas *por tren* ni *con coche*.',
    },
    {
      tipo: 'Regla de estilo',
      titulo: 'Pronombres especiales tras preposición: mí y ti',
      contenido: 'Detrás de preposición se usan las formas tónicas «mí» y «ti»: «Para mí», «Hacia ti». Excepciones notables: las preposiciones «entre», «según», «hasta» (con valor de «incluso») y «menos» exigen los pronombres rectos yo y tú: «Entre tú y yo», «Según tú».',
    },
  ],

  // F. EJEMPLOS DETALLADOS CON ANÁLISIS
  ejemplosDetallados: [
    {
      palabra: 'por / para',
      oracion: 'Trabajé durante tres horas por la tarde para terminar el informe a tiempo.',
      traduccionFr: 'J\'ai travaillé pendant trois heures dans l\'après-midi pour finir le rapport à temps.',
      explicacionGramatical: '«Por la tarde» expresa momento aproximado del día con la preposición POR; «para terminar» expresa la finalidad u objetivo con la preposición PARA.',
    },
    {
      palabra: 'a (personal)',
      oracion: 'Ayer visité a mis abuelos en su pueblo natal.',
      traduccionFr: 'Hier j\'ai rendu visite à mes grands-parents dans leur village natal.',
      explicacionGramatical: 'Uso obligatorio de la «a» personal porque «mis abuelos» es el objeto directo de persona determinada.',
    },
    {
      palabra: 'soñar con',
      oracion: 'Todos soñamos con un futuro próspero y en paz.',
      traduccionFr: 'Nous rêvons tous d\'un avenir prospère et en paix.',
      explicacionGramatical: 'Régimen preposicional: en español el verbo «soñar» rige la preposición «con» (soñar con algo), a diferencia del francés que rige «de» (rêver de).',
    },
    {
      palabra: 'entre tú y yo',
      oracion: 'Entre tú y yo no debe haber ningún secreto.',
      traduccionFr: 'Entre toi et moi il ne doit y avoir aucun secret.',
      explicacionGramatical: 'Demuestra la excepción de la preposición «entre», que exige los pronombres rectos «tú» y «yo» en lugar de las formas tónicas *ti* y *mí*.',
    },
  ],

  // G. TABLAS PEDAGÓGICAS
  tablas: [
    {
      titulo: 'Tabla 1: Guía comparativa definitiva: POR frente a PARA',
      cabeceras: ['Uso / Significado', 'Preposición POR', 'Preposición PARA'],
      filas: [
        ['Finalidad / Objetivo', '—', 'Estudio para saber más.'],
        ['Causa / Motivo', 'Llegó tarde por la lluvia.', '—'],
        ['Destinatario', '—', 'Esta carta es para ti.'],
        ['Lugar / Espacio', 'Paseo por el bosque (tránsito).', 'Voy para Madrid (hacia allá).'],
        ['Tiempo', 'Por la mañana (aproximado/duración).', 'La tarea es para el lunes (plazo límite).'],
        ['Medio / Instrumento', 'Te llamo por teléfono / por correo.', '—'],
        ['Intercambio / Precio', 'Te lo vendo por diez euros.', '—'],
        ['Opinión personal', '—', 'Para mí, esta es la mejor opción.'],
      ],
    },
    {
      titulo: 'Tabla 2: Verbos comunes con régimen preposicional en español',
      cabeceras: ['Verbo español', 'Preposición exigida', 'Ejemplo de uso', 'Equivalente francés'],
      filas: [
        ['acordarse', 'DE', 'Me acuerdo de aquel viaje.', 'se souvenir de'],
        ['acostumbrarse', 'A', 'Se acostumbró al clima cálido.', 's\'habituer à'],
        ['confiar', 'EN', 'Confío en tu palabra.', 'faire confiance à'],
        ['depender', 'DE', 'Todo depende del tiempo.', 'dépendre de'],
        ['enamorarse', 'DE', 'Se enamoró de ella.', 'tomber amoureux de'],
        ['pensar', 'EN', 'Pienso en ti constantemente.', 'penser à'],
        ['soñar', 'CON', 'Sueño con viajar a Perú.', 'rêver de'],
      ],
    },
    {
      titulo: 'Tabla 3: La lista de las 23 preposiciones oficiales de la RAE',
      cabeceras: ['Preposiciones (A - D)', 'Preposiciones (E - M)', 'Preposiciones (P - V)'],
      filas: [
        ['a, ante, bajo', 'en, entre, hacia', 'para, por, según'],
        ['cabe (arcaica), con', 'hasta, mediante', 'sin, so (arcaica), sobre'],
        ['contra, de, desde, durante', '—', 'tras, versus, vía'],
      ],
    },
  ],

  // H. ERRORES FRECUENTES
  erroresFrecuentes: [
    {
      mal: 'hice este dibujo por ti (cuando es un regalo)',
      bien: 'hice este dibujo para ti (como destinatario)',
      explicacion: 'Si el dibujo es un regalo destinado a esa persona, se usa PARA. Si dijeras «por ti», significaría «en tu nombre» o «por tu culpa/a causa de ti».',
      explicacionFr: 'Pour exprimer le destinataire d\'un cadeau, on utilise « para » : « este regalo es para ti ».',
    },
    {
      mal: 'veo mi madre todos los domingos',
      bien: 'veo a mi madre todos los domingos',
      explicacion: 'En español es obligatorio utilizar la preposición «a» cuando el objeto directo es una persona determinada (la «a» personal).',
      explicacionFr: 'La préposition « a » est obligatoire devant un COD représentant une personne : « veo a mi madre ».',
    },
    {
      mal: 'viajamos por tren y en pie',
      bien: 'viajamos en tren y a pie',
      explicacion: 'Los medios de transporte llevan la preposición «en» («en tren», «en coche»). Solo se dice «a pie» y «a caballo».',
      explicacionFr: 'On utilise « en » pour les transports (« en tren ») et « a pie » pour la marche à pied.',
    },
    {
      mal: 'pienso a ti todos los días',
      bien: 'pienso en ti todos los días',
      explicacion: 'En español el verbo pensar rige la preposición «en» («pensar en»), nunca «a» ni «de».',
      explicacionFr: 'En espagnol, on dit « pensar en » (penser à).',
    },
  ],

  // J. AUTOEVALUACIÓN Y EJERCICIOS MULTI-NIVEL
  autoevaluacion: {
    principiante: [
      {
        id: 'prep-a1-1',
        tipo: 'completar',
        pregunta: 'Completa con la preposición correcta: «Mañana viajamos ___ tren a Barcelona».',
        opciones: ['en', 'a', 'por', 'con'],
        correcta: 0,
        explicacion: 'Para los medios de transporte mecánicos se usa la preposición «en»: en tren, en coche, en avión.',
      },
      {
        id: 'prep-a1-2',
        tipo: 'qcm',
        pregunta: 'Elige la frase correcta con la «a» personal:',
        opciones: [
          'Visité el museo y visité a mi abuela.',
          'Visité a el museo y visité mi abuela.',
          'Visité el museo y visité mi abuela.',
          'Visité a el museo y visité a mi abuela.',
        ],
        correcta: 0,
        explicacion: '«Museo» es una cosa (sin «a» personal), mientras que «mi abuela» es una persona determinada (con «a» personal: «a mi abuela»).',
      },
      {
        id: 'prep-a1-3',
        tipo: 'vf',
        pregunta: 'Verdadero o Falso: Las preposiciones en español tienen formas plurales (ej. *«cons», *«des»).',
        opciones: ['Verdadero', 'Falso'],
        correcta: 1,
        explicacion: 'Falso. Las preposiciones son 100% invariables.',
      },
    ],
    intermedio: [
      {
        id: 'prep-a2-1',
        tipo: 'completar',
        pregunta: 'Completa: «El examen es muy difícil: estudio mucho ___ aprobarlo».',
        opciones: ['por', 'para', 'de', 'con'],
        correcta: 1,
        explicacion: 'Se expresa un objetivo o finalidad que mira al futuro, por lo que se utiliza «para».',
      },
      {
        id: 'prep-a2-2',
        tipo: 'corregir',
        pregunta: 'Señala la opción correcta para «Je rêve de voyager en Espagne»:',
        opciones: [
          'Sueño de viajar a España.',
          'Sueño con viajar a España.',
          'Sueño por viajar a España.',
          'Sueño en viajar a España.',
        ],
        correcta: 1,
        explicacion: 'El verbo «soñar» rige en español la preposición «con»: «soñar con algo».',
      },
      {
        id: 'prep-a2-3',
        tipo: 'identificar',
        pregunta: '¿Cuál es el valor de «por» en: «Paseamos por el centro histórico de Sevilla»?',
        opciones: [
          'Finalidad o meta',
          'Lugar de paso o tránsito',
          'Intercambio monetario',
          'Destinatario',
        ],
        correcta: 1,
        explicacion: '«Pasear por» indica el espacio o recorrido a través del cual se produce el desplazamiento.',
      },
    ],
    avanzado: [
      {
        id: 'prep-b1-1',
        tipo: 'analisis',
        pregunta: '¿Por qué es correcta la frase «Entre tú y yo no hay secretos» y no *«Entre ti y mí»?',
        opciones: [
          'Porque «entre» es una conjunción y no una preposición.',
          'Porque «entre» es una de las preposiciones excepcionales que exige pronombres de sujeto (rectos) y no formas tónicas preposicionales.',
          'Es una incorrección tolerada solo en el habla coloquial.',
          'Porque los pronombres van en plural.',
        ],
        correcta: 1,
        explicacion: 'La RAE establece que «entre», «según», «hasta» (con valor de incluso) y «menos» rigen los pronombres nominativos «tú» y «yo».',
      },
      {
        id: 'prep-b1-2',
        tipo: 'qcm',
        pregunta: 'En «Lo hizo por miedo al fracaso», ¿qué significado aporta «por»?',
        opciones: [
          'Finalidad orientada al porvenir',
          'Causa o motivo desencadenante de la acción',
          'Lugar físico',
          'Medio de transporte',
        ],
        correcta: 1,
        explicacion: '«Por miedo» expresa la causa originaria de la acción (el motivo que la provocó).',
      },
    ],
  },

  // K. FICHA DE RESUMEN DESCARGABLE E IMPRIMIBLE A4
  resumenDescargable: {
    titulo: 'Ficha de Síntesis: La Preposición',
    nivel: 'Niveles A1–B2',
    definicionClave: 'Palabra invariable que enlaza un término con otra palabra de la oración, estableciendo relaciones de dependencia lógica, espacial o temporal.',
    puntosClave: [
      'Lista oficial de las 23 preposiciones de la RAE: a, ante, bajo, cabe, con, contra, de, desde, durante, en, entre, hacia, hasta, mediante, para, por, según, sin, so, sobre, tras, versus, vía.',
      'La «A» personal: obligatoria cuando el complemento directo es una persona o mascota determinada («Veo a Juan»).',
      'Regla POR vs. PARA: PARA indica meta, finalidad, destinatario y fecha límite («para aprender», «para ti»); POR indica causa, duración, tránsito, medio e intercambio («por la lluvia», «por teléfono»).',
      'Medios de transporte: siempre con «en» (en tren, en autobús), salvo «a pie» y «a caballo».',
      'Régimen verbal típico: pensar en, soñar con, depender de, enamorarse de.',
    ],
    reglasDeOro: [
      'NUNCA digas «veo mi hermano»: di siempre «veo a mi hermano».',
      'Distingue: «para ti» (destinatario del regalo) vs. «por ti» (por tu culpa o en tu favor).',
      'Excepción de «entre»: se dice «entre tú y yo» (nunca *entre ti y mí).',
    ],
    ejemplosMemoria: [
      { esp: 'viajar en tren a Granada', fr: 'voyager en train à Grenade' },
      { esp: 'estudiar para aprender', fr: 'étudier pour apprendre' },
      { esp: 'llegar tarde por el tráfico', fr: 'arriver en retard à cause du trafic' },
      { esp: 'pienso en ti / sueño contigo', fr: 'je pense à toi / je rêve de toi' },
    ],
  },

  // Propiedades de retrocompatibilidad
  definicion: 'La preposición es la palabra que une palabras y marca una relación entre ellas.',
  definicionFr: 'La préposition est le mot qui relie des mots et établit une relation entre eux.',
  truco: 'Truco para principiantes: las preposiciones son palabras cortas e invariables que sirven de enlace: «a», «de», «en», «con», «por», «para».',
  trucoFr: 'Astuce débutant : petits mots invariables de liaison : a, de, en, con, por, para...',
  explicacion: [
    'Las preposiciones son invariables: no tienen género ni número.',
    'Sirven para indicar lugar («en casa»), dirección («a Madrid»), origen («de España»), tiempo («en mayo») o modo («con calma»).',
    'Una de las dudas más frecuentes es la diferencia entre «por» (causa, motivo) y «para» (finalidad, destinatario).',
  ],
  explicacionFr: [
    'Les prépositions sont invariables.',
    'Elles indiquent le lieu, la direction, l\'origine, le temps ou la manière.',
    'La distinction entre « por » (cause) et « para » (but, destinataire) est essentielle.',
  ],
  ejemplos: ['a', 'de', 'en', 'con', 'por', 'para', 'sin', 'sobre'],
  frases: [
    { pre: 'Voy ', palabra: 'a', post: ' la biblioteca.', traduccionFr: 'Je vais à la bibliothèque.' },
    { pre: 'El libro ', palabra: 'de', post: ' español es interesante.', traduccionFr: 'Le livre d\'espagnol est intéressant.' },
    { pre: 'Vivo ', palabra: 'en', post: ' una ciudad tranquila.', traduccionFr: 'J\'habite dans une ville calme.' },
    { pre: 'Estudio ', palabra: 'para', post: ' aprender el idioma.', traduccionFr: 'J\'étudie pour apprendre la langue.' },
  ],
  tipos: [
    { nombre: 'Lugar y dirección', nombreFr: 'Lieu et direction', descripcion: 'Indican posición o movimiento.', descripcionFr: 'Position ou déplacement.', ejemplos: ['a', 'en', 'hacia', 'hasta', 'desde'] },
    { nombre: 'Origen y materia', nombreFr: 'Origine et matière', descripcion: 'Indican de dónde procede algo o de qué está hecho.', descripcionFr: 'Origine ou matière.', ejemplos: ['de', 'desde'] },
    { nombre: 'Compañía e instrumento', nombreFr: 'Compagnie et moyen', descripcion: 'Indican con quién o con qué se realiza la acción.', descripcionFr: 'Avec qui ou quel moyen.', ejemplos: ['con', 'sin', 'mediante'] },
    { nombre: 'Causa y finalidad', nombreFr: 'Cause et but', descripcion: 'Indican el motivo o el objetivo.', descripcionFr: 'Motif ou objectif.', ejemplos: ['por', 'para'] },
  ],
  tabla: {
    cabeceras: ['Preposición', 'Uso principal', 'Ejemplo en español'],
    filas: [
      ['a', 'Dirección o «a» personal', 'Voy a Madrid. / Veo a María.'],
      ['de', 'Posesión u origen', 'El libro de Juan. / Soy de España.'],
      ['en', 'Lugar o tiempo', 'Estoy en casa. / En verano.'],
      ['con', 'Compañía o instrumento', 'Café con leche. / Escribo con lápiz.'],
      ['por', 'Causa o tránsito', 'Gracias por la ayuda. / Pasear por el parque.'],
      ['para', 'Finalidad o destinatario', 'Estudio para aprender. / Es para ti.'],
    ],
  },
  tablaTitulo: 'Preposiciones más frecuentes en español',
  errores: [
    { mal: 'veo mi amigo', bien: 'veo a mi amigo', explicacion: 'Cuando el objeto directo es una persona, en español es obligatorio usar la preposición «a» (la «a» personal).', explicacionFr: 'La préposition « a » est obligatoire devant un COD de personne.' },
    { mal: 'estudio por aprobar', bien: 'estudio para aprobar', explicacion: '«Para» indica la finalidad o el objetivo que se quiere alcanzar («pour réussir»). «Por» indica la causa o el motivo.', explicacionFr: '« Para » exprime le but (« pour réussir »), « por » la cause.' },
  ],
  ejercicio: [
    { pregunta: 'Completa: «Viajo ___ tren a Barcelona».', opciones: ['en', 'a', 'por', 'con'], correcta: 0, explicacion: 'Para los medios de transporte se usa habitualmente la preposición «en» (en tren, en coche, en avión).' },
    { pregunta: 'Completa: «Este regalo es ___ ti».', opciones: ['por', 'para', 'de', 'en'], correcta: 1, explicacion: '«Para» indica el destinatario de algo.' },
    { pregunta: '¿Cuál es la frase correcta con la «a» personal?', opciones: ['Veo María', 'Veo a María', 'Veo de María', 'Veo en María'], correcta: 1, explicacion: 'Delante de un nombre de persona como objeto directo se usa obligatoriamente la preposición «a».' },
  ],
}

