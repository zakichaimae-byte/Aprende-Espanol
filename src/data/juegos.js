// Datos y bancos de contenido para los siete juegos educativos.
const BASE = import.meta.env.BASE_URL || '/'
const imgJuego = (archivo) => (archivo ? `${BASE}images/jeux/${encodeURIComponent(archivo)}` : null)

export const JUEGOS = [
  {
    id: 'wordhunter',
    titulo: 'Word Hunter',
    icono: 'Crosshair',
    archivoImagen: 'Word Hunter.png',
    imagen: imgJuego('Word Hunter.png'),
    altImagen: 'Ilustración de Word Hunter: lupa buscando objetos, palabras y mapa del tesoro',
    descripcion: 'Identifica al vuelo la clase de palabra pedida en cada oración.',
    reglas: 'Se te pide una clase gramatical específica (ej. «verbo»). Toca la palabra correcta dentro de la frase. Puntuación: 10 puntos, +5 de bonificación si respondes en menos de 5 segundos. 6 rondas por partida.',
  },
  {
    id: 'memory',
    titulo: 'Memory Cards',
    icono: 'Brain',
    archivoImagen: 'Memory Cards.png',
    imagen: imgJuego('Memory Cards.png'),
    altImagen: 'Ilustración de Memory Cards: parejas de cartas ilustradas de memoria',
    descripcion: 'Empareja cada clase gramatical con su ejemplo correspondiente.',
    reglas: 'Voltea dos cartas por turno. Si una carta es la clase y la otra un ejemplo perteneciente a dicha clase, habrás formado una pareja. El juego contiene 6 parejas.',
  },
  {
    id: 'builder',
    titulo: 'Sentence Builder',
    icono: 'Puzzle',
    archivoImagen: 'Sentence Builder.png',
    imagen: imgJuego('Sentence Builder.png'),
    altImagen: 'Ilustración de Sentence Builder: piezas de rompecabezas formando una oración en orden',
    descripcion: 'Reconstruye oraciones coherentes en español ordenando sus palabras.',
    reglas: 'Toca las palabras desordenadas para formar una oración gramaticalmente válida y pulsa «Comprobar». Cada acierto otorga 20 puntos. 5 rondas por partida.',
  },
  {
    id: 'reto',
    titulo: 'Reto de 60 segundos',
    icono: 'Timer',
    archivoImagen: 'Reto de 60 segundos.png',
    imagen: imgJuego('Reto de 60 segundos.png'),
    altImagen: 'Ilustración de Reto de 60 segundos: cronómetro dorado rodeado de tarjetas y estrellas',
    descripcion: 'Demuestra tus reflejos lingüísticos respondiendo al máximo de preguntas en un minuto.',
    reglas: 'Dispones de 60 segundos cronometrados. Cada acierto suma 10 puntos, con un multiplicador de racha (+5) tras encadenar 3 aciertos consecutivos.',
  },
  {
    id: 'vocabulary',
    titulo: 'Vocabulary Challenge',
    icono: 'BookMarked',
    archivoImagen: 'Vocabulary Challenge.png',
    imagen: imgJuego('Vocabulary Challenge.png'),
    altImagen: 'Ilustración de Vocabulary Challenge: trofeo dorado, libro y tarjetas de vocabulario',
    descripcion: 'Pon a prueba tu vocabulario especializado en turismo, tecnología y data.',
    reglas: '10 preguntas de vocabulario especializado. Encuentra la traducción correcta en francés. 15 puntos por acierto. ¡Domina los tres ámbitos!',
    esNuevo: true,
  },
  {
    id: 'tourism',
    titulo: 'Tourism Challenge',
    icono: 'Plane',
    archivoImagen: 'Tourism Challenge.png',
    imagen: imgJuego('Tourism Challenge.png'),
    altImagen: 'Ilustración de Tourism Challenge: maleta de viaje, brújula, mapa, pasaporte y monumentos',
    descripcion: 'Quiz temático: vocabulario profesional del sector turístico en español.',
    reglas: '8 preguntas sobre vocabulario de hostelería, restauración, agencias de viaje y más. 20 puntos por acierto + un ejemplo en contexto para reforzar.',
    esNuevo: true,
  },
  {
    id: 'daily',
    titulo: 'Desafío del Día',
    icono: 'Flame',
    archivoImagen: 'Desafío del Día.png',
    imagen: imgJuego('Desafío del Día.png'),
    altImagen: 'Ilustración de Desafío del Día: calendario con estrella dorada, libro y trofeo diario',
    descripcion: 'Un reto rápido de 7 preguntas para mantener tu racha de aprendizaje.',
    reglas: '7 preguntas mixtas de gramática, vocabulario y clases de palabras. Mantén tu racha respondiendo cada día. 10 puntos por acierto.',
    esNuevo: true,
  },
]

// palabras: { t: texto, clase: id de la clase }
const P = (t, clase) => ({ t, clase })

export const FRASES_HUNTER = [
  { palabras: [P('El', 'determinante'), P('niño', 'sustantivo'), P('lee', 'verbo'), P('un', 'determinante'), P('libro', 'sustantivo'), P('interesante', 'adjetivo')] },
  { palabras: [P('¡Hola!', 'interjeccion'), P('Mi', 'determinante'), P('amiga', 'sustantivo'), P('canta', 'verbo'), P('muy', 'adverbio'), P('bien', 'adverbio')] },
  { palabras: [P('Ella', 'pronombre'), P('estudia', 'verbo'), P('en', 'preposicion'), P('la', 'determinante'), P('biblioteca', 'sustantivo')] },
  { palabras: [P('Quiero', 'verbo'), P('café', 'sustantivo'), P('pero', 'conjuncion'), P('no', 'adverbio'), P('tengo', 'verbo'), P('azúcar', 'sustantivo')] },
  { palabras: [P('Mis', 'determinante'), P('amigos', 'sustantivo'), P('viven', 'verbo'), P('aquí', 'adverbio')] },
  { palabras: [P('Los', 'determinante'), P('estudiantes', 'sustantivo'), P('simpáticos', 'adjetivo'), P('llegan', 'verbo'), P('hoy', 'adverbio')] },
  { palabras: [P('Voy', 'verbo'), P('a', 'preposicion'), P('casa', 'sustantivo'), P('con', 'preposicion'), P('mi', 'determinante'), P('hermana', 'sustantivo')] },
  { palabras: [P('¡Ay!', 'interjeccion'), P('Me', 'pronombre'), P('duele', 'verbo'), P('la', 'determinante'), P('cabeza', 'sustantivo')] },
  { palabras: [P('Nosotros', 'pronombre'), P('viajamos', 'verbo'), P('a', 'preposicion'), P('Madrid', 'sustantivo'), P('en', 'preposicion'), P('tren', 'sustantivo')] },
  { palabras: [P('Aquella', 'determinante'), P('chica', 'sustantivo'), P('inteligente', 'adjetivo'), P('escribe', 'verbo'), P('rápidamente', 'adverbio')] },
  { palabras: [P('¡Vaya!', 'interjeccion'), P('El', 'determinante'), P('tiempo', 'sustantivo'), P('pasa', 'verbo'), P('velozmente', 'adverbio')] },
  { palabras: [P('Compramos', 'verbo'), P('manzanas', 'sustantivo'), P('rojas', 'adjetivo'), P('y', 'conjuncion'), P('peras', 'sustantivo'), P('dulces', 'adjetivo')] },
]

// validas: órdenes aceptados (en minúsculas, comparados sin distinguir mayúsculas ni puntos).
export const FRASES_BUILDER = [
  { validas: [['mi', 'hermana', 'estudia', 'en', 'la', 'universidad'], ['en', 'la', 'universidad', 'estudia', 'mi', 'hermana']] },
  { validas: [['los', 'niños', 'juegan', 'en', 'el', 'parque'], ['en', 'el', 'parque', 'juegan', 'los', 'niños']] },
  { validas: [['ella', 'canta', 'muy', 'bien']] },
  { validas: [['quiero', 'un', 'café', 'con', 'leche']] },
  { validas: [['nosotros', 'vivimos', 'en', 'una', 'casa', 'grande'], ['en', 'una', 'casa', 'grande', 'vivimos', 'nosotros']] },
  { validas: [['Ana', 'come', 'una', 'manzana', 'roja']] },
  { validas: [['los', 'estudiantes', 'aprenden', 'español', 'en', 'clase'], ['en', 'clase', 'los', 'estudiantes', 'aprenden', 'español']] },
  { validas: [['hoy', 'hace', 'un', 'día', 'maravilloso']] },
  { validas: [['mi', 'amigo', 'lee', 'un', 'libro', 'interesante']] },
]
