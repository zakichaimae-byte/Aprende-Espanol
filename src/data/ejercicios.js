// Ejercicios organizados por competencia y en tres niveles: básico, intermedio y avanzado.
const BASE = import.meta.env.BASE_URL || '/'
const imgEjercicio = (archivo) => (archivo ? `${BASE}images/Ejercicios/${encodeURIComponent(archivo)}` : null)

export const TIPOS_EJERCICIO = [
  { id: 'qcm', competencia: 'Gramática', titulo: 'Opción múltiple', descripcion: 'Elige la clase de palabra o la respuesta correcta.', icono: 'ListChecks', archivoImagen: 'Opción múltiple.avif', imagen: imgEjercicio('Opción múltiple.avif') },
  { id: 'identificacion', competencia: 'Gramática', titulo: 'Identifica la palabra', descripcion: 'Toca la clase de palabra pedida dentro de la frase.', icono: 'Search', archivoImagen: 'Identifica la palabra.webp', imagen: imgEjercicio('Identifica la palabra.webp') },
  { id: 'clasificacion', competencia: 'Gramática', titulo: 'Clasifica las palabras', descripcion: 'Asigna cada término a su categoría gramatical.', icono: 'FolderTree', archivoImagen: 'Clasifica las palabras.webp', imagen: imgEjercicio('Clasifica las palabras.webp') },
  { id: 'completar', competencia: 'Gramática', titulo: 'Completa la frase', descripcion: 'Selecciona la forma gramatical adecuada para rellenar el hueco.', icono: 'TextCursorInput', archivoImagen: 'Completa la frase.webp', imagen: imgEjercicio('Completa la frase.webp') },
  { id: 'corregir', competencia: 'Gramática', titulo: 'Corrige el error', descripcion: 'Detecta la opción correctamente escrita según las normas de la RAE.', icono: 'Wrench', archivoImagen: 'Corrige el error.webp', imagen: imgEjercicio('Corrige el error.webp') },
  { id: 'analisis', competencia: 'Gramática', titulo: 'Analiza la frase', descripcion: 'Determina con precisión la categoría de cada palabra en contexto.', icono: 'Microscope', archivoImagen: 'Quiz de conjugación.webp', imagen: imgEjercicio('Quiz de conjugación.webp') },
  { id: 'conjugacion', competencia: 'Conjugación', titulo: 'Quiz de conjugación', descripcion: 'Conjuga verbos regulares e irregulares en presente, pasado, futuro y subjuntivo.', icono: 'Zap', archivoImagen: '# Quiz de conjugación.webp', imagen: imgEjercicio('# Quiz de conjugación.webp') },
  { id: 'vocabulario', competencia: 'Vocabulario', titulo: 'Quiz de vocabulario', descripcion: 'Elige la traducción o el término correcto en contexto cotidiano y profesional.', icono: 'BookMarked', archivoImagen: '# Quiz de vocabulario.webp', imagen: imgEjercicio('# Quiz de vocabulario.webp') },
  { id: 'asociacion', competencia: 'Vocabulario', titulo: 'Asocia palabra y traducción', descripcion: 'Empareja términos en español con su equivalente exacto en francés.', icono: 'Link2', imagen: null },
  { id: 'comprension', competencia: 'Lectura y Escucha', titulo: 'Comprensión rápida', descripcion: 'Lee o escucha un breve enunciado en español y responde a la pregunta.', icono: 'BookText', imagen: null },
]

export const NIVELES = [
  { id: 'basico', label: 'Nivel básico' },
  { id: 'intermedio', label: 'Nivel intermedio' },
  { id: 'avanzado', label: 'Nivel avanzado' },
]

const A = (t, clase) => ({ t, clase })

export const EJERCICIOS = {
  qcm: {
    basico: [
      { pregunta: '¿Qué clase de palabra es «libro»?', opciones: ['sustantivo', 'verbo', 'adverbio', 'conjunción'], correcta: 0, explicacion: '«Libro» nombra un objeto físico concreto: es un sustantivo común masculino singular.' },
      { pregunta: '¿Qué clase de palabra es «correr»?', opciones: ['adjetivo', 'verbo', 'preposición', 'pronombre'], correcta: 1, explicacion: '«Correr» expresa una acción motora y se presenta en infinitivo (-er): es un verbo de la segunda conjugación.' },
      { pregunta: '¿Cuál de estas palabras es un adjetivo?', opciones: ['alto', 'ayer', 'con', 'tú'], correcta: 0, explicacion: '«Alto» describe una cualidad física del sustantivo («un chico alto»). «Ayer» es adverbio, «con» preposición y «tú» pronombre.' },
      { pregunta: '¿Qué clase de palabra es «y»?', opciones: ['conjunción', 'interjección', 'determinante', 'adverbio'], correcta: 0, explicacion: '«Y» es la conjunción copulativa por excelencia que une dos elementos de igual rango.' },
    ],
    intermedio: [
      { pregunta: 'En «aquel coche», ¿qué clase de palabra es «aquel»?', opciones: ['pronombre', 'determinante', 'adverbio', 'verbo'], correcta: 1, explicacion: 'Acompaña directamente al sustantivo «coche» indicando lejanía: es un determinante demostrativo.' },
      { pregunta: '¿Qué clase de palabra es «siempre»?', opciones: ['adverbio', 'adjetivo', 'preposición', 'conjunción'], correcta: 0, explicacion: '«Siempre» responde a la pregunta «¿cuándo?» y es invariable: es un adverbio de tiempo.' },
      { pregunta: '¿Cuál de estas palabras es una preposición?', opciones: ['hacia', 'hacer', 'hacha', 'hace'], correcta: 0, explicacion: '«Hacia» indica dirección aproximada: es una preposición invariable.' },
      { pregunta: 'En «Creo que llueve», ¿qué clase de palabra es «que»?', opciones: ['conjunción', 'adjetivo', 'interjección', 'adverbio'], correcta: 0, explicacion: '«Que» une la proposición principal con la subordinada sustantiva: es una conjunción subordinante.' },
    ],
    avanzado: [
      { pregunta: 'En «¡Ojalá apruebe el examen!», ¿qué clase de palabra es «ojalá»?', opciones: ['interjección', 'adverbio', 'conjunción', 'preposición'], correcta: 0, explicacion: '«Ojalá» (del árabe «in šāʾ Allāh») funciona como interjección que expresa deseo ardiente.' },
      { pregunta: 'En «Lo bueno de aprender», ¿qué clase de palabra es «lo»?', opciones: ['artículo neutro', 'pronombre personal', 'adjetivo', 'adverbio'], correcta: 0, explicacion: '«Lo» sustantiva al adjetivo «bueno»: es el artículo neutro determinante.' },
      { pregunta: '¿Qué clase de palabra es «según» en «según las reglas»?', opciones: ['preposición', 'adverbio', 'conjunción', 'verbo'], correcta: 0, explicacion: '«Según» forma parte del inventario oficial de preposiciones de la RAE.' },
      { pregunta: 'En «Vino, mas no habló», ¿qué valor tiene «mas»?', opciones: ['conjunción adversativa', 'adverbio de cantidad', 'adjetivo', 'pronombre'], correcta: 0, explicacion: '«Mas» sin tilde equivale a «pero» y es una conjunción adversativa formal.' },
    ],
  },

  identificacion: {
    basico: [
      { pregunta: 'Toca el verbo.', tokens: ['El', 'gato', 'duerme', 'en', 'la', 'casa'], correcta: 2, explicacion: '«Duerme» es la forma conjugada del verbo «dormir» que expresa la acción del sujeto.' },
      { pregunta: 'Toca el adjetivo.', tokens: ['María', 'tiene', 'un', 'perro', 'grande'], correcta: 4, explicacion: '«Grande» describe el tamaño del perro: es un adjetivo calificativo.' },
      { pregunta: 'Toca el pronombre.', tokens: ['Ella', 'canta', 'muy', 'bien'], correcta: 0, explicacion: '«Ella» sustituye al nombre propio de la persona que canta.' },
      { pregunta: 'Toca la preposición.', tokens: ['Voy', 'a', 'la', 'escuela'], correcta: 1, explicacion: '«A» es la preposición que marca la dirección hacia el destino.' },
    ],
    intermedio: [
      { pregunta: 'Toca el adverbio.', tokens: ['Mis', 'amigos', 'viven', 'aquí'], correcta: 3, explicacion: '«Aquí» es un adverbio de lugar que modifica al verbo «viven».' },
      { pregunta: 'Toca la conjunción.', tokens: ['Quiero', 'café', 'pero', 'no', 'tengo', 'azúcar'], correcta: 2, explicacion: '«Pero» es la conjunción adversativa que une dos proposiciones con contraste.' },
      { pregunta: 'Toca la interjección.', tokens: ['¡Ay!', 'Mi', 'mano', 'duele', 'mucho'], correcta: 0, explicacion: '«¡Ay!» es la interjección que manifiesta un dolor súbito.' },
      { pregunta: 'Toca el verbo.', tokens: ['Los', 'niños', 'pequeños', 'juegan', 'en', 'el', 'parque'], correcta: 3, explicacion: '«Juegan» es el verbo en tercera persona del plural del presente.' },
    ],
    avanzado: [
      { pregunta: 'Toca la preposición.', tokens: ['Caminaron', 'hacia', 'la', 'cima', 'del', 'monte'], correcta: 1, explicacion: '«Hacia» indica la trayectoria del desplazamiento.' },
      { pregunta: 'Toca el determinante demostrativo.', tokens: ['Prefiero', 'aquel', 'libro', 'antiguo'], correcta: 1, explicacion: '«Aquel» precede a «libro» señalando lejanía.' },
      { pregunta: 'Toca el pronombre enclítico.', tokens: ['Por', 'favor', 'escúchame', 'un', 'momento'], correcta: 2, explicacion: 'En «escúchame», «me» es el pronombre personal adjunto al imperativo.' },
      { pregunta: 'Toca la conjunción eufónica.', tokens: ['Viajaron', 'por', 'Francia', 'e', 'Italia'], correcta: 3, explicacion: '«E» sustituye a «y» delante del sonido vocal /i/ de «Italia».' },
    ],
  },

  clasificacion: {
    basico: [
      { pregunta: 'Clasifica cada palabra.', categorias: ['sustantivo', 'verbo'], palabras: [A('mesa', 'sustantivo'), A('cantar', 'verbo'), A('perro', 'sustantivo'), A('comer', 'verbo'), A('ciudad', 'sustantivo'), A('vivir', 'verbo')], explicacion: 'Los sustantivos nombran cosas o seres; los verbos expresan acciones en infinitivo (-ar, -er, -ir).' },
      { pregunta: 'Clasifica cada palabra.', categorias: ['adjetivo', 'adverbio'], palabras: [A('bonito', 'adjetivo'), A('bien', 'adverbio'), A('grande', 'adjetivo'), A('aquí', 'adverbio'), A('rápido', 'adjetivo'), A('hoy', 'adverbio')], explicacion: 'Los adjetivos califican al sustantivo; los adverbios modifican al verbo indicando modo, lugar o tiempo.' },
      { pregunta: 'Clasifica cada palabra.', categorias: ['preposicion', 'conjuncion'], palabras: [A('con', 'preposicion'), A('y', 'conjuncion'), A('de', 'preposicion'), A('pero', 'conjuncion'), A('en', 'preposicion'), A('o', 'conjuncion')], explicacion: 'Las preposiciones subordinan complementos (con, de, en); las conjunciones enlazan (y, pero, o).' },
      { pregunta: 'Clasifica cada palabra.', categorias: ['determinante', 'pronombre'], palabras: [A('el', 'determinante'), A('yo', 'pronombre'), A('una', 'determinante'), A('tú', 'pronombre'), A('mi', 'determinante'), A('ella', 'pronombre')], explicacion: 'Los determinantes acompañan al nombre (el, una, mi); los pronombres van solos sustituyéndolo (yo, tú, ella).' },
    ],
    intermedio: [
      { pregunta: 'Clasifica cada palabra.', categorias: ['sustantivo', 'adjetivo', 'verbo'], palabras: [A('libertad', 'sustantivo'), A('simpático', 'adjetivo'), A('escribir', 'verbo'), A('ciudad', 'sustantivo'), A('inteligente', 'adjetivo'), A('beber', 'verbo')], explicacion: '«Libertad» y «ciudad» son nombres; «simpático» e «inteligente» son cualidades; «escribir» y «beber» son verbos.' },
      { pregunta: 'Clasifica cada palabra.', categorias: ['adverbio', 'preposicion', 'conjuncion'], palabras: [A('siempre', 'adverbio'), A('sobre', 'preposicion'), A('aunque', 'conjuncion'), A('lentamente', 'adverbio'), A('hasta', 'preposicion'), A('porque', 'conjuncion')], explicacion: 'Adverbios: siempre, lentamente. Preposiciones: sobre, hasta. Conjunciones: aunque, porque.' },
      { pregunta: 'Clasifica cada palabra.', categorias: ['determinante', 'pronombre', 'interjeccion'], palabras: [A('los', 'determinante'), A('nosotros', 'pronombre'), A('¡Uf!', 'interjeccion'), A('mis', 'determinante'), A('ellos', 'pronombre'), A('¡Eh!', 'interjeccion')], explicacion: '«Los» y «mis» acompañan al nombre; «nosotros» y «ellos» lo sustituyen; «¡Uf!» y «¡Eh!» son interjecciones.' },
      { pregunta: 'Clasifica cada palabra.', categorias: ['adjetivo', 'adverbio', 'verbo'], palabras: [A('grande', 'adjetivo'), A('bien', 'adverbio'), A('hablar', 'verbo'), A('rojo', 'adjetivo'), A('mal', 'adverbio'), A('vivir', 'verbo')], explicacion: 'Adjetivos: grande, rojo. Adverbios: bien, mal. Verbos: hablar, vivir.' },
    ],
    avanzado: [
      { pregunta: 'Clasifica cada palabra.', categorias: ['preposicion', 'conjuncion', 'interjeccion'], palabras: [A('mediante', 'preposicion'), A('sino', 'conjuncion'), A('¡Ojalá!', 'interjeccion'), A('según', 'preposicion'), A('ya que', 'conjuncion'), A('¡Bravo!', 'interjeccion')], explicacion: '«Mediante» y «según» son preposiciones; «sino» y «ya que» son conjunciones; «¡Ojalá!» y «¡Bravo!» son interjecciones.' },
      { pregunta: 'Clasifica cada palabra.', categorias: ['sustantivo', 'determinante', 'pronombre'], palabras: [A('paciencia', 'sustantivo'), A('nuestro', 'determinante'), A('alguien', 'pronombre'), A('justicia', 'sustantivo'), A('sendos', 'determinante'), A('nadie', 'pronombre')], explicacion: '«Paciencia» y «justicia» son sustantivos abstractos; «nuestro» y «sendos» determinan; «alguien» y «nadie» son pronombres indefinidos.' },
      { pregunta: 'Clasifica cada palabra.', categorias: ['adjetivo', 'adverbio', 'verbo'], palabras: [A('antiguo', 'adjetivo'), A('temprano', 'adverbio'), A('amanecer', 'verbo'), A('veloz', 'adjetivo'), A('bastante', 'adverbio'), A('anochecer', 'verbo')], explicacion: '«Antiguo» y «veloz» son adjetivos; «temprano» y «bastante» adverbios; «amanecer» y «anochecer» infinitivos verbales.' },
      { pregunta: 'Clasifica cada palabra.', categorias: ['determinante', 'adverbio', 'conjuncion'], palabras: [A('aquella', 'determinante'), A('quizás', 'adverbio'), A('puesto que', 'conjuncion'), A('ningún', 'determinante'), A('acaso', 'adverbio'), A('conque', 'conjuncion')], explicacion: 'Demostrativo e indefinido (aquella, ningún); adverbios de duda (quizás, acaso); nexos consecutivos/causales (puesto que, conque).' },
    ],
  },

  completar: {
    basico: [
      { pregunta: 'Completa: «El niño ___ pan.»', opciones: ['come', 'comes', 'comemos', 'comen'], correcta: 0, explicacion: 'El sujeto «el niño» es tercera persona del singular: «come».' },
      { pregunta: 'Completa: «Voy ___ la playa.»', opciones: ['a', 'de', 'con', 'sin'], correcta: 0, explicacion: 'Con un verbo de movimiento como «ir» se emplea la preposición de dirección «a».' },
      { pregunta: 'Completa: «Ana es ___.»', opciones: ['simpática', 'simpático', 'simpáticas', 'simpáticos'], correcta: 0, explicacion: 'El adjetivo concuerda en femenino singular con «Ana»: «simpática».' },
      { pregunta: 'Completa: «Tengo un gato ___ un perro.»', opciones: ['y', 'de', 'en', 'muy'], correcta: 0, explicacion: 'La conjunción «y» une dos elementos nominales aditivos.' },
    ],
    intermedio: [
      { pregunta: 'Completa: «Ellas ___ en Madrid.»', opciones: ['vive', 'vivo', 'viven', 'vivimos'], correcta: 2, explicacion: 'Con el pronombre sujeto «ellas» (3.ª persona plural), la forma es «viven».' },
      { pregunta: 'Completa: «Fernando ___ Isabel son amigos.»', opciones: ['y', 'e', 'o', 'u'], correcta: 1, explicacion: 'Delante de palabra que empieza por el sonido /i/, la conjunción «y» cambia a «e».' },
      { pregunta: 'Completa: «___ agua está fría.»', opciones: ['El', 'La', 'Los', 'Las'], correcta: 0, explicacion: 'Ante sustantivo femenino que empieza por «a» tónica se usa «el» para evitar cacofonía.' },
      { pregunta: 'Completa: «Habla ___, no te entiendo.»', opciones: ['despacio', 'despacios', 'lenta', 'lentas'], correcta: 0, explicacion: 'Se necesita un adverbio invariable: «despacio».' },
    ],
    avanzado: [
      { pregunta: 'Completa: «Necesito ___ libro de gramática.»', opciones: ['algún', 'alguno', 'algunos', 'alguna'], correcta: 0, explicacion: '«Alguno» se apocopa en «algún» ante un sustantivo masculino singular.' },
      { pregunta: 'Completa: «No vino porque no quiso, ___ porque estaba enfermo.»', opciones: ['sino', 'pero', 'mas', 'aunque'], correcta: 0, explicacion: 'Tras una negación («no vino...») que introduce una corrección afirmativa se usa «sino».' },
      { pregunta: 'Completa: «Caminaron ___ el río hasta el anochecer.»', opciones: ['a lo largo de', 'al largo de', 'a lo largo en', 'del largo de'], correcta: 0, explicacion: 'La locución preposicional correcta es «a lo largo de».' },
      { pregunta: 'Completa: «Dijo que vendría, ___ no llegó.»', opciones: ['sin embargo', 'por lo tanto', 'además', 'por consiguiente'], correcta: 0, explicacion: '«Sin embargo» es el conector adversativo que introduce la oposición a la expectativa.' },
    ],
  },

  corregir: {
    basico: [
      { pregunta: '¿Cuál es la frase correcta?', opciones: ['La problema es difícil.', 'El problema es difícil.', 'El problema es difícila.', 'Los problema es difícil.'], correcta: 1, explicacion: '«Problema» es masculino de origen griego: «el problema».' },
      { pregunta: '¿Cuál es la frase correcta?', opciones: ['Yo hablas español.', 'Yo hablo español.', 'Yo hablamos español.', 'Yo hablan español.'], correcta: 1, explicacion: 'Con el sujeto «yo» el verbo regular en presente termina en -o: «hablo».' },
      { pregunta: '¿Cuál es la frase correcta?', opciones: ['Una chica simpático.', 'Un chica simpática.', 'Una chica simpática.', 'Unas chica simpática.'], correcta: 2, explicacion: 'Artículo indefinido, sustantivo y adjetivo concuerdan en femenino singular: «una chica simpática».' },
      { pregunta: '¿Cuál es la frase correcta?', opciones: ['Mis amigos es simpáticos.', 'Mis amigos son simpáticos.', 'Mi amigos son simpáticos.', 'Mis amigos son simpático.'], correcta: 1, explicacion: 'El determinante («mis»), verbo («son») y adjetivo («simpáticos») concuerdan con el sujeto plural.' },
    ],
    intermedio: [
      { pregunta: '¿Cuál es la frase correcta?', opciones: ['Voy en la universidad.', 'Voy a la universidad.', 'Voy de la universidad.', 'Voy la universidad.'], correcta: 1, explicacion: 'Con verbos de movimiento hacia un destino como «ir» se emplea la preposición «a».' },
      { pregunta: '¿Cuál es la frase correcta?', opciones: ['Vengo de el parque.', 'Vengo del parque.', 'Vengo de lo parque.', 'Vengo dél parque.'], correcta: 1, explicacion: 'La contracción «de + el» en «del» es obligatoria en español.' },
      { pregunta: '¿Cuál es la frase correcta?', opciones: ['Tengo siete o ocho libros.', 'Tengo siete u ocho libros.', 'Tengo siete e ocho libros.', 'Tengo siete ou ocho libros.'], correcta: 1, explicacion: 'Delante de palabra que comienza por el sonido /o/ («ocho»), la disyunción se escribe «u».' },
      { pregunta: '¿Cuál está bien escrita?', opciones: ['Ay! Me duele.', '¡Ay! Me duele.', 'Ay, me duele!', '¡Ay me duele'], correcta: 1, explicacion: 'En español, las exclamaciones requieren signo de apertura (¡) y de cierre (!).' },
    ],
    avanzado: [
      { pregunta: '¿Cuál es la frase correcta?', opciones: ['Habían muchas personas.', 'Había muchas personas.', 'Habían muchas persona.', 'Hubieron muchas personas.'], correcta: 1, explicacion: 'El verbo «haber» en sentido impersonal siempre se conjuga en singular: «Había muchas personas».' },
      { pregunta: '¿Cuál es la frase correcta?', opciones: ['Detrás de mí.', 'Detrás mío.', 'Detrás de yo.', 'Detrás para mí.'], correcta: 0, explicacion: 'Los adverbios de lugar rigen preposición + pronombre personal («detrás de mí»), no posesivo («detrás mío»).' },
      { pregunta: '¿Cuál es la frase correcta?', opciones: ['Le dije a María la verdad.', 'La dije a María la verdad.', 'Les dije a María la verdad.', 'Se dije a María la verdad.'], correcta: 0, explicacion: '«A María» es objeto indirecto, por lo que el pronombre correcto es «le».' },
      { pregunta: '¿Cuál es la frase correcta?', opciones: ['Ella es muy mayor que yo.', 'Ella es mucho mayor que yo.', 'Ella es más mayor que yo.', 'Ella es tan mayor que yo.'], correcta: 1, explicacion: 'Delante de un comparativo sintético como «mayor», se usa «mucho», no «muy» ni «más».' },
    ],
  },

  analisis: {
    basico: [
      { pregunta: 'Indica la clase de cada palabra.', categorias: ['determinante', 'sustantivo', 'verbo', 'adjetivo'], palabras: [A('El', 'determinante'), A('gato', 'sustantivo'), A('come', 'verbo'), A('pescado', 'sustantivo')], explicacion: '«El» presenta al nombre; «come» expresa la acción; «gato» y «pescado» nombran seres y objetos.' },
      { pregunta: 'Indica la clase de cada palabra.', categorias: ['sustantivo', 'verbo', 'adverbio', 'adjetivo'], palabras: [A('Ana', 'sustantivo'), A('canta', 'verbo'), A('bien', 'adverbio')], explicacion: '«Ana» es sustantivo propio, «canta» es verbo y «bien» es adverbio de modo.' },
      { pregunta: 'Indica la clase de cada palabra.', categorias: ['determinante', 'sustantivo', 'verbo', 'adjetivo'], palabras: [A('Mi', 'determinante'), A('casa', 'sustantivo'), A('es', 'verbo'), A('grande', 'adjetivo')], explicacion: '«Mi» es posesivo; «casa» sustantivo; «es» verbo copulativo; «grande» adjetivo calificativo.' },
      { pregunta: 'Indica la clase de cada palabra.', categorias: ['verbo', 'preposicion', 'determinante', 'sustantivo'], palabras: [A('Voy', 'verbo'), A('a', 'preposicion'), A('la', 'determinante'), A('playa', 'sustantivo')], explicacion: '«Voy» es verbo de acción; «a» preposición de dirección; «la» artículo; «playa» sustantivo de lugar.' },
    ],
    intermedio: [
      { pregunta: 'Indica la clase de cada palabra.', categorias: ['pronombre', 'verbo', 'adverbio', 'conjuncion', 'sustantivo'], palabras: [A('Ella', 'pronombre'), A('estudia', 'verbo'), A('mucho', 'adverbio'), A('y', 'conjuncion'), A('yo', 'pronombre'), A('trabajo', 'verbo'), A('aquí', 'adverbio')], explicacion: 'Pronombres (Ella, yo); verbos (estudia, trabajo); adverbios (mucho, aquí); conjunción copulativa (y).' },
      { pregunta: 'Indica la clase de cada palabra.', categorias: ['interjeccion', 'determinante', 'sustantivo', 'adjetivo', 'verbo', 'preposicion'], palabras: [A('¡Hola!', 'interjeccion'), A('Mis', 'determinante'), A('amigas', 'sustantivo'), A('simpáticas', 'adjetivo'), A('viven', 'verbo'), A('en', 'preposicion'), A('Madrid', 'sustantivo')], explicacion: 'Interjección de saludo (¡Hola!); determinante posesivo (Mis); nombre (amigas); adjetivo (simpáticas); verbo (viven); preposición (en); nombre propio (Madrid).' },
      { pregunta: 'Indica la clase de cada palabra.', categorias: ['verbo', 'determinante', 'sustantivo', 'conjuncion', 'adverbio'], palabras: [A('Quiero', 'verbo'), A('un', 'determinante'), A('café', 'sustantivo'), A('pero', 'conjuncion'), A('no', 'adverbio'), A('tengo', 'verbo'), A('dinero', 'sustantivo')], explicacion: '«No» es adverbio de negación; «pero» conjunción adversativa; «un» artículo indefinido; «café» y «dinero» sustantivos.' },
      { pregunta: 'Indica la clase de cada palabra.', categorias: ['determinante', 'sustantivo', 'verbo', 'adverbio'], palabras: [A('Los', 'determinante'), A('estudiantes', 'sustantivo'), A('leen', 'verbo'), A('muy', 'adverbio'), A('despacio', 'adverbio')], explicacion: '«Muy» (adverbio de cantidad) intensifica a «despacio» (adverbio de modo), que modifica al verbo «leen».' },
    ],
    avanzado: [
      { pregunta: 'Indica la clase de cada palabra.', categorias: ['preposicion', 'determinante', 'sustantivo', 'verbo', 'adjetivo'], palabras: [A('Desde', 'preposicion'), A('aquella', 'determinante'), A('colina', 'sustantivo'), A('divisamos', 'verbo'), A('amplios', 'adjetivo'), A('valles', 'sustantivo')], explicacion: '«Desde» es preposición de origen; «aquella» demostrativo; «colina» y «valles» sustantivos; «divisamos» verbo; «amplios» adjetivo antepuesto.' },
      { pregunta: 'Indica la clase de cada palabra.', categorias: ['interjeccion', 'pronombre', 'verbo', 'preposicion', 'sustantivo'], palabras: [A('¡Ojalá!', 'interjeccion'), A('él', 'pronombre'), A('venga', 'verbo'), A('con', 'preposicion'), A('alegría', 'sustantivo')], explicacion: '«¡Ojalá!» interjección desiderativa; «él» pronombre de 3.ª persona; «venga» verbo de subjuntivo; «con» preposición; «alegría» sustantivo abstracto.' },
      { pregunta: 'Indica la clase de cada palabra.', categorias: ['adverbio', 'verbo', 'determinante', 'sustantivo', 'adjetivo'], palabras: [A('Quizás', 'adverbio'), A('compren', 'verbo'), A('tres', 'determinante'), A('cuadernos', 'sustantivo'), A('nuevos', 'adjetivo')], explicacion: '«Quizás» adverbio de duda; «compren» verbo; «tres» determinante numeral cardinal; «cuadernos» sustantivo; «nuevos» adjetivo.' },
      { pregunta: 'Indica la clase de cada palabra.', categorias: ['sustantivo', 'verbo', 'conjuncion', 'pronombre', 'adverbio'], palabras: [A('Pedro', 'sustantivo'), A('llegó', 'verbo'), A('porque', 'conjuncion'), A('alguien', 'pronombre'), A('llamó', 'verbo'), A('tarde', 'adverbio')], explicacion: '«Pedro» sustantivo propio; «llegó» y «llamó» verbos; «porque» conjunción causal; «alguien» pronombre indefinido; «tarde» adverbio de tiempo.' },
    ],
  },

  conjugacion: {
    basico: [
      { pregunta: 'Completa en presente: «Nosotros ___ (hablar) español en clase.»', opciones: ['hablamos', 'hablan', 'hablo', 'habláis'], correcta: 0, explicacion: 'En presente de indicativo, la 1.ª persona del plural de un verbo en -ar termina en -amos: «hablamos».' },
      { pregunta: 'Completa en presente: «María ___ (tener) dos hermanos.»', opciones: ['tiene', 'tengo', 'tienes', 'tienen'], correcta: 0, explicacion: '«Tener» diptonga en 3.ª persona singular: «tiene».' },
      { pregunta: 'Completa en presente: «Yo ___ (ir) al mercado los sábados.»', opciones: ['voy', 'vas', 'va', 'vamos'], correcta: 0, explicacion: 'El verbo «ir» es irregular en 1.ª persona del singular: «voy».' },
    ],
    intermedio: [
      { pregunta: 'Completa en indefinido: «Ayer nosotros ___ (visitar) el Museo del Prado.»', opciones: ['visitamos', 'visitábamos', 'visitaremos', 'visitemos'], correcta: 0, explicacion: 'Con «ayer», la acción puntual terminada usa el pretérito indefinido: «visitamos».' },
      { pregunta: 'Completa en pretérito perfecto: «Esta semana ya ___ (leer, yo) dos artículos.»', opciones: ['he leído', 'leí', 'leía', 'leeré'], correcta: 0, explicacion: '«Esta semana» incluye el presente; se usa el pretérito perfecto («he leído»).' },
      { pregunta: 'Completa en imperfecto: «Cuando era pequeño, siempre ___ (jugar) en el parque.»', opciones: ['jugaba', 'jugué', 'jugaré', 'juego'], correcta: 0, explicacion: 'Para hábitos en el pasado se emplea el pretérito imperfecto: «jugaba».' },
    ],
    avanzado: [
      { pregunta: 'Completa en subjuntivo: «Espero que ___ (tener, tú) un viaje excelente.»', opciones: ['tengas', 'tienes', 'tendrás', 'tuviste'], correcta: 0, explicacion: 'Tras verbos de deseo («espero que»), se utiliza el presente de subjuntivo: «tengas».' },
      { pregunta: 'Completa en futuro: «Mañana el equipo ___ (presentar) el informe final.»', opciones: ['presentará', 'presentó', 'presentaba', 'presentaría'], correcta: 0, explicacion: 'La 3.ª persona del singular del futuro simple añade -á al infinitivo: «presentará».' },
      { pregunta: 'Completa en condicional: «¿___ (poder, usted) ayudarme con esta reserva?»', opciones: ['Podría', 'Puede', 'Pudo', 'Pueda'], correcta: 0, explicacion: 'El condicional simple («podría») expresa petición cortés.' },
    ],
  },

  vocabulario: {
    basico: [
      { pregunta: '¿Qué significa en francés «la habitación doble»?', opciones: ['la chambre double', 'le petit-déjeuner', 'la valise'], correcta: 0, explicacion: '«La habitación doble» designa une chambre pour deux personnes.' },
      { pregunta: '¿Cómo se dice «l’addition, s’il vous plaît» en un restaurante?', opciones: ['La cuenta, por favor', 'El desayuno, por favor', 'La receta, por favor'], correcta: 0, explicacion: 'En español se pide la factura de la comida diciendo «la cuenta, por favor».' },
      { pregunta: '¿Qué significa «la estación de tren»?', opciones: ['la gare', 'l’aéroport', 'la pharmacie'], correcta: 0, explicacion: '«La estación de tren» es la gare ferroviaire.' },
    ],
    intermedio: [
      { pregunta: '¿Qué es «la sobremesa» en la cultura española?', opciones: ['La charla tranquila después de comer', 'Un tipo de sombrero', 'El primer plato del menú'], correcta: 0, explicacion: 'Es la costumbre de quedarse conversando alrededor de la mesa tras la comida.' },
      { pregunta: 'En tecnología, ¿qué significa «compartir la pantalla»?', opciones: ['partager l’écran', 'télécharger un fichier', 'changer le mot de passe'], correcta: 0, explicacion: '«Pantalla» significa écran; «compartir la pantalla» es partager l’écran.' },
      { pregunta: 'En turismo, ¿qué es «la media pensión»?', opciones: ['la demi-pension', 'le forfait tout compris', 'l’enregistrement tardif'], correcta: 0, explicacion: 'Incluye alojamiento, desayuno y una comida principal (almuerzo o cena).' },
    ],
    avanzado: [
      { pregunta: 'En analítica turística, ¿qué mide el «RevPAR»?', opciones: ['El ingreso por habitación disponible', 'La satisfacción media de los empleados', 'El número de vuelos cancelados'], correcta: 0, explicacion: 'RevPAR (Revenue Per Available Room) combina ocupación y tarifa media diaria.' },
      { pregunta: '¿Qué significa «mitigar el sesgo algorítmico»?', opciones: ['atténuer le biais algorithmique', 'supprimer les cookies', 'accélérer le réseau'], correcta: 0, explicacion: '«Sesgo» equivale a biais en contexto científico y de datos.' },
      { pregunta: '¿Qué son «las energías renovables»?', opciones: ['les énergies renouvelables', 'les ressources épuisables', 'les déchets plastiques'], correcta: 0, explicacion: 'Energías limpias como la solar, eólica o hidráulica.' },
    ],
  },

  asociacion: {
    basico: [
      { pregunta: 'Asocia cada palabra española con su traducción francesa.', pares: [{ es: 'el desayuno', fr: 'le petit-déjeuner' }, { es: 'la maleta', fr: 'la valise' }, { es: 'la cocina', fr: 'la cuisine' }], explicacion: 'Vocabulario esencial A1 de viajes y vida cotidiana.' },
      { pregunta: 'Asocia cada expresión básica con su sentido.', pares: [{ es: '¡Mucho gusto!', fr: 'Enchanté(e) !' }, { es: 'Hasta luego', fr: 'À tout à l’heure' }, { es: '¿Cuánto cuesta?', fr: 'Combien ça coûte ?' }], explicacion: 'Fórmulas cotidianas de saludo, despedida y compras.' },
      { pregunta: 'Asocia cada lugar de la ciudad con su traducción.', pares: [{ es: 'la librería', fr: 'la librairie' }, { es: 'la farmacia', fr: 'la pharmacie' }, { es: 'la plaza mayor', fr: 'la grand-place' }], explicacion: 'Lugares básicos para orientarse en cualquier ciudad hispana.' },
    ],
    intermedio: [
      { pregunta: 'Asocia cada término de transporte y viajes.', pares: [{ es: 'el andén', fr: 'le quai' }, { es: 'ida y vuelta', fr: 'aller-retour' }, { es: 'entrada tardía', fr: 'arrivée tardive' }], explicacion: 'Léxico práctico de estación y recepción hotelera.' },
      { pregunta: 'Asocia cada palabra con su regionalismo equivalente.', pares: [{ es: 'el tinto (Colombia)', fr: 'el café solo' }, { es: 'la palta (Chile)', fr: 'el aguacate' }, { es: 'el subte (Argentina)', fr: 'el metro' }], explicacion: 'Regionalismos frecuentes del español latinoamericano.' },
      { pregunta: 'Asocia estos términos de tecnología.', pares: [{ es: 'la contraseña', fr: 'le mot de passe' }, { es: 'descargar', fr: 'télécharger' }, { es: 'el ordenador', fr: 'l’ordinateur' }], explicacion: 'Vocabulario digital indispensable en español.' },
    ],
    avanzado: [
      { pregunta: 'Asocia los conceptos clave de datos y turismo.', pares: [{ es: 'tasa de ocupación', fr: 'taux d’occupation' }, { es: 'alerta temprana', fr: 'alerte précoce' }, { es: 'picos de demanda', fr: 'pics de demande' }], explicacion: 'Indicadores clave de gestión hotelera basada en datos.' },
      { pregunta: 'Asocia cada expresión cultural hispana.', pares: [{ es: '¡Pura vida! (Costa Rica)', fr: 'Tout va bien / Belle vie' }, { es: 'la sobremesa (España)', fr: 'discussion après le repas' }, { es: 'la once (Chile)', fr: 'goûter de l’après-midi' }], explicacion: 'Expresiones culturales emblemáticas del mundo hispano.' },
      { pregunta: 'Asocia conectores argumentativos.', pares: [{ es: 'sin embargo', fr: 'cependant' }, { es: 'por lo tanto', fr: 'par conséquent' }, { es: 'a pesar de', fr: 'malgré' }], explicacion: 'Conectores clave para estructurar opiniones de nivel B2–C1.' },
    ],
  },

  comprension: {
    basico: [
      { pregunta: 'Lee y escucha: «El desayuno se sirve de siete y media a diez en el comedor de la primera planta.» ¿Dónde está el comedor?', opciones: ['En la primera planta', 'En la recepción', 'En la terraza'], correcta: 0, explicacion: 'La frase indica literalmente: «en el comedor de la primera planta».' },
      { pregunta: 'Lee y escucha: «Cada sábado Lucía compra naranjas y tomates en el puesto de Antonio.» ¿Qué compra Lucía?', opciones: ['Fruta y verdura', 'Pan y queso', 'Café y zumo'], correcta: 0, explicacion: 'Naranjas (fruta) y tomates (verdura/hortaliza).' },
      { pregunta: 'Lee y escucha: «Siga todo recto y gire a la derecha después del banco.» ¿Hacia dónde debe girar?', opciones: ['A la derecha', 'A la izquierda', 'Hacia atrás'], correcta: 0, explicacion: 'La indicación dice claramente «gire a la derecha».' },
    ],
    intermedio: [
      { pregunta: 'Lee y escucha: «Los hoteles de la costa sustituyen los plásticos de un solo uso por materiales reciclables.» ¿Qué eliminan?', opciones: ['Los plásticos desechables', 'Las placas solares', 'Los desayunos locales'], correcta: 0, explicacion: 'Sustituyen los plásticos de un solo uso para ser más sostenibles.' },
      { pregunta: 'Lee y escucha: «La tarifa media diaria subió un ocho por ciento gracias a las reservas directas en la web.» ¿Por qué subió?', opciones: ['Por las reservas directas en la web', 'Por un cierre temporal', 'Por una huelga de trenes'], correcta: 0, explicacion: 'El texto atribuye la mejora al canal de reserva directa en la página web.' },
      { pregunta: 'Lee y escucha: «En Argentina, el cebador prepara el mate y lo comparte en ronda.» ¿Qué hace el cebador?', opciones: ['Prepara y pasa el mate al grupo', 'Toca el tango con bandoneón', 'Vende empanadas en la plaza'], correcta: 0, explicacion: 'El cebador es quien prepara y sirve la infusión en ronda.' },
    ],
    avanzado: [
      { pregunta: 'Lee y escucha: «Para proteger la privacidad, la normativa exige trabajar con datos agregados y anonimizados.» ¿Qué requisito exige la normativa?', opciones: ['Datos agregados y anonimizados', 'Publicar datos individuales', 'Eliminar las bases de datos'], correcta: 0, explicacion: 'El uso de datos agregados y anonimizados evita identificar a personas concretas.' },
      { pregunta: 'Lee y escucha: «Aunque algunos vecinos dudaron al principio, la peatonalización redujo la contaminación acústica.» ¿Qué resultado tuvo la medida?', opciones: ['Disminuyó el ruido urbano', 'Aumentó el tráfico privado', 'Cerró las escuelas'], correcta: 0, explicacion: 'Contaminación acústica significa exceso de ruido en la ciudad.' },
      { pregunta: 'Lee y escucha: «El procesamiento del lenguaje natural detecta quejas recurrentes en reseñas online y lanza una alerta temprana.» ¿Para qué sirve?', opciones: ['Detectar problemas repetidos con rapidez', 'Traducir menús impresos', 'Reservar vuelos automáticamente'], correcta: 0, explicacion: 'Permite anticipar y corregir fallos antes de que afecten a la reputación.' },
    ],
  },
}
