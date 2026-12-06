import { describe, it, expect } from 'vitest'
import { render, screen, within, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import App from '../App.jsx'
import { NAV_LINKS, MAS_LINKS, PROGRESO_LINK } from '../data/site.js'
import { CLASES } from '../data/clases.js'
import { FRASES_BUILDER } from '../data/juegos.js'

const ir = (ruta) =>
  render(
    <MemoryRouter initialEntries={[ruta]} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <App />
    </MemoryRouter>
  )

describe('rutas', () => {
  const rutas = [...NAV_LINKS, ...MAS_LINKS, PROGRESO_LINK]
    .map((l) => l.to)
    .concat([
      '/curso',
      '/gramatica/categoria/fundamentos',
      '/gramatica/leccion/fund-01-alfabeto',
      '/gramatica/leccion/verb-01-que-es',
      '/gramatica/leccion/verb-09-ser-y-estar',
      '/gramatica/leccion/pron-01-personales',
      '/gramatica/leccion/adv-10-por-y-para',
      '/cultura/espana',
      '/cultura/mexico',
    ])
    .concat(CLASES.map((c) => `/curso/${c.id}`))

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
  it('todos los enlaces principales están directamente visibles en la barra y funcionan', async () => {
    const u = userEvent.setup()
    ir('/')
    for (const l of NAV_LINKS.slice(1)) {
      const nav = screen.getByRole('navigation', { name: /principal/i })
      await u.click(within(nav).getByRole('link', { name: l.label }))
      expect(screen.getAllByRole('heading', { level: 1 }).length).toBeGreaterThan(0)
    }
  })

  it('el botón Empezar a aprender lleva a Gramática Española con sus 10 categorías, filtros y lecciones', async () => {
    const u = userEvent.setup()
    ir('/')
    await u.click(screen.getByRole('link', { name: /empezar a aprender/i }))
    expect(screen.getByRole('heading', { level: 1, name: /gramática española/i })).toBeTruthy()
    expect(screen.getByRole('heading', { level: 2, name: /fundamentos de la gramática/i })).toBeTruthy()
    expect(screen.getByRole('heading', { level: 2, name: /las nueve clases de palabras/i })).toBeTruthy()

    // Filtrar por búsqueda y nivel
    await u.type(screen.getByRole('searchbox', { name: /buscar un curso/i }), 'alfabeto')
    expect(screen.getByText(/el alfabeto español/i)).toBeTruthy()
    await u.click(screen.getByRole('link', { name: /el alfabeto español/i }))
    expect(screen.getByRole('heading', { level: 1, name: /el alfabeto español/i })).toBeTruthy()
    await u.click(screen.getByRole('button', { name: '27 letras' }))
    expect(screen.getByText(/¡correcto!/i)).toBeTruthy()
  })
})

describe('inicio y competencias', () => {
  it('permite cambiar de nivel CECRL en Inicio', async () => {
    const u = userEvent.setup()
    ir('/')
    const btnB1 = screen.getByRole('button', { name: 'B1' })
    await u.click(btnB1)
    expect(btnB1.getAttribute('aria-pressed')).toBe('true')
    expect(JSON.parse(localStorage.getItem('aprende-espanol:progreso')).nivelActivo).toBe('B1')
  })

  it('vocabulario incluye los 4 espacios (general + especializados) y sus modos', async () => {
    const u = userEvent.setup()
    ir('/vocabulario')
    expect(screen.getByRole('heading', { level: 1, name: /vocabulario español/i })).toBeTruthy()
    await u.click(screen.getByRole('button', { name: /data aplicada al turismo/i }))
    expect(screen.getByRole('heading', { level: 2, name: /el observatorio turístico/i })).toBeTruthy()
    await u.click(screen.getByRole('button', { name: /flashcards/i }))
    expect(screen.getByText(/tarjeta 1 de/i)).toBeTruthy()
  })

  it('las rutas Leer y Escuchar muestran textos, traducción interactiva y diálogos', async () => {
    const u = userEvent.setup()
    ir('/leer')
    expect(screen.getByRole('heading', { level: 1, name: /leer en español/i })).toBeTruthy()
    await u.click(screen.getByRole('button', { name: /un sábado en el mercado/i }))
    expect(screen.getByText(/preguntas de comprensión/i)).toBeTruthy()

    ir('/escuchar')
    expect(screen.getByRole('heading', { level: 1, name: /escuchar en español/i })).toBeTruthy()
    await u.click(screen.getByRole('button', { name: /llegada al hotel/i }))
    expect(screen.getByRole('button', { name: /ver transcripción/i })).toBeTruthy()
  })

  it('las rutas Hablar y Escribir permiten practicar y corregir traducciones', async () => {
    const u = userEvent.setup()
    ir('/hablar')
    expect(screen.getByRole('heading', { level: 1, name: /hablar en español/i })).toBeTruthy()
    await u.click(screen.getByRole('button', { name: /ya lo practiqué/i }))
    expect(screen.getByText(/excelente práctica/i)).toBeTruthy()

    ir('/escribir')
    expect(screen.getByRole('heading', { level: 1, name: /escribir en español/i })).toBeTruthy()
    await u.type(screen.getByLabelText(/tu traducción en español/i), 'Quisiera reservar una habitación para dos noches.')
    await u.click(screen.getByRole('button', { name: /comprobar/i }))
    expect(screen.getByText('¡Correcto!')).toBeTruthy()
  })

  it('Cultura muestra los 20 países y abre la ficha detallada con quiz cultural', async () => {
    const u = userEvent.setup()
    ir('/cultura')
    expect(screen.getByRole('heading', { level: 1, name: /cultura y mundo hispano/i })).toBeTruthy()
    expect(screen.getByText(/20 países hispanos/i)).toBeTruthy()
    await u.click(screen.getByRole('link', { name: /méxico/i }))
    expect(screen.getByRole('heading', { level: 1, name: 'México' })).toBeTruthy()
    expect(screen.getByText(/quiz cultural sobre méxico/i)).toBeTruthy()

    ir('/blog')
    expect(screen.getByRole('heading', { level: 1, name: /blog de aprende español/i })).toBeTruthy()
    expect(screen.getAllByText(/ser y estar/i).length).toBeGreaterThan(0)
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

  it('Mi progreso muestra destrezas y se puede reiniciar', async () => {
    localStorage.setItem('aprende-espanol:progreso', JSON.stringify({ lecciones: { verbo: { terminada: true, mejor: 3 } } }))
    const u = userEvent.setup()
    ir('/progreso')
    expect(screen.getByText('1 / 9')).toBeTruthy()
    expect(screen.getByRole('heading', { level: 2, name: /progreso por competencia/i })).toBeTruthy()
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

  it('permite filtrar por competencia y elegir nivel intermedio', async () => {
    const u = userEvent.setup()
    ir('/ejercicios')
    await u.click(screen.getByRole('button', { name: 'Conjugación' }))
    expect(screen.getByRole('button', { name: /quiz de conjugación/i })).toBeTruthy()
    await u.click(screen.getByRole('button', { name: /nivel intermedio/i }))
    await u.click(screen.getByRole('button', { name: /quiz de conjugación/i }))
    expect(screen.getByText(/nivel intermedio/i, { selector: 'p' })).toBeTruthy()
  })
})

describe('juegos', () => {
  it('muestra las 7 ilustraciones completas con object-contain y proporciones cuadradas', () => {
    ir('/juegos')
    const imgs = screen.getAllByAltText(/Ilustración de /i)
    expect(imgs).toHaveLength(7)
    imgs.forEach((img) => {
      expect(img.className).toContain('object-contain')
      expect(img.className).not.toContain('object-cover')
      expect(img.parentElement.className).toContain('aspect-square')
    })
  })

  it('todas las imágenes visibles en inicio, gramática, ejercicios, cultura, leer y escuchar usan object-contain sin recorte', () => {
    for (const ruta of ['/', '/gramatica', '/gramatica/categoria/fundamentos', '/gramatica/leccion/fund-01-alfabeto', '/ejercicios', '/cultura', '/leer', '/escuchar', '/sobre-nosotros']) {
      const { container, unmount } = ir(ruta)
      const imgs = container.querySelectorAll('img')
      expect(imgs.length, ruta).toBeGreaterThan(0)
      imgs.forEach((img) => {
        expect(img.className, `${ruta} -> ${img.alt}`).toContain('object-contain')
        expect(img.className, `${ruta} -> ${img.alt}`).not.toContain('object-cover')
      })
      unmount()
    }
  })

  it('Leer y Escuchar muestran ilustraciones completas en tarjetas y en vista activa', async () => {
    const u = userEvent.setup()
    const leerView = ir('/leer')
    expect(leerView.container.querySelectorAll('img')).toHaveLength(10)
    await u.click(screen.getByRole('button', { name: /un sábado en el mercado de madrid/i }))
    expect(screen.getByAltText(/un sábado en el mercado de madrid/i).className).toContain('object-contain')
    leerView.unmount()

    const escucharView = ir('/escuchar')
    expect(escucharView.container.querySelectorAll('img')).toHaveLength(8)
    await u.click(screen.getByRole('button', { name: /presentación personal en un intercambio lingüístico/i }))
    expect(screen.getByAltText(/intercambio lingüístico/i).className).toContain('object-contain')
    escucharView.unmount()
  })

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

  it('Sobre nosotros muestra la ficha completa de la creadora con object-contain', () => {
    ir('/sobre-nosotros')
    expect(screen.getByRole('heading', { name: /la creadora del proyecto/i })).toBeTruthy()
    expect(screen.queryByRole('heading', { name: /el equipo/i })).toBeNull()
    expect(screen.queryByText(/equipo del proyecto/i)).toBeNull()
    expect(screen.getByText('Chaimae Zaki')).toBeTruthy()
    expect(screen.getByText(/fundadora y desarrolladora de aprende español/i)).toBeTruthy()
    const img = screen.getByAltText(/chaimae zaki/i)
    expect(img.className).toContain('object-contain')
    expect(img.className).not.toContain('object-cover')
  })

  it('el resumen muestra las 9 clases y el botón de impresión', () => {
    ir('/resumen')
    CLASES.forEach((c) => expect(screen.getAllByText(c.titulo).length).toBeGreaterThan(0))
    expect(screen.getByRole('button', { name: /imprimir/i })).toBeTruthy()
  })
})
