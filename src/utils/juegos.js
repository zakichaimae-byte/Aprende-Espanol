import { CLASES, nombreCorto } from '../data/clases.js'
import { EJERCICIOS } from '../data/ejercicios.js'
import { mezclar } from './flashcards.js'

export const estrellasPor = (ratio) => (ratio >= 0.85 ? 3 : ratio >= 0.6 ? 2 : ratio >= 0.3 ? 1 : 0)
export const estrellasReto = (puntos) => (puntos >= 150 ? 3 : puntos >= 80 ? 2 : puntos >= 30 ? 1 : 0)

const AMBIGUAS = ['este']
export const palabraEjemplo = (clase) => {
  const ok = clase.ejemplos.filter((w) => !AMBIGUAS.includes(w))
  return ok[Math.floor(Math.random() * ok.length)]
}

// Preguntas del reto: las de opción múltiple + «¿qué clase de palabra es X?» para cada ejemplo.
export function crearPreguntasReto() {
  const qcm = [...EJERCICIOS.qcm.basico, ...EJERCICIOS.qcm.intermedio].map((q) => ({ pregunta: q.pregunta, opciones: q.opciones, correcta: q.correcta }))
  const palabras = []
  CLASES.forEach((c) =>
    c.ejemplos.filter((w) => !AMBIGUAS.includes(w)).forEach((w) => {
      const otras = mezclar(CLASES.filter((o) => o.id !== c.id)).slice(0, 3).map((o) => nombreCorto(o.id))
      const opciones = mezclar([nombreCorto(c.id), ...otras])
      palabras.push({ pregunta: `¿Qué clase de palabra es «${w}»?`, opciones, correcta: opciones.indexOf(nombreCorto(c.id)) })
    })
  )
  return mezclar([...qcm, ...palabras])
}
