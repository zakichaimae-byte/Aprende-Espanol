// Navigation et contenus généraux du site. `disponible: true` = page pas encore développée.
export const SITIO = {
  nombre: 'Aprende Español',
  lema: 'Aprende, practica y descubre el español.',
}

export const NAV_LINKS = [
  { to: '/', label: 'Inicio', icono: 'Home', disponible: true },
  { to: '/curso', label: 'El curso', icono: 'BookOpen', disponible: true, descripcion: 'Una lección para cada clase de palabras, con ejemplos y errores frecuentes.' },
  { to: '/flashcards', label: 'Flashcards', icono: 'Layers', disponible: true, descripcion: 'Tarjetas para memorizar definiciones y ejemplos.' },
  { to: '/ejercicios', label: 'Ejercicios', icono: 'PencilLine', disponible: true, descripcion: 'Actividades con corrección automática en dos niveles.' },
  { to: '/juegos', label: 'Juegos', icono: 'Gamepad2', disponible: true, descripcion: 'Retos cortos para aprender jugando y ganar estrellas.' },
  { to: '/resumen', label: 'Resumen', icono: 'LayoutGrid', disponible: true, descripcion: 'Una ficha visual de las nueve clases, lista para imprimir.' },
  { to: '/glosario', label: 'Glosario', icono: 'Languages', disponible: true, descripcion: 'Términos gramaticales con su traducción al francés.' },
  { to: '/sobre-nosotros', label: 'Sobre nosotros', icono: 'Users', disponible: true, descripcion: 'El equipo, el proyecto y las fuentes.' },
]

export const PROGRESO_LINK = { to: '/progreso', label: 'Mi progreso' }

export const FUENTES = [
  { nombre: 'Real Academia Española', url: 'https://www.rae.es/' },
  { nombre: 'Instituto Cervantes (CVC)', url: 'https://cvc.cervantes.es/' },
]

export const OBJETIVOS = [
  'Entender las nueve clases de palabras con explicaciones sencillas.',
  'Repasar cuando quieras con lecciones y flashcards.',
  'Practicar con ejercicios que corrigen y explican cada respuesta.',
  'Seguir tu progreso en este dispositivo, sin crear una cuenta.',
]
