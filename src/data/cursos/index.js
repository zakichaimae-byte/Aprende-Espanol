// Índice y repositorio central de los nueve cursos completos de Aprende Español.
// Integra los 9 módulos gramaticales con las 11 secciones obligatorias (A hasta K).

import { CURSO_SUSTANTIVO } from './sustantivo.js'
import { CURSO_ADJETIVO } from './adjetivo.js'
import { CURSO_VERBO } from './verbo.js'
import { CURSO_ADVERBIO } from './adverbio.js'
import { CURSO_PRONOMBRE } from './pronombre.js'
import { CURSO_DETERMINANTE } from './determinante.js'
import { CURSO_PREPOSICION } from './preposicion.js'
import { CURSO_CONJUNCION } from './conjuncion.js'
import { CURSO_INTERJECCION } from './interjeccion.js'

export const CURSOS = {
  sustantivo: CURSO_SUSTANTIVO,
  adjetivo: CURSO_ADJETIVO,
  verbo: CURSO_VERBO,
  adverbio: CURSO_ADVERBIO,
  pronombre: CURSO_PRONOMBRE,
  determinante: CURSO_DETERMINANTE,
  preposicion: CURSO_PREPOSICION,
  conjuncion: CURSO_CONJUNCION,
  interjeccion: CURSO_INTERJECCION,
}

export function getCurso(id) {
  return CURSOS[id] || CURSOS.sustantivo
}

// Exportación individual para acceso directo
export {
  CURSO_SUSTANTIVO,
  CURSO_ADJETIVO,
  CURSO_VERBO,
  CURSO_ADVERBIO,
  CURSO_PRONOMBRE,
  CURSO_DETERMINANTE,
  CURSO_PREPOSICION,
  CURSO_CONJUNCION,
  CURSO_INTERJECCION,
}

