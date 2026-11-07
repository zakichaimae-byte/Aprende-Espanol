import { describe, it, expect } from 'vitest'
import { render, screen, within, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import App from '../App.jsx'
import { NAV_LINKS, PROGRESO_LINK } from '../data/site.js'
import { CLASES } from '../data/clases.js'
import { FRASES_BUILDER } from '../data/juegos.js'

const ir = (ruta) => render(<MemoryRouter initialEntries={[ruta]}><App /></MemoryRouter>)

describe('rutas', () => {
  const rutas = [...NAV_LINKS, PROGRESO_LINK].map((l) => l.to).concat(CLASES.map((c) => `/curso/${c.id}`))
  it.each(rutas)('%s se muestra con un h1', (r) => {
    ir(r)
    expect(screen.getAllByRole('heading', { level: 1 }).length).toBeGreaterThan(0)
  })
  it('una ruta desconocida muestra la página 404', () => {
    ir('/no-existe')
    expect(screen.getByRole('heading', { level: 1, name: /no encontrada/i })).toBeTruthy()
  })
  it('una lección desconocida muestra la página 404', () => {
    ir('/curso/xyz')
    expect(screen.getByRole('heading', { level: 1, name: /no encontrada/i })).toBeTruthy()
  })
})

describe('navegación', () => {
  it('cada enlace de la barra lleva a una página real', async () => {
    const u = userEvent.setup()
    ir('/')
    for (const l of NAV_LINKS.slice(1)) {
      const nav = screen.getByRole('navigation', { name: /principal/i })
      await u.click(within(nav).getByRole('link', { name: l.label }))
      expect(screen.getAllByRole('heading', { level: 1 }).length).toBeGreaterThan(0)
    }
  })
  it('los botones del hero funcionan', async () => {
    const u = userEvent.setup()
    ir('/')
    await u.click(screen.getByRole('link', { name: /empezar a aprender/i }))
    expect(screen.getByRole('heading', { level: 1, name: /el curso/i })).toBeTruthy()
  })
})

describe('inicio', () => {
  it('tocar una palabra muestra su clase', async () => {
    const u = userEvent.setup()
    ir('/')
    await u.click(screen.getByRole('button', { name: 'canta' }))
    expect(screen.getByText(/el verbo/i, { selector: 'p' })).toBeTruthy()
  })
})

describe('lecciones y progreso', () => {
  it('marcar una lección como terminada se guarda y se ve en Mi progreso', async () => {
    const u = userEvent.setup()
    ir('/curso/verbo')
    await u.click(screen.getByRole('button', { name: /marcar como terminada/i }))
    expect(JSON.parse(localStorage.getItem('aprende-espanol:progreso')).lecciones.verbo.terminada).toBe(true)
  })
  it('el mini quiz corrige, explica y guarda la puntuación', async () => {
    const u = userEvent.setup()
    ir('/curso/sustantivo')
    await u.click(screen.getByRole('button', { name: 'mesa' }))
    expect(screen.getByText('¡Correcto!')).toBeTruthy()
    await u.click(screen.getByRole('button', { name: /siguiente/i }))
    await u.click(screen.getByRole('button', { name: 'Madrid' }))
    await u.click(screen.getByRole('button', { name: /siguiente/i }))
    await u.click(screen.getByRole('button', { name: 'alegría' }))
    await u.click(screen.getByRole('button', { name: /ver resultado/i }))
    expect(screen.getByText('3 / 3')).toBeTruthy()
    expect(JSON.parse(localStorage.getItem('aprende-espanol:progreso')).lecciones.sustantivo.mejor).toBe(3)
    await u.click(screen.getByRole('button', { name: /volver a empezar/i }))
    expect(screen.getByText(/pregunta 1 de 3/i)).toBeTruthy()
  })
  it('Mi progreso se puede reiniciar', async () => {
    localStorage.setItem('aprende-espanol:progreso', JSON.stringify({ lecciones: { verbo: { terminada: true, mejor: 3 } } }))
    const u = userEvent.setup()
    ir('/progreso')
    expect(screen.getByText('1 / 9')).toBeTruthy()
    await u.click(screen.getByRole('button', { name: /borrar mi progreso/i }))
    await u.click(screen.getByRole('button', { name: /sí, borrar/i }))
    expect(screen.getByText('0 / 9')).toBeTruthy()
  })
})

describe('flashcards', () => {
  it('voltea, avanza, filtra y mezcla', async () => {
    const u = userEvent.setup()
    ir('/flashcards')
    expect(screen.getByText(/tarjeta 1 de/i)).toBeTruthy()
    await u.click(screen.getByRole('button', { name: /siguiente/i }))
    expect(screen.getByText(/tarjeta 2 de/i)).toBeTruthy()
    await u.click(screen.getByRole('button', { name: /anterior/i }))
    expect(screen.getByText(/tarjeta 1 de/i)).toBeTruthy()
    await u.click(screen.getByRole('button', { name: 'verbo' }))
    expect(screen.getByText(/tarjeta 1 de \d+ · vistas: 1 de \d+/i)).toBeTruthy()
    await u.click(screen.getByRole('button', { name: /mezclar/i }))
    expect(screen.getByRole('button', { name: /orden original/i })).toBeTruthy()
  })
})

describe('ejercicios', () => {
  it('completa una sesión de opción múltiple y muestra la puntuación', async () => {
    const u = userEvent.setup()
    ir('/ejercicios')
    await u.click(screen.getByRole('button', { name: /opción múltiple/i }))
    await u.click(screen.getByRole('button', { name: 'sustantivo' }))
    expect(screen.getByText('¡Correcto!')).toBeTruthy()
    for (let k = 0; k < 3; k++) {
      await u.click(screen.getByRole('button', { name: /siguiente|ver resultado/i }))
      await u.click(screen.getAllByRole('button').find((b) => b.className.includes('rounded-lg border-2')))
    }
    await u.click(screen.getByRole('button', { name: /ver resultado/i }))
    expect(screen.getByText(/tu puntuación/i)).toBeTruthy()
    expect(JSON.parse(localStorage.getItem('aprende-espanol:progreso')).ejercicios['qcm:basico']).toBeTruthy()
  })
  it('el nivel intermedio es seleccionable', async () => {
    const u = userEvent.setup()
    ir('/ejercicios')
    await u.click(screen.getByRole('button', { name: /nivel intermedio/i }))
    await u.click(screen.getByRole('button', { name: /clasifica/i }))
    expect(screen.getByText(/nivel intermedio/i, { selector: 'p' })).toBeTruthy()
  })
})

describe('juegos', () => {
  it('Memory Cards muestra 12 cartas', async () => {
    const u = userEvent.setup()
    ir('/juegos')
    await u.click(screen.getByRole('button', { name: /memory cards/i }))
    expect(screen.getAllByRole('button', { name: /carta boca abajo/i })).toHaveLength(12)
  })
  it('Sentence Builder acepta una frase correcta', async () => {
    const u = userEvent.setup()
    ir('/juegos')
    await u.click(screen.getByRole('button', { name: /sentence builder/i }))
    const bancoBtns = () => within(screen.getByLabelText(/palabras disponibles/i)).getAllByRole('button')
    const palabras = bancoBtns().map((b) => b.textContent)
    const frase = FRASES_BUILDER.map((f) => f.validas[0]).find((v) => [...v].sort().join() === [...palabras].sort().join())
    expect(frase).toBeTruthy()
    for (const w of frase) await u.click(bancoBtns().find((b) => b.textContent === w && !b.disabled))
    await u.click(screen.getByRole('button', { name: /comprobar/i }))
    expect(screen.getByText(/^¡correcto! \+20 puntos$/i)).toBeTruthy()
  })
  it('Word Hunter permite jugar una ronda', async () => {
    const u = userEvent.setup()
    ir('/juegos')
    await u.click(screen.getByRole('button', { name: /word hunter/i }))
    expect(screen.getByText(/ronda 1 de 6/i)).toBeTruthy()
    const btns = within(screen.getByText(/ronda 1 de 6/i).parentElement).getAllByRole('button')
    await u.click(btns[0])
    expect(screen.getByRole('button', { name: /siguiente/i })).toBeTruthy()
  })
  it('Reto de 60 segundos arranca solo al pulsar Empezar', async () => {
    const u = userEvent.setup()
    ir('/juegos')
    await u.click(screen.getByRole('button', { name: /reto de 60/i }))
    expect(screen.queryByText(/^\d+ s$/)).toBeNull()
    await u.click(screen.getByRole('button', { name: /empezar/i }))
    await waitFor(() => expect(screen.getByText(/^\d+ s$/)).toBeTruthy())
  })
})

describe('glosario y resumen', () => {
  it('la búsqueda filtra sin tener en cuenta las tildes y muestra el vacío', async () => {
    const u = userEvent.setup()
    ir('/glosario')
    await u.type(screen.getByRole('searchbox'), 'conjugacion')
    expect(screen.getByText('Conjugación')).toBeTruthy()
    await u.clear(screen.getByRole('searchbox'))
    await u.type(screen.getByRole('searchbox'), 'zzzz')
    expect(screen.getByText(/no hay resultados/i)).toBeTruthy()
    await u.click(screen.getByRole('button', { name: /ver todos/i }))
    expect(screen.getByText('Adjetivo')).toBeTruthy()
  })
  it('el resumen muestra las 9 clases y el botón de impresión', () => {
    ir('/resumen')
    CLASES.forEach((c) => expect(screen.getAllByText(c.titulo).length).toBeGreaterThan(0))
    expect(screen.getByRole('button', { name: /imprimir/i })).toBeTruthy()
  })
})
