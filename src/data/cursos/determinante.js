// Curso Completo: El Determinante (Nivel A1–B2)
// Basado en la Nueva Gramática de la Lengua Española (RAE y ASALE)

export const CURSO_DETERMINANTE = {
  id: 'determinante',
  titulo: 'El determinante',
  tituloCompleto: 'Curso Completo de Determinación Nominal: Artículos, Demostrativos y Posesivos',
  subtitulo: 'Aprende a actualizar, delimitar y cuantificar el sustantivo en español',

  // A. INTRODUCCIÓN
  introduccion: {
    presentacion: 'El determinante es la clase de palabra que acompaña al sustantivo para actualizarlo, delimitar su extensión y situarlo en el contexto espacial, temporal o discursivo.',
    rolEnLaLengua: 'En la estructura del sintagma nominal, funciona como especificador o actualizador, colocándose generalmente delante del sustantivo («el libro», «tres monedas», «esta tarde»). Establece una concordancia obligatoria en género y número.',
    importancia: 'Sin determinantes, los sustantivos nombrarían conceptos genéricos en el vacío. Decir «casa» es solo nombrar una idea abstracta; decir «mi casa», «esta casa» o «la casa» la convierte en una realidad concreta y compartida por los hablantes.',
    ejemplosIntroductivos: [
      { palabra: 'el / la', traduccion: 'le / la', oracion: 'El tren de las ocho llega a la estación puntualmente.' },
      { palabra: 'este / esta', traduccion: 'ce / cette', oracion: 'Este documento contiene toda la información necesaria.' },
      { palabra: 'mi / mis', traduccion: 'mon / mes', oracion: 'Mi hermano mayor vive con mis abuelos.' },
    ],
  },

  // B. DEFINICIÓN DETALLADA
  definicionDetallada: {
    academica: 'Clase de palabras gramaticales que preceden al sustantivo (o grupo nominal) para determinarlo, cuantificarlo o identificar el referente al que alude el emisor.',
    sencilla: 'El determinante es la palabra que va delante del sustantivo para decirnos de cuál estamos hablando (el perro, este perro), a quién pertenece (mi perro) o cuántos hay (tres perros, muchos perros).',
    traduccionFr: 'Le déterminant est le mot qui précède le nom pour l\'actualiser et préciser son genre, son nombre, sa quantité ou son appartenance. En espagnol, il comprend les articles (définis, indéfinis et neutre « lo »), les démonstratifs, les possessifs et les quantificateurs.',
    truco: 'Truco para principiantes: Fíjate en si la palabra va pegada A LA IZQUIERDA de un sustantivo. Si va con un sustantivo («este libro»), es un DETERMINANTE. Si va sola con el verbo («este es bueno»), es un PRONOMBRE.',
    trucoFr: 'Astuce : S\'il précède immédiatement un nom (« este coche »), c\'est un déterminant. S\'il est seul avec le verbe (« este es mío »), c\'est un pronom.',
  },

  // C. CARACTERÍSTICAS GRAMATICALES
  caracteristicas: [
    {
      titulo: 'Posición prenominal dominante',
      descripcion: 'La inmensa mayoría de determinantes se colocan inmediatamente delante del sustantivo que determinan.',
      detalles: [
        '«El sol», «mi guitarra», «tres amigos», «aquella colina».',
        'Solo los posesivos tónicos pueden colocarse detrás («un amigo mío»).',
      ],
    },
    {
      titulo: 'Concordancia obligatoria',
      descripcion: 'El determinante adopta siempre el género y el número del sustantivo al que acompaña.',
      detalles: [
        'Masculino singular: el libro, este libro, mi libro.',
        'Femenino plural: las mesas, estas mesas, mis mesas.',
      ],
    },
    {
      titulo: 'Contracciones obligatorias: AL y DEL',
      descripcion: 'En español existen únicamente dos contracciones gramaticales oficiales.',
      detalles: [
        'a + el = al («Voy al colegio», nunca *a el colegio*).',
        'de + el = del («El coche del profesor», nunca *de el profesor*).',
        'Excepción: si «El» forma parte de un nombre propio con mayúscula no se contrae («Vengo de El Escorial»).',
      ],
    },
    {
      titulo: 'El artículo neutro «LO»',
      descripcion: 'En español no hay sustantivos neutros, pero sí existe el artículo neutro «lo», que permite sustantivar adjetivos y conceptos abstractos.',
      detalles: [
        '«Lo importante es participar» (= la chose importante).',
        '«Lo bueno, lo malo y lo difícil de la lengua».',
      ],
    },
  ],

  // D. CLASIFICACIÓN Y TIPOS
  tiposCompletos: [
    {
      nombre: 'Artículos determinados (definidos)',
      nombreFr: 'Articles définis',
      definicion: 'Señalan a un ser o entidad ya conocido por el emisor y el receptor.',
      ejemplos: ['el', 'la', 'los', 'las', 'lo (neutro)'],
      frase: 'El profesor entregó las notas a los alumnos.',
      fraseFr: 'Le professeur a remis les notes aux élèves.',
    },
    {
      nombre: 'Artículos indeterminados (indefinidos)',
      nombreFr: 'Articles indéfinis',
      definicion: 'Presentan a una entidad nueva o no especificada en el discurso.',
      ejemplos: ['un', 'una', 'unos', 'unas'],
      frase: 'Un turista pidió unas indicaciones en la plaza.',
      fraseFr: 'Un touriste a demandé des indications sur la place.',
    },
    {
      nombre: 'Determinantes demostrativos',
      nombreFr: 'Déterminants démonstratifs',
      definicion: 'Sitúan al sustantivo en tres grados de distancia espacial o temporal.',
      ejemplos: [
        'este, esta, estos, estas (cerca del que habla)',
        'ese, esa, esos, esas (cerca del que escucha)',
        'aquel, aquella, aquellos, aquellas (lejos de ambos)',
      ],
      frase: 'Esta mañana compré esa camisa y aquel sombrero.',
      fraseFr: 'Ce matin j\'ai acheté cette chemise et ce chapeau là-bas.',
    },
    {
      nombre: 'Determinantes posesivos',
      nombreFr: 'Déterminants possessifs',
      definicion: 'Indican a quién pertenece el ser u objeto nombrado.',
      ejemplos: ['mi / mis', 'tu / tus', 'su / sus', 'nuestro/a/os/as', 'vuestro/a/os/as'],
      frase: 'Nuestros amigos celebraron su fiesta en mi casa.',
      fraseFr: 'Nos amis ont fêté leur fête dans ma maison.',
    },
    {
      nombre: 'Determinantes cuantificadores (numerales e indefinidos)',
      nombreFr: 'Quantificateurs (numéraux et indéfinis)',
      definicion: 'Expresan una cantidad exacta (numerales) o inexacta/aproximada (indefinidos).',
      ejemplos: ['un, dos, tres (cardinales)', 'primer, segundo (ordinales)', 'muchos, pocos, varios, bastantes'],
      frase: 'Tres estudiantes resolvieron varios ejercicios difíciles.',
      fraseFr: 'Trois étudiants ont résolu plusieurs exercices difficiles.',
    },
    {
      nombre: 'Determinantes interrogativos y exclamativos',
      nombreFr: 'Interrogatifs et exclamatifs',
      definicion: 'Acompañan al sustantivo para preguntar o manifestar admiración.',
      ejemplos: ['qué', 'cuánto', 'cuánta', 'cuántos', 'cuántas'],
      frase: '¡Qué alegría verte! ¿Cuántos libros has leído este mes?',
      fraseFr: 'Quelle joie de te voir ! Combien de livres as-tu lus ce mois-ci ?',
    },
  ],

  // E. REGLAS GRAMATICALES Y PARTICULARIDADES
  reglasYParticularidades: [
    {
      tipo: 'Regla esencial',
      titulo: 'Artículo «el» ante sustantivo femenino con «a-» tónica',
      contenido: 'Delante de sustantivos femeninos que en singular empiezan por «a-» o «ha-» tónicas, se utiliza el artículo masculino «el» o «un» para evitar el choque vocálico: «el agua fresca», «el águila imperial», «un hacha nueva». En plural, se recupera el femenino regular: «las aguas frescas», «las águilas imperiales».',
    },
    {
      tipo: 'Regla ortográfica',
      titulo: 'Contracciones oficiales obligatorias: al y del',
      contenido: 'La unión de la preposición «a» o «de» con el artículo masculino «el» produce obligatoriamente «al» y «del». Escribir *a el* o *de el* es una falta ortográfica grave en español, salvo si el artículo forma parte inseparable de un título o nombre propio con mayúscula: «Fuimos al teatro», «Vengo del médico», pero «Llegamos a El Cairo».',
    },
    {
      tipo: 'Caso difícil',
      titulo: 'Apócope de determinantes: un, algún, ningún, primer, tercer',
      contenido: 'Varios determinantes pierden la vocal final delante de un sustantivo masculino singular:\n• uno → un («un libro»)\n• alguno → algún («algún día»)\n• ninguno → ningún («ningún problema»)\n• primero → primer («el primer piso»)\n• tercero → tercer («el tercer capítulo»).',
    },
    {
      tipo: 'Regla de estilo',
      titulo: 'El valor sustantivador del artículo neutro «LO»',
      contenido: '«Lo» nunca acompaña a un sustantivo (porque no hay sustantivos neutros). Acompaña a adjetivos o participios para convertirlos en conceptos generales: «lo bueno» (la bondad / las cosas buenas), «lo interesante» (el aspecto de interés), «lo pactado» (lo acordado).',
    },
    {
      tipo: 'Diferencia sutil',
      titulo: 'Posesivos átonos (antepuestos) vs. tónicos (pospuestos)',
      contenido: 'Los posesivos antepuestos (mi, tu, su) no llevan tilde y son formas átonas («mi amigo»). Los posesivos pospuestos (mío, tuyo, suyo) son tónicos y van después del sustantivo («un amigo mío»).',
    },
  ],

  // F. EJEMPLOS DETALLADOS CON ANÁLISIS
  ejemplosDetallados: [
    {
      palabra: 'al / del',
      oracion: 'Fuimos al cine después de salir del trabajo.',
      traduccionFr: 'Nous sommes allés au cinéma après être sortis du travail.',
      explicacionGramatical: 'Muestra las dos únicas contracciones del español: a + el = «al» y de + el = «del».',
    },
    {
      palabra: 'el águila',
      oracion: 'El águila real sobrevolaba las cumbres nevadas.',
      traduccionFr: 'L\'aigle royal survolait les sommets enneigés.',
      explicacionGramatical: '«Águila» es sustantivo femenino que empieza por á- tónica. Exige «el» en singular por eufonía, pero en plural decimos «las águilas».',
    },
    {
      palabra: 'lo mejor',
      oracion: 'Lo mejor del viaje fue la hospitalidad de la gente.',
      traduccionFr: 'Le meilleur du voyage fut l\'hospitalité des gens.',
      explicacionGramatical: 'El artículo neutro «lo» sustantiva al adjetivo comparativo «mejor», dándole el sentido abstracto de «la parte más positiva».',
    },
    {
      palabra: 'primer',
      oracion: 'El primer ejercicio de la lección era muy fácil.',
      traduccionFr: 'Le premier exercice de la leçon était très facile.',
      explicacionGramatical: 'Apócope del determinante numeral ordinal «primero» delante del sustantivo masculino singular «ejercicio».',
    },
  ],

  // G. TABLAS PEDAGÓGICAS
  tablas: [
    {
      titulo: 'Tabla 1: Los artículos en español (determinados e indeterminados)',
      cabeceras: ['Tipo de artículo', 'Masculino singular', 'Femenino singular', 'Masculino plural', 'Femenino plural'],
      filas: [
        ['Determinados (definidos)', 'el (al / del)', 'la (el*)', 'los', 'las'],
        ['Indeterminados (indefinidos)', 'un', 'una (un*)', 'unos', 'unas'],
        ['Artículo neutro', 'lo (invariable)', '—', '—', '—'],
      ],
    },
    {
      titulo: 'Tabla 2: El sistema de los tres grados demostrativos',
      cabeceras: ['Grado de distancia', 'Masculino singular', 'Femenino singular', 'Masculino plural', 'Femenino plural'],
      filas: [
        ['1º grado (aquí, cerca del emisor)', 'este', 'esta', 'estos', 'estas'],
        ['2º grado (ahí, cerca del receptor)', 'ese', 'esa', 'esos', 'esas'],
        ['3º grado (allí / allá, lejos de ambos)', 'aquel', 'aquella', 'aquellos', 'aquellas'],
      ],
    },
    {
      titulo: 'Tabla 3: Posesivos en español (antepuestos átonos vs. pospuestos tónicos)',
      cabeceras: ['Poseedor', 'Forma átona (delante del nombre)', 'Forma tónica (detrás del nombre)'],
      filas: [
        ['1ª sing. (yo)', 'mi / mis', 'mío / mía / míos / mías'],
        ['2ª sing. (tú)', 'tu / tus', 'tuyo / tuya / tuyos / tuyas'],
        ['3ª sing. (él/ella/usted)', 'su / sus', 'suyo / suya / suyos / suyas'],
        ['1ª plur. (nosotros)', 'nuestro/a/os/as', 'nuestro / nuestra / nuestros / nuestras'],
        ['2ª plur. (vosotros)', 'vuestro/a/os/as', 'vuestro / vuestra / vuestros / vuestras'],
        ['3ª plur. (ellos/ustedes)', 'su / sus', 'suyo / suya / suyos / suyas'],
      ],
    },
  ],

  // H. ERRORES FRECUENTES
  erroresFrecuentes: [
    {
      mal: 'voy a el cine con de el amigo',
      bien: 'voy al cine con el amigo (del profesor)',
      explicacion: 'En español las contracciones a + el = «al» y de + el = «del» son absolutamente obligatorias. Nunca se separan en el habla común.',
      explicacionFr: 'Les contractions « al » (à + le) et « del » (de + le) sont obligatoires en espagnol.',
    },
    {
      mal: 'el primero día de clase',
      bien: 'el primer día de clase',
      explicacion: '«Primero» y «tercero» sufren apócope obligatoria ante un sustantivo masculino singular: «el primer día», «el tercer piso».',
      explicacionFr: '« Primero » et « tercero » s\'apocopent devant un nom masculin singulier : « el primer día ».',
    },
    {
      mal: 'la agua está sucia',
      bien: 'el agua está sucia',
      explicacion: 'Ante sustantivo femenino singular con «a-» tónica se usa el artículo masculino «el» para evitar cacofonía, aunque el adjetivo sigue en femenino («sucia»).',
      explicacionFr: 'On dit « el agua sucia » par euphonie devant l\'accent tonique du « a » initial.',
    },
    {
      mal: 'este es mi libro y este coche es el mi',
      bien: 'este es mi libro y este coche es el mío',
      explicacion: 'Detrás del sustantivo o con el artículo se utiliza la forma tónica plena «mío», nunca la forma átona apocopada «mi».',
      explicacionFr: 'Après l\'article ou le nom, on emploie la forme tonique : « el mío » (le mien).',
    },
  ],

  // J. AUTOEVALUACIÓN Y EJERCICIOS MULTI-NIVEL
  autoevaluacion: {
    principiante: [
      {
        id: 'det-a1-1',
        tipo: 'completar',
        pregunta: 'Completa con la contracción correcta: «Mañana vamos ___ parque zoológico».',
        opciones: ['a el', 'al', 'del', 'en el'],
        correcta: 1,
        explicacion: 'La preposición «a» y el artículo «el» se contraen obligatoriamente en «al».',
      },
      {
        id: 'det-a1-2',
        tipo: 'qcm',
        pregunta: '¿Cuál es el determinante demostrativo que señala algo situado muy cerca de la persona que habla?',
        opciones: ['este', 'ese', 'aquel', 'su'],
        correcta: 0,
        explicacion: '«Este» (esta, estos, estas) señala la máxima cercanía respecto al emisor («aquí»).',
      },
      {
        id: 'det-a1-3',
        tipo: 'vf',
        pregunta: 'Verdadero o Falso: En la frase «Mi hermano estudia mucho», la palabra «Mi» lleva tilde diacrítica.',
        opciones: ['Verdadero', 'Falso'],
        correcta: 1,
        explicacion: 'Falso. El determinante posesivo «mi» va sin tilde. Solo lleva tilde cuando es pronombre («Esto es para mí»).',
      },
    ],
    intermedio: [
      {
        id: 'det-a2-1',
        tipo: 'corregir',
        pregunta: 'Elige la opción que contiene la apócope correcta:',
        opciones: [
          'Es el primero ministro de Francia.',
          'Es el primer ministro de Francia.',
          'Es el primere ministro de Francia.',
          'Es el uno ministro de Francia.',
        ],
        correcta: 1,
        explicacion: 'Delante del sustantivo masculino singular «ministro», «primero» se apocopa obligatoriamente en «primer».',
      },
      {
        id: 'det-a2-2',
        tipo: 'identificar',
        pregunta: 'En «Lo difícil de esta lección ya ha pasado», ¿qué función cumple «Lo»?',
        opciones: [
          'Pronombre de objeto directo',
          'Artículo neutro que sustantiva al adjetivo «difícil»',
          'Determinante posesivo',
          'Adverbio de cantidad',
        ],
        correcta: 1,
        explicacion: '«Lo» es el artículo neutro español que transforma al adjetivo «difícil» en un concepto abstracto («la chose difficile»).',
      },
      {
        id: 'det-a2-3',
        tipo: 'qcm',
        pregunta: '¿Cuál es el plural correcto de «el águila»?',
        opciones: ['los águilas', 'las águilas', 'los águilos', 'las águiles'],
        correcta: 1,
        explicacion: 'En plural, el sustantivo femenino recupera su artículo femenino regular: «las águilas».',
      },
    ],
    avanzado: [
      {
        id: 'det-b1-1',
        tipo: 'analisis',
        pregunta: 'En «El escritor cuya novela ganó el premio viajará a Bogotá», ¿qué clase de palabra es «cuya»?',
        opciones: [
          'Pronombre relativo de sujeto',
          'Determinante relativo posesivo que concuerda con «novela»',
          'Adjetivo calificativo explicativo',
          'Conjunción subordinante causal',
        ],
        correcta: 1,
        explicacion: '«Cuya» es un determinante relativo con valor de posesión. Concuerda en género y número con el sustantivo que le sigue («novela» = femenino singular).',
      },
      {
        id: 'det-b1-2',
        tipo: 'qcm',
        pregunta: '¿En cuál de estos casos NO se debe realizar la contracción «del»?',
        opciones: [
          'Vengo de el parque.',
          'Es el monumento más emblemático de El Cairo.',
          'El libro es de el profesor.',
          'Salió de el hospital ayer.',
        ],
        correcta: 1,
        explicacion: 'Cuando el artículo «El» forma parte inseparable de un nombre propio oficial («El Cairo»), la contracción gráfica no se realiza: «de El Cairo».',
      },
    ],
  },

  // K. FICHA DE RESUMEN DESCARGABLE E IMPRIMIBLE A4
  resumenDescargable: {
    titulo: 'Ficha de Síntesis: El Determinante',
    nivel: 'Niveles A1–B2',
    definicionClave: 'Palabra que precede al sustantivo para actualizarlo, delimitarlo o cuantificarlo, concordando obligatoriamente en género y número.',
    puntosClave: [
      'Artículos: determinados (el, la, los, las) e indeterminados (un, una, unos, unas).',
      'Artículo neutro LO: sustantiva adjetivos («lo bueno», «lo importante»).',
      'Contracciones obligatorias: a + el = AL; de + el = DEL (salvo nombres propios: de El Escorial).',
      'Demostrativos: 3 grados: este/esta (aquí), ese/esa (ahí), aquel/aquella (allí/allá).',
      'Posesivos antepuestos (átonos): mi, tu, su, nuestro, vuestro, su (sin tilde).',
      'Apócope esencial: un, algún, ningún, primer, tercer ante sustantivo masculino singular.',
      'Eufonía: «el agua» en singular (comienza por a- tónica), pero «las aguas» en plural.',
    ],
    reglasDeOro: [
      'NUNCA escribas *a el* ni *de el*: escribe siempre «al» y «del».',
      'Distingue: «mi libro» (determinante posesivo sin tilde) vs. «para mí» (pronombre con tilde).',
      'Distingue: «este libro» (determinante con nombre) vs. «este es bueno» (pronombre sin nombre).',
    ],
    ejemplosMemoria: [
      { esp: 'vamos al cine / salimos del aula', fr: 'nous allons au cinéma / nous sortons de la salle' },
      { esp: 'el primer día de primavera', fr: 'le premier jour de printemps' },
      { esp: 'esta mesa / ese coche / aquella montaña', fr: 'cette table / cette voiture / cette montagne là-bas' },
      { esp: 'lo esencial es invisible a los ojos', fr: 'l\'essentiel est invisible pour les yeux' },
    ],
  },

  // Propiedades de retrocompatibilidad
  definicion: 'El determinante es la palabra que acompaña al nombre y lo presenta o lo cuantifica.',
  definicionFr: 'Le déterminant est le mot qui accompagne le nom pour le préciser ou le quantifier.',
  truco: 'Truco para principiantes: los determinantes van casi siempre delante del sustantivo y concuerdan con él en género y número: el coche, mi casa, tres gatos.',
  trucoFr: 'Astuce débutant : les déterminants se placent presque toujours devant le nom et s\'accordent avec lui : el coche, mi casa, tres gatos.',
  explicacion: [
    'Los determinantes ayudan a identificar al sustantivo o a decir cuántos hay.',
    'Incluyen los artículos (el, la, un, una), los demostrativos (este, ese, aquel) y los posesivos (mi, tu, su).',
    'Las dos únicas contracciones en español son con el artículo «el»: a + el = al, de + el = del.',
  ],
  explicacionFr: [
    'Les déterminants précisent le nom ou en indiquent la quantité.',
    'Ils regroupent les articles, les démonstratifs et les possessifs.',
    'L\'espagnol ne compte que deux contractions : a + el = al, et de + el = del.',
  ],
  ejemplos: ['el', 'la', 'un', 'una', 'este', 'esta', 'mi', 'su'],
  frases: [
    { pre: '', palabra: 'El', post: ' perro corre en el jardín.', traduccionFr: 'Le chien court dans le jardin.' },
    { pre: 'Tengo ', palabra: 'una', post: ' casa en la montaña.', traduccionFr: 'J\'ai une maison à la montagne.' },
    { pre: 'Me gusta ', palabra: 'este', post: ' libro de gramática.', traduccionFr: 'J\'aime ce livre de grammaire.' },
    { pre: 'Vamos ', palabra: 'al', post: ' parque de la ciudad.', traduccionFr: 'Nous allons au parc de la ville.' },
  ],
  tipos: [
    { nombre: 'Artículos determinados', nombreFr: 'Articles définis', descripcion: 'Señalan algo conocido por el oyente.', descripcionFr: 'Désignent une chose connue.', ejemplos: ['el', 'la', 'los', 'las'] },
    { nombre: 'Artículos indeterminados', nombreFr: 'Articles indéfinis', descripcion: 'Señalan algo no conocido previamente.', descripcionFr: 'Désignent une chose indéterminée.', ejemplos: ['un', 'una', 'unos', 'unas'] },
    { nombre: 'Demostrativos', nombreFr: 'Démonstratifs', descripcion: 'Indican cercanía o lejanía respecto a quien habla.', descripcionFr: 'Indiquent la distance.', ejemplos: ['este', 'ese', 'aquel'] },
    { nombre: 'Posesivos', nombreFr: 'Possessifs', descripcion: 'Indican de quién es algo.', descripcionFr: 'Indiquent la possession.', ejemplos: ['mi', 'tu', 'su', 'nuestro'] },
  ],
  tabla: {
    cabeceras: ['Tipo', 'Masculino singular', 'Femenino singular', 'Masculino plural', 'Femenino plural'],
    filas: [
      ['Artículo determinado', 'el', 'la', 'los', 'las'],
      ['Artículo indeterminado', 'un', 'una', 'unos', 'unas'],
      ['Demostrativo (cerca)', 'este', 'esta', 'estos', 'estas'],
      ['Posesivo (1ª persona)', 'mi', 'mi', 'mis', 'mis'],
    ],
  },
  tablaTitulo: 'Principales determinantes en español',
  errores: [
    { mal: 'voy a el cine', bien: 'voy al cine', explicacion: '«a + el» se contrae obligatoriamente en «al». Nunca se escriben separados.', explicacionFr: '« a + el » se contracte obligatoirement en « al ».' },
    { mal: 'la primer lección', bien: 'la primera lección', explicacion: '«Primer» es la apócope masculina (el primer día). Con un sustantivo femenino se mantiene «primera».', explicacionFr: '« Primer » est masculin ; au féminin on conserve « primera ».' },
  ],
  ejercicio: [
    { pregunta: 'En «Mi casa es bonita», ¿cuál es el determinante?', opciones: ['Mi', 'casa', 'es', 'bonita'], correcta: 0, explicacion: '«Mi» es un determinante posesivo que acompaña al sustantivo «casa».' },
    { pregunta: '¿Cuál es la contracción correcta de «de + el»?', opciones: ['del', 'al', 'de el', 'dele'], correcta: 0, explicacion: '«de + el» se convierte obligatoriamente en «del».' },
    { pregunta: 'Completa: «___ libro que tengo aquí en la mano es interesante».', opciones: ['Este', 'Ese', 'Aquel', 'Aquella'], correcta: 0, explicacion: '«Este» señala algo que está muy cerca de quien habla («en la mano»).' },
  ],
}

