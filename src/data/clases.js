// Las nueve clases de palabras. Los artículos se estudian dentro de los determinantes.
export const CLASES = [
  { id: 'sustantivo', titulo: 'El sustantivo', definicion: 'Nombra personas, animales, cosas, lugares e ideas.', ejemplos: ['casa', 'perro', 'María'], icono: 'Tag' },
  { id: 'adjetivo', titulo: 'El adjetivo', definicion: 'Dice cómo es un sustantivo.', ejemplos: ['bonito', 'grande', 'inteligente'], icono: 'Palette' },
  { id: 'verbo', titulo: 'El verbo', definicion: 'Expresa una acción, un estado o un proceso.', ejemplos: ['hablar', 'comer', 'vivir'], icono: 'Zap' },
  { id: 'adverbio', titulo: 'El adverbio', definicion: 'Indica cómo, cuándo, dónde o cuánto.', ejemplos: ['bien', 'aquí', 'rápidamente'], icono: 'Gauge' },
  { id: 'pronombre', titulo: 'El pronombre', definicion: 'Sustituye a un nombre o señala a una persona o cosa.', ejemplos: ['yo', 'tú', 'ella'], icono: 'User' },
  { id: 'determinante', titulo: 'El determinante', definicion: 'Acompaña al nombre y lo presenta o lo cuantifica.', ejemplos: ['el', 'mi', 'este'], icono: 'Target' },
  { id: 'preposicion', titulo: 'La preposición', definicion: 'Une palabras y marca una relación entre ellas.', ejemplos: ['a', 'de', 'con'], icono: 'MoveRight' },
  { id: 'conjuncion', titulo: 'La conjunción', definicion: 'Une palabras, grupos de palabras u oraciones.', ejemplos: ['y', 'pero', 'porque'], icono: 'Link2' },
  { id: 'interjeccion', titulo: 'La interjección', definicion: 'Expresa una emoción, una reacción o un saludo.', ejemplos: ['¡Ay!', '¡Eh!', '¡Hola!'], icono: 'Megaphone' },
]

export const getClase = (id) => CLASES.find((c) => c.id === id)

export const NOTA_ARTICULOS =
  'En este sitio, los artículos (el, la, los, las, un, una…) se estudian dentro de los determinantes. Algunas gramáticas los consideran una subcategoría o una clase aparte.'

// Frase interactiva de la página de inicio (cada palabra con su clase).
export const FRASE_EJEMPLO = [
  { texto: '¡Hola!', clase: 'interjeccion' },
  { texto: 'Mi', clase: 'determinante' },
  { texto: 'amiga', clase: 'sustantivo' },
  { texto: 'simpática', clase: 'adjetivo' },
  { texto: 'canta', clase: 'verbo' },
  { texto: 'muy', clase: 'adverbio' },
  { texto: 'bien', clase: 'adverbio' },
  { texto: 'y', clase: 'conjuncion' },
  { texto: 'ella', clase: 'pronombre' },
  { texto: 'baila', clase: 'verbo' },
  { texto: 'en', clase: 'preposicion' },
  { texto: 'casa.', clase: 'sustantivo' },
]

// "El sustantivo" -> "sustantivo"
export const nombreCorto = (id) => getClase(id).titulo.replace(/^(El|La) /, '')
