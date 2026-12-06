// Curso Completo: La Conjunción (Nivel A1–B2)
// Basado en la Nueva Gramática de la Lengua Española (RAE y ASALE)

export const CURSO_CONJUNCION = {
  id: 'conjuncion',
  titulo: 'La conjunción',
  tituloCompleto: 'Curso Completo de Conectores Lógicos: Coordinación, Subordinación y Reglas Eufónicas',
  subtitulo: 'Aprende los nexos oracionales, el cambio y/e, o/u y el gran contraste Pero frente a Sino',

  // A. INTRODUCCIÓN
  introduccion: {
    presentacion: 'La conjunción es la clase de palabra invariable que actúa como nexo o conector sintáctico, permitiendo unir palabras, sintagmas u oraciones completas con relaciones de igualdad (coordinación) o de jerarquía (subordinación).',
    rolEnLaLengua: 'En la arquitectura de la frase, las conjunciones articulan el razonamiento lógico del hablante: suman ideas (copulativas), ofrecen alternativas (disyuntivas), oponen conceptos (adversativas) o expresan relaciones de causa, condición y consecuencia.',
    importancia: 'Sin conjunciones, nuestro discurso se limitaría a frases telegráficas e inconexas («Llueve. No salgo. No tengo paraguas»). Las conjunciones tejen el pensamiento complejo («No salgo porque llueve y no tengo paraguas, aunque desearía pasear»).',
    ejemplosIntroductivos: [
      { palabra: 'y / e', traduccion: 'et', oracion: 'Estudiamos gramática e historia de España.' },
      { palabra: 'pero', traduccion: 'mais', oracion: 'El examen fue largo, pero muy gratificante.' },
      { palabra: 'porque', traduccion: 'parce que', oracion: 'Aprendo español porque quiero viajar a América Latina.' },
    ],
  },

  // B. DEFINICIÓN DETALLADA
  definicionDetallada: {
    academica: 'Clase de palabras invariables y generalmente átonas cuya función es enlazar vocablos, grupos sintácticos u oraciones mediante relaciones de coordinación o de subordinación.',
    sencilla: 'La conjunción es el pegamento de las palabras y de las frases. Une dos elementos para añadir información (y), elegir entre dos opciones (o), poner una pega (pero) o explicar el motivo (porque).',
    traduccionFr: 'La conjonction est un mot invariable qui relie deux mots, groupes ou propositions en établissant un lien de coordination (y, pero, o) ou de subordination (porque, si, aunque).',
    truco: 'Truco para principiantes: Identifica qué relación lógica une a las dos partes: ¿Suma (y)? ¿Elección (o)? ¿Contraste (pero)? ¿Causa (porque)? Si une dos oraciones completas, es una conjunción.',
    trucoFr: 'Astuce : Identifiez le rapport logique : addition (y), choix (o), opposition (pero), cause (porque) ou condition (si).',
  },

  // C. CARACTERÍSTICAS GRAMATICALES
  caracteristicas: [
    {
      titulo: 'Invariabilidad morfológica',
      descripcion: 'Al igual que las preposiciones y los adverbios, las conjunciones no varían en género ni en número.',
      detalles: ['Son formas fijas: y, o, pero, sino, porque, aunque, si.'],
    },
    {
      titulo: 'La gran división: Coordinación vs. Subordinación',
      descripcion: 'Según el tipo de relación jerárquica que establecen entre los elementos que unen.',
      detalles: [
        'Conjunciones coordinantes: unen elementos con el mismo nivel sintáctico («Pedro y Ana comen», «Quieres café o té»).',
        'Conjunciones subordinantes: hacen que una oración dependa estructuralmente de otra («Te llamo porque te extraño»).',
      ],
    },
    {
      titulo: 'Reglas eufónicas obligatorias (Y → E / O → U)',
      descripcion: 'Para evitar el choque acústico cacofónico de vocales iguales consecutivas, el español modifica de forma sistemática sus dos conjunciones más frecuentes.',
      detalles: [
        '«Y» cambia a «E» delante de palabras que empiezan por el sonido [i] (letras i- o hi-): «padres e hijos», «francés e inglés».',
        '«O» cambia a «U» delante de palabras que empiezan por el sonido [o] (letras o- u ho-): «siete u ocho», «mujeres u hombres».',
      ],
    },
    {
      titulo: 'Locuciones conjuntivas',
      descripcion: 'Combinaciones de dos o más palabras que funcionan conjuntamente como una conjunción unitaria.',
      detalles: [
        'sin embargo, por lo tanto, ya que, puesto que, a pesar de que, con tal de que, para que.',
      ],
    },
  ],

  // D. CLASIFICACIÓN Y TIPOS
  tiposCompletos: [
    {
      nombre: 'Conjunciones copulativas (Coordinantes)',
      nombreFr: 'Conjonctions copulatives (addition)',
      definicion: 'Suman o acumulan elementos equivalentes.',
      ejemplos: ['y', 'e (delante de i-/hi-)', 'ni (negativa: ni... ni)'],
      frase: 'No quiero té ni café: prefiero agua fresca.',
      fraseFr: 'Je ne veux ni thé ni café : je préfère de l\'eau fraîche.',
    },
    {
      nombre: 'Conjunciones disyuntivas (Coordinantes)',
      nombreFr: 'Conjonctions disjonctives (choix)',
      definicion: 'Presentan opciones excluyentes o alternativas.',
      ejemplos: ['o', 'u (delante de o-/ho-)'],
      frase: '¿Prefieres viajar en julio u octubre?',
      fraseFr: 'Préfères-tu voyager en juillet ou en octobre ?',
    },
    {
      nombre: 'Conjunciones adversativas (Coordinantes)',
      nombreFr: 'Conjonctions adversatives (opposition)',
      definicion: 'Oponen dos ideas o corrigen un enunciado previo.',
      ejemplos: ['pero', 'sino', 'sino que', 'sin embargo', 'mas (culto)'],
      frase: 'No estudia francés, sino español.',
      fraseFr: 'Il n\'étudie pas le français, mais l\'espagnol.',
    },
    {
      nombre: 'Conjunciones causales (Subordinantes)',
      nombreFr: 'Conjonctions causales (cause)',
      definicion: 'Indican el motivo o la razón de lo expresado en la oración principal.',
      ejemplos: ['porque', 'ya que', 'puesto que', 'como (al inicio de frase)'],
      frase: 'Como no tenía paraguas, me quedé en la biblioteca.',
      fraseFr: 'Comme je n\'avais pas de parapluie, je suis resté à la bibliothèque.',
    },
    {
      nombre: 'Conjunciones condicionales (Subordinantes)',
      nombreFr: 'Conjonctions conditionnelles (condition)',
      definicion: 'Subordinan el cumplimiento de una acción a una condición previa.',
      ejemplos: ['si', 'con tal de que (+ subjuntivo)', 'a condición de que'],
      frase: 'Si estudias todos los días, dominarás el idioma rápidamente.',
      fraseFr: 'Si tu étudies tous les jours, tu maîtriseras la langue rapidement.',
    },
    {
      nombre: 'Conjunciones concesivas (Subordinantes)',
      nombreFr: 'Conjonctions concessives (concession)',
      definicion: 'Presentan una dificultad o traba que no impide el cumplimiento de la acción.',
      ejemplos: ['aunque', 'a pesar de que', 'si bien'],
      frase: 'Aunque llovía con fuerza, fuimos al teatro.',
      fraseFr: 'Bien qu\'il plût avec force, nous sommes allés au théâtre.',
    },
    {
      nombre: 'Conjunciones consecutivas e ilativas',
      nombreFr: 'Conjonctions consécutives (conséquence)',
      definicion: 'Expresan la consecuencia o deducción lógica de lo dicho antes.',
      ejemplos: ['así que', 'por lo tanto', 'de modo que', 'por consiguiente'],
      frase: 'Hemos terminado el trabajo, así que podemos descansar.',
      fraseFr: 'Nous avons terminé le travail, donc nous pouvons nous reposer.',
    },
  ],

  // E. REGLAS GRAMATICALES Y PARTICULARIDADES
  reglasYParticularidades: [
    {
      tipo: 'Regla esencial',
      titulo: 'El gran dilema: PERO frente a SINO / SINO QUE',
      contenido: 'Ambas se traducen por «mais» en francés, pero tienen usos sintácticos completamente diferentes:\n• PERO añade una limitación o restricción sin anular la primera frase: «Es caro, pero vale la pena».\n• SINO exige obligatoriamente una NEGACIÓN previa en la primera frase y sustituye lo negado por una afirmación excluyente: «No quiero té, sino café».\n• SINO QUE se utiliza cuando lo que sigue es un verbo conjugado: «No descansó, sino que siguió trabajando sin parar».',
    },
    {
      tipo: 'Regla ortográfica',
      titulo: 'Las cuatro formas de «PORQUÉ / POR QUÉ / PORQUE / POR QUE»',
      contenido: 'Uno de los temas más examinados en ortografía:\n1. POR QUÉ (dos palabras con tilde): interrogativo directo o indirecto («¿Por qué no vienes?», «No sé por qué llora»).\n2. PORQUE (una palabra sin tilde): conjunción causal de respuesta («No voy porque estoy cansado»).\n3. EL PORQUÉ (sustantivo masculino con tilde): significa la causa o motivo («No entiendo el porqué de su enfado»).\n4. POR QUE (preposición por + pronombre que): «El motivo por que luchamos».',
    },
    {
      tipo: 'Regla eufónica',
      titulo: 'Excepción al cambio Y → E ante diptongo',
      contenido: 'La conjunción «y» NO cambia a «e» si la palabra siguiente empieza por i- formando diptongo ([ja] o [je]): se dice «nieve y hielo» (y no *nieve e hielo*), «cobre y hierro». Tampoco cambia al principio de pregunta interrogativa: «¿Y Inés no ha venido?».',
    },
    {
      tipo: 'Diferencia sutil',
      titulo: 'Sino (conjunción) frente a Si no (condicional negativo)',
      contenido: '• SINO (junto): conjunción adversativa («No es azul, sino verde») o sustantivo destino («un triste sino»).\n• SI NO (separado): conjunción condicional «si» + adverbio de negación «no» («Si no estudias, no aprobarás»). Truco: si puedes intercalar una palabra entre medias (ej. «si tú no vienes»), se escribe separado.',
    },
  ],

  // F. EJEMPLOS DETALLADOS CON ANÁLISIS
  ejemplosDetallados: [
    {
      palabra: 'e (en vez de y)',
      oracion: 'El congreso reunió a especialistas de geografía e historia.',
      traduccionFr: 'Le congrès a réuni des spécialistes de géographie et d\'histoire.',
      explicacionGramatical: 'Cambio eufónico obligatorio de «y» a «e» para evitar la cacofonía delante de la palabra «historia», cuyo sonido inicial es la vocal [i].',
    },
    {
      palabra: 'u (en vez de o)',
      oracion: '¿Vas a matricularte en siete u ocho asignaturas este semestre?',
      traduccionFr: 'Vas-tu t\'inscrire à sept ou huit matières ce semestre ?',
      explicacionGramatical: 'Cambio eufónico obligatorio de «o» a «u» delante del numeral «ocho», que empieza por la vocal [o].',
    },
    {
      palabra: 'sino que',
      oracion: 'No se rindió ante la dificultad, sino que luchó con más empeño.',
      traduccionFr: 'Il n\'a pas baissé les bras devant la difficulté, mais il s\'est battu avec plus d\'ardeur.',
      explicacionGramatical: 'Uso de «sino que» porque corrige una negación inicial previa («No se rindió») introduciendo un verbo conjugado subordinado («luchó»).',
    },
    {
      palabra: 'porque vs. por qué',
      oracion: '¿Por qué no llamaste ayer? —No llamé porque no tenía batería.',
      traduccionFr: 'Pourquoi n\'as-tu pas appelé hier ? —Je n\'ai pas appelé parce que je n\'avais pas de batterie.',
      explicacionGramatical: 'Contraste perfecto entre el interrogativo tónico separado «por qué» y la conjunción causal átona junta «porque».',
    },
  ],

  // G. TABLAS PEDAGÓGICAS
  tablas: [
    {
      titulo: 'Tabla 1: Reglas eufónicas obligatorias de la conjunción en español',
      cabeceras: ['Conjunción base', 'Cambio eufónico', 'Condición de cambio', 'Ejemplos en contexto'],
      filas: [
        ['Y', 'E', 'Delante de palabra que empieza por sonido [i] (i-, hi-)', 'padres e hijos / aguja e hilo / francés e inglés'],
        ['Y (excepción)', 'Se mantiene Y', 'Delante de diptongo [ja] o [je] (hie-)', 'cobre y hierro / nieve y hielo / agua y hielo'],
        ['O', 'U', 'Delante de palabra que empieza por sonido [o] (o-, ho-)', 'siete u ocho / mujeres u hombres / minutos u horas'],
      ],
    },
    {
      titulo: 'Tabla 2: Matriz de decisión: PERO frente a SINO y SINO QUE',
      cabeceras: ['Estructura oracional', 'Conjunción correcta', 'Ejemplo en español', 'Traducción francesa'],
      filas: [
        ['Afirmación + Contraste/limitación', 'PERO', 'Es difícil, pero posible.', 'C\'est difficile, mais possible.'],
        ['Negación (No...) + Sustitución de palabra/sintagma', 'SINO', 'No es rojo, sino azul.', 'Ce n\'est pas rouge, mais bleu.'],
        ['Negación (No...) + Sustitución con verbo conjugado', 'SINO QUE', 'No descansó, sino que trabajó.', 'Il ne s\'est pas reposé, mais il a travaillé.'],
      ],
    },
    {
      titulo: 'Tabla 3: Los cuatro «PORQUE» del español',
      cabeceras: ['Grafía', 'Clase de palabra', 'Función / Significado', 'Ejemplo'],
      filas: [
        ['por qué', 'Preposición + pronombre interrogativo', 'Pregunta de causa (¿por qué razón?)', '¿Por qué no me avisaste?'],
        ['porque', 'Conjunción subordinante causal', 'Respuesta que introduce la causa (parce que)', 'Vine porque te necesitaba.'],
        ['el porqué', 'Sustantivo masculino', 'El motivo o la razón (le pourquoi)', 'No comprendo el porqué de su renuncia.'],
        ['por que', 'Preposición + pronombre relativo', 'Por el cual / por la cual', 'Esa fue la razón por que calló.'],
      ],
    },
  ],

  // H. ERRORES FRECUENTES
  erroresFrecuentes: [
    {
      mal: 'padres y hijos fueron al parque',
      bien: 'padres e hijos fueron al parque',
      explicacion: 'Delante de palabras que empiezan por el sonido [i] (letra i- o hi-), la conjunción «y» cambia obligatoriamente a «e» por eufonía.',
      explicacionFr: 'Devant un son « i » (i- ou hi-), la conjonction « y » devient obligatoirement « e » : « padres e hijos ».',
    },
    {
      mal: '¿prefieres siete o ocho personas?',
      bien: '¿prefieres siete u ocho personas?',
      explicacion: 'Delante de palabras que empiezan por el sonido [o] (letra o- u ho-), la conjunción «o» cambia obligatoriamente a «u».',
      explicacionFr: 'Devant un son « o » (o- ou ho-), la conjonction « o » devient obligatoirement « u » : « siete u ocho ».',
    },
    {
      mal: 'no hablo francés, pero español',
      bien: 'no hablo francés, sino español',
      explicacion: 'Cuando se niega el primer elemento y se sustituye directamente por otro, se debe usar obligatoriamente «sino», nunca «pero».',
      explicacionFr: 'Après une négation directe qui substitue l\'élément, on emploie « sino » et non « pero » : « no hablo francés, sino español ».',
    },
    {
      mal: '¿porque no has venido?',
      bien: '¿por qué no has venido?',
      explicacion: 'Para formular una pregunta se escribe en dos palabras y con tilde diacrítica: «¿por qué?». La forma junta sin tilde («porque») es solo para responder.',
      explicacionFr: 'Dans une question, on écrit toujours en deux mots avec accent : « ¿Por qué? ».',
    },
  ],

  // J. AUTOEVALUACIÓN Y EJERCICIOS MULTI-NIVEL
  autoevaluacion: {
    principiante: [
      {
        id: 'conj-a1-1',
        tipo: 'completar',
        pregunta: 'Elige la conjunción correcta: «Estudiamos lengua ___ historia».',
        opciones: ['y', 'e', 'o', 'u'],
        correcta: 1,
        explicacion: '«Historia» empieza por el sonido [i] (hi-), por lo que la conjunción «y» cambia obligatoriamente a «e».',
      },
      {
        id: 'conj-a1-2',
        tipo: 'completar',
        pregunta: 'Elige la conjunción correcta: «¿Quieres pagar con tarjeta ___ efectivo?»',
        opciones: ['o', 'u', 'y', 'e'],
        correcta: 0,
        explicacion: '«Efectivo» no empieza por o-, por lo que se mantiene la conjunción regular «o».',
      },
      {
        id: 'conj-a1-3',
        tipo: 'vf',
        pregunta: 'Verdadero o Falso: «Porque» (junto y sin tilde) se utiliza para hacer preguntas directas (ej. *«¿Porque lloras?»).',
        opciones: ['Verdadero', 'Falso'],
        correcta: 1,
        explicacion: 'Falso. Para preguntar se escribe en dos palabras con tilde: «¿Por qué lloras?». «Porque» sirve para responder.',
      },
    ],
    intermedio: [
      {
        id: 'conj-a2-1',
        tipo: 'corregir',
        pregunta: 'Completa la frase: «No fui a la playa, ___ a la montaña».',
        opciones: ['pero', 'sino', 'sino que', 'aunque'],
        correcta: 1,
        explicacion: 'Hay una negación previa («No fui a la playa») y una sustitución sintáctica directa sin verbo: se usa «sino».',
      },
      {
        id: 'conj-a2-2',
        tipo: 'qcm',
        pregunta: 'Completa: «No se quedó en casa descansando, ___ fue a entrenar».',
        opciones: ['pero', 'sino', 'sino que', 'porque'],
        correcta: 2,
        explicacion: 'Como lo que sigue a la sustitución es un verbo conjugado («fue a entrenar»), se requiere la locución «sino que».',
      },
      {
        id: 'conj-a2-3',
        tipo: 'identificar',
        pregunta: '¿Por qué se dice «nieve y hielo» y no *«nieve e hielo»?',
        opciones: [
          'Es una excepción caprichosa sin motivo.',
          'Porque la palabra «hielo» empieza por un diptongo [je], donde el sonido no es una [i] pura aislada.',
          'Porque «hielo» es masculino.',
          'Es un error de la RAE.',
        ],
        correcta: 1,
        explicacion: 'La RAE establece que ante diptongos crecientes (hie-, hia-) no se produce la eufonía a «e»: se conserva «y» (nieve y hielo, agua y hierro).',
      },
    ],
    avanzado: [
      {
        id: 'conj-b1-1',
        tipo: 'analisis',
        pregunta: 'En «Aunque haga frío mañana, saldremos a correr», ¿qué modo verbal exige la conjunción concesiva «aunque» para expresar un hecho hipotético?',
        opciones: [
          'Modo indicativo exclusivamente',
          'Modo subjuntivo («haga») porque el hecho no se da por seguro o se contempla como hipótesis',
          'Modo imperativo',
          'Infinitivo obligatorio',
        ],
        correcta: 1,
        explicacion: '«Aunque» rige subjuntivo («haga frío») cuando el obstáculo es hipotético, futuro o indiferente para el hablante. Si fuera un hecho contrastado y conocido por todos, llevaría indicativo («Aunque hace frío hoy...»).',
      },
      {
        id: 'conj-b1-2',
        tipo: 'corregir',
        pregunta: 'Señala la frase con la ortografía CORRECTA:',
        opciones: [
          'No entiendo el por qué de su actitud.',
          'No entiendo el porqué de su actitud.',
          'No entiendo el porque de su actitud.',
          'No entiendo el por que de su actitud.',
        ],
        correcta: 1,
        explicacion: 'Precedido por el artículo «el», funciona como un sustantivo masculino que significa «el motivo o la causa», por lo que se escribe en una sola palabra con tilde: «el porqué».',
      },
    ],
  },

  // K. FICHA DE RESUMEN DESCARGABLE E IMPRIMIBLE A4
  resumenDescargable: {
    titulo: 'Ficha de Síntesis: La Conjunción',
    nivel: 'Niveles A1–B2',
    definicionClave: 'Palabra invariable que funciona como enlace entre palabras, sintagmas u oraciones con relaciones de coordinación o subordinación.',
    puntosClave: [
      'Coordinantes: copulativas (y, e, ni), disyuntivas (o, u), adversativas (pero, sino, sino que).',
      'Subordinantes: causales (porque, ya que), condicionales (si), concesivas (aunque), consecutivas (así que).',
      'Regla eufónica Y → E: delante de palabras que empiezan por i- o hi- («madre e hijo»). Excepción: se mantiene «y» ante diptongo («nieve y hielo»).',
      'Regla eufónica O → U: delante de palabras que empiezan por o- u ho- («minutos u horas»).',
      'Regla PERO vs. SINO: PERO para restricciones («es caro, pero bueno»); SINO tras negación directa («no es azul, sino verde»); SINO QUE si sigue un verbo conjugado («no vino, sino que llamó»).',
      'Cuatro formas de PORQUE: ¿Por qué? (pregunta), porque (respuesta causal), el porqué (sustantivo causa), por que (por el cual).',
    ],
    reglasDeOro: [
      'NUNCA digas «padres y hijos»: di «padres e hijos».',
      'NUNCA digas «siete o ocho»: di «siete u ocho».',
      'NUNCA digas «no es café pero té»: di «no es café, sino té».',
    ],
    ejemplosMemoria: [
      { esp: 'geografía e historia', fr: 'géographie et histoire' },
      { esp: 'siete u ocho días', fr: 'sept ou huit jours' },
      { esp: 'no vino, sino que llamó', fr: 'il n\'est pas venu, mais il a appelé' },
      { esp: 'estudio porque me apasiona', fr: 'j\'étudie parce que cela me passionne' },
    ],
  },

  // Propiedades de retrocompatibilidad
  definicion: 'La conjunción es la palabra que une palabras, grupos de palabras u oraciones.',
  definicionFr: 'La conjonction est le mot qui relie des mots, des groupes de mots ou des propositions.',
  truco: 'Truco para principiantes: piensa en «y» (suma), «o» (elección), «pero» (contraste) y «porque» (causa). Son las conjunciones más usadas.',
  trucoFr: 'Astuce débutant : pensez à « y » (et), « o » (ou), « pero » (mais) et « porque » (parce que).',
  explicacion: [
    'Las conjunciones son invariables y sirven para conectar elementos en la oración.',
    '«Y» cambia a «E» delante de palabras que empiezan por «i-» o «hi-» para facilitar la pronunciación: «padres e hijos».',
    '«O» cambia a «U» delante de palabras que empiezan por «o-» u «ho-»: «siete u ocho».',
  ],
  explicacionFr: [
    'Les conjonctions sont invariables et relient des éléments.',
    '« Y » devient « E » devant les mots commençant par « i » ou « hi » : padres e hijos.',
    '« O » devient « U » devant les mots commençant par « o » ou « ho » : siete u ocho.',
  ],
  ejemplos: ['y', 'e', 'o', 'u', 'pero', 'porque', 'si', 'aunque'],
  frases: [
    { pre: 'Tengo un gato ', palabra: 'y', post: ' un perro.', traduccionFr: 'J\'ai un chat et un chien.' },
    { pre: 'Estudiamos geografía ', palabra: 'e', post: ' historia.', traduccionFr: 'Nous étudions la géographie et l\'histoire.' },
    { pre: 'El examen fue difícil, ', palabra: 'pero', post: ' aprobé.', traduccionFr: 'L\'examen a été difficile, mais j\'ai réussi.' },
    { pre: 'No fui al cine ', palabra: 'porque', post: ' estaba lloviendo.', traduccionFr: 'Je ne suis pas allé au cinéma parce qu\'il pleuvait.' },
  ],
  tipos: [
    { nombre: 'Copulativas', nombreFr: 'Copulatives', descripcion: 'Suman ideas o elementos.', descripcionFr: 'Additionnent des éléments.', ejemplos: ['y', 'e', 'ni'] },
    { nombre: 'Disyuntivas', nombreFr: 'Disjonctives', descripcion: 'Presentan opciones o alternativas.', descripcionFr: 'Présentent des choix.', ejemplos: ['o', 'u'] },
    { nombre: 'Adversativas', nombreFr: 'Adversatives', descripcion: 'Expresan oposición o restricción.', descripcionFr: 'Expriment l\'opposition.', ejemplos: ['pero', 'sino', 'sin embargo'] },
    { nombre: 'Causales', nombreFr: 'Causales', descripcion: 'Indican el motivo o la razón.', descripcionFr: 'Indiquent la cause.', ejemplos: ['porque', 'ya que', 'puesto que'] },
  ],
  tabla: {
    cabeceras: ['Tipo', 'Conjunciones principales', 'Ejemplo en español'],
    filas: [
      ['Copulativa (suma)', 'y, e, ni', 'Pan y leche. / Ni frío ni calor.'],
      ['Disyuntiva (elección)', 'o, u', '¿Café o té? / Siete u ocho.'],
      ['Adversativa (contraste)', 'pero, sino', 'Es caro, pero bueno. / No es blanco, sino azul.'],
      ['Causal (motivo)', 'porque, ya que', 'No fui porque llovía.'],
    ],
  },
  tablaTitulo: 'Tipos principales de conjunciones en español',
  errores: [
    { mal: 'padres y hijos', bien: 'padres e hijos', explicacion: 'Delante de palabras que empiezan por el sonido «i» (letras «i-» o «hi-»), la conjunción «y» cambia a «e» por eufonía.', explicacionFr: 'Devant un son « i », « y » devient obligatoirement « e ».' },
    { mal: 'siete o ocho', bien: 'siete u ocho', explicacion: 'Delante de palabras que empiezan por el sonido «o» (letras «o-» u «ho-»), la conjunción «o» cambia a «u» por eufonía.', explicacionFr: 'Devant un son « o », « o » devient obligatoirement « u ».' },
  ],
  ejercicio: [
    { pregunta: 'Completa: «Hablamos español ___ inglés».', opciones: ['y', 'e', 'o', 'u'], correcta: 1, explicacion: '«Inglés» empieza por «i-», por lo que «y» cambia a «e».' },
    { pregunta: 'Completa: «¿Quieres siete ___ ocho manzanas?».', opciones: ['y', 'e', 'o', 'u'], correcta: 3, explicacion: '«Ocho» empieza por «o-», por lo que «o» cambia a «u».' },
    { pregunta: '¿Cuál es la conjunción adversativa correcta en: «Es difícil, ___ no imposible»?', opciones: ['y', 'pero', 'porque', 'o'], correcta: 1, explicacion: '«Pero» expresa contraste u oposición.' },
  ],
}

