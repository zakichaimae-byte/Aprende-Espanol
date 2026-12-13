import fs from 'node:fs'
import path from 'node:path'
import { describe, it, expect } from 'vitest'
import { CLASES, FRASE_EJEMPLO } from '../data/clases.js'
import { LECCIONES } from '../data/lecciones.js'
import { EJERCICIOS, TIPOS_EJERCICIO, NIVELES } from '../data/ejercicios.js'
import { FRASES_HUNTER, FRASES_BUILDER, JUEGOS } from '../data/juegos.js'
import { TERMINOS } from '../data/glosario.js'
import { NAV_LINKS, MAS_LINKS } from '../data/site.js'
import { DOMINIOS_VOCABULARIO, VOCABULARIO_COMPLETO } from '../data/vocabulario/index.js'
import { TEXTOS_LECTURA } from '../data/leer.js'
import { AUDIOS_ESCUCHAR } from '../data/escuchar.js'
import { EJERCICIOS_HABLAR, SIMULACIONES_HABLAR } from '../data/hablar.js'
import { TRADUCCIONES_ESCRIBIR, TALLERES_REDACCION } from '../data/escribir.js'
import { PAISES_CULTURA } from '../data/cultura.js'
import { ARTICULOS_BLOG } from '../data/blog/articulos.js'
import { TIEMPOS_VERBALES, ESTRUCTURAS_GRAMATICALES } from '../data/gramaticaModulos.js'
import { CATEGORIAS_GRAMATICA, CURSOS_GRAMATICA_COMPLETO, getCursosPorCategoria } from '../data/gramatica/index.js'
import { IMAGENES_CLASES, IMAGENES_COMPETENCIAS, IMAGEN_GLOBAL, IMAGEN_RESUMEN } from '../assets/images/index.js'
import { compararTranscripcion } from '../services/speechRecognitionService.js'
import { crearTarjetas } from '../utils/flashcards.js'
import { crearPreguntasReto } from '../utils/juegos.js'
import { CREADORA, EQUIPO, MOSTRAR_CREADORA, REFERENCIAS } from '../data/equipo.js'
import { seleccionarVocesDialogo, detectarGeneroVoz, inferirGeneroHablante } from '../hooks/useAudio.js'
import { getIcono } from '../utils/iconos.js'

const ids = CLASES.map((c) => c.id)

describe('contenido y gramática', () => {
  it('hay 9 clases con lección completa y módulos de tiempos/estructuras', () => {
    expect(CLASES).toHaveLength(9)
    ids.forEach((id) => {
      const L = LECCIONES[id]
      expect(L, id).toBeTruthy()
        ;['definicion', 'explicacion', 'ejemplos', 'frases', 'tipos', 'tabla', 'errores', 'ejercicio'].forEach((k) => expect(L[k], `${id}.${k}`).toBeTruthy())
      L.frases.forEach((f) => expect(f.palabra).toBeTruthy())
      L.ejercicio.forEach((q) => expect(q.correcta).toBeLessThan(q.opciones.length))
      L.tabla.filas.forEach((f) => expect(f).toHaveLength(L.tabla.cabeceras.length))
    })
    expect(TIEMPOS_VERBALES.length).toBeGreaterThanOrEqual(5)
    expect(ESTRUCTURAS_GRAMATICALES.length).toBeGreaterThanOrEqual(4)
  })

  it('Gramática Española tiene 10 categorías, IDs únicos y lecciones estructuradas', () => {
    expect(CATEGORIAS_GRAMATICA).toHaveLength(10)
    expect(getCursosPorCategoria('clases-palabras')).toHaveLength(9)
    expect(new Set(CURSOS_GRAMATICA_COMPLETO.map((c) => c.id)).size).toBe(CURSOS_GRAMATICA_COMPLETO.length)

    CURSOS_GRAMATICA_COMPLETO.filter((c) => !c.esClaseExistente).forEach((c) => {
      expect(c.titulo, c.id).toBeTruthy()
      expect(c.nivel, c.id).toBeTruthy()
      expect(c.objetivo || (Array.isArray(c.objetivos) && c.objetivos.length > 0), c.id).toBeTruthy()
      expect(c.definicionEs, c.id).toBeTruthy()
      expect(c.definicionFr, c.id).toBeTruthy()
      expect(c.explicacionFr, c.id).toBeTruthy()
      expect(c.reglas.length, c.id).toBeGreaterThan(0)
      expect(c.ejemplos.length, c.id).toBeGreaterThan(0)
      expect(c.ejercicios.length, c.id).toBeGreaterThan(0)
      expect(c.resumen, c.id).toBeTruthy()
        ;[c.ejercicios, c.ejerciciosFaciles, c.ejerciciosIntermedios, c.ejerciciosAvanzados, c.testFinal]
          .filter(Array.isArray)
          .forEach((lista) => lista.forEach((q) => expect(q.correcta, c.id).toBeLessThan(q.opciones.length)))
    })

    const alfabeto = CURSOS_GRAMATICA_COMPLETO.find((c) => c.id === 'fund-01-alfabeto')
    expect(alfabeto).toBeTruthy()
    expect(alfabeto.tablas[0].filas).toHaveLength(27)
    const totalEjAlfabeto = (alfabeto.ejerciciosFaciles?.length || 0) + (alfabeto.ejerciciosIntermedios?.length || 0) + (alfabeto.ejerciciosAvanzados?.length || 0)
    expect(totalEjAlfabeto).toBeGreaterThanOrEqual(50)
  })

  it('todos los iconos usados en navegación y ejercicios existen', () => {
    const todos = [...CLASES, ...NAV_LINKS, ...MAS_LINKS, ...TIPOS_EJERCICIO, ...JUEGOS]
    todos.forEach((x) => expect(getIcono(x.icono)).toBeTypeOf('object'))
  })

  it('la frase de inicio usa clases válidas', () => FRASE_EJEMPLO.forEach((p) => expect(ids).toContain(p.clase)))
})

describe('ejercicios', () => {
  it('10 tipos x 3 niveles, respuestas coherentes', () => {
    expect(TIPOS_EJERCICIO.length).toBeGreaterThanOrEqual(10)
    TIPOS_EJERCICIO.forEach((t) => NIVELES.forEach((n) => {
      const items = EJERCICIOS[t.id][n.id]
      expect(items.length, `${t.id}/${n.id}`).toBeGreaterThanOrEqual(3)
      items.forEach((it) => {
        expect(it.explicacion).toBeTruthy()
        if (it.opciones) expect(it.correcta).toBeLessThan(it.opciones.length)
        if (it.tokens) expect(it.correcta).toBeLessThan(it.tokens.length)
        if (it.palabras) it.palabras.forEach((p) => { expect(ids).toContain(p.clase); expect(it.categorias).toContain(p.clase) })
        if (it.pares) expect(it.pares.length).toBeGreaterThanOrEqual(3)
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
  it('cada uno de los 7 juegos está asociado a su ilustración real en public/images/jeux/', () => {
    const dirJuegos = path.resolve(process.cwd(), 'public/images/jeux')
    expect(JUEGOS).toHaveLength(7)
    const enlazadas = new Set()
    JUEGOS.forEach((j) => {
      expect(j.archivoImagen, j.id).toBeTruthy()
      expect(j.imagen, j.id).toBeTruthy()
      expect(fs.existsSync(path.join(dirJuegos, j.archivoImagen)), j.archivoImagen).toBe(true)
      enlazadas.add(j.archivoImagen)
    })
    fs.readdirSync(dirJuegos).forEach((archivo) => {
      expect(enlazadas.has(archivo), `Imagen sin enlazar en juegos: ${archivo}`).toBe(true)
    })
  })
})

describe('glosario', () => {
  it('sin duplicados ni campos vacíos', () => {
    expect(new Set(TERMINOS.map((t) => t.es)).size).toBe(TERMINOS.length)
    TERMINOS.forEach((t) => ['es', 'fr', 'definicion', 'ejemplo'].forEach((k) => expect(t[k], t.es).toBeTruthy()))
  })
})

describe('vocabulario general y especializado', () => {
  it('tiene 4 dominios (general + 3 especializados) con IDs únicos y campos obligatorios', () => {
    expect(DOMINIOS_VOCABULARIO).toHaveLength(4)
    expect(DOMINIOS_VOCABULARIO[0].categorias).toHaveLength(18)
    expect(new Set(VOCABULARIO_COMPLETO.map((p) => p.id)).size).toBe(VOCABULARIO_COMPLETO.length)
    VOCABULARIO_COMPLETO.forEach((p) => {
      ['id', 'es', 'fr', 'categoria', 'dominio', 'nivel', 'ejemplo', 'ejemploFr'].forEach((k) => {
        expect(p[k], `${p.id}.${k}`).toBeTruthy()
      })
    })
  })

  it('cubre todas las categorías declaradas en cada dominio y sus imágenes existen en disco', () => {
    const dirVoc = path.resolve(process.cwd(), 'public/images/Vocabulario')
    DOMINIOS_VOCABULARIO.forEach((d) => {
      if (d.archivoImagen) {
        expect(fs.existsSync(path.join(dirVoc, d.archivoImagen)), d.archivoImagen).toBe(true)
      }
      d.categorias.forEach((cat) => {
        expect(d.palabras.some((p) => p.categoria === cat), `${d.id}:${cat}`).toBe(true)
      })
    })
    const dirEj = path.resolve(process.cwd(), 'public/images/Ejercicios')
    const ejEnlazadas = new Set()
    TIPOS_EJERCICIO.forEach((t) => {
      if (t.archivoImagen) {
        expect(fs.existsSync(path.join(dirEj, t.archivoImagen)), t.archivoImagen).toBe(true)
        ejEnlazadas.add(t.archivoImagen)
      }
    })
    fs.readdirSync(dirEj).forEach((archivo) => {
      expect(ejEnlazadas.has(archivo), `Imagen sin enlazar en Ejercicios: ${archivo}`).toBe(true)
    })
  })

  it('todas las imágenes de public/images/gramatica y raíz están enlazadas sin archivos huérfanos', () => {
    const dirGram = path.resolve(process.cwd(), 'public/images/gramatica')
    const gramEnlazadas = new Set()
    CATEGORIAS_GRAMATICA.forEach((cat) => {
      expect(cat.archivoImagen, cat.id).toBeTruthy()
      expect(fs.existsSync(path.join(dirGram, cat.archivoImagen)), cat.archivoImagen).toBe(true)
      gramEnlazadas.add(cat.archivoImagen)
    })
    CURSOS_GRAMATICA_COMPLETO.forEach((c) => {
      if (c.archivoImagen) {
        expect(fs.existsSync(path.join(dirGram, c.archivoImagen)), `${c.id}:${c.archivoImagen}`).toBe(true)
        gramEnlazadas.add(c.archivoImagen)
      }
    })
    fs.readdirSync(dirGram).forEach((archivo) => {
      expect(gramEnlazadas.has(archivo), `Imagen sin enlazar en gramatica: ${archivo}`).toBe(true)
    })

    const dirRoot = path.resolve(process.cwd(), 'public/images')
    const rootEnlazadas = new Set([
      IMAGEN_GLOBAL.archivo,
      'resumen-nueve-clases.png',
      ...Object.values(IMAGENES_COMPETENCIAS).map((x) => x.archivo),
      ...Object.values(IMAGENES_CLASES).map((x) => decodeURIComponent(x.src.split('/').pop())),
    ])
    fs.readdirSync(dirRoot, { withFileTypes: true })
      .filter((d) => d.isFile())
      .forEach((d) => {
        expect(fs.existsSync(path.join(dirRoot, d.name)), d.name).toBe(true)
        expect(rootEnlazadas.has(d.name), `Imagen raíz sin enlazar: ${d.name}`).toBe(true)
      })
  })
})

describe('leer y escuchar', () => {
  it('los textos de lectura cubren A1-C1 y tienen preguntas válidas', () => {
    expect(TEXTOS_LECTURA.length).toBeGreaterThanOrEqual(10)
    TEXTOS_LECTURA.forEach((t) => {
      expect(t.parrafos.length).toBeGreaterThan(0)
      expect(t.vocabulario.length).toBeGreaterThan(0)
      t.preguntas.forEach((q) => expect(q.correcta).toBeLessThan(q.opciones.length))
    })
  })

  it('los diálogos de escuchar cubren A1-C1 y tienen intervenciones con género y preguntas válidas', () => {
    expect(AUDIOS_ESCUCHAR.length).toBeGreaterThanOrEqual(8)
    AUDIOS_ESCUCHAR.forEach((a) => {
      expect(a.dialogo.length).toBeGreaterThan(0)
      const generos = new Set(a.dialogo.map((l) => l.genero))
      expect(['F', 'M'].some((g) => generos.has(g))).toBe(true)
      expect(generos.size, a.id).toBe(2)
      a.preguntas.forEach((q) => expect(q.correcta).toBeLessThan(q.opciones.length))
    })
  })

  it('seleccionarVocesDialogo asigna dos voces es-ES distintas (femenina y masculina) con respaldo compatible', () => {
    const elviraEs = { name: 'Microsoft Elvira Online (Natural) - Spanish (Spain)', lang: 'es-ES' }
    const alvaroEs = { name: 'Microsoft Álvaro Online (Natural) - Espagnol (Espagne)', lang: 'es-ES' }
    const jorgeMx = { name: 'Microsoft Jorge Online (Natural) - Spanish (Mexico)', lang: 'es-MX' }
    const helenaEs = { name: 'Microsoft Helena - Spanish (Spain)', lang: 'es-ES' }
    const googleEs = { name: 'Google español', lang: 'es-ES' }
    const googleUs = { name: 'Google español de Estados Unidos', lang: 'es-US' }

    const parEs = seleccionarVocesDialogo([elviraEs, alvaroEs, jorgeMx])
    expect(parEs.femenina).toBe(elviraEs)
    expect(parEs.masculina).toBe(alvaroEs)
    expect(parEs.tieneVozMasculinaReal).toBe(true)
    expect(parEs.femenina).not.toBe(parEs.masculina)

    // Si no hay voz masculina es-ES, busca otra voz masculina española compatible antes de repetir
    const conRespaldo = seleccionarVocesDialogo([helenaEs, jorgeMx])
    expect(conRespaldo.femenina).toBe(helenaEs)
    expect(conRespaldo.masculina).toBe(jorgeMx)
    expect(conRespaldo.tieneVozMasculinaReal).toBe(true)
    expect(conRespaldo.femenina).not.toBe(conRespaldo.masculina)

    // Si el navegador solo tiene voces femeninas (ej. Google español + es-US), marca tieneVozMasculinaReal=false para diferenciar por timbre
    const soloFemeninas = seleccionarVocesDialogo([googleEs, googleUs])
    expect(soloFemeninas.femenina).toBe(googleEs)
    expect(soloFemeninas.masculina).toBe(googleEs)
    expect(soloFemeninas.tieneVozMasculinaReal).toBe(false)

    expect(detectarGeneroVoz(elviraEs)).toBe('F')
    expect(detectarGeneroVoz(alvaroEs)).toBe('M')
    expect(detectarGeneroVoz({ name: 'es-ES-AlvaroNeural', lang: 'es-ES' })).toBe('M')
    expect(detectarGeneroVoz(googleEs)).toBe('F')
    expect(inferirGeneroHablante('Lucía')).toBe('F')
    expect(inferirGeneroHablante('Tomás')).toBe('M')
  })

  it('todas las imágenes de public/images/LEER y ESCUCHAR están enlazadas sin archivos huérfanos', () => {
    const dirLeer = path.resolve(process.cwd(), 'public/images/LEER')
    const leerEnlazadas = new Set()
    TEXTOS_LECTURA.forEach((t) => {
      expect(t.imagen, t.id).toBeTruthy()
      expect(t.archivoImagen, t.id).toBeTruthy()
      expect(t.altImagen, t.id).toBeTruthy()
      expect(fs.existsSync(path.join(dirLeer, t.archivoImagen)), `${t.id}:${t.archivoImagen}`).toBe(true)
      leerEnlazadas.add(t.archivoImagen)
    })
    fs.readdirSync(dirLeer).forEach((archivo) => {
      expect(leerEnlazadas.has(archivo), `Imagen sin enlazar en LEER: ${archivo}`).toBe(true)
    })

    const dirEscuchar = path.resolve(process.cwd(), 'public/images/ESCUCHAR')
    const escucharEnlazadas = new Set()
    AUDIOS_ESCUCHAR.forEach((a) => {
      expect(a.imagen, a.id).toBeTruthy()
      expect(a.archivoImagen, a.id).toBeTruthy()
      expect(a.altImagen, a.id).toBeTruthy()
      expect(fs.existsSync(path.join(dirEscuchar, a.archivoImagen)), `${a.id}:${a.archivoImagen}`).toBe(true)
      escucharEnlazadas.add(a.archivoImagen)
    })
    fs.readdirSync(dirEscuchar).forEach((archivo) => {
      expect(escucharEnlazadas.has(archivo), `Imagen sin enlazar en ESCUCHAR: ${archivo}`).toBe(true)
    })
  })

  it('la foto de la creadora y sus datos se conservan ocultos mediante MOSTRAR_CREADORA sin archivos huérfanos', () => {
    const dirNosotros = path.resolve(process.cwd(), 'public/images/nosotros')
    expect(MOSTRAR_CREADORA).toBe(false)
    expect(CREADORA.foto).toBeTruthy()
    expect(CREADORA.archivoImagen).toBeTruthy()
    expect(fs.existsSync(path.join(dirNosotros, CREADORA.archivoImagen)), CREADORA.archivoImagen).toBe(true)
    fs.readdirSync(dirNosotros).forEach((archivo) => {
      expect(archivo).toBe(CREADORA.archivoImagen)
    })
    expect(EQUIPO.length).toBeGreaterThan(0)
    expect(REFERENCIAS.length).toBeGreaterThan(0)
  })
})

describe('hablar y escribir', () => {
  it('compararTranscripcion calcula coincidencias ignorando tildes y puntuación', () => {
    const res = compararTranscripcion('¿Cómo estás hoy?', 'como estas hoy')
    expect(res.porcentaje).toBe(100)
    expect(res.faltantes).toHaveLength(0)
  })

  it('los datos de hablar y escribir cubren todas las situaciones clave', () => {
    expect(EJERCICIOS_HABLAR.length).toBeGreaterThanOrEqual(10)
    expect(SIMULACIONES_HABLAR.length).toBeGreaterThanOrEqual(5)
    expect(TRADUCCIONES_ESCRIBIR.length).toBeGreaterThanOrEqual(5)
    expect(TALLERES_REDACCION.length).toBeGreaterThanOrEqual(8)
  })
})

describe('cultura y blog', () => {
  it('cultura cubre los 20 países hispanohablantes con quiz y todas las imágenes de public/images/cultura están enlazadas', () => {
    expect(PAISES_CULTURA).toHaveLength(20)
    const dirCultura = path.resolve(process.cwd(), 'public/images/cultura')
    const enlazadas = new Set()

    PAISES_CULTURA.forEach((p) => {
      expect(p.bandera).toBeTruthy()
      expect(p.capital).toBeTruthy()
      expect(p.idiomaOficial).toBeTruthy()
      expect(p.imagen, `${p.id}.imagen`).toBeTruthy()
      expect(p.gastronomia.length).toBeGreaterThan(0)
      expect(p.destinos.length).toBeGreaterThan(0)
      expect(p.quiz.length).toBeGreaterThan(0)
      p.quiz.forEach((q) => expect(q.correcta).toBeLessThan(q.opciones.length))

        ;['archivoImagen', 'archivoGastronomia', 'archivoTradiciones', 'archivoMusica'].forEach((campo) => {
          if (p[campo]) {
            expect(fs.existsSync(path.join(dirCultura, p[campo])), `${p.id}:${p[campo]}`).toBe(true)
            enlazadas.add(p[campo])
          }
        })
    })

    const archivosDisco = fs.readdirSync(dirCultura)
    archivosDisco.forEach((archivo) => {
      expect(enlazadas.has(archivo), `Imagen sin enlazar: ${archivo}`).toBe(true)
    })
  })

  it('blog estático tiene slugs únicos y contenido Markdown', () => {
    expect(new Set(ARTICULOS_BLOG.map((a) => a.slug)).size).toBe(ARTICULOS_BLOG.length)
    ARTICULOS_BLOG.forEach((a) => {
      expect(a.titulo).toBeTruthy()
      expect(a.contenido).toBeTruthy()
      expect(a.imagen).toBeTruthy()
    })
  })
})
