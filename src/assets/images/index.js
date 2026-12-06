// Chemin de base pour les images dans public/images/ — compatible GitHub Pages
const BASE = import.meta.env.BASE_URL || '/'
const imgPublic = (archivo) => `${BASE}images/${encodeURIComponent(archivo)}`

// Mapping des classes grammaticales vers les PNG pédagogiques de l'utilisateur
export const IMAGENES_CLASES = {
  sustantivo: {
    src: imgPublic('El Sustantivo.png'),
    alt: 'Ilustración pedagógica del sustantivo: personas, animales, objetos y lugares.',
    titulo: 'El Sustantivo',
  },
  adjetivo: {
    src: imgPublic('El Adjetivo.png'),
    alt: 'Ilustración pedagógica del adjetivo: características y cualidades como grande, pequeño y bonito.',
    titulo: 'El Adjetivo',
  },
  verbo: {
    src: imgPublic('El Verbo.png'),
    alt: 'Ilustración pedagógica del verbo: acciones como correr, comer y escribir.',
    titulo: 'El Verbo',
  },
  adverbio: {
    src: imgPublic('El Adverbio.png'),
    alt: 'Ilustración pedagógica del adverbio: manera o modo, tiempo y lugar.',
    titulo: 'El Adverbio',
  },
  pronombre: {
    src: imgPublic('El Pronombre.png'),
    alt: 'Ilustración pedagógica del pronombre: personas y situaciones comunicativas que sustituyen al nombre.',
    titulo: 'El Pronombre',
  },
  determinante: {
    src: imgPublic('El Determinante.png'),
    alt: 'Ilustración pedagógica del determinante: ejemplos visuales que acompañan y concretan al nombre.',
    titulo: 'El Determinante',
  },
  preposicion: {
    src: imgPublic('La Preposición.png'),
    alt: 'Ilustración pedagógica de la preposición: relaciones espaciales y situaciones de posición.',
    titulo: 'La Preposición',
  },
  conjuncion: {
    src: imgPublic('La Conjunción.png'),
    alt: 'Ilustración pedagógica de la conjunción: elementos enlazados entre sí para unir oraciones.',
    titulo: 'La Conjunción',
  },
  interjeccion: {
    src: imgPublic('La Interjección.png'),
    alt: 'Ilustración pedagógica de la interjección: emociones vivas y reacciones exclamativas.',
    titulo: 'La Interjección',
  },
}

// Image globale du Hero
export const IMAGEN_GLOBAL = {
  archivo: 'Aprende Español.png',
  src: imgPublic('Aprende Español.png'),
  alt: 'Aprende Español — Plataforma pedagógica integral para aprender español de A1 a C1.',
}

// Portadas visuales de las 9 competencias principales (4:3)
export const IMAGENES_COMPETENCIAS = {
  '/gramatica': {
    archivo: 'Gramática.png',
    src: imgPublic('Gramática.png'),
    alt: 'Ilustración de Gramática: libros, esquemas gramaticales, tablas y notas de estudio.',
  },
  '/vocabulario': {
    archivo: 'Vocabularios.png',
    src: imgPublic('Vocabularios.png'),
    alt: 'Ilustración de Vocabulario: tarjetas temáticas ilustradas, alimentos, animales, transporte y viajes.',
  },
  '/leer': {
    archivo: 'Leer.png',
    src: imgPublic('Leer.png'),
    alt: 'Ilustración de Leer: joven leyendo un libro abierto con paisajes culturales hispanos.',
  },
  '/escuchar': {
    archivo: 'Escuchar.png',
    src: imgPublic('Escuchar.png'),
    alt: 'Ilustración de Escuchar: auriculares, micrófono, reproductor de audio y ondas sonoras.',
  },
  '/hablar': {
    archivo: 'Hablar.png',
    src: imgPublic('Hablar.png'),
    alt: 'Ilustración de Hablar: conversación animada en una terraza española con micrófono.',
  },
  '/escribir': {
    archivo: 'Escribir.png',
    src: imgPublic('Escribir.png'),
    alt: 'Ilustración de Escribir: cuaderno abierto, pluma estilográfica, carta lacrada y portátil.',
  },
  '/cultura': {
    archivo: 'Culturas.png',
    src: imgPublic('Culturas.png'),
    alt: 'Ilustración de Cultura hispana: globo terráqueo, guitarra, arquitectura, gastronomía y tradiciones.',
  },
  '/ejercicios': {
    archivo: 'Ejercicioss.png',
    src: imgPublic('Ejercicioss.png'),
    alt: 'Ilustración de Ejercicios: listas de práctica, rompecabezas, tarjetas y trofeo de progreso.',
  },
  '/juegos': {
    archivo: 'Juegos.png',
    src: imgPublic('Juegos.png'),
    alt: 'Ilustración de Juegos: ruleta de categorías, tablero, cartas, dados y rompecabezas.',
  },
}

// Infographie récapitulative des 9 classes
export const IMAGEN_RESUMEN = {
  src: imgPublic('resumen-nueve-clases.png'),
  alt: 'Infografía pedagógica de las nueve clases de palabras del español.',
}

export function getImagenClase(claseId) {
  return IMAGENES_CLASES[claseId] || IMAGENES_CLASES.sustantivo
}

export default IMAGENES_CLASES
