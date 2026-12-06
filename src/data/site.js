// Navigation et contenus généraux du site.
export const SITIO = {
  nombre: 'Aprende Español',
  lema: 'Aprende, practica y descubre el español.',
  tituloHero: 'Aprende español a tu ritmo, descubre nuevas culturas y comunica con confianza.',
  descripcionHero:
    'Mejora tu español con lecciones de gramática, vocabulario, lecturas, audios, conversaciones y actividades culturales. Aprende paso a paso y practica cada día.',
}

// Navigation principale directement visible dans la barre supérieure
export const NAV_LINKS = [
  { to: '/', label: 'Inicio', icono: 'Home', disponible: true },
  {
    to: '/gramatica',
    label: 'Gramática',
    icono: 'BookOpen',
    disponible: true,
    descripcion: 'Clases de palabras, tiempos verbales y estructuras gramaticales con ejemplos y tablas.',
  },
  {
    to: '/vocabulario',
    label: 'Vocabulario',
    icono: 'Briefcase',
    disponible: true,
    descripcion: 'Vocabulario general por temas, turismo, tecnología y datos con audio y flashcards.',
  },
  {
    to: '/leer',
    label: 'Leer',
    icono: 'BookText',
    disponible: true,
    descripcion: 'Biblioteca de textos graduados (A1–C1) con vocabulario interactivo y comprensión.',
  },
  {
    to: '/escuchar',
    label: 'Escuchar',
    icono: 'Headphones',
    disponible: true,
    descripcion: 'Diálogos, acentos hispanos, transcripciones y ejercicios de comprensión auditiva.',
  },
  {
    to: '/hablar',
    label: 'Hablar',
    icono: 'Mic',
    disponible: true,
    descripcion: 'Diálogos, expresiones útiles, repetición guiada y grabación de voz en el navegador.',
  },
  {
    to: '/escribir',
    label: 'Escribir',
    icono: 'PenTool',
    disponible: true,
    descripcion: 'Redacción de mensajes, correos, descripciones, opiniones y traducción guiada.',
  },
  {
    to: '/cultura',
    label: 'Cultura',
    icono: 'Globe',
    disponible: true,
    descripcion: 'Los 20 países hispanohablantes: tradiciones, gastronomía, música, patrimonio y quiz.',
  },
  {
    to: '/ejercicios',
    label: 'Ejercicios',
    icono: 'PencilLine',
    disponible: true,
    descripcion: 'Actividades por competencia: gramática, conjugación, vocabulario, lectura y escucha.',
  },
  {
    to: '/juegos',
    label: 'Juegos',
    icono: 'Gamepad2',
    disponible: true,
    descripcion: 'Retos interactivos para aprender jugando y ganar estrellas.',
  },
]

// Liens secondaires regroupés dans le menu « Más »
export const MAS_LINKS = [
  {
    to: '/flashcards',
    label: 'Flashcards',
    icono: 'Layers',
    disponible: true,
    descripcion: 'Tarjetas interactivas para memorizar definiciones, reglas y ejemplos.',
  },
  {
    to: '/resumen',
    label: 'Resumen',
    icono: 'LayoutGrid',
    disponible: true,
    descripcion: 'Ficha visual imprimible de referencia gramatical.',
  },
  {
    to: '/glosario',
    label: 'Glosario',
    icono: 'Languages',
    disponible: true,
    descripcion: 'Términos lingüísticos en español con su traducción al francés.',
  },
  {
    to: '/blog',
    label: 'Blog',
    icono: 'Newspaper',
    disponible: true,
    descripcion: 'Artículos de gramática, cultura hispana, consejos, turismo y tecnología.',
  },
  {
    to: '/sobre-nosotros',
    label: 'Sobre nosotros',
    icono: 'Users',
    disponible: true,
    descripcion: 'El equipo, la metodología del proyecto y las fuentes de referencia.',
  },
]

// Rétro-compatibilité éventuelle pour les composants existants
export const RUBRICAS_PLATAFORMA = NAV_LINKS.filter((l) => l.to !== '/')

export const PROGRESO_LINK = { to: '/progreso', label: 'Mi progreso' }

export const FUENTES = [
  { nombre: 'Real Academia Española', url: 'https://www.rae.es/' },
  { nombre: 'Instituto Cervantes (CVC)', url: 'https://cvc.cervantes.es/' },
]

export const OBJETIVOS = [
  'Dominar la gramática española, los tiempos verbales y las estructuras clave paso a paso.',
  'Ampliar tu vocabulario cotidiano y profesional con audio, ejemplos y tarjetas interactivas.',
  'Desarrollar la comprensión y expresión escrita y oral mediante lecturas, diálogos y talleres.',
  'Descubrir la cultura, gastronomía y tradiciones de los 20 países hispanohablantes.',
]
