import { useLocalStorage } from './useLocalStorage.js'

// Estructura: { lecciones: { [id]: { terminada, mejor } }, juegos: { [id]: { mejor, estrellas, partidas } }, ejercicios: { 'tipo:nivel': { mejor, ultimo, total, intentos } } }
export function useProgreso() {
  const [progreso, setProgreso] = useLocalStorage('aprende-espanol:progreso', { lecciones: {} })

  const actualizar = (id, cambios) =>
    setProgreso((p) => ({
      ...p,
      lecciones: { ...p.lecciones, [id]: { terminada: false, mejor: null, ...p.lecciones[id], ...cambios } },
    }))

  const estado = (id) => progreso.lecciones[id] ?? { terminada: false, mejor: null }
  const alternarTerminada = (id) => actualizar(id, { terminada: !estado(id).terminada })
  const guardarPuntuacion = (id, aciertos) => actualizar(id, { mejor: Math.max(estado(id).mejor ?? 0, aciertos) })

  const ejercicio = (clave) => (progreso.ejercicios ?? {})[clave] ?? null
  const registrarEjercicio = (clave, aciertos, total) =>
    setProgreso((p) => {
      const previo = (p.ejercicios ?? {})[clave]
      return {
        ...p,
        ejercicios: {
          ...(p.ejercicios ?? {}),
          [clave]: { mejor: Math.max(previo?.mejor ?? 0, aciertos), ultimo: aciertos, total, intentos: (previo?.intentos ?? 0) + 1 },
        },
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
          [id]: { mejor: Math.max(previo?.mejor ?? 0, puntos), estrellas: Math.max(previo?.estrellas ?? 0, estrellas), partidas: (previo?.partidas ?? 0) + 1 },
        },
      }
    })

  const reiniciar = () => setProgreso({ lecciones: {} })

  return { reiniciar, juego, registrarJuego, ejercicio, registrarEjercicio, estado, alternarTerminada, guardarPuntuacion }
}
