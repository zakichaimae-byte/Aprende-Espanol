// Datos y bancos de contenido para los cuatro juegos educativos.

export const JUEGOS = [
  {
    id: 'wordhunter',
    titulo: 'Word Hunter',
    icono: 'Crosshair',
    descripcion: 'Identifica al vuelo la clase de palabra pedida en cada oración.',
    reglas: 'Se te pide una clase gramatical específica (ej. «verbo»). Toca la palabra correcta dentro de la frase. Puntuación: 10 puntos, +5 de bonificación si respondes en menos de 5 segundos. 6 rondas por partida.',
  },
  {
    id: 'memory',
    titulo: 'Memory Cards',
    icono: 'Brain',
    descripcion: 'Empareja cada clase gramatical con su ejemplo correspondiente.',
    reglas: 'Voltea dos cartas por turno. Si una carta es la clase y la otra un ejemplo perteneciente a dicha clase, habrás formado una pareja. El juego contiene 6 parejas.',
  },
  {
    id: 'builder',
    titulo: 'Sentence Builder',
    icono: 'Puzzle',
    descripcion: 'Reconstruye oraciones coherentes en español ordenando sus palabras.',
    reglas: 'Toca las palabras desordenadas para formar una oración gramaticalmente válida y pulsa «Comprobar». Cada acierto otorga 20 puntos. 5 rondas por partida.',
  },
  {
    id: 'reto',
    titulo: 'Reto de 60 segundos',
    icono: 'Timer',
    descripcion: 'Demuestra tus reflejos lingüísticos respondiendo al máximo de preguntas en un minuto.',
    reglas: 'Dispones de 60 segundos cronometrados. Cada acierto suma 10 puntos, con un multiplicador de racha (+5) tras encadenar 3 aciertos consecutivos.',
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
