import { useState, useEffect, useCallback, useRef } from 'react'

const STORAGE_KEY = 'aprende-espanol:audio-velocidad'
export const VELOCIDADES = [
  { valor: 0.75, label: 'Lento (0.75×)' },
  { valor: 0.9, label: 'Normal (0.9×)' },
  { valor: 1.0, label: 'Natural (1.0×)' },
]

export function useAudio() {
  const [velocidad, setVelocidadState] = useState(() => {
    try {
      const guardada = localStorage.getItem(STORAGE_KEY)
      return guardada ? parseFloat(guardada) : 0.9
    } catch {
      return 0.9
    }
  })

  const [textoActivo, setTextoActivo] = useState(null)
  const [pausado, setPausado] = useState(false)
  const [vozEspañola, setVozEspañola] = useState(null)
  const [soportaAudio, setSoportaAudio] = useState(true)
  const utteranceRef = useRef(null)

  // Vérifier la présence de SpeechSynthesis et sélectionner la voix es-ES
  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setSoportaAudio(false)
      return
    }

    setSoportaAudio(true)

    const seleccionarVoz = () => {
      try {
        const voces = window.speechSynthesis.getVoices()
        if (!voces || voces.length === 0) return

        // 1. Priorité absolue : voix es-ES (Espagne métropolitaine)
        const esES = voces.find(
          (v) => v.lang === 'es-ES' || v.lang === 'es_ES' || (v.lang.startsWith('es') && v.name.includes('Spain'))
        )
        // 2. Variante espagnole (Mexique, Colombie, Argentine, etc.)
        const cualquierEs = voces.find((v) => v.lang && v.lang.toLowerCase().startsWith('es'))
        
        setVozEspañola(esES || cualquierEs || null)
      } catch {
        // Mode silencieux si l'API est restreinte
      }
    }

    seleccionarVoz()
    if (window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = seleccionarVoz
    }

    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel()
      }
    }
  }, [])

  const cambiarVelocidad = useCallback((nuevaVelocidad) => {
    setVelocidadState(nuevaVelocidad)
    try {
      localStorage.setItem(STORAGE_KEY, String(nuevaVelocidad))
    } catch {
      // Ignorer si localStorage est inaccessible
    }
  }, [])

  const detener = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel()
    }
    setTextoActivo(null)
    setPausado(false)
  }, [])

  const pausar = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      if (window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
        window.speechSynthesis.pause()
        setPausado(true)
      }
    }
  }, [])

  const reanudar = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume()
        setPausado(false)
      }
    }
  }, [])

  const pronunciar = useCallback(
    (texto) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window) || !texto) return

      // Garder les caractères accentués espagnols essentiels (á, é, í, ó, ú, ñ, ü)
      const textoLimpio = String(texto).trim()
      if (!textoLimpio) return

      detener()

      try {
        const u = new SpeechSynthesisUtterance(textoLimpio)
        u.lang = 'es-ES'
        u.rate = velocidad
        if (vozEspañola) {
          u.voice = vozEspañola
        }

        u.onstart = () => {
          setTextoActivo(texto)
          setPausado(false)
        }

        u.onend = () => {
          setTextoActivo((actual) => (actual === texto ? null : actual))
          setPausado(false)
        }

        u.onerror = () => {
          setTextoActivo(null)
          setPausado(false)
        }

        utteranceRef.current = u
        window.speechSynthesis.speak(u)
      } catch (err) {
        setTextoActivo(null)
      }
    },
    [velocidad, vozEspañola, detener]
  )

  const estaReproduciendo = useCallback(
    (texto) => {
      if (!textoActivo) return false
      return texto ? textoActivo === texto : true
    },
    [textoActivo]
  )

  return {
    pronunciar,
    detener,
    pausar,
    reanudar,
    pausado,
    estaReproduciendo,
    textoActivo,
    velocidad,
    cambiarVelocidad,
    VELOCIDADES,
    soportaAudio,
    vozEspañola,
  }
}
