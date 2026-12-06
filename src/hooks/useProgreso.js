import { useCallback } from 'react'
import { useLocalStorage } from './useLocalStorage.js'
import { STORAGE_KEYS, fechaHoyISO } from '../services/storageService.js'

const ESTADO_INICIAL = {
  lecciones: {},
  ejercicios: {},
  juegos: {},
  nivelActivo: 'A1',
  favoris: { palabras: [], articulos: [], lecciones: [] },
  palabrasAprendidas: [],
  lecturasCompletadas: [],
  audiosCompletados: [],
  hablarCompletados: [],
  escribirCompletados: [],
  culturaQuiz: {},
  ultimosResultados: [],
  ultimaActividad: null,
  racha: { dias: 0, ultimaFecha: null, desafiosCompletados: [] },
}

const agregarUnico = (lista, id) => {
  const arr = lista ?? []
  return arr.includes(id) ? arr : [...arr, id]
}

// Estructura retro-compatible con las versiones anteriores de aprende-espanol:progreso
export function useProgreso() {
  const [progreso, setProgreso] = useLocalStorage(STORAGE_KEYS.PROGRESO, ESTADO_INICIAL)

  const actualizar = (id, cambios) =>
    setProgreso((p) => ({
      ...p,
      lecciones: {
        ...(p.lecciones ?? {}),
        [id]: { terminada: false, mejor: null, ...(p.lecciones ?? {})[id], ...cambios },
      },
    }))

  const estado = (id) => (progreso.lecciones ?? {})[id] ?? { terminada: false, mejor: null }
  const alternarTerminada = (id) => actualizar(id, { terminada: !estado(id).terminada })

  const guardarPuntuacion = (id, aciertos) =>
    setProgreso((p) => {
      const previo = (p.lecciones ?? {})[id] ?? { terminada: false, mejor: null }
      const historial = [
        { titulo: `Quiz lección: ${id}`, aciertos, total: 3, tipo: 'Gramática', fecha: fechaHoyISO() },
        ...(p.ultimosResultados ?? []),
      ].slice(0, 10)
      return {
        ...p,
        lecciones: {
          ...(p.lecciones ?? {}),
          [id]: { ...previo, mejor: Math.max(previo.mejor ?? 0, aciertos) },
        },
        ultimosResultados: historial,
      }
    })

  const ejercicio = (clave) => (progreso.ejercicios ?? {})[clave] ?? null
  const registrarEjercicio = (clave, aciertos, total, tituloVisible = null) =>
    setProgreso((p) => {
      const previo = (p.ejercicios ?? {})[clave]
      const historial = [
        {
          titulo: tituloVisible || `Ejercicio: ${clave.replace(':', ' · ')}`,
          aciertos,
          total,
          tipo: 'Ejercicios',
          fecha: fechaHoyISO(),
        },
        ...(p.ultimosResultados ?? []),
      ].slice(0, 10)
      return {
        ...p,
        ejercicios: {
          ...(p.ejercicios ?? {}),
          [clave]: {
            mejor: Math.max(previo?.mejor ?? 0, aciertos),
            ultimo: aciertos,
            total,
            intentos: (previo?.intentos ?? 0) + 1,
          },
        },
        ultimosResultados: historial,
      }
    })

  const juego = (id) => (progreso.juegos ?? {})[id] ?? null
  const registrarJuego = (id, puntos, estrellas) =>
    setProgreso((p) => {
      const previo = (p.juegos ?? {})[id]
      return {
        ...p,
        juegos: {
          ...(p.juegos ?? {}),
          [id]: {
            mejor: Math.max(previo?.mejor ?? 0, puntos),
            estrellas: Math.max(previo?.estrellas ?? 0, estrellas),
            partidas: (previo?.partidas ?? 0) + 1,
          },
        },
      }
    })

  // Nivel CECRL seleccionado ('A1' | 'A2' | 'B1' | 'B2' | 'C1')
  const nivelActivo = progreso.nivelActivo ?? 'A1'
  const cambiarNivel = useCallback(
    (nivel) => setProgreso((p) => ({ ...p, nivelActivo: nivel })),
    [setProgreso]
  )

  // Favoritos globales (palabras, artículos, lecciones)
  const favoris = progreso.favoris ?? ESTADO_INICIAL.favoris
  const esFavorito = (tipo, id) => (favoris[tipo] ?? []).includes(id)
  const alternarFavorito = (tipo, id) =>
    setProgreso((p) => {
      const actuales = p.favoris?.[tipo] ?? []
      const existe = actuales.includes(id)
      const siguientes = existe ? actuales.filter((x) => x !== id) : [...actuales, id]
      return {
        ...p,
        favoris: {
          ...(p.favoris ?? ESTADO_INICIAL.favoris),
          [tipo]: siguientes,
        },
      }
    })

  // Reprise de la dernière activité + racha de días
  const ultimaActividad = progreso.ultimaActividad ?? null
  const registrarActividad = useCallback(
    (actividad) => {
      const hoy = fechaHoyISO()
      setProgreso((p) => {
        const rachaPrev = p.racha ?? ESTADO_INICIAL.racha
        let nuevosDias = rachaPrev.dias ?? 0
        if (rachaPrev.ultimaFecha !== hoy) {
          const ayer = new Date()
          ayer.setDate(ayer.getDate() - 1)
          const ayerISO = `${ayer.getFullYear()}-${String(ayer.getMonth() + 1).padStart(2, '0')}-${String(ayer.getDate()).padStart(2, '0')}`
          nuevosDias = rachaPrev.ultimaFecha === ayerISO ? nuevosDias + 1 : 1
        }
        return {
          ...p,
          ultimaActividad: { ...actividad, fecha: hoy },
          racha: {
            ...rachaPrev,
            dias: nuevosDias,
            ultimaFecha: hoy,
          },
        }
      })
    },
    [setProgreso]
  )

  const racha = progreso.racha ?? ESTADO_INICIAL.racha
  const desafioCompletadoHoy = (idDesafio) => {
    const hoy = fechaHoyISO()
    return (racha.desafiosCompletados ?? []).includes(`${hoy}:${idDesafio}`)
  }
  const completarDesafioHoy = (idDesafio) => {
    const hoy = fechaHoyISO()
    const clave = `${hoy}:${idDesafio}`
    setProgreso((p) => {
      const rachaPrev = p.racha ?? ESTADO_INICIAL.racha
      const lista = rachaPrev.desafiosCompletados ?? []
      if (lista.includes(clave)) return p
      return {
        ...p,
        racha: {
          ...rachaPrev,
          ultimaFecha: hoy,
          dias: rachaPrev.ultimaFecha === hoy ? rachaPrev.dias || 1 : (rachaPrev.dias || 0) + 1,
          desafiosCompletados: [...lista, clave],
        },
      }
    })
  }

  // Palabras aprendidas (Vocabulario)
  const palabrasAprendidas = progreso.palabrasAprendidas ?? []
  const esPalabraAprendida = (id) => palabrasAprendidas.includes(id)
  const alternarPalabraAprendida = (id) =>
    setProgreso((p) => {
      const actuales = p.palabrasAprendidas ?? []
      const existe = actuales.includes(id)
      return {
        ...p,
        palabrasAprendidas: existe ? actuales.filter((x) => x !== id) : [...actuales, id],
      }
    })

  // Progreso por competencia (Leer, Escuchar, Hablar, Escribir, Cultura)
  const lecturasCompletadas = progreso.lecturasCompletadas ?? []
  const marcarLectura = useCallback(
    (id) => setProgreso((p) => ({ ...p, lecturasCompletadas: agregarUnico(p.lecturasCompletadas, id) })),
    [setProgreso]
  )

  const audiosCompletados = progreso.audiosCompletados ?? []
  const marcarEscucha = useCallback(
    (id) => setProgreso((p) => ({ ...p, audiosCompletados: agregarUnico(p.audiosCompletados, id) })),
    [setProgreso]
  )

  const hablarCompletados = progreso.hablarCompletados ?? []
  const marcarHablar = useCallback(
    (id) => setProgreso((p) => ({ ...p, hablarCompletados: agregarUnico(p.hablarCompletados, id) })),
    [setProgreso]
  )

  const escribirCompletados = progreso.escribirCompletados ?? []
  const marcarEscribir = useCallback(
    (id) => setProgreso((p) => ({ ...p, escribirCompletados: agregarUnico(p.escribirCompletados, id) })),
    [setProgreso]
  )

  const culturaQuiz = progreso.culturaQuiz ?? {}
  const registrarQuizCultura = useCallback(
    (paisId, aciertos, total, nombrePais) =>
      setProgreso((p) => {
        const prev = (p.culturaQuiz ?? {})[paisId]
        const historial = [
          { titulo: `Cultura: ${nombrePais || paisId}`, aciertos, total, tipo: 'Cultura', fecha: fechaHoyISO() },
          ...(p.ultimosResultados ?? []),
        ].slice(0, 10)
        return {
          ...p,
          culturaQuiz: {
            ...(p.culturaQuiz ?? {}),
            [paisId]: { mejor: Math.max(prev?.mejor ?? 0, aciertos), total },
          },
          ultimosResultados: historial,
        }
      }),
    [setProgreso]
  )

  const ultimosResultados = progreso.ultimosResultados ?? []

  const reiniciar = () => setProgreso(ESTADO_INICIAL)

  return {
    reiniciar,
    juego,
    registrarJuego,
    ejercicio,
    registrarEjercicio,
    estado,
    alternarTerminada,
    guardarPuntuacion,
    nivelActivo,
    cambiarNivel,
    favoris,
    esFavorito,
    alternarFavorito,
    palabrasAprendidas,
    esPalabraAprendida,
    alternarPalabraAprendida,
    lecturasCompletadas,
    marcarLectura,
    audiosCompletados,
    marcarEscucha,
    hablarCompletados,
    marcarHablar,
    escribirCompletados,
    marcarEscribir,
    culturaQuiz,
    registrarQuizCultura,
    ultimosResultados,
    ultimaActividad,
    registrarActividad,
    racha,
    desafioCompletadoHoy,
    completarDesafioHoy,
  }
}
