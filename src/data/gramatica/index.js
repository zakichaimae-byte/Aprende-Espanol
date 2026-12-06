// Repositorio unificado de las 10 categorías de Gramática Española.
// Reutiliza directamente las 9 clases de palabras existentes (CLASES) sin duplicar su contenido.

import { CLASES } from '../clases.js'
import { CATEGORIAS_GRAMATICA } from './categorias.js'
import { CURSOS_CAT_01 } from './cat01Fundamentos.js'
import { CURSOS_CAT_03 } from './cat03Verbos.js'
import { CURSOS_CAT_04 } from './cat04Pronombres.js'
import { CURSOS_CAT_05 } from './cat05AdverbiosPreposiciones.js'
import { CURSOS_CAT_06 } from './cat06Frases.js'
import { CURSOS_CAT_07 } from './cat07Pasado.js'
import { CURSOS_CAT_08 } from './cat08Subjuntivo.js'
import { CURSOS_CAT_09 } from './cat09Avanzada.js'
import { CURSOS_CAT_10 } from './cat10Ortografia.js'

// Catégorie 02 : les 9 leçons existantes conservées telles quelles et reliées à /curso/:id
export const CURSOS_CAT_02_CLASES = CLASES.map((c) => ({
  id: c.id,
  categoria: 'clases-palabras',
  titulo: c.id === 'determinante' ? 'El determinante y el artículo' : c.titulo,
  nivel: 'A1',
  descripcion: c.definicion,
  ejemplosBreves: c.ejemplos,
  icono: c.icono,
  esClaseExistente: true,
  ruta: `/curso/${c.id}`,
  disponible: true,
}))

export { CATEGORIAS_GRAMATICA }

export const CURSOS_GRAMATICA_COMPLETO = [
  ...CURSOS_CAT_01,
  ...CURSOS_CAT_02_CLASES,
  ...CURSOS_CAT_03,
  ...CURSOS_CAT_04,
  ...CURSOS_CAT_05,
  ...CURSOS_CAT_06,
  ...CURSOS_CAT_07,
  ...CURSOS_CAT_08,
  ...CURSOS_CAT_09,
  ...CURSOS_CAT_10,
]

export const NIVELES_GRAMATICA = ['A1', 'A2', 'B1', 'B2', 'C1']

export function getCategoriaGramatica(id) {
  return CATEGORIAS_GRAMATICA.find((c) => c.id === id) || null
}

export function getCursosPorCategoria(catId) {
  return CURSOS_GRAMATICA_COMPLETO.filter((c) => c.categoria === catId)
}

export function getCursoGramatica(cursoId) {
  return CURSOS_GRAMATICA_COMPLETO.find((c) => c.id === cursoId && !c.esClaseExistente) || null
}

export function cursoCoincideNivel(curso, nivelFiltro) {
  if (nivelFiltro === 'todos') return true
  const n = String(curso.nivel || '')
  return n.includes(nivelFiltro)
}
