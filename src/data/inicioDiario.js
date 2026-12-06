// Contenus quotidiens déterministes et référentiel CECRL pour la page d'accueil.
import { CLASES } from './clases.js'

export const NIVELES_CECRL = [
  {
    id: 'A1',
    nombre: 'Acceso',
    descripcion: 'Primeros pasos: sustantivos, artículos, presente simple y frases básicas.',
    rutaRecomendada: '/curso/sustantivo',
    etiquetaRuta: 'Empezar con El Sustantivo',
  },
  {
    id: 'A2',
    nombre: 'Plataforma',
    descripcion: 'Comunicación cotidiana, adjetivos, pretéritos frecuentes y viajes.',
    rutaRecomendada: '/curso/adjetivo',
    etiquetaRuta: 'Explorar El Adjetivo',
  },
  {
    id: 'B1',
    nombre: 'Umbral',
    descripcion: 'Narración en pasado, contraste ser/estar, conectores y situaciones profesionales.',
    rutaRecomendada: '/curso/verbo',
    etiquetaRuta: 'Dominar El Verbo',
  },
  {
    id: 'B2',
    nombre: 'Avanzado',
    descripcion: 'Matices adverbiales, subordinación, vocabulario técnico y de datos.',
    rutaRecomendada: '/curso/conjuncion',
    etiquetaRuta: 'Perfeccionar las Conjunciones',
  },
  {
    id: 'C1',
    nombre: 'Dominio',
    descripcion: 'Precisión estilística, registro académico, cultural y análisis complejo.',
    rutaRecomendada: '/ejercicios',
    etiquetaRuta: 'Retos de nivel avanzado',
  },
]

export const PALABRAS_DEL_DIA = [
  {
    id: 'pal-dia-1',
    es: 'alojamiento',
    fr: 'hébergement',
    clase: 'Sustantivo',
    nivel: 'A2',
    ejemplo: 'Reservamos un alojamiento cerca del centro histórico.',
    ejemploFr: 'Nous avons réservé un hébergement près du centre historique.',
  },
  {
    id: 'pal-dia-2',
    es: 'madrugar',
    fr: 'se lever tôt',
    clase: 'Verbo',
    nivel: 'B1',
    ejemplo: 'Mañana tenemos que madrugar para tomar el tren.',
    ejemploFr: 'Demain, nous devons nous lever tôt pour prendre le train.',
  },
  {
    id: 'pal-dia-3',
    es: 'imprescindible',
    fr: 'indispensable',
    clase: 'Adjetivo',
    nivel: 'B1',
    ejemplo: 'El diccionario es una herramienta imprescindible para estudiar.',
    ejemploFr: 'Le dictionnaire est un outil indispensable pour étudier.',
  },
  {
    id: 'pal-dia-4',
    es: 'sin embargo',
    fr: 'cependant / toutefois',
    clase: 'Locución conjuntiva',
    nivel: 'B2',
    ejemplo: 'El examen fue largo; sin embargo, todos aprobaron.',
    ejemploFr: 'L’examen était long ; cependant, tout le monde a réussi.',
  },
  {
    id: 'pal-dia-5',
    es: 'análisis de datos',
    fr: 'analyse de données',
    clase: 'Locución nominal',
    nivel: 'B2',
    ejemplo: 'El análisis de datos ayuda a prever la demanda turística.',
    ejemploFr: 'L’analyse de données aide à prévoir la demande touristique.',
  },
  {
    id: 'pal-dia-6',
    es: 'en seguida',
    fr: 'tout de suite',
    clase: 'Locución adverbial',
    nivel: 'A2',
    ejemplo: 'El recepcionista te atenderá en seguida.',
    ejemploFr: 'Le réceptionniste va s’occuper de vous tout de suite.',
  },
  {
    id: 'pal-dia-7',
    es: '¡Ojalá!',
    fr: 'Pourvu que ! / Si seulement !',
    clase: 'Interjección',
    nivel: 'B1',
    ejemplo: '¡Ojalá haga buen tiempo durante el viaje!',
    ejemploFr: 'Pourvu qu’il fasse beau pendant le voyage !',
  },
]

export const DESAFIOS_DEL_DIA = [
  {
    id: 'defi-1',
    nivel: 'A1',
    pregunta: '¿Qué artículo acompaña correctamente al sustantivo «agua» en singular?',
    opciones: ['el agua', 'la agua', 'los agua'],
    correcta: 0,
    explicacion: '«Agua» es femenino, pero por empezar por /a/ tónica lleva «el» en singular («el agua fría»).',
  },
  {
    id: 'defi-2',
    nivel: 'A2',
    pregunta: 'Elige la opción correcta: «Esta película es ___ divertida que la otra.»',
    opciones: ['más', 'muy', 'mucho'],
    correcta: 0,
    explicacion: 'Para comparar dos elementos («más ... que») se utiliza el adverbio comparativo «más».',
  },
  {
    id: 'defi-3',
    nivel: 'B1',
    pregunta: 'Completa: «Madrid ___ en el centro de España.»',
    opciones: ['está', 'es', 'hay'],
    correcta: 0,
    explicacion: 'Para situar geográficamente lugares o personas siempre se emplea el verbo «estar».',
  },
  {
    id: 'defi-4',
    nivel: 'B1',
    pregunta: '¿Cuál de estas palabras es invariable (no cambia en plural)?',
    opciones: ['rápidamente', 'simpático', 'estudiante'],
    correcta: 0,
    explicacion: '«Rápidamente» es un adverbio de modo y los adverbios son siempre invariables.',
  },
  {
    id: 'defi-5',
    nivel: 'B2',
    pregunta: 'En «Estudia ___ aprobar el examen», ¿qué preposición expresa finalidad?',
    opciones: ['para', 'por', 'de'],
    correcta: 0,
    explicacion: 'La preposición «para» introduce la finalidad o el objetivo de una acción.',
  },
]

function indiceDelDia(longitud) {
  const ahora = new Date()
  const inicioAnio = new Date(ahora.getFullYear(), 0, 0)
  const diaDelAnio = Math.floor((ahora - inicioAnio) / (1000 * 60 * 60 * 24))
  return Math.abs(diaDelAnio) % longitud
}

export function getPalabraDelDia() {
  return PALABRAS_DEL_DIA[indiceDelDia(PALABRAS_DEL_DIA.length)]
}

export function getLeccionDelDia() {
  return CLASES[indiceDelDia(CLASES.length)]
}

export function getDesafioDelDia() {
  return DESAFIOS_DEL_DIA[indiceDelDia(DESAFIOS_DEL_DIA.length)]
}
