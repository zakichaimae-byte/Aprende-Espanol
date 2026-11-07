// Contenido de las nueve lecciones enriquecido con explicaciones adaptadas a principiantes,
// traducciones al francés facultativas y consejos mnemotécnicos.

export const LECCIONES = {
  sustantivo: {
    definicion: 'El sustantivo es la palabra que nombra personas, animales, cosas, lugares, ideas y sentimientos.',
    definicionFr: 'Le nom (substantif) est le mot qui désigne des personnes, des animaux, des objets, des lieux, des idées ou des sentiments.',
    truco: 'Truco para principiantes: casi siempre puedes poner un determinante delante («el», «la», «un», «una»). Si encaja con «el» o «la», ¡es un sustantivo!',
    trucoFr: 'Astuce débutant : on peut presque toujours placer un article devant (« el », « la », « un », « una »).',
    explicacion: [
      'Los sustantivos tienen género intrínseco (masculino o femenino) y número (singular o plural).',
      'Regla general: las palabras terminadas en -o suelen ser masculinas («el libro») y las terminadas en -a suelen ser femeninas («la mesa»).',
      'Casi siempre van acompañados de un determinante: el libro, una casa, mis amigos.',
    ],
    explicacionFr: [
      'Les noms ont un genre intrinsèque (masculin ou féminin) et un nombre (singulier ou pluriel).',
      'Règle générale : les mots terminés en -o sont souvent masculins (« el libro ») et ceux en -a féminins (« la mesa »).',
      'Ils sont presque toujours introduits par un déterminant : le livre, une maison, mes amis.',
    ],
    ejemplos: ['casa', 'perro', 'María', 'libertad', 'ciudad'],
    frases: [
      { pre: 'La ', palabra: 'casa', post: ' es grande.', traduccionFr: 'La maison est grande.' },
      { pre: '', palabra: 'María', post: ' estudia en la universidad.', traduccionFr: 'María étudie à l\'université.' },
      { pre: 'El ', palabra: 'perro', post: ' duerme en el jardín.', traduccionFr: 'Le chien dort dans le jardin.' },
      { pre: 'La ', palabra: 'libertad', post: ' es un derecho fundamental.', traduccionFr: 'La liberté est un droit fondamental.' },
    ],
    tipos: [
      { nombre: 'Común', nombreFr: 'Nom commun', descripcion: 'Nombra a cualquier persona, animal o cosa de una clase.', descripcionFr: 'Désigne n\'importe quel être ou objet d\'une même classe.', ejemplos: ['niño', 'ciudad', 'gato'] },
      { nombre: 'Propio', nombreFr: 'Nom propre', descripcion: 'Nombra a un ser o lugar concreto. Se escribe con mayúscula.', descripcionFr: 'Désigne un être ou lieu précis. Prend une majuscule.', ejemplos: ['Ana', 'Madrid', 'Marruecos'] },
      { nombre: 'Concreto', nombreFr: 'Concret', descripcion: 'Nombra algo que se puede percibir con los sentidos.', descripcionFr: 'Désigne ce qui est perceptible par les sens.', ejemplos: ['mesa', 'agua', 'libro'] },
      { nombre: 'Abstracto', nombreFr: 'Abstrait', descripcion: 'Nombra ideas, sentimientos o cualidades no materiales.', descripcionFr: 'Désigne des idées ou sentiments intangibles.', ejemplos: ['alegría', 'libertad', 'miedo'] },
    ],
    tabla: {
      cabeceras: ['Género', 'Singular', 'Plural'],
      filas: [
        ['Masculino (-o)', 'el libro', 'los libros'],
        ['Femenino (-a)', 'la mesa', 'las mesas'],
        ['Consonante', 'el profesor', 'los profesores'],
      ],
    },
    tablaTitulo: 'Formación del género y número en los sustantivos',
    errores: [
      { mal: 'la problema', bien: 'el problema', explicacion: '«Problema» es masculino de origen griego, aunque termina en -a (igual que «el tema», «el mapa», «el idioma»).', explicacionFr: '« Problema » est masculin d\'origine grecque (comme el tema, el mapa).' },
      { mal: 'los lápizes', bien: 'los lápices', explicacion: 'Si el singular termina en -z, el plural cambia a -ces según las normas ortográficas españolas.', explicacionFr: 'Si le singulier se termine par -z, le pluriel devient -ces.' },
    ],
    ejercicio: [
      { pregunta: '¿Cuál de estas palabras es un sustantivo?', opciones: ['rápido', 'mesa', 'corre', 'muy'], correcta: 1, explicacion: '«Mesa» nombra una cosa. «Rápido» es adjetivo, «corre» es verbo y «muy» es adverbio.' },
      { pregunta: '¿Cuál es un sustantivo propio?', opciones: ['ciudad', 'Madrid', 'niño', 'país'], correcta: 1, explicacion: '«Madrid» nombra un lugar concreto y se escribe con mayúscula.' },
      { pregunta: '¿Cuál es un sustantivo abstracto?', opciones: ['libro', 'alegría', 'perro', 'silla'], correcta: 1, explicacion: 'La alegría es un sentimiento: no se puede tocar.' },
    ],
  },

  adjetivo: {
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
    ejemplos: ['bonito', 'grande', 'inteligente', 'rojo', 'simpática'],
    frases: [
      { pre: 'La casa es ', palabra: 'grande', post: '.', traduccionFr: 'La maison est grande.' },
      { pre: 'Tengo dos gatos ', palabra: 'negros', post: '.', traduccionFr: 'J\'ai deux chats noirs.' },
      { pre: 'Mi amiga es ', palabra: 'simpática', post: '.', traduccionFr: 'Mon amie est sympathique.' },
      { pre: 'Un ejercicio ', palabra: 'fácil', post: ' para empezar.', traduccionFr: 'Un exercice facile pour commencer.' },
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
      ],
    },
    tablaTitulo: 'Concordancia y terminaciones de adjetivos',
    errores: [
      { mal: 'una chica simpático', bien: 'una chica simpática', explicacion: 'El adjetivo debe concordar en género femenino con «chica».', explicacionFr: 'L\'adjectif doit s\'accorder au féminin avec « chica ».' },
      { mal: 'los coches rojas', bien: 'los coches rojos', explicacion: '«Coches» es masculino plural, por lo que el adjetivo debe ser «rojos».', explicacionFr: '« Coches » est masculin pluriel, l\'adjectif prend donc -os.' },
    ],
    ejercicio: [
      { pregunta: 'En «Tengo un gato negro», ¿cuál es el adjetivo?', opciones: ['Tengo', 'gato', 'negro', 'un'], correcta: 2, explicacion: '«Negro» dice cómo es el gato.' },
      { pregunta: 'Completa: «Las flores son ___».', opciones: ['bonito', 'bonita', 'bonitos', 'bonitas'], correcta: 3, explicacion: '«Flores» es femenino plural, por eso: «bonitas».' },
      { pregunta: 'Completa: «Una casa ___».', opciones: ['grande', 'grando', 'grandes', 'grandas'], correcta: 0, explicacion: '«Grande» tiene una sola forma para masculino y femenino. «Grandes» es el plural.' },
    ],
  },

  verbo: {
    definicion: 'El verbo es el núcleo de la oración: expresa una acción, un estado o un proceso que realiza o experimenta el sujeto.',
    definicionFr: 'Le verbe est le cœur de la phrase : il exprime une action, un état ou un processus.',
    truco: 'Truco para principiantes: es la única palabra que se conjuga en el tiempo (pasado, presente, futuro) y según quién habla (yo, tú, nosotros...).',
    trucoFr: 'Astuce débutant : c\'est le seul mot qui change de terminaison selon le temps et la personne.',
    explicacion: [
      'En español existen tres grupos de conjugación según la terminación del infinitivo: -ar (1.ª), -er (2.ª) e -ir (3.ª).',
      'El verbo suele concordar en persona y número con el sujeto: yo hablo, nosotros hablamos.',
      'El pronombre sujeto (yo, tú...) a menudo se omite en español porque la terminación verbal ya indica quién realiza la acción: «Hablo español» equivale a «Yo hablo español».',
    ],
    explicacionFr: [
      'Trois groupes de conjugaison selon la terminaison : -ar (1er), -er (2e) et -ir (3e).',
      'Le sujet pronominal est souvent sous-entendu car la terminaison suffit à identifier la personne.',
      'Exemple : « Hablo español » suffit pour dire « Je parle espagnol ».',
    ],
    ejemplos: ['hablar', 'comer', 'vivir', 'ser', 'estudiar'],
    frases: [
      { pre: 'Yo ', palabra: 'hablo', post: ' español.', traduccionFr: 'Je parle espagnol.' },
      { pre: 'Ellos ', palabra: 'comen', post: ' en casa.', traduccionFr: 'Ils mangent à la maison.' },
      { pre: 'Ana ', palabra: 'vive', post: ' en Madrid.', traduccionFr: 'Ana vit à Madrid.' },
      { pre: 'Nosotros ', palabra: 'estudiamos', post: ' gramática.', traduccionFr: 'Nous étudions la grammaire.' },
    ],
    tipos: [
      { nombre: 'Primera conjugación (-ar)', nombreFr: '1er groupe (-ar)', descripcion: 'El grupo más regular y numeroso en español.', descripcionFr: 'Le groupe le plus régulier et courant.', ejemplos: ['hablar', 'cantar', 'estudiar'] },
      { nombre: 'Segunda conjugación (-er)', nombreFr: '2e groupe (-er)', descripcion: 'Verbos terminados en -er.', descripcionFr: 'Verbes terminés en -er.', ejemplos: ['comer', 'beber', 'leer'] },
      { nombre: 'Tercera conjugación (-ir)', nombreFr: '3e groupe (-ir)', descripcion: 'Verbos terminados en -ir.', descripcionFr: 'Verbes terminés en -ir.', ejemplos: ['vivir', 'escribir', 'abrir'] },
      { nombre: 'Verbos irregulares', nombreFr: 'Verbes irréguliers', descripcion: 'Cambian su raíz o desinencia: ser, ir, tener, hacer.', descripcionFr: 'Modifient leur radical : ser, ir, tener, hacer.', ejemplos: ['ser', 'ir', 'tener'] },
    ],
    tabla: {
      cabeceras: ['Persona', 'hablar (-ar)', 'comer (-er)', 'vivir (-ir)'],
      filas: [
        ['yo', 'hablo', 'como', 'vivo'],
        ['tú', 'hablas', 'comes', 'vives'],
        ['él / ella / usted', 'habla', 'come', 'vive'],
        ['nosotros / nosotras', 'hablamos', 'comemos', 'vivimos'],
        ['vosotros / vosotras', 'habláis', 'coméis', 'vivís'],
        ['ellos / ellas / ustedes', 'hablan', 'comen', 'viven'],
      ],
    },
    tablaTitulo: 'Presente de indicativo (modelos regulares)',
    errores: [
      { mal: 'Yo hablas español.', bien: 'Yo hablo español.', explicacion: 'El verbo concuerda con el sujeto: «yo» → «hablo» (-o en presente).', explicacionFr: 'Avec « yo », la terminaison du présent est -o.' },
      { mal: 'Nosotros comen en casa.', bien: 'Nosotros comemos en casa.', explicacion: 'Con «nosotros» se usa la terminación -emos en la segunda conjugación.', explicacionFr: 'Avec « nosotros », la terminaison est -emos pour les verbes en -er.' },
    ],
    ejercicio: [
      { pregunta: 'En «Mi hermana canta en el coro», ¿cuál es el verbo?', opciones: ['hermana', 'canta', 'coro', 'Mi'], correcta: 1, explicacion: '«Canta» expresa la acción.' },
      { pregunta: '¿Cuál es el infinitivo de «vivimos»?', opciones: ['vivar', 'viver', 'vivir', 'vivo'], correcta: 2, explicacion: '«Vivimos» viene de «vivir» (tercera conjugación).' },
      { pregunta: 'Completa: «Tú ___ pan».', opciones: ['como', 'comes', 'come', 'comen'], correcta: 1, explicacion: 'Con «tú», el verbo comer termina en -es: «comes».' },
    ],
  },

  adverbio: {
    definicion: 'El adverbio es una palabra invariable que complementa o modifica el significado de un verbo, de un adjetivo o de otro adverbio.',
    definicionFr: 'L\'adverbe est un mot invariable qui modifie ou précise le sens d\'un verbe, d\'un adjectif ou d\'un autre adverbe.',
    truco: 'Truco para principiantes: los adverbios NO tienen femenino ni plural. Nunca cambian: «Ellos corren rápido» (no «rápidos»).',
    trucoFr: 'Astuce débutant : les adverbes sont invariables, ils ne prennent jamais d\'accord.',
    explicacion: [
      'El adverbio nunca concuerda: ni género (masculino/femenino) ni número (singular/plural).',
      'Muchos adverbios de modo se forman agregando -mente a la forma femenina del adjetivo: rápida → rápidamente, clara → claramente.',
      'Diferencia clave entre «muy» y «mucho»: «muy» se usa delante de adjetivos y adverbios («muy bien»), mientras que «mucho» se usa tras verbos («trabaja mucho») o como determinante con sustantivos («mucho dinero»).',
    ],
    explicacionFr: [
      'L\'adverbe ne s\'accorde jamais : invariable en genre et en nombre.',
      'Formation en -mente : féminin de l\'adjectif + -mente (rápida -> rápidamente).',
      'Différence muy/mucho : « muy » devant un adjectif/adverbe, « mucho » après un verbe.',
    ],
    ejemplos: ['bien', 'aquí', 'rápidamente', 'hoy', 'muy'],
    frases: [
      { pre: 'Ella canta ', palabra: 'bien', post: '.', traduccionFr: 'Elle chante bien.' },
      { pre: 'Vivo ', palabra: 'aquí', post: '.', traduccionFr: 'J\'habite ici.' },
      { pre: 'Es ', palabra: 'muy', post: ' simpático.', traduccionFr: 'Il est très sympathique.' },
      { pre: 'Llegaron ', palabra: 'ayer', post: ' por la tarde.', traduccionFr: 'Ils sont arrivés hier après-midi.' },
    ],
    tipos: [
      { nombre: 'Lugar', nombreFr: 'Lieu', descripcion: 'Responden a «¿dónde?».', descripcionFr: 'Répondent à la question « Où ? ».', ejemplos: ['aquí', 'allí', 'cerca', 'lejos'] },
      { nombre: 'Tiempo', nombreFr: 'Temps', descripcion: 'Responden a «¿cuándo?».', descripcionFr: 'Répondent à la question « Quand ? ».', ejemplos: ['hoy', 'ayer', 'mañana', 'siempre'] },
      { nombre: 'Modo', nombreFr: 'Manière', descripcion: 'Responden a «¿cómo?».', descripcionFr: 'Répondent à la question « Comment ? ».', ejemplos: ['bien', 'mal', 'despacio', 'fácilmente'] },
      { nombre: 'Cantidad', nombreFr: 'Quantité', descripcion: 'Responden a «¿cuánto?».', descripcionFr: 'Répondent à la question « Combien ? ».', ejemplos: ['muy', 'mucho', 'poco', 'bastante'] },
      { nombre: 'Afirmación y negación', nombreFr: 'Affirmation / Négation', descripcion: 'Afirman o niegan una idea.', descripcionFr: 'Confirment ou nient une proposition.', ejemplos: ['sí', 'también', 'no', 'nunca'] },
    ],
    tabla: {
      cabeceras: ['Tipo de adverbio', 'Pregunta clave', 'Ejemplo ilustrativo'],
      filas: [
        ['Lugar', '¿Dónde?', 'Vivo cerca del parque.'],
        ['Tiempo', '¿Cuándo?', 'Llegamos hoy a clase.'],
        ['Modo', '¿Cómo?', 'Habla español despacio.'],
        ['Cantidad', '¿Cuánto?', 'Estudia mucho para el examen.'],
      ],
    },
    tablaTitulo: 'Clasificación de los adverbios más usados',
    errores: [
      { mal: 'Ellas trabajan rápidas.', bien: 'Ellas trabajan rápidamente.', explicacion: 'Aquí se necesita un adverbio para modificar al verbo «trabajan», por lo que no debe concordar.', explicacionFr: 'Pour modifier un verbe, on emploie un adverbe invariable.' },
      { mal: 'Estoy mucho cansado.', bien: 'Estoy muy cansado.', explicacion: 'Delante de un adjetivo calificativo como «cansado» siempre se usa «muy», nunca «mucho».', explicacionFr: 'Devant un adjectif, on utilise toujours « muy ».' },
    ],
    ejercicio: [
      { pregunta: 'En «Camina lentamente», ¿cuál es el adverbio?', opciones: ['Camina', 'lentamente'], correcta: 1, explicacion: '«Lentamente» dice cómo camina: es un adverbio de modo.' },
      { pregunta: '¿Qué tipo de adverbio es «aquí»?', opciones: ['lugar', 'tiempo', 'modo', 'cantidad'], correcta: 0, explicacion: '«Aquí» responde a «¿dónde?».' },
      { pregunta: 'Completa: «Estoy ___ contento».', opciones: ['muy', 'mucho', 'muchos', 'muchas'], correcta: 0, explicacion: 'Delante de un adjetivo se usa «muy».' },
    ],
  },

  pronombre: {
    definicion: 'El pronombre es la palabra que sustituye a un sustantivo o que señala a seres o cosas sin nombrarlos directamente.',
    definicionFr: 'Le pronom est le mot qui remplace un nom ou qui désigne des êtres/objets sans les nommer explicitement.',
    truco: 'Truco para principiantes: «pro-nombre» significa «en lugar del nombre». Va SOLO, nunca acompaña a un sustantivo.',
    trucoFr: 'Astuce débutant : « pronom » = à la place du nom. Il est toujours seul sans nom à côté.',
    explicacion: [
      'Su función primordial es evitar repeticiones: «María llegó y yo la saludé» («la» reemplaza a María).',
      'Diferencia fundamental con el determinante: el determinante acompaña al nombre («este libro»), mientras que el pronombre lo sustituye («este es mío»).',
      'Los pronombres personales de sujeto (yo, tú, él...) se usan sobre todo para dar énfasis o evitar ambigüedades.',
    ],
    explicacionFr: [
      'Permet d\'éviter les répétitions dans le discours.',
      'Différence clé : le déterminant accompagne le nom (« este libro »), le pronom est seul (« este es mío »).',
      'Les pronoms sujets sont souvent facultatifs mais utiles pour l\'insistance.',
    ],
    ejemplos: ['yo', 'tú', 'ella', 'nosotros', 'esto', 'la'],
    frases: [
      { pre: '', palabra: 'Ella', post: ' estudia medicina.', traduccionFr: 'Elle étudie la médecine.' },
      { pre: 'María llegó y yo ', palabra: 'la', post: ' saludé.', traduccionFr: 'María est arrivée et je l\'ai saluée.' },
      { pre: '', palabra: 'Esto', post: ' es importante.', traduccionFr: 'Ceci est important.' },
      { pre: '¿Quién viene con ', palabra: 'nosotros', post: '?', traduccionFr: 'Qui vient avec nous ?' },
    ],
    tipos: [
      { nombre: 'Personales', nombreFr: 'Personnels', descripcion: 'Señalan a los participantes del diálogo.', descripcionFr: 'Désignent les personnes de la communication.', ejemplos: ['yo', 'tú', 'él', 'ella', 'nosotros'] },
      { nombre: 'Demostrativos', nombreFr: 'Démonstratifs', descripcion: 'Señalan seres u objetos según la distancia.', descripcionFr: 'Désignent en situant dans l\'espace.', ejemplos: ['este', 'ese', 'aquel', 'esto'] },
      { nombre: 'Posesivos', nombreFr: 'Possessifs', descripcion: 'Indican posesión o pertenencia.', descripcionFr: 'Indiquent la possession.', ejemplos: ['mío', 'tuyo', 'el nuestro'] },
      { nombre: 'Indefinidos', nombreFr: 'Indéfinis', descripcion: 'Aluden a seres o cosas de forma imprecisa.', descripcionFr: 'Désignent de manière indéterminée.', ejemplos: ['alguien', 'nadie', 'algo', 'nada'] },
    ],
    tabla: {
      cabeceras: ['Persona', 'Singular', 'Plural'],
      filas: [
        ['1.ª persona', 'yo', 'nosotros / nosotras'],
        ['2.ª persona', 'tú (usted)', 'vosotros / vosotras (ustedes)'],
        ['3.ª persona', 'él / ella / ello', 'ellos / ellas'],
      ],
    },
    tablaTitulo: 'Pronombres personales de sujeto',
    errores: [
      { mal: 'Usted tienes un libro.', bien: 'Usted tiene un libro.', explicacion: '«Usted» es formal pero gramaticalmente exige el verbo en tercera persona del singular.', explicacionFr: '« Usted » est la formule de politesse et s\'accorde à la 3e personne du singulier.' },
      { mal: 'En «este libro», «este» es un pronombre.', bien: 'En «este libro», «este» es un determinante.', explicacion: 'Acompaña al sustantivo «libro». Para ser pronombre tendría que estar solo: «Este es interesante».', explicacionFr: 'Puisqu\'il accompagne le nom « libro », c\'est un déterminant.' },
    ],
    ejercicio: [
      { pregunta: '¿Cuál es un pronombre personal?', opciones: ['nosotros', 'bonito', 'casa', 'hablar'], correcta: 0, explicacion: '«Nosotros» es un pronombre personal de primera persona del plural.' },
      { pregunta: 'En «Ella canta», ¿qué palabra es pronombre?', opciones: ['Ella', 'canta'], correcta: 0, explicacion: '«Ella» sustituye al nombre de una persona.' },
      { pregunta: 'En «Este es mi libro», «este» es…', opciones: ['pronombre', 'determinante', 'adverbio', 'verbo'], correcta: 0, explicacion: '«Este» está solo: no acompaña a un nombre, así que es pronombre.' },
    ],
  },

  determinante: {
    definicion: 'El determinante es la palabra que acompaña al sustantivo para presentarlo, delimitarlo o indicar su cantidad.',
    definicionFr: 'Le déterminant est le mot placé devant le nom pour l\'introduire, le préciser ou en indiquer la quantité.',
    truco: 'Truco para principiantes: va SIEMPRE pegado a un nombre («el amigo», «mi casa», «tres libros»). Si no hay nombre al lado, ¡es un pronombre!',
    trucoFr: 'Astuce débutant : il est TOUJOURS associé à un nom. S\'il est seul, c\'est un pronom.',
    explicacion: [
      'Va situado delante del sustantivo y concuerda con él en género y número: el perro, las gatas, mis amigos.',
      'En este sitio, los artículos (el, la, los, las, un, una, unos, unas) se estudian dentro de los determinantes, tal como establece la gramática moderna.',
      'Los determinantes posesivos átonos (mi, tu, su, nuestro) no llevan tilde, a diferencia del pronombre «mí» o «tú».',
    ],
    explicacionFr: [
      'Se place devant le nom et s\'accorde en genre et en nombre.',
      'Les articles (définis et indéfinis) font partie intégrante de la grande classe des déterminants.',
      'Attention aux accents : « mi casa » (déterminant possessif) vs « para mí » (pronom personnel).',
    ],
    ejemplos: ['el', 'una', 'mi', 'este', 'dos', 'muchos'],
    frases: [
      { pre: '', palabra: 'El', post: ' niño lee un libro.', traduccionFr: 'Le garçon lit un livre.' },
      { pre: 'Mi hermana tiene ', palabra: 'tres', post: ' gatos.', traduccionFr: 'Ma sœur a trois chats.' },
      { pre: '', palabra: 'Este', post: ' libro es interesante.', traduccionFr: 'Ce livre est intéressant.' },
      { pre: 'Tengo ', palabra: 'muchas', post: ' preguntas.', traduccionFr: 'J\'ai beaucoup de questions.' },
    ],
    tipos: [
      { nombre: 'Artículos', nombreFr: 'Articles', descripcion: 'Presentan al nombre. Determinados (el, la) o indeterminados (un, una).', descripcionFr: 'Définis (el, la, los, las) ou indéfinis (un, una, unos, unas).', ejemplos: ['el', 'la', 'un', 'una'] },
      { nombre: 'Demostrativos', nombreFr: 'Démonstratifs', descripcion: 'Indican cercanía o lejanía respecto al hablante.', descripcionFr: 'Situent l\'objet par rapport à la personne qui parle.', ejemplos: ['este', 'ese', 'aquel'] },
      { nombre: 'Posesivos', nombreFr: 'Possessifs', descripcion: 'Indican de quién es el objeto.', descripcionFr: 'Expriment la possession.', ejemplos: ['mi', 'tu', 'su', 'nuestro'] },
      { nombre: 'Numerales', nombreFr: 'Numéraux', descripcion: 'Indican una cifra o cantidad exacta.', descripcionFr: 'Indiquent une quantité comptable précise.', ejemplos: ['uno', 'dos', 'tres', 'diez'] },
      { nombre: 'Indefinidos', nombreFr: 'Indéfinis', descripcion: 'Expresan cantidad vaga o imprecisa.', descripcionFr: 'Expriment une quantité approximative.', ejemplos: ['muchos', 'pocos', 'algunos', 'varios'] },
    ],
    tabla: {
      cabeceras: ['Tipo de artículo', 'Masculino singular', 'Femenino singular', 'Masculino plural', 'Femenino plural'],
      filas: [
        ['Determinado (el / la)', 'el libro', 'la mesa', 'los libros', 'las mesas'],
        ['Indeterminado (un / una)', 'un libro', 'una mesa', 'unos libros', 'unas mesas'],
      ],
    },
    tablaTitulo: 'El sistema de artículos en español',
    errores: [
      { mal: 'la agua fría', bien: 'el agua fría', explicacion: '«Agua» es femenino, pero ante palabras que empiezan por «a-» tónica se usa «el» para evitar cacofonía. ¡El adjetivo sigue en femenino: «fría»!', explicacionFr: 'Devant un nom féminin commençant par « a » accentué, on utilise « el » pour l\'euphonie.' },
      { mal: 'mi amigas', bien: 'mis amigas', explicacion: 'El determinante posesivo concuerda obligatoriamente en número con el sustantivo plural.', explicacionFr: 'Le possessif prend la marque du pluriel devant un nom pluriel.' },
    ],
    ejercicio: [
      { pregunta: 'En «Tengo un perro», ¿cuál es el determinante?', opciones: ['Tengo', 'un', 'perro'], correcta: 1, explicacion: '«Un» es un artículo indefinido que acompaña a «perro».' },
      { pregunta: 'Completa: «___ casas son bonitas».', opciones: ['Las', 'La', 'El', 'Un'], correcta: 0, explicacion: '«Casas» es femenino plural: «las».' },
      { pregunta: '¿Qué tipo de determinante es «mi»?', opciones: ['posesivo', 'demostrativo', 'artículo', 'numeral'], correcta: 0, explicacion: '«Mi» indica posesión.' },
    ],
  },

  preposicion: {
    definicion: 'La preposición es una palabra invariable que sirve para unir dos elementos de la oración, subordinando el segundo al primero.',
    definicionFr: 'La préposition est un mot invariable qui relie deux éléments en établissant une relation sémantique précise.',
    truco: 'Truco mnemotécnico para principiantes: apréndete la lista clásica de las 10 más usadas: «a, con, de, en, hacia, para, por, según, sin, sobre».',
    trucoFr: 'Astuce débutant : retenez la liste courte indispensable : a, con, de, en, para, por, sin, sobre.',
    explicacion: [
      'La preposición es totalmente invariable: nunca cambia de forma.',
      'Introduce siempre un complemento (llamado término de la preposición): «café con leche», «voy a clase».',
      'Contracciones obligatorias en español: a + el = «al» («Voy al cine») y de + el = «del» («Vengo del parque»).',
    ],
    explicacionFr: [
      'Totalement invariable en toute circonstance.',
      'Introduit un complément : « café con leche » (café au lait).',
      'Contractions indispensables : a + el = al, de + el = del.',
    ],
    ejemplos: ['a', 'de', 'con', 'en', 'para', 'por'],
    frases: [
      { pre: 'Voy ', palabra: 'a', post: ' la universidad.', traduccionFr: 'Je vais à l\'université.' },
      { pre: 'El libro es ', palabra: 'de', post: ' Ana.', traduccionFr: 'Le livre est à Ana.' },
      { pre: 'Quiero un café ', palabra: 'sin', post: ' azúcar.', traduccionFr: 'Je veux un café sans sucre.' },
      { pre: 'Estudio ', palabra: 'para', post: ' aprender español.', traduccionFr: 'J\'étudie pour apprendre l\'espagnol.' },
    ],
    tipos: [
      { nombre: 'Lugar y destino', nombreFr: 'Lieu & Destination', descripcion: 'Indican localización o meta de movimiento.', descripcionFr: 'Indiquent la position ou la direction.', ejemplos: ['a', 'en', 'hacia', 'hasta'] },
      { nombre: 'Origen y procedencia', nombreFr: 'Origine', descripcion: 'Indican de dónde sale o proviene algo.', descripcionFr: 'Indiquent d\'où provient un être ou objet.', ejemplos: ['de', 'desde'] },
      { nombre: 'Compañía e instrumento', nombreFr: 'Accompagnement & Moyen', descripcion: 'Indican con quién o con qué herramienta.', descripcionFr: 'Indiquent avec qui ou avec quel instrument.', ejemplos: ['con', 'sin', 'mediante'] },
      { nombre: 'Causa y finalidad', nombreFr: 'Cause & But', descripcion: 'Indican el motivo («por») o el propósito («para»).', descripcionFr: 'Différence essentielle entre « por » (cause) et « para » (but).', ejemplos: ['por', 'para'] },
    ],
    tabla: {
      cabeceras: ['Preposición', 'Relación principal', 'Ejemplo modelo'],
      filas: [
        ['a', 'dirección o destino', 'Voy a Madrid.'],
        ['de', 'posesión u origen', 'Soy de Marruecos / El libro de Juan.'],
        ['con', 'compañía o instrumento', 'Vivo con mi familia / Escribo con bolígrafo.'],
        ['en', 'ubicación estática o tiempo', 'Estoy en casa / En primavera.'],
        ['para', 'objetivo o destinatario', 'Regalo para ti / Estudio para aprobar.'],
        ['por', 'causa o paso', 'Gracias por la ayuda / Paseo por la calle.'],
      ],
    },
    tablaTitulo: 'Valores semánticos de las preposiciones esenciales',
    errores: [
      { mal: 'Voy en la escuela.', bien: 'Voy a la escuela.', explicacion: 'Con verbos de movimiento orientado como «ir», siempre se utiliza la preposición «a», no «en».', explicacionFr: 'Avec un verbe de mouvement comme « ir », on utilise « a » et non « en ».' },
      { mal: 'Vengo de el parque.', bien: 'Vengo del parque.', explicacion: 'La unión de la preposición «de» y el artículo «el» forma la contracción obligatoria «del».', explicacionFr: 'De + el se contracte obligatoirement en « del ».' },
    ],
    ejercicio: [
      { pregunta: 'Completa: «Voy ___ Madrid».', opciones: ['a', 'de', 'con', 'sin'], correcta: 0, explicacion: 'Con «voy» (movimiento) se usa «a».' },
      { pregunta: 'En «café con leche», ¿cuál es la preposición?', opciones: ['café', 'con', 'leche'], correcta: 1, explicacion: '«Con» une «café» y «leche».' },
      { pregunta: 'Completa: «Vengo ___ parque» (de + el).', opciones: ['de el', 'del', 'de lo', 'dél'], correcta: 1, explicacion: 'De + el se contrae en «del».' },
    ],
  },

  conjuncion: {
    definicion: 'La conjunción es una palabra invariable que une dos palabras, grupos de palabras u oraciones entre sí.',
    definicionFr: 'La conjonction est un mot invariable qui relie deux mots, syntagmes ou propositions.',
    truco: 'Truco fonético esencial: la conjunción «y» cambia a «e» delante de palabras que empiezan por «i-» o «hi-» (ej. «padres e hijos»). La «o» cambia a «u» ante «o-» (ej. «siete u ocho»).',
    trucoFr: 'Astuce euphonique : « y » devient « e » devant le son [i] ; « o » devient « u » devant le son [o].',
    explicacion: [
      'Al igual que las preposiciones, las conjunciones son totalmente invariables.',
      'Coordinantes: unen elementos de igual jerarquía sintáctica («pan y queso», «¿vienes o te quedas?»).',
      'Subordinantes: hacen que una oración dependa de otra («Estudio porque quiero mejorar»).',
    ],
    explicacionFr: [
      'Mots de liaison invariables.',
      'Conjonctions de coordination : relient des termes de même fonction (y, o, pero).',
      'Conjonctions de subordination : introduisent une proposition dépendante (porque, que, si, aunque).',
    ],
    ejemplos: ['y', 'o', 'pero', 'porque', 'aunque', 'que'],
    frases: [
      { pre: 'Pan ', palabra: 'y', post: ' queso.', traduccionFr: 'Du pain et du fromage.' },
      { pre: 'Quiero ir, ', palabra: 'pero', post: ' estoy cansado.', traduccionFr: 'Je veux y aller, mais je suis fatigué.' },
      { pre: 'Estudio ', palabra: 'porque', post: ' quiero aprender.', traduccionFr: 'J\'étudie parce que je veux apprendre.' },
      { pre: 'Padres ', palabra: 'e', post: ' hijos disfrutan.', traduccionFr: 'Parents et enfants s\'amusent.' },
    ],
    tipos: [
      { nombre: 'Copulativas', nombreFr: 'Copulatives', descripcion: 'Suman ideas o elementos.', descripcionFr: 'Additionnent des propositions ou mots.', ejemplos: ['y', 'e', 'ni'] },
      { nombre: 'Disyuntivas', nombreFr: 'Disjonctives', descripcion: 'Indican opción o alternativa.', descripcionFr: 'Proposent un choix ou alternative.', ejemplos: ['o', 'u'] },
      { nombre: 'Adversativas', nombreFr: 'Adversatives', descripcion: 'Expresan oposición o restricción.', descripcionFr: 'Expriment une opposition.', ejemplos: ['pero', 'sino', 'sin embargo'] },
      { nombre: 'Causales y subordinantes', nombreFr: 'Causales', descripcion: 'Explican el motivo o la condición.', descripcionFr: 'Donnent la cause ou la condition.', ejemplos: ['porque', 'si', 'aunque', 'ya que'] },
    ],
    tabla: {
      cabeceras: ['Tipo', 'Conjunción estándar', 'Variante eufónica', 'Ejemplo'],
      filas: [
        ['Unión (+)', 'y', 'e (ante sonido /i/)', 'Francia e Italia'],
        ['Opción (/)', 'o', 'u (ante sonido /o/)', 'Minutos u horas'],
        ['Oposición (≠)', 'pero', 'sino (tras negación)', 'No es rojo, sino azul'],
        ['Causa (∵)', 'porque', 'puesto que', 'No salgo porque llueve'],
      ],
    },
    tablaTitulo: 'Reglas y variantes de las conjunciones',
    errores: [
      { mal: 'Fernando y Isabel', bien: 'Fernando e Isabel', explicacion: 'Delante del sonido vocal /i/ («Isabel»), «y» se convierte obligatoriamente en «e» para evitar cacofonía.', explicacionFr: 'Devant le son [i], « y » devient obligatoirement « e ».' },
      { mal: 'siete o ocho', bien: 'siete u ocho', explicacion: 'Delante de una palabra que empieza por el sonido /o/, «o» se convierte en «u».', explicacionFr: 'Devant le son [o], « o » devient « u ».' },
    ],
    ejercicio: [
      { pregunta: 'En «Quiero café pero no tengo», ¿cuál es la conjunción?', opciones: ['Quiero', 'café', 'pero', 'tengo'], correcta: 2, explicacion: '«Pero» une dos ideas opuestas.' },
      { pregunta: 'Completa: «Padres ___ hijos».', opciones: ['y', 'e', 'o', 'u'], correcta: 1, explicacion: 'Delante de «hijos» (sonido /i/) se usa «e».' },
      { pregunta: 'En «Estudio porque quiero aprender», «porque» es…', opciones: ['conjunción', 'adverbio', 'preposición', 'pronombre'], correcta: 0, explicacion: '«Porque» une dos oraciones y expresa causa.' },
    ],
  },

  interjeccion: {
    definicion: 'La interjección es una palabra que equivale a una oración completa: expresa emociones súbitas, llamadas de atención o fórmulas sociales de cortesía.',
    definicionFr: 'L\'interjection est un mot qui équivaut à un énoncé complet pour exprimer une émotion vive, un appel ou une formule rituelle.',
    truco: 'Truco ortográfico del español: SIEMPRE se enmarca entre dos signos de exclamación: el de apertura (¡) y el de cierre (!).',
    trucoFr: 'Astuce typographique : en espagnol, l\'exclamation s\'ouvre TOUJOURS par « ¡ » et se ferme par « ! ».',
    explicacion: [
      'Constituyen por sí solas enunciados exclamativos completos y reflejan la expresividad viva de la lengua hablada.',
      'Pueden ser propias (nacieron como interjecciones: ¡ay!, ¡bah!, ¡uf!, ¡ole!) o impropias (palabras de otra clase usadas como interjección: ¡ojo!, ¡cielos!, ¡bravo!).',
      'No tienen relación sintáctica directa con el resto de la frase; suelen separarse con comas o puntos.',
    ],
    explicacionFr: [
      'Forment à elles seules des énoncés expressifs complets.',
      'Interjections propres (¡ay!, ¡uf!, ¡hola!) et impropres issues d\'autres classes (¡ojo!, ¡cielos!).',
      'Encadrement obligatoire avec les points d\'exclamation inversés ¡ !.',
    ],
    ejemplos: ['¡Ay!', '¡Eh!', '¡Hola!', '¡Vaya!', '¡Ojalá!'],
    frases: [
      { pre: '', palabra: '¡Hola!', post: ' ¿Cómo estás?', traduccionFr: 'Bonjour ! Comment vas-tu ?' },
      { pre: '', palabra: '¡Ay!', post: ' Me duele la mano.', traduccionFr: 'Aïe ! J\'ai mal à la main.' },
      { pre: '', palabra: '¡Vaya!', post: ' Qué sorpresa tan agradable.', traduccionFr: 'Ça alors ! Quelle agréable surprise.' },
      { pre: '', palabra: '¡Ojalá!', post: ' haga buen tiempo mañana.', traduccionFr: 'Pourvu qu\'il fasse beau demain !' },
    ],
    tipos: [
      { nombre: 'Interjecciones de emoción', nombreFr: 'Émotions vives', descripcion: 'Expresan dolor, alivio, sorpresa o entusiasmo.', descripcionFr: 'Expriment la douleur, le soulagement, la joie.', ejemplos: ['¡ay!', '¡uf!', '¡ole!', '¡oh!'] },
      { nombre: 'Llamadas de atención', nombreFr: 'Appels', descripcion: 'Sirven para apelar o advertir al oyente.', descripcionFr: 'Interpellent l\'interlocuteur.', ejemplos: ['¡eh!', '¡oye!', '¡ojo!'] },
      { nombre: 'Fórmulas sociales', nombreFr: 'Salutations', descripcion: 'Saludos, despedidas y deseos.', descripcionFr: 'Salutations et souhaits.', ejemplos: ['¡hola!', '¡adiós!', '¡hasta luego!'] },
      { nombre: 'Deseo y esperanza', nombreFr: 'Souhait & Espoir', descripcion: 'Manifiestan un anhelo ardiente.', descripcionFr: 'Expriment un vœu ardent.', ejemplos: ['¡ojalá!', '¡ánimo!'] },
    ],
    tabla: {
      cabeceras: ['Interjección', 'Emoción o función', 'Equivalente en francés'],
      filas: [
        ['¡Ay!', 'Dolor físico o susto', 'Aïe ! / Oh là là !'],
        ['¡Uf!', 'Alivio o cansancio', 'Ouf !'],
        ['¡Eh! / ¡Oye!', 'Llamada de atención', 'Hé ! / Écoute !'],
        ['¡Hola!', 'Saludo informal y cordial', 'Salut ! / Bonjour !'],
        ['¡Ojalá!', 'Deseo ferviente', 'Pourvu que...! / Si seulement !'],
        ['¡Vaya!', 'Sorpresa o asombro', 'Ça alors !'],
      ],
    },
    tablaTitulo: 'Guía de interjecciones cotidianas en español',
    errores: [
      { mal: 'Ay! Me duele.', bien: '¡Ay! Me duele.', explicacion: 'En español, toda exclamación debe comenzar con el signo de apertura «¡».', explicacionFr: 'L\'exclamation doit obligatoirement s\'ouvrir avec « ¡ ».' },
      { mal: 'Hola, ¿Qué tal?', bien: '¡Hola! ¿Qué tal?', explicacion: 'El saludo se puntúa con signos de exclamación completos (¡Hola!) y la siguiente pregunta comienza tras el punto.', explicacionFr: 'Le salut prend les deux points d\'exclamation.' },
    ],
    ejercicio: [
      { pregunta: '¿Cuál de estas palabras es una interjección?', opciones: ['¡Ay!', 'casa', 'bonito', 'pero'], correcta: 0, explicacion: '«¡Ay!» expresa una reacción.' },
      { pregunta: '¿Cuál está bien escrita?', opciones: ['Ay! Me duele.', '¡Ay! Me duele.', '¡Ay me duele', 'Ay, me duele!'], correcta: 1, explicacion: 'Se necesitan los dos signos: ¡ al principio y ! al final.' },
      { pregunta: '¿Cuál se usa para saludar?', opciones: ['¡Uf!', '¡Ay!', '¡Ojalá!', '¡Hola!'], correcta: 3, explicacion: '«¡Hola!» es un saludo.' },
    ],
  },
}
