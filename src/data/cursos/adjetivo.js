// Curso Completo: El Adjetivo (Nivel A1–B2)
// Basado en la Nueva Gramática de la Lengua Española (RAE y ASALE)

export const CURSO_ADJETIVO = {
  id: 'adjetivo',
  titulo: 'El adjetivo',
  tituloCompleto: 'Curso Completo de Morfosintaxis: El Adjetivo y sus Grados',
  subtitulo: 'Aprende la concordancia, la posición, la apócope y los grados comparativo y superlativo',

  // A. INTRODUCCIÓN
  introduccion: {
    presentacion: 'El adjetivo es la clase de palabra que complementa y matiza al sustantivo, aportándole cualidades, estados, propiedades o relaciones con un ámbito específico.',
    rolEnLaLengua: 'Dentro del sintagma nominal, funciona típicamente como adyacente o modificador directo («un libro interesante»). En la oración, puede funcionar como atributo con verbos copulativos («La casa es hermosa») o como complemento predicativo («Los estudiantes llegaron cansados»).',
    importancia: 'Sin adjetivos, el lenguaje carecería de color, precisión y capacidad descriptiva. Permiten distinguir entre realidades afines (un coche rápido vs. un coche económico) y expresar juicios de valor o descripciones minuciosas.',
    ejemplosIntroductivos: [
      { palabra: 'el cielo azul', traduccion: 'le ciel bleu', oracion: 'Bajo el cielo azul de Andalucía paseamos tranquilos.' },
      { palabra: 'un ejercicio fácil', traduccion: 'un exercice facile', oracion: 'Este ejercicio es fácil y entretenido.' },
      { palabra: 'una decisión importante', traduccion: 'une décision importante', oracion: 'Tomaron una decisión importante para su futuro.' },
    ],
  },

  // B. DEFINICIÓN DETALLADA
  definicionDetallada: {
    academica: 'Clase de palabras modificadoras que concuerdan en género y número con el sustantivo al que acompañan, aportando significados de cualidad, propiedad o relación.',
    sencilla: 'El adjetivo es la palabra que te dice cómo es o cómo está una persona, un animal, un lugar o una cosa. Responde a la pregunta «¿Cómo es?» o «¿Cómo está?».',
    traduccionFr: 'L\'adjectif est le mot qui s\'accorde obligatoirement en genre et en nombre avec le nom qu\'il accompagne, en précisant ses qualités, son état ou son domaine. Il répond à la question « Comment est-il/elle ? ».',
    truco: 'Truco mnemotécnico: Si dudas sobre si una palabra es adjetivo, prueba a colocarle el verbo «ser» o «estar»: «La casa es [bonita]», «El chico está [cansado]». Si encaja describiendo al sustantivo, es un adjetivo.',
    trucoFr: 'Astuce : Testez en insérant « ser » ou « estar » : « El chico es [inteligente] ». Si le mot décrit l\'état ou la qualité, c\'est un adjectif.',
  },

  // C. CARACTERÍSTICAS GRAMATICALES
  caracteristicas: [
    {
      titulo: 'Concordancia estricta en género y número',
      descripcion: 'El adjetivo no tiene género ni número propio; los recibe por concordancia obligatoria del sustantivo que modifica.',
      detalles: [
        'Masculino singular: el perro blanco.',
        'Femenino plural: las gatas blancas.',
        'Sustantivos coordinados de distinto género: concuerdan en masculino plural («el padre y la madre son cariñosos»).',
      ],
    },
    {
      titulo: 'Morfología de dos formas vs. una sola forma',
      descripcion: 'En español existen dos grandes grupos morfológicos de adjetivos según su flexión de género.',
      detalles: [
        'Adjetivos de dos terminaciones (-o / -a): alto / alta, rojo / roja, simpático / simpática.',
        'Adjetivos de una sola terminación (-e, consonante): inteligente, verde, fácil, azul, feliz, leal.',
      ],
    },
    {
      titulo: 'Posición sintáctica y valor semántico',
      descripcion: 'A diferencia del inglés, la posición normal del adjetivo descriptivo en español es POSPUESTO (después del sustantivo). Si se antepone, suele adquirir un matiz valorativo o poético, y a veces cambia por completo de significado.',
      detalles: [
        '«Un gran hombre» (hombre honorable/ilustre) vs. «Un hombre grande» (hombre corpulento/alto).',
        '«Un viejo amigo» (amigo desde hace muchos años) vs. «Un amigo viejo» (amigo de edad avanzada).',
      ],
    },
    {
      titulo: 'La apócope del adjetivo',
      descripcion: 'Ciertos adjetivos pierden su vocal o sílaba final cuando van colocados inmediatamente delante de un sustantivo masculino singular.',
      detalles: [
        'bueno → buen («un buen día»), malo → mal («un mal momento»).',
        'grande → gran (delante de masculino Y femenino: «un gran actor», «una gran mujer»).',
        'santo → san (salvo ante nombres que empiezan por Do- o To-: San Pedro, San Juan, pero Santo Tomás, Santo Domingo).',
      ],
    },
  ],

  // D. CLASIFICACIÓN Y TIPOS
  tiposCompletos: [
    {
      nombre: 'Adjetivos calificativos',
      nombreFr: 'Adjectifs qualificatifs',
      definicion: 'Expresan una propiedad, cualidad o estado atribuible al sustantivo. Admiten gradación (se puede decir «muy alto», «altísimo»).',
      ejemplos: ['fuerte', 'hermoso', 'inteligente', 'pesado'],
      frase: 'El atleta es fuerte y disciplinado.',
      fraseFr: 'L\'athlète est fort et discipliné.',
    },
    {
      nombre: 'Adjetivos relacionales',
      nombreFr: 'Adjectifs relationnels',
      definicion: 'Indican que el sustantivo pertenece o se vincula a una categoría o ámbito específico (político, musical, médico). No admiten grado (no se puede decir *«muy musical» en sentido estricto). Se colocan SIEMPRE pospuestos.',
      ejemplos: ['solar', 'dental', 'musical', 'universitario'],
      frase: 'Instalaron paneles de energía solar en el techo.',
      fraseFr: 'Ils ont installé des panneaux d\'énergie solaire sur le toit.',
    },
    {
      nombre: 'Adjetivos gentilicios',
      nombreFr: 'Gentilés / Adjectifs de nationalité',
      definicion: 'Expresan el origen geográfico, pueblo, ciudad, región o país de procedencia. En español se escriben con minúscula inicial.',
      ejemplos: ['español', 'marroquí', 'mexicano', 'francés'],
      frase: 'La gastronomía mexicana es Patrimonio de la Humanidad.',
      fraseFr: 'La gastronomie mexicaine est Patrimoine de l\'Humanité.',
    },
  ],

  // E. REGLAS GRAMATICALES Y PARTICULARIDADES
  reglasYParticularidades: [
    {
      tipo: 'Regla esencial',
      titulo: 'Formación del superlativo absoluto en -ísimo',
      contenido: 'Para expresar el grado máximo de una cualidad, se añade el sufijo -ísimo/-ísima al adjetivo. Si termina en vocal, esta se suprime (claro → clarísimo). Si tiene tilde en el positivo, la pierde para llevarla en la antepenúltima sílaba: fácil → facilísimo.',
    },
    {
      tipo: 'Regla ortográfica',
      titulo: 'Cambios ortográficos en el superlativo en -ísimo',
      contenido: 'Para mantener la pronunciación original del sonido consonántico, se producen cambios obligatorios: rico → riquísimo (c → qu); largo → larguísimo (g → gu); feliz → felicísimo (z → c); antiguo → antiquísimo.',
    },
    {
      tipo: 'Caso difícil',
      titulo: 'Superlativos cultos o irregulares en español',
      contenido: 'Ciertos adjetivos tienen formas superlativas cultas muy valoradas en registros formales: bueno → óptimo (o bonísimo/buenísimo); malo → pésimo (o malísimo); grande → máximo (o grandísimo); pequeño → mínimo (o pequeñísimo); célebre → celebérrimo; pobre → paupérrimo; libre → libérrimo.',
    },
    {
      tipo: 'Regla particular',
      titulo: 'Comparativos sintéticos (nunca digas *más mejor)',
      contenido: 'Existen adjetivos que ya incluyen la idea de comparación en su raíz: bueno → mejor (no *más bueno); malo → peor (no *más malo); grande → mayor; pequeño → menor. Decir *«más mejor» o *«más peor» es un vulgarismo inaceptable en español normativo.',
    },
    {
      tipo: 'Diferencia sutil',
      titulo: 'Cambio de sentido según la anteposición o posposición',
      contenido: 'Compara: «un pobre hombre» (digno de compasión) vs. «un hombre pobre» (sin recursos económicos); «un nuevo coche» (otro coche diferente) vs. «un coche nuevo» (recién salido de fábrica, sin estrenar); «cierta noticia» (alguna noticia no especificada) vs. «noticia cierta» (noticia verídica y comprobada).',
    },
  ],

  // F. EJEMPLOS DETALLADOS CON ANÁLISIS
  ejemplosDetallados: [
    {
      palabra: 'gran',
      oracion: 'Cervantes fue un gran escritor de renombre internacional.',
      traduccionFr: 'Cervantes fut un grand écrivain de renommée internationale.',
      explicacionGramatical: '«Gran» es la forma apocopada de «grande». Al colocarse antes del sustantivo «escritor», sufre la elisión de la sílaba final -de y adquiere un sentido apreciativo de grandeza moral o talento.',
    },
    {
      palabra: 'facilísimo',
      oracion: 'El examen de vocabulario me pareció facilísimo.',
      traduccionFr: 'L\'examen de vocabulaire m\'a paru extrêmement facile.',
      explicacionGramatical: '«Facilísimo» es un superlativo absoluto formado a partir de «fácil». Se añade el sufijo -ísimo y se acentúa en la esdrújula.',
    },
    {
      palabra: 'mejor',
      oracion: 'Tu pronunciación hoy es mucho mejor que la semana pasada.',
      traduccionFr: 'Ta prononciation aujourd\'hui est bien meilleure que la semaine dernière.',
      explicacionGramatical: '«Mejor» es un adjetivo comparativo sintético irregular equivalente a «más bueno». Al ser invariable en género, califica tanto a sustantivos masculinos como femeninos («pronunciación»).',
    },
    {
      palabra: 'marroquí',
      oracion: 'Degustamos un delicioso té con menta en un restaurante marroquí.',
      traduccionFr: 'Nous avons dégusté un délicieux thé à la menthe dans un restaurant marocain.',
      explicacionGramatical: '«Marroquí» es un adjetivo gentilicio de una sola terminación (sirve para masculino y femenino: un té marroquí / una alfombra marroquí).',
    },
  ],

  // G. TABLAS PEDAGÓGICAS
  tablas: [
    {
      titulo: 'Tabla 1: Los tres grados del adjetivo calificativo',
      cabeceras: ['Grado', 'Estructura gramatical', 'Ejemplo en español', 'Traducción francesa'],
      filas: [
        ['Positivo', 'Adjetivo base sin modificar', 'El gato es rápido.', 'Le chat est rapide.'],
        ['Comparativo de superioridad', 'más + adjetivo + que', 'El tren es más rápido que el autobús.', 'Le train est plus rapide que le bus.'],
        ['Comparativo de igualdad', 'tan + adjetivo + como', 'Mi hermano es tan alto como mi padre.', 'Mon frère est aussi grand que mon père.'],
        ['Comparativo de inferioridad', 'menos + adjetivo + que', 'Este libro es menos difícil que el anterior.', 'Ce livre est moins difficile que le précédent.'],
        ['Superlativo relativo', 'el/la más + adjetivo + de', 'Es la alumna más estudiosa de la clase.', 'C\'est l\'élève la plus travailleuse de la classe.'],
        ['Superlativo absoluto', 'adjetivo + -ísimo/a (o «muy»)', 'La paella estaba riquísima (muy rica).', 'La paella était délicieuse (très bonne).'],
      ],
    },
    {
      titulo: 'Tabla 2: Comparativos y superlativos sintéticos irregulares',
      cabeceras: ['Grado positivo', 'Comparativo irregular (¡Sin «más»!)', 'Superlativo absoluto culto'],
      filas: [
        ['bueno / buena', 'mejor (mejores)', 'óptimo (buenísimo / bonísimo)'],
        ['malo / mala', 'peor (peores)', 'pésimo (malísimo)'],
        ['grande', 'mayor (mayores)', 'máximo (grandísimo)'],
        ['pequeño / pequeña', 'menor (menores)', 'mínimo (pequeñísimo)'],
        ['alto', 'superior', 'supremo'],
        ['bajo', 'inferior', 'ínfimo'],
      ],
    },
    {
      titulo: 'Tabla 3: Reglas de apócope obligatoria',
      cabeceras: ['Adjetivo pleno', 'Forma apocopada', 'Condición de uso', 'Ejemplo'],
      filas: [
        ['bueno', 'buen', 'Delante de sustantivo masculino singular', 'un buen amigo (frente a «un amigo bueno»)'],
        ['malo', 'mal', 'Delante de sustantivo masculino singular', 'un mal consejo (frente a «un consejo malo»)'],
        ['grande', 'gran', 'Delante de sustantivo masc. o fem. singular', 'un gran éxito / una gran pintora'],
        ['santo', 'san', 'Delante de nombres propios (salvo Do- y To-)', 'San Francisco, San Martín (pero Santo Tomás)'],
      ],
    },
  ],

  // H. ERRORES FRECUENTES
  erroresFrecuentes: [
    {
      mal: 'este coche es más mejor que el tuyo',
      bien: 'este coche es mucho mejor que el tuyo',
      explicacion: '«Mejor» ya es comparativo en sí mismo. Añadir «más» genera una redundancia prohibida por la gramática española.',
      explicacionFr: '« Mejor » signifie déjà « meilleur ». Ne jamais dire *más mejor*.',
    },
    {
      mal: 'un grande edificio moderno',
      bien: 'un gran edificio moderno',
      explicacion: 'Delante de sustantivos en singular, «grande» se apocopa obligatoriamente en «gran».',
      explicacionFr: 'Devant un nom singulier, « grande » devient obligatoirement « gran » : « un gran edificio ».',
    },
    {
      mal: 'la sopa está riquísima pero muy riquísima',
      bien: 'la sopa está riquísima (o muy rica)',
      explicacion: 'No se combinan cuantificadores de grado como «muy» con superlativos en -ísimo (*muy buenísimo, *muy riquísima son incorrectos).',
      explicacionFr: 'Ne jamais associer « muy » avec le suffixe « -ísimo ». On dit « muy rica » OU « riquísima ».',
    },
    {
      mal: 'unas chicas simpático',
      bien: 'unas chicas simpáticas',
      explicacion: 'El adjetivo debe concordar siempre en femenino plural con el sustantivo «chicas».',
      explicacionFr: 'L\'adjectif s\'accorde en genre et en nombre avec le nom.',
    },
  ],

  // J. AUTOEVALUACIÓN Y EJERCICIOS MULTI-NIVEL
  autoevaluacion: {
    principiante: [
      {
        id: 'adj-a1-1',
        tipo: 'qcm',
        pregunta: '¿Cuál es la forma correcta del adjetivo en: «Las casas son ___»?',
        opciones: ['blanco', 'blanca', 'blancos', 'blancas'],
        correcta: 3,
        explicacion: '«Casas» es sustantivo femenino plural, por lo que el adjetivo exige la desinencia femenina plural «blancas».',
      },
      {
        id: 'adj-a1-2',
        tipo: 'vf',
        pregunta: 'Verdadero o Falso: Los adjetivos terminados en -e (como «inteligente») tienen una sola forma para masculino y femenino.',
        opciones: ['Verdadero', 'Falso'],
        correcta: 0,
        explicacion: 'Verdadero. Se dice «un niño inteligente» y «una niña inteligente». Solo varían en número (inteligentes).',
      },
      {
        id: 'adj-a1-3',
        tipo: 'completar',
        pregunta: 'Elige la forma apocopada correcta: «Hoy hace un ___ día para salir a pasear».',
        opciones: ['bueno', 'buen', 'buena', 'buens'],
        correcta: 1,
        explicacion: 'Ante el sustantivo masculino singular «día», el adjetivo se apocopa en «buen».',
      },
    ],
    intermedio: [
      {
        id: 'adj-a2-1',
        tipo: 'corregir',
        pregunta: 'Identifica la frase gramaticalmente INCORRECTA:',
        opciones: [
          'Este teléfono es mejor que el antiguo.',
          'Este teléfono es más mejor que el antiguo.',
          'Este teléfono es peor que el antiguo.',
          'Este teléfono es tan bueno como el antiguo.',
        ],
        correcta: 1,
        explicacion: '«Más mejor» es incorrecto porque «mejor» ya es una forma comparativa sintética.',
      },
      {
        id: 'adj-a2-2',
        tipo: 'qcm',
        pregunta: '¿Cuál es el superlativo absoluto correcto de «rico»?',
        opciones: ['ricísimo', 'riquísimo', 'ricoísimo', 'más rico'],
        correcta: 1,
        explicacion: 'La letra c cambia a qu para mantener el sonido [k] delante de la vocal e/i: riquísimo.',
      },
      {
        id: 'adj-a2-3',
        tipo: 'identificar',
        pregunta: '¿Qué diferencia de significado hay entre «un viejo amigo» y «un amigo viejo»?',
        opciones: [
          'No hay diferencia, son idénticos.',
          '«Viejo amigo» se refiere a una amistad de muchos años; «amigo viejo» se refiere a su edad avanzada.',
          '«Viejo amigo» es despectivo y «amigo viejo» es cariñoso.',
          '«Amigo viejo» es la única forma admitida por la RAE.',
        ],
        correcta: 1,
        explicacion: 'La anteposición del adjetivo suele aportar un valor afectivo o temporal («amistad duradera»), mientras que la posposición describe la edad física.',
      },
    ],
    avanzado: [
      {
        id: 'adj-b1-1',
        tipo: 'analisis',
        pregunta: 'En «El comité aprobó un proyecto de energía solar», ¿de qué tipo es el adjetivo «solar»?',
        opciones: [
          'Adjetivo calificativo gradual',
          'Adjetivo relacional (clasificador, no graduable y estrictamente pospuesto)',
          'Adjetivo determinativo demostrativo',
          'Adjetivo gentilicio epónimo',
        ],
        correcta: 1,
        explicacion: '«Solar» vincula la energía con el Sol como ámbito técnico. Es un adjetivo relacional: no admite grado ni anteposición.',
      },
      {
        id: 'adj-b1-2',
        tipo: 'qcm',
        pregunta: '¿Cuál de los siguientes superlativos cultos corresponde al adjetivo «pobre»?',
        opciones: ['pobrísimo', 'paupérrimo', 'pobérrimo', 'peorísimo'],
        correcta: 1,
        explicacion: '«Paupérrimo» es el superlativo culto derivado del latín pauperrimus. También se admite en el habla estándar «pobrísimo».',
      },
    ],
  },

  // K. FICHA DE RESUMEN DESCARGABLE E IMPRIMIBLE A4
  resumenDescargable: {
    titulo: 'Ficha de Síntesis: El Adjetivo',
    nivel: 'Niveles A1–B2',
    definicionClave: 'Palabra que acompaña al sustantivo para atribuirle cualidades, estados o relaciones, concordando estrictamente en género y número.',
    puntosClave: [
      'Concordancia obligatoria con el sustantivo (gato blanco / gata blanca / gatos blancos / gatas blancas).',
      'Una forma vs. dos formas: los acabados en -e y consonante son invariables en género (inteligente, fácil, azul).',
      'Posición habitual: pospuesto para descripciones objetivas. La anteposición puede cambiar el sentido (un gran hombre vs. un hombre grande).',
      'Apócope esencial: bueno → buen, malo → mal, grande → gran (ante singular masc./fem.), santo → san.',
      'Grados: positivo (rápido), comparativo (más/tan/menos... que/como), superlativo absoluto (-ísimo o «muy»).',
    ],
    reglasDeOro: [
      'NUNCA digas «más mejor» ni «más peor»: usa directamente «mejor» y «peor».',
      'No combines «muy» con «-ísimo» (*muy riquísimo es incorrecto).',
      'Cambio ortográfico en -ísimo: rico → riquísimo, largo → larguísimo, feliz → felicísimo.',
    ],
    ejemplosMemoria: [
      { esp: 'un buen libro / una gran escritora', fr: 'un bon livre / une grande écrivaine' },
      { esp: 'mucho mejor que antes', fr: 'bien meilleur qu\'avant' },
      { esp: 'una lección facilísima', fr: 'une leçon extrêmement facile' },
      { esp: 'un examen difícil pero superable', fr: 'un examen difficile mais surmontable' },
    ],
  },

  // Propiedades de retrocompatibilidad
  definicion: 'El adjetivo es la palabra que acompaña al sustantivo y dice cómo es, precisando sus cualidades o estados.',
  definicionFr: 'L\'adjectif est le mot qui accompagne le nom et précise ses qualités, ses caractéristiques ou ses états.',
  truco: 'Truco para principiantes: hazte la pregunta «¿Cómo es?». La palabra que responde (ej. bonito, azul, cansada) es el adjetivo.',
  trucoFr: 'Astuce débutant : posez la question « Comment est-il/elle ? ». Le mot réponse est l\'adjectif.',
  explicacion: [
    'El adjetivo concuerda siempre en género y número con el sustantivo al que acompaña: un gato negro, unas casas blancas.',
    'A diferencia del francés o del inglés, la mayoría de los adjetivos descriptivos van colocados después del sustantivo: «un libro interesante».',
    'Muchos adjetivos terminados en -e o en consonante tienen una sola forma para masculino y femenino: un chico inteligente / una chica inteligente.',
  ],
  explicacionFr: [
    'L\'adjectif s\'accorde obligatoirement en genre et en nombre avec le nom : un gato negro, unas casas blancas.',
    'La majorité des adjectifs descriptifs se placent après le nom : « un libro interesante ».',
    'Les adjectifs terminés par -e ou une consonne ont souvent une forme unique (inteligente, fácil).',
  ],
  ejemplos: ['bonito', 'grande', 'inteligente', 'rojo', 'simpática', 'mejor', 'fácil'],
  frases: [
    { pre: 'La casa es ', palabra: 'grande', post: '.', traduccionFr: 'La maison est grande.' },
    { pre: 'Tengo dos gatos ', palabra: 'negros', post: '.', traduccionFr: 'J\'ai deux chats noirs.' },
    { pre: 'Mi amiga es ', palabra: 'simpática', post: '.', traduccionFr: 'Mon amie est sympathique.' },
    { pre: 'Un ejercicio ', palabra: 'fácil', post: ' para empezar.', traduccionFr: 'Un exercice facile pour commencer.' },
    { pre: 'Hoy hace un ', palabra: 'buen', post: ' tiempo para pasear.', traduccionFr: 'Aujourd\'hui il fait un bon temps pour se promener.' },
  ],
  tipos: [
    { nombre: 'Calificativos', nombreFr: 'Qualificatifs', descripcion: 'Expresan una cualidad directa del sustantivo.', descripcionFr: 'Expriment une qualité directe du nom.', ejemplos: ['alto', 'feliz', 'frío'] },
    { nombre: 'De relación', nombreFr: 'Relationnels', descripcion: 'Indican que el sustantivo pertenece a un ámbito específico.', descripcionFr: 'Indiquent un domaine d\'appartenance (toujours après le nom).', ejemplos: ['escolar', 'musical', 'solar'] },
    { nombre: 'Gentilicios', nombreFr: 'Gentilés', descripcion: 'Indican el origen geográfico o nacionalidad.', descripcionFr: 'Indiquent l\'origine ou la nationalité.', ejemplos: ['español', 'marroquí', 'francés'] },
  ],
  tabla: {
    cabeceras: ['Tipo de adjetivo', 'Singular', 'Plural'],
    filas: [
      ['Terminado en -o / -a', 'alto / alta', 'altos / altas'],
      ['Terminado en -e (invariable)', 'inteligente', 'inteligentes'],
      ['Terminado en consonante', 'fácil', 'fáciles'],
      ['Forma apocopada', 'buen / mal / gran', 'buenos / malos / grandes'],
    ],
  },
  tablaTitulo: 'Concordancia, terminaciones y apócope de los adjetivos',
  errores: [
    { mal: 'una chica simpático', bien: 'una chica simpática', explicacion: 'El adjetivo debe concordar en género femenino con «chica».', explicacionFr: 'L\'adjectif doit s\'accorder au féminin avec « chica ».' },
    { mal: 'este coche es más mejor', bien: 'este coche es mejor', explicacion: '«Mejor» ya es comparativo en sí mismo; añadir «más» es un pleonasmo incorrecto.', explicacionFr: '« Mejor » signifie déjà meilleur, ne jamais ajouter « más ».' },
    { mal: 'los coches rojas', bien: 'los coches rojos', explicacion: '«Coches» es masculino plural, por lo que el adjetivo debe ser «rojos».', explicacionFr: '« Coches » est masculin pluriel, l\'adjectif prend donc -os.' },
  ],
  ejercicio: [
    { pregunta: 'En «Tengo un gato negro», ¿cuál es el adjetivo?', opciones: ['Tengo', 'gato', 'negro', 'un'], correcta: 2, explicacion: '«Negro» dice cómo es el gato.' },
    { pregunta: 'Completa: «Las flores son ___».', opciones: ['bonito', 'bonita', 'bonitos', 'bonitas'], correcta: 3, explicacion: '«Flores» es femenino plural, por eso: «bonitas».' },
    { pregunta: 'Completa: «Una casa ___».', opciones: ['grande', 'grando', 'grandes', 'grandas'], correcta: 0, explicacion: '«Grande» tiene una sola forma para masculino y femenino. «Grandes» es el plural.' },
  ],
}

