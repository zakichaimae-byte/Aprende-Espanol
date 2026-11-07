import { CLASES } from '../data/clases.js'
import { LECCIONES } from '../data/lecciones.js'

// Palabras que pueden ser de varias clases según el contexto: no se usan como tarjeta aislada.
const AMBIGUAS = ['este']

// Las tarjetas se generan a partir de los datos de las lecciones (una sola fuente de contenido).
export function crearTarjetas() {
  const tarjetas = []
  CLASES.forEach((c) => {
    const L = LECCIONES[c.id]
    tarjetas.push({ id: `${c.id}-def`, clase: c.id, pista: 'Definición', frente: `¿Qué es ${c.titulo.toLowerCase()}?`, dorso: L.definicion, ejemplos: c.ejemplos })
    c.ejemplos.filter((w) => !AMBIGUAS.includes(w)).forEach((w) =>
      tarjetas.push({ id: `${c.id}-w-${w}`, clase: c.id, pista: '¿Qué clase de palabra es?', frente: w, dorso: c.titulo, ejemplos: [] })
    )
    L.tipos.forEach((t, n) =>
      tarjetas.push({ id: `${c.id}-t-${n}`, clase: c.id, pista: `Tipos de ${c.titulo.toLowerCase().replace(/^(el|la) /, '')}`, frente: t.nombre, dorso: t.descripcion, ejemplos: t.ejemplos })
    )
  })
  return tarjetas
}

export function mezclar(lista) {
  const a = [...lista]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}
