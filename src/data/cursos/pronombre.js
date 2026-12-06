// Curso Completo: El Pronombre (Nivel A1–B2)
// Basado en la Nueva Gramática de la Lengua Española (RAE y ASALE)

export const CURSO_PRONOMBRE = {
  id: 'pronombre',
  titulo: 'El pronombre',
  tituloCompleto: 'Curso Completo de Sintaxis Pronominal: Sujetos, Clíticos, Enclisis y «Se»',
  subtitulo: 'Domina los pronombres de objeto directo e indirecto, la regla de «se lo» y la colocación verbal',

  // A. INTRODUCCIÓN
  introduccion: {
    presentacion: 'El pronombre es la clase de palabra que sustituye al sustantivo o al sintagma nominal en el discurso, evitando repeticiones innecesarias y señalando a los interlocutores de la comunicación.',
    rolEnLaLengua: 'Puede desempeñar dentro de la oración prácticamente las mismas funciones sintácticas que el sustantivo: sujeto agente («ella canta»), complemento directo («la vi»), complemento indirecto («le escribí») o término de preposición («para mí»).',
    importancia: 'Sin pronombres, tendríamos que repetir el nombre de las personas y de los objetos una y otra vez («María vio a Juan y María dijo a Juan que María quería el libro de Juan»). Los pronombres permiten una comunicación fluida, ágil y elegante.',
    ejemplosIntroductivos: [
      { palabra: 'ella', traduccion: 'elle', oracion: 'Ella es la nueva profesora de literatura.' },
      { palabra: 'lo', traduccion: 'le (COD)', oracion: 'Compré el diccionario y lo leí con atención.' },
      { palabra: 'se lo', traduccion: 'le lui', oracion: 'Tenía la carta y se la entregué inmediatamente.' },
    ],
  },

  // B. DEFINICIÓN DETALLADA
  definicionDetallada: {
    academica: 'Clase de palabras sin significado léxico fijo, cuyo referente se determina en relación con otras palabras del contexto (anáfora / catáfora) o con la situación extralingüística (deixis).',
    sencilla: 'El pronombre es el sustituto del nombre. En lugar de decir «Carlos come una manzana», dices «Él la come». «Él» sustituye a Carlos y «la» sustituye a la manzana.',
    traduccionFr: 'Le pronom est le mot qui remplace le nom ou le groupe nominal pour éviter les répétitions. En espagnol, le système des pronoms compléments (COD, COI et réfléchis) et leur placement par rapport au verbe sont des notions fondamentales.',
    truco: 'Truco para principiantes: Fíjate si la palabra acompaña a un sustantivo o si va sola. Si va sola junto al verbo («Él viene»), es un pronombre. Si acompaña a un sustantivo («El chico viene»), es un determinante.',
    trucoFr: 'Astuce : S\'il remplace le nom et se place seul devant ou après le verbe (« Él la ve »), c\'est un pronom. S\'il accompagne un nom (« El libro »), c\'est un déterminant.',
  },

  // C. CARACTERÍSTICAS GRAMATICALES
  caracteristicas: [
    {
      titulo: 'Carácter deíctico y anafórico',
      descripcion: 'Su significado cambia según quién habla y de qué se habla en cada momento.',
      detalles: [
        'Deixis: «yo» designa a quien emite el mensaje; «tú» a quien lo recibe.',
        'Anáfora: sustituye a un elemento mencionado antes («Vi a Pedro y le di la mano»).',
      ],
    },
    {
      titulo: 'Omisión habitual del pronombre sujeto (Lengua Pro-drop)',
      descripcion: 'A diferencia del francés o del inglés, en español NO es obligatorio expresar el pronombre sujeto porque la desinencia del verbo ya indica claramente la persona.',
      detalles: [
        'Se dice simplemente «Hablo español» (y no obligatoriamente *«Yo hablo español»*).',
        'El pronombre sujeto se expresa solo para enfatizar, contrastar o deshacer ambigüedades: «Yo quiero té, pero ella prefiere café».',
      ],
    },
    {
      titulo: 'Pronombres átonos (clíticos) vs. tónicos',
      descripcion: 'Los pronombres átonos (me, te, se, nos, os, lo, la, le, los, las, les) no tienen acento propio y se apoyan obligatoriamente en el verbo.',
      detalles: [
        'Proclíticos: van delante del verbo conjugado («Te lo prometo»).',
        'Enclíticos: van pegados al final del verbo en infinitivo, gerundio e imperativo afirmativo («dímelo», «hacerlo», «mirándote»).',
      ],
    },
    {
      titulo: 'Pronombres neutros exclusivos',
      descripcion: 'En español existen pronombres neutros (esto, eso, aquello, ello, lo) que se refieren a ideas, hechos abstractos o fragmentos enteros de discurso.',
      detalles: [
        '«Esto es increíble» (alude a una situación, no a un objeto con género masculino o femenino).',
      ],
    },
  ],

  // D. CLASIFICACIÓN Y TIPOS
  tiposCompletos: [
    {
      nombre: 'Pronombres personales',
      nombreFr: 'Pronoms personnels (sujet, COD, COI, toniques)',
      definicion: 'Hacen referencia a las personas gramaticales que intervienen en el acto comunicativo.',
      ejemplos: ['yo, tú, él', 'me, te, lo, la, le', 'mí, ti, sí'],
      frase: 'Yo le di el libro a ella y ella me lo agradeció.',
      fraseFr: 'Je lui ai donné le livre et elle m\'en a remercié.',
    },
    {
      nombre: 'Pronombres demostrativos',
      nombreFr: 'Pronoms démonstratifs',
      definicion: 'Señalan la distancia espacial o temporal respecto al emisor.',
      ejemplos: ['este, ese, aquel', 'esta, esa, aquella', 'esto, eso, aquello (neutros)'],
      frase: 'No me gusta este traje; prefiero aquel.',
      fraseFr: 'Je n\'aime pas ce costume ; je préfère celui-là.',
    },
    {
      nombre: 'Pronombres posesivos',
      nombreFr: 'Pronoms possessifs',
      definicion: 'Indican posesión o pertenencia en ausencia del sustantivo. Suelen ir precedidos del artículo determinado.',
      ejemplos: ['el mío, la mía, los míos', 'el tuyo, la tuya', 'el suyo, la suya', 'el nuestro'],
      frase: 'Tu coche es nuevo, pero el mío es más espacioso.',
      fraseFr: 'Ta voiture est neuve, mais la mienne est plus spacieuse.',
    },
    {
      nombre: 'Pronombres relativos',
      nombreFr: 'Pronoms relatifs',
      definicion: 'Introducen oraciones subordinadas de relativo y remiten a un antecedente expresado previamente.',
      ejemplos: ['que', 'quien / quienes', 'el cual / la cual', 'donde'],
      frase: 'El estudiante que obtuvo la beca viajará a Salamanca.',
      fraseFr: 'L\'étudiant qui a obtenu la bourse voyagera à Salamanque.',
    },
    {
      nombre: 'Pronombres interrogativos y exclamativos',
      nombreFr: 'Pronoms interrogatifs et exclamatifs',
      definicion: 'Formulan preguntas o exclamaciones directas o indirectas. Llevan siempre tilde diacrítica obligatoria.',
      ejemplos: ['¿qué?', '¿quién / quiénes?', '¿cuál / cuáles?', '¿cuánto/a/os/as?'],
      frase: '¿Quién ha llamado por teléfono y qué quería?',
      fraseFr: 'Qui a téléphoné et que voulait-il ?',
    },
    {
      nombre: 'Pronombres indefinidos',
      nombreFr: 'Pronoms indéfinis',
      definicion: 'Aluden a personas o cosas de manera indeterminada, vaga o cuantitativa.',
      ejemplos: ['alguien', 'nadie', 'algo', 'nada', 'uno', 'cualquiera', 'alguno', 'ninguno'],
      frase: 'Nadie sabe la respuesta, pero alguien la descubrirá pronto.',
      fraseFr: 'Personne ne sait la réponse, mais quelqu\'un la découvrira bientôt.',
    },
  ],

  // E. REGLAS GRAMATICALES Y PARTICULARIDADES
  reglasYParticularidades: [
    {
      tipo: 'Regla esencial',
      titulo: 'La regla de eufonía: Transformación de «le / les» en «SE»',
      contenido: 'Cuando coinciden en la misma oración un pronombre de complemento indirecto de 3ª persona (le o les) con un pronombre de complemento directo de 3ª persona (lo, la, los, las), el indirecto se convierte OBLIGATORIAMENTE en «se»: «Doy el regalo a María» → *«Le lo doy» (INCORRECTO) → «Se lo doy» (CORRECTO). Esto ocurre tanto en singular como en plural («Se los doy a ellos»).',
    },
    {
      tipo: 'Regla de posición',
      titulo: 'Colocación de los pronombres clíticos (Proclisis vs. Enclisis)',
      contenido: '1. Delante del verbo conjugado (proclisis): «Te lo expliqué ayer», «No me lo digas».\n2. Detrás y soldados al verbo (enclisis) en tres casos obligatorios: Infinitivo («quiero decírtelo»), Gerundio («estoy explicándotelo») e Imperativo afirmativo («¡dímelo ya!»).\n¡Atención con la tilde! Al añadir pronombres enclíticos, muchas palabras se convierten en esdrújulas o sobresdrújulas y ganan tilde.',
    },
    {
      tipo: 'Caso difícil',
      titulo: 'Distinción entre Objeto Directo (OD) y Objeto Indirecto (OI)',
      contenido: 'El OD responde a «¿Qué?» o «¿A quién recibe directamente la acción?» y se sustituye por lo / la / los / las («Compro el pan» → «Lo compro»). El OI responde a «¿A quién beneficia o perjudica la acción?» y se sustituye por le / les («Escribo a mis padres» → «Les escribo»).',
    },
    {
      tipo: 'Regla ortográfica',
      titulo: 'Tilde diacrítica en pronombres personales',
      contenido: 'Llevan tilde diacrítica obligatoria para distinguirse de los determinantes homófonos:\n• él (pronombre: «Él vino») vs. el (artículo: «El coche»)\n• tú (pronombre: «Tú sabes») vs. tu (posesivo: «Tu casa»)\n• mí (pronombre: «Para mí») vs. mi (posesivo: «Mi amigo»)\n• sí (pronombre: «Volvió en sí») vs. si (conjunción condicional: «Si llueve»).',
    },
    {
      tipo: 'Regla particular',
      titulo: 'Formas preposicionales especiales: conmigo, contigo, consigo',
      contenido: 'La preposición «con» unida a mí, ti o sí genera formas sintéticas fosilizadas provenientes del latín: conmigo (nunca *con mí), contigo (nunca *con ti) y consigo (nunca *con sí).',
    },
  ],

  // F. EJEMPLOS DETALLADOS CON ANÁLISIS
  ejemplosDetallados: [
    {
      palabra: 'se lo',
      oracion: 'Le presté mi diccionario a Pedro ayer: se lo presté para el examen.',
      traduccionFr: 'J\'ai prêté mon dictionnaire à Pedro hier : je le lui ai prêté pour l\'examen.',
      explicacionGramatical: 'Demuestra la conversión obligatoria le + lo → «se lo». «Se» representa al destinatario Pedro (OI) y «lo» al diccionario prestado (OD).',
    },
    {
      palabra: 'explícamelo',
      oracion: 'No comprendo este problema: por favor, explícamelo despacio.',
      traduccionFr: 'Je ne comprends pas ce problème : s\'il te plaît, explique-le-moi lentement.',
      explicacionGramatical: 'Imperativo afirmativo con doble enclisis pronominal: explica + me (OI) + lo (OD). La palabra pasa a ser sobresdrújula, por lo que lleva tilde en la í.',
    },
    {
      palabra: 'conmigo',
      oracion: '¿Quieres venir conmigo al concierto de guitarra este viernes?',
      traduccionFr: 'Veux-tu venir avec moi au concert de guitare ce vendredi ?',
      explicacionGramatical: 'Forma especial del pronombre de 1ª persona precedido de la preposición con (del latín mecum / con-micum).',
    },
    {
      palabra: 'nadie / nada',
      oracion: 'No vi a nadie en el pasillo y no escuché nada sospechoso.',
      traduccionFr: 'Je n\'ai vu personne dans le couloir et je n\'ai rien entendu de suspect.',
      explicacionGramatical: 'Pronombres indefinidos en estructura de doble negación española: «no... a nadie» (personas) y «no... nada» (cosas).',
    },
  ],

  // G. TABLAS PEDAGÓGICAS
  tablas: [
    {
      titulo: 'Tabla 1: Cuadro general de los pronombres personales en español',
      cabeceras: ['Persona', 'Sujeto', 'Objeto Directo (OD)', 'Objeto Indirecto (OI)', 'Tónico (con preposición)'],
      filas: [
        ['1ª singular', 'yo', 'me', 'me', 'mí (conmigo)'],
        ['2ª singular', 'tú (usted)', 'te (lo/la)', 'te (le)', 'ti (contigo) / usted'],
        ['3ª singular masc.', 'él', 'lo', 'le (se)', 'él'],
        ['3ª singular fem.', 'ella', 'la', 'le (se)', 'ella'],
        ['3ª singular neutro', 'ello', 'lo', 'le (se)', 'ello'],
        ['1ª plural', 'nosotros / nosotras', 'nos', 'nos', 'nosotros / nosotras'],
        ['2ª plural', 'vosotros / vosotras', 'os', 'os', 'vosotros / vosotras'],
        ['3ª plural masc.', 'ellos (ustedes)', 'los', 'les (se)', 'ellos / ustedes'],
        ['3ª plural fem.', 'ellas', 'las', 'les (se)', 'ellas'],
      ],
    },
    {
      titulo: 'Tabla 2: El orden obligatorio de los pronombres dobles combinados',
      cabeceras: ['Orden', 'Tipo de pronombre', 'Ejemplo delante del verbo', 'Ejemplo soldado detrás (enclítico)'],
      filas: [
        ['1º (Primero)', 'Objeto Indirecto (OI)', 'Me lo dio.', 'dármelo'],
        ['2º (Segundo)', 'Objeto Directo (OD)', 'Te la entregó.', 'entregártela'],
        ['Combinación 3ª+3ª', '«SE» + lo / la / los / las', 'Se lo prometí (a ellos).', 'prometérselo'],
      ],
    },
    {
      titulo: 'Tabla 3: Pares de tilde diacrítica (Pronombre vs. Determinante/Conjunción)',
      cabeceras: ['Con tilde (Pronombre)', 'Significado', 'Sin tilde (Otra categoría)', 'Significado'],
      filas: [
        ['él', 'Pronombre personal sujeto: «Él viaja»', 'el', 'Artículo determinado: «el viaje»'],
        ['tú', 'Pronombre personal sujeto: «Tú cantas»', 'tu', 'Determinante posesivo: «tu canción»'],
        ['mí', 'Pronombre preposicional: «Para mí»', 'mi', 'Determinante posesivo: «mi libro»'],
        ['sí', 'Afirmación / Pronombre: «Dijo que sí»', 'si', 'Conjunción condicional: «Si vienes...»'],
        ['té', 'Sustantivo infusión: «Tomo un té»', 'te', 'Pronombre objeto: «Te llamo»'],
      ],
    },
  ],

  // H. ERRORES FRECUENTES
  erroresFrecuentes: [
    {
      mal: 'yo le lo doy el libro a María',
      bien: 'yo se lo doy (el libro a María)',
      explicacion: 'En español está terminantemente prohibido juntar «le» y «lo». La cacofonía *le lo se neutraliza sustituyendo «le» por «se»: «se lo doy».',
      explicacionFr: 'La combinaison *le lo n\'existe pas en espagnol : « le » devient obligatoirement « se » (« se lo doy »).',
    },
    {
      mal: 'dime lo por favor',
      bien: 'dímelo por favor',
      explicacion: 'En los imperativos afirmativos, los pronombres se unen obligatoriamente en una sola palabra escrita al final del verbo (enclisis) y exigen tilde: «dímelo».',
      explicacionFr: 'Avec l\'impératif affirmatif, les pronoms sont soudés à la fin du verbe en un seul mot : « dímelo ».',
    },
    {
      mal: 'quiero venir con ti',
      bien: 'quiero venir contigo',
      explicacion: 'La combinación de la preposición «con» con el pronombre de segunda persona «ti» forma la palabra única e invariable «contigo» (igual que «conmigo»).',
      explicacionFr: 'On ne dit jamais *con ti, mais « contigo » (de même : « conmigo »).',
    },
    {
      mal: 'yo hablo español y yo vivo en Madrid y yo tengo veinte años',
      bien: 'hablo español, vivo en Madrid y tengo veinte años',
      explicacion: 'El español es una lengua pro-drop: repetir «yo» en cada frase resulta antinatural y pesado. El sujeto pronominal se omite de forma habitual.',
      explicacionFr: 'En espagnol, on n\'exprime pas le pronom sujet « yo » à chaque phrase, sauf pour insister ou contraster.',
    },
  ],

  // J. AUTOEVALUACIÓN Y EJERCICIOS MULTI-NIVEL
  autoevaluacion: {
    principiante: [
      {
        id: 'pro-a1-1',
        tipo: 'completar',
        pregunta: 'Sustituye el objeto directo: «Compro el periódico» → «___ compro».',
        opciones: ['La', 'Lo', 'Le', 'Los'],
        correcta: 1,
        explicacion: '«El periódico» es masculino singular, por lo que su pronombre de objeto directo correspondiente es «lo».',
      },
      {
        id: 'pro-a1-2',
        tipo: 'qcm',
        pregunta: '¿Cuál de las siguientes formas es correcta para decir «avec moi» en español?',
        opciones: ['con yo', 'con mí', 'conmigo', 'con me'],
        correcta: 2,
        explicacion: 'La preposición «con» unida a la primera persona genera la forma fosilizada «conmigo».',
      },
      {
        id: 'pro-a1-3',
        tipo: 'vf',
        pregunta: 'Verdadero o Falso: En la frase «Tu casa es bonita», la palabra «Tu» es un pronombre personal.',
        opciones: ['Verdadero', 'Falso'],
        correcta: 1,
        explicacion: 'Falso. «Tu» acompaña al sustantivo «casa»: es un determinante posesivo (sin tilde). El pronombre es «tú» (con tilde: «Tú eres simpático»).',
      },
    ],
    intermedio: [
      {
        id: 'pro-a2-1',
        tipo: 'corregir',
        pregunta: 'Transforma con pronombres: «Doy la carta a mi madre» → «___ doy».',
        opciones: ['Le la', 'Se la', 'La le', 'Se lo'],
        correcta: 1,
        explicacion: 'A mi madre (OI) = le → se; la carta (OD) = la. La combinación correcta es «Se la doy».',
      },
      {
        id: 'pro-a2-2',
        tipo: 'qcm',
        pregunta: '¿Dónde se colocan los pronombres clíticos con un gerundio como «escribiendo»?',
        opciones: [
          'Únicamente delante de la frase',
          'Pueden ir soldados al final del gerundio: «escribiéndotelo»',
          'En el medio del gerundio',
          'Nunca se pueden usar pronombres con un gerundio',
        ],
        correcta: 1,
        explicacion: 'Con el gerundio se pueden soldar al final formando una sola palabra con tilde: «escribiéndotelo».',
      },
      {
        id: 'pro-a2-3',
        tipo: 'identificar',
        pregunta: 'En «Esto no me gusta nada», ¿a qué tipo de pronombre corresponde «Esto»?',
        opciones: [
          'Pronombre demostrativo neutro',
          'Pronombre personal de sujeto',
          'Determinante indefinido',
          'Adjetivo calificativo',
        ],
        correcta: 0,
        explicacion: '«Esto» es un pronombre demostrativo neutro que se refiere a una idea, hecho o situación global.',
      },
    ],
    avanzado: [
      {
        id: 'pro-b1-1',
        tipo: 'analisis',
        pregunta: 'En «A los niños se les entregó un diploma», ¿qué función sintáctica desempeña «les»?',
        opciones: [
          'Complemento Directo duplicado',
          'Complemento Indirecto de interés / destinatario duplicado por anáfora',
          'Sujeto paciente',
          'Marca de pasiva refleja',
        ],
        correcta: 1,
        explicacion: '«Les» es el pronombre de complemento indirecto en plural que reduplica anafóricamente al sintagma preposicional «A los niños».',
      },
      {
        id: 'pro-b1-2',
        tipo: 'qcm',
        pregunta: '¿Cuál de las siguientes oraciones presenta una colocación pronominal AGRAMATICAL?',
        opciones: [
          'Te lo quiero decir esta tarde.',
          'Quiero decírtelo esta tarde.',
          'Quiero te lo decir esta tarde.',
          'Dímelo esta tarde, por favor.',
        ],
        correcta: 2,
        explicacion: 'En una perífrasis verbal, los pronombres clíticos van o bien delante del verbo auxiliar («Te lo quiero decir») o bien soldados al infinitivo («Quiero decírtelo»), pero NUNCA intercalados en el medio (*Quiero te lo decir).',
      },
    ],
  },

  // K. FICHA DE RESUMEN DESCARGABLE E IMPRIMIBLE A4
  resumenDescargable: {
    titulo: 'Ficha de Síntesis: El Pronombre',
    nivel: 'Niveles A1–B2',
    definicionClave: 'Palabra que sustituye al sustantivo o al sintagma nominal, asumiendo sus funciones de sujeto, objeto directo o indirecto.',
    puntosClave: [
      'Omisión del sujeto: en español es común omitir el pronombre sujeto («estudio») salvo para énfasis o desambiguación («yo estudio, tú descansas»).',
      'Objeto Directo (OD): me, te, lo/la, nos, os, los/las («Veo la película» → «La veo»).',
      'Objeto Indirecto (OI): me, te, le, nos, os, les («Escribo a Juan» → «Le escribo»).',
      'Regla de oro SE LO: le + lo/la/los/las se convierte obligatoriamente en SE LO / SE LA («Se lo presto»).',
      'Colocación: delante de verbos conjugados («te lo digo»); soldado al final (enclítico) en infinitivo («decírtelo»), gerundio («diciéndotelo») e imperativo afirmativo («¡dímelo!»).',
      'Formas especiales con preposición: conmigo, contigo, consigo.',
    ],
    reglasDeOro: [
      'NUNCA digas «le lo doy»: di siempre «se lo doy».',
      'En imperativo afirmativo, junta el pronombre al verbo en una sola palabra («¡ayúdame!», «¡cómpralo!»).',
      'Distingue con tilde: él (pronombre) vs. el (artículo); tú (pronombre) vs. tu (posesivo); mí (pronombre) vs. mi (posesivo).',
    ],
    ejemplosMemoria: [
      { esp: 'yo hablo / tú escuchas', fr: 'je parle / tu écoutes' },
      { esp: 'la manzana → me la como', fr: 'la pomme → je la mange' },
      { esp: 'el regalo a Pedro → se lo doy', fr: 'le cadeau à Pedro → je le lui donne' },
      { esp: 'ven conmigo ahora', fr: 'viens avec moi maintenant' },
    ],
  },

  // Propiedades de retrocompatibilidad
  definicion: 'El pronombre es la palabra que sustituye a un nombre o señala a una persona o cosa.',
  definicionFr: 'Le pronom est le mot qui remplace un nom ou désigne une personne ou une chose.',
  truco: 'Truco para principiantes: si la palabra reemplaza a una persona o cosa y va sola con el verbo (ej. «ella canta», «lo veo»), es un pronombre.',
  trucoFr: 'Astuce débutant : s\'il remplace une personne ou une chose sans nom à côté (ella canta, lo veo), c\'est un pronom.',
  explicacion: [
    'Los pronombres sustituyen al sustantivo para no repetirlo: María canta → Ella canta.',
    'Pronombres personales sujeto: yo, tú, él, ella, usted, nosotros, vosotros, ellos, ellas, ustedes.',
    'En español se suele omitir el pronombre sujeto porque la terminación del verbo ya indica quién habla: «(Yo) hablo español».',
  ],
  explicacionFr: [
    'Les pronoms remplacent le nom pour éviter les répétitions.',
    'Pronoms personnels sujets : yo, tú, él, ella, usted, nosotros, vosotros, ellos...',
    'En espagnol, on omet souvent le pronom sujet car la terminaison verbale suffit.',
  ],
  ejemplos: ['yo', 'tú', 'ella', 'nosotros', 'lo', 'la', 'me', 'se lo'],
  frases: [
    { pre: '', palabra: 'Ella', post: ' estudia medicina.', traduccionFr: 'Elle étudie la médecine.' },
    { pre: '¿Vienes ', palabra: 'tú', post: ' con nosotros?', traduccionFr: 'Viens-tu avec nous ?' },
    { pre: 'El libro me gusta: ', palabra: 'lo', post: ' leo todos los días.', traduccionFr: 'Le livre me plaît : je le lis tous les jours.' },
    { pre: 'Tengo la carta y ', palabra: 'se la', post: ' envié a mi madre.', traduccionFr: 'J\'ai la lettre et je la lui ai envoyée.' },
  ],
  tipos: [
    { nombre: 'Personales sujeto', nombreFr: 'Personnels sujets', descripcion: 'Indican quién realiza la acción.', descripcionFr: 'Indiquent qui fait l\'action.', ejemplos: ['yo', 'tú', 'él', 'ella', 'nosotros'] },
    { nombre: 'Objeto directo (OD)', nombreFr: 'COD', descripcion: 'Reciben directamente la acción del verbo.', descripcionFr: 'Compléments d\'objet direct.', ejemplos: ['lo', 'la', 'los', 'las'] },
    { nombre: 'Objeto indirecto (OI)', nombreFr: 'COI', descripcion: 'Indican el destinatario de la acción.', descripcionFr: 'Compléments d\'objet indirect.', ejemplos: ['me', 'te', 'le', 'nos', 'se'] },
    { nombre: 'Demostrativos', nombreFr: 'Démonstratifs', descripcion: 'Señalan la distancia de algo respecto al hablante.', descripcionFr: 'Indiquent la distance.', ejemplos: ['este', 'ese', 'aquel', 'esto'] },
  ],
  tabla: {
    cabeceras: ['Persona', 'Sujeto', 'Objeto directo', 'Objeto indirecto'],
    filas: [
      ['1ª sing.', 'yo', 'me', 'me'],
      ['2ª sing.', 'tú', 'te', 'te'],
      ['3ª sing.', 'él / ella / usted', 'lo / la', 'le (se)'],
      ['1ª plur.', 'nosotros / nosotras', 'nos', 'nos'],
      ['2ª plur.', 'vosotros / vosotras', 'os', 'os'],
      ['3ª plur.', 'ellos / ellas / ustedes', 'los / las', 'les (se)'],
    ],
  },
  tablaTitulo: 'Pronombres personales en español',
  errores: [
    { mal: 'yo le lo doy', bien: 'yo se lo doy', explicacion: 'Cuando se juntan dos pronombres de 3ª persona (le + lo), «le» se transforma obligatoriamente en «se».', explicacionFr: 'La combinaison *le lo devient obligatoirement « se lo ».' },
    { mal: 'el habla bien', bien: 'él habla bien', explicacion: 'El pronombre personal lleva tilde diacrítica («él») para diferenciarse del artículo («el perro»).', explicacionFr: 'Le pronom personnel prend un accent : « él » (il).' },
  ],
  ejercicio: [
    { pregunta: 'En «Ella compra una manzana», ¿cuál es el pronombre?', opciones: ['Ella', 'compra', 'una', 'manzana'], correcta: 0, explicacion: '«Ella» es el pronombre personal de sujeto.' },
    { pregunta: 'Sustituye «el libro» en «Leo el libro»: «___ leo».', opciones: ['La', 'Lo', 'Le', 'Los'], correcta: 1, explicacion: '«El libro» es masculino singular: se sustituye por «lo».' },
    { pregunta: '¿Cuál es la forma correcta con dos pronombres de 3ª persona?', opciones: ['Le lo digo', 'Se lo digo', 'Te lo digo', 'Me lo digo'], correcta: 1, explicacion: '«Le» se convierte en «se» delante de lo/la/los/las: «se lo digo».' },
  ],
}

