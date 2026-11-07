import { describe, it, expect } from 'vitest'
import { CLASES, FRASE_EJEMPLO } from '../data/clases.js'
import { LECCIONES } from '../data/lecciones.js'
import { EJERCICIOS, TIPOS_EJERCICIO, NIVELES } from '../data/ejercicios.js'
import { FRASES_HUNTER, FRASES_BUILDER } from '../data/juegos.js'
import { TERMINOS } from '../data/glosario.js'
import { NAV_LINKS } from '../data/site.js'
import { crearTarjetas } from '../utils/flashcards.js'
import { crearPreguntasReto } from '../utils/juegos.js'
import { getIcono } from '../utils/iconos.js'

const ids = CLASES.map((c) => c.id)

describe('contenido', () => {
  it('hay 9 clases con lección completa', () => {
    expect(CLASES).toHaveLength(9)
    ids.forEach((id) => {
      const L = LECCIONES[id]
      expect(L, id).toBeTruthy()
      ;['definicion', 'explicacion', 'ejemplos', 'frases', 'tipos', 'tabla', 'errores', 'ejercicio'].forEach((k) => expect(L[k], `${id}.${k}`).toBeTruthy())
      L.frases.forEach((f) => expect(f.palabra).toBeTruthy())
      L.ejercicio.forEach((q) => expect(q.correcta).toBeLessThan(q.opciones.length))
      L.tabla.filas.forEach((f) => expect(f).toHaveLength(L.tabla.cabeceras.length))
    })
  })
  it('los iconos existen', () => {
    const todos = [...CLASES, ...NAV_LINKS, ...TIPOS_EJERCICIO]
    todos.forEach((x) => expect(getIcono(x.icono)).toBeTypeOf('object'))
  })
  it('la frase de inicio usa clases válidas', () => FRASE_EJEMPLO.forEach((p) => expect(ids).toContain(p.clase)))
})

describe('ejercicios', () => {
  it('6 tipos x 2 niveles, respuestas coherentes', () => {
    TIPOS_EJERCICIO.forEach((t) => NIVELES.forEach((n) => {
      const items = EJERCICIOS[t.id][n.id]
      expect(items.length, `${t.id}/${n.id}`).toBeGreaterThanOrEqual(3)
      items.forEach((it) => {
        expect(it.explicacion).toBeTruthy()
        if (it.opciones) expect(it.correcta).toBeLessThan(it.opciones.length)
        if (it.tokens) expect(it.correcta).toBeLessThan(it.tokens.length)
        if (it.palabras) it.palabras.forEach((p) => { expect(ids).toContain(p.clase); expect(it.categorias).toContain(p.clase) })
      })
    }))
  })
})

describe('juegos y flashcards', () => {
  it('Word Hunter: cada frase tiene una clase única', () => {
    FRASES_HUNTER.forEach((f) => {
      const n = {}
      f.palabras.forEach((p) => { expect(ids).toContain(p.clase); n[p.clase] = (n[p.clase] ?? 0) + 1 })
      expect(Object.values(n).some((v) => v === 1)).toBe(true)
    })
  })
  it('Sentence Builder: órdenes válidos con las mismas palabras', () => {
    FRASES_BUILDER.forEach((f) => {
      const base = [...f.validas[0]].map((w) => w.toLowerCase()).sort().join()
      f.validas.forEach((v) => expect([...v].map((w) => w.toLowerCase()).sort().join()).toBe(base))
    })
  })
  it('las tarjetas son únicas y cubren todas las clases', () => {
    const t = crearTarjetas()
    expect(new Set(t.map((x) => x.id)).size).toBe(t.length)
    ids.forEach((id) => expect(t.some((x) => x.clase === id)).toBe(true))
  })
  it('el reto tiene preguntas con respuesta válida', () => {
    const q = crearPreguntasReto()
    expect(q.length).toBeGreaterThan(20)
    q.forEach((x) => { expect(x.opciones[x.correcta]).toBeTruthy(); expect(new Set(x.opciones).size).toBe(x.opciones.length) })
  })
})

describe('glosario', () => {
  it('sin duplicados ni campos vacíos', () => {
    expect(new Set(TERMINOS.map((t) => t.es)).size).toBe(TERMINOS.length)
    TERMINOS.forEach((t) => ['es', 'fr', 'definicion', 'ejemplo'].forEach((k) => expect(t[k], t.es).toBeTruthy()))
  })
})
