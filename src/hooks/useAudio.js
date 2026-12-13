import { useState, useEffect, useCallback, useRef } from 'react'

const STORAGE_KEY = 'aprende-espanol:audio-velocidad'
export const VELOCIDADES = [
  { valor: 0.75, label: 'Lento (0.75×)' },
  { valor: 0.9, label: 'Normal (0.9×)' },
  { valor: 1.0, label: 'Natural (1.0×)' },
]

const sinTildes = (texto = '') =>
  String(texto)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()

const REGEX_FEMENINA =
  /\b(elvira|helena|laura|irene|monica|marisol|lucia|carmen|sofia|elena|paula|conchita|esperanza|paloma|vega|triana|abril|estrella|ines|beatriz|patricia|raquel|rosa|valeria|camila|salome|sabina|penelope|maria|dalia|catalina|paola|andrea|soledad|isabela|paulina|angelica|francisca|lia|vera|karla|lorena|valentina|tania|karina|ramona|belkys|yolanda|margarita|female|woman|mujer|femenin[oa]?|femme)(?:neural|online|desktop)?\b/i

const REGEX_MASCULINA =
  /\b(alvaro|pablo|jorge|enrique|dario|elias|saul|arnau|teo|nil|raul|diego|carlos|juan|mateo|tomas|luis|javier|antonio|manuel|sergio|miguel|pedro|fernando|alejandro|andres|gonzalo|rodrigo|ricardo|alonso|sebastian|federico|emilio|marcelo|cecilio|gerardo|liberto|luciano|pelayo|yago|lorenzo|alex|roberto|mario|victor|male|man|hombre|masculin[oa]?|homme)(?:neural|online|desktop)?\b/i

const REGEX_HABLANTE_FEM =
  /\b(lucia|ana|valeria|camila|sofia|elena|maria|laura|carmen|paula|viajera|directora|recepcionista|camarera|profesora|doctora|amiga|cliente)\b/i

const REGEX_HABLANTE_MASC =
  /\b(tomas|luis|martin|javier|diego|carlos|pedro|juan|pablo|mateo|camarero|huesped|agente|periodista|vecino|moderador|interlocutor|director|profesor|doctor|amigo)\b/i

export const normalizarLang = (lang = '') => String(lang).toLowerCase().replace('_', '-')

export const esVozEsES = (voz) => {
  if (!voz) return false
  const lang = normalizarLang(voz.lang)
  const nombre = sinTildes(voz.name)
  return (
    lang === 'es-es' ||
    nombre.includes('spain') ||
    nombre.includes('espana') ||
    nombre.includes('espagne') ||
    nombre.includes('castellano')
  )
}

export const esVozEspanola = (voz) => normalizarLang(voz?.lang).startsWith('es')

export function detectarGeneroVoz(voz) {
  if (!voz) return null
  if (typeof voz.gender === 'string') {
    const g = voz.gender.toLowerCase()
    if (g === 'female' || g === 'f') return 'F'
    if (g === 'male' || g === 'm') return 'M'
  }
  const texto = sinTildes(`${voz.name || ''} ${voz.voiceURI || ''}`)
  if (REGEX_MASCULINA.test(texto)) return 'M'
  if (REGEX_FEMENINA.test(texto)) return 'F'
  if (/\bgoogle\s+espanol\b/i.test(texto) || /\bgoogle\s+espagnol\b/i.test(texto)) return 'F'
  return null
}

export function inferirGeneroHablante(hablante = '', generoExplicito = null) {
  if (generoExplicito === 'F' || generoExplicito === 'M') return generoExplicito
  const texto = sinTildes(hablante).trim()
  if (REGEX_HABLANTE_FEM.test(texto)) return 'F'
  if (REGEX_HABLANTE_MASC.test(texto)) return 'M'
  return null
}

function puntuarNaturalidad(voz) {
  const n = sinTildes(`${voz?.name || ''} ${voz?.voiceURI || ''}`)
  let score = 0
  if (esVozEsES(voz)) score += 100
  if (n.includes('natural') || n.includes('online')) score += 20
  if (n.includes('google') || n.includes('microsoft')) score += 5
  return score
}

export function seleccionarVocesDialogo(voces = []) {
  const listaEs = [...(voces || [])]
    .filter(esVozEspanola)
    .sort((a, b) => puntuarNaturalidad(b) - puntuarNaturalidad(a))

  if (listaEs.length === 0) {
    return { femenina: null, masculina: null, tieneVozMasculinaReal: false, vocesEs: [] }
  }

  const esES = listaEs.filter(esVozEsES)

  // 1. Voix féminine espagnole d'Espagne (es-ES), sinon autre voix féminine espagnole
  const femenina =
    esES.find((v) => detectarGeneroVoz(v) === 'F') ||
    esES.find((v) => detectarGeneroVoz(v) !== 'M') ||
    listaEs.find((v) => detectarGeneroVoz(v) === 'F') ||
    listaEs.find((v) => detectarGeneroVoz(v) !== 'M') ||
    esES[0] ||
    listaEs[0] ||
    null

  // 2. Voix masculine espagnole : priorité es-ES masculine -> autre es-* masculine -> voix neutre distincte -> repli es-ES avec pitch grave
  const masculinaRealEsES = esES.find((v) => v !== femenina && detectarGeneroVoz(v) === 'M')
  const masculinaRealOtroEs = listaEs.find((v) => v !== femenina && detectarGeneroVoz(v) === 'M')
  const neutraDistintaEsES = esES.find((v) => v !== femenina && detectarGeneroVoz(v) === null)
  const neutraDistintaEs = listaEs.find((v) => v !== femenina && detectarGeneroVoz(v) === null)

  const masculinaExplicita = masculinaRealEsES || masculinaRealOtroEs || neutraDistintaEsES || neutraDistintaEs
  const tieneVozMasculinaReal = Boolean(masculinaRealEsES || masculinaRealOtroEs)
  const masculina = masculinaExplicita || esES.find((v) => v !== femenina) || femenina

  return { femenina, masculina, tieneVozMasculinaReal, vocesEs: listaEs }
}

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
  const [indiceDialogoActivo, setIndiceDialogoActivo] = useState(-1)
  const [pausado, setPausado] = useState(false)
  const [vozEspañola, setVozEspañola] = useState(null)
  const [vocesEs, setVocesEs] = useState([])
  const [vocesDialogo, setVocesDialogo] = useState({ femenina: null, masculina: null, tieneVozMasculinaReal: false })
  const [soportaAudio, setSoportaAudio] = useState(true)

  const utteranceRef = useRef(null)
  const sesionRef = useRef(0)
  const dialogoTimerRef = useRef(null)
  const velocidadRef = useRef(velocidad)

  useEffect(() => {
    velocidadRef.current = velocidad
  }, [velocidad])

  const limpiarTemporizador = useCallback(() => {
    if (dialogoTimerRef.current) {
      clearTimeout(dialogoTimerRef.current)
      dialogoTimerRef.current = null
    }
  }, [])

  useEffect(() => {
    const synth = typeof window !== 'undefined' ? window.speechSynthesis : null
    if (!synth) {
      setSoportaAudio(false)
      return
    }

    setSoportaAudio(true)

    const seleccionarVoz = () => {
      try {
        const voces = synth.getVoices?.()
        if (!voces || voces.length === 0) return

        const { femenina, masculina, tieneVozMasculinaReal, vocesEs: listaEs } = seleccionarVocesDialogo(voces)
        setVocesEs(listaEs)
        setVocesDialogo({ femenina, masculina, tieneVozMasculinaReal })
        setVozEspañola(femenina || listaEs[0] || null)
      } catch {
        // Mode silencieux si l'API est restreinte
      }
    }

    seleccionarVoz()
    if (synth.addEventListener) {
      synth.addEventListener('voiceschanged', seleccionarVoz)
    } else if (synth.onvoiceschanged !== undefined) {
      synth.onvoiceschanged = seleccionarVoz
    }

    return () => {
      sesionRef.current += 1
      limpiarTemporizador()
      if (synth.removeEventListener) {
        synth.removeEventListener('voiceschanged', seleccionarVoz)
      }
      synth.cancel?.()
    }
  }, [limpiarTemporizador])

  const cambiarVelocidad = useCallback((nuevaVelocidad) => {
    setVelocidadState(nuevaVelocidad)
    velocidadRef.current = nuevaVelocidad
    try {
      localStorage.setItem(STORAGE_KEY, String(nuevaVelocidad))
    } catch {
      // Ignorer si localStorage est inaccessible
    }
  }, [])

  const cancelarSintesis = useCallback(() => {
    sesionRef.current += 1
    limpiarTemporizador()
    const synth = typeof window !== 'undefined' ? window.speechSynthesis : null
    const estabaActiva = Boolean(synth && (synth.speaking || synth.pending))
    if (synth) {
      synth.cancel?.()
    }
    return estabaActiva
  }, [limpiarTemporizador])

  const hablarSeguro = useCallback((utterance, miSesion, esperarDespuesDeCancel = false) => {
    const synth = typeof window !== 'undefined' ? window.speechSynthesis : null
    if (!synth) return
    const ejecutar = () => {
      if (miSesion !== sesionRef.current) return
      utteranceRef.current = utterance
      synth.speak(utterance)
    }
    if (esperarDespuesDeCancel) {
      dialogoTimerRef.current = setTimeout(ejecutar, 40)
    } else {
      ejecutar()
    }
  }, [])

  const detener = useCallback(() => {
    cancelarSintesis()
    setTextoActivo(null)
    setIndiceDialogoActivo(-1)
    setPausado(false)
  }, [cancelarSintesis])

  const pausar = useCallback(() => {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      if (window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
        window.speechSynthesis.pause?.()
        setPausado(true)
      }
    }
  }, [])

  const reanudar = useCallback(() => {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume?.()
        setPausado(false)
      }
    }
  }, [])

  const elegirVozYConfig = useCallback(
    (lang = 'es-ES', genero = null) => {
      let infoVoces = vocesDialogo
      let listaActual = vocesEs
      if (!infoVoces.femenina && typeof window !== 'undefined' && window.speechSynthesis?.getVoices) {
        const dinamicas = seleccionarVocesDialogo(window.speechSynthesis.getVoices())
        if (dinamicas.femenina || dinamicas.masculina) {
          infoVoces = dinamicas
          listaActual = dinamicas.vocesEs
        }
      }

      const fem = infoVoces.femenina
      const masc = infoVoces.masculina
      const hayDosVocesReales = Boolean(
        fem && masc && fem !== masc && (infoVoces.tieneVozMasculinaReal || detectarGeneroVoz(masc) !== 'F')
      )

      if (genero === 'M') {
        return {
          voz: masc || fem || vozEspañola,
          langFinal: masc?.lang || 'es-ES',
          pitch: hayDosVocesReales ? 1 : 0.72,
        }
      }
      if (genero === 'F') {
        return {
          voz: fem || vozEspañola,
          langFinal: fem?.lang || 'es-ES',
          pitch: hayDosVocesReales ? 1 : 1.06,
        }
      }

      const vozRegional = listaActual.find(
        (v) => normalizarLang(v.lang) === normalizarLang(lang)
      )
      return {
        voz: vozRegional || fem || vozEspañola,
        langFinal: lang,
        pitch: 1,
      }
    },
    [vocesDialogo, vocesEs, vozEspañola]
  )

  const pronunciar = useCallback(
    (texto, lang = 'es-ES', opciones = {}) => {
      if (typeof window === 'undefined' || !window.speechSynthesis || !texto) return

      const textoLimpio = String(texto).trim()
      if (!textoLimpio) return

      const estabaActiva = cancelarSintesis()
      const miSesion = sesionRef.current
      setIndiceDialogoActivo(-1)

      try {
        const u = new SpeechSynthesisUtterance(textoLimpio)
        const { voz, langFinal, pitch } = elegirVozYConfig(lang, opciones?.genero || null)
        u.lang = langFinal
        u.rate = velocidadRef.current
        u.pitch = pitch
        if (voz) u.voice = voz

        u.onstart = () => {
          if (miSesion !== sesionRef.current) return
          setTextoActivo(texto)
          setPausado(false)
        }

        u.onend = () => {
          if (miSesion !== sesionRef.current) return
          setTextoActivo((actual) => (actual === texto ? null : actual))
          setPausado(false)
        }

        u.onerror = () => {
          if (miSesion !== sesionRef.current) return
          setTextoActivo(null)
          setPausado(false)
        }

        hablarSeguro(u, miSesion, estabaActiva)
      } catch {
        setTextoActivo(null)
      }
    },
    [cancelarSintesis, elegirVozYConfig, hablarSeguro]
  )

  const pronunciarDialogo = useCallback(
    (lineas = [], claveDialogo = 'dialogo') => {
      if (typeof window === 'undefined' || !window.speechSynthesis) return
      if (!Array.isArray(lineas) || lineas.length === 0) return

      const estabaActiva = cancelarSintesis()
      const miSesion = sesionRef.current

      // Asignación coherente por hablante (F / M) y alternancia si no hay marca previa
      const generosPorHablante = new Map()
      let ultimoGenero = 'M'
      const turnos = lineas
        .map((l) => {
          const texto = String(l.es || l.texto || '').trim()
          if (!texto) return null
          const nombre = String(l.hablante || '').trim()
          let genero = generosPorHablante.get(nombre) || inferirGeneroHablante(nombre, l.genero)
          if (!genero) {
            genero = ultimoGenero === 'F' ? 'M' : 'F'
          }
          if (nombre) generosPorHablante.set(nombre, genero)
          ultimoGenero = genero
          return { texto, hablante: nombre, genero }
        })
        .filter(Boolean)

      if (turnos.length === 0) return

      setTextoActivo(claveDialogo)
      setPausado(false)

      const reproducirTurno = (idx) => {
        if (miSesion !== sesionRef.current) return
        if (idx >= turnos.length) {
          setTextoActivo(null)
          setIndiceDialogoActivo(-1)
          setPausado(false)
          return
        }

        const turno = turnos[idx]
        try {
          const u = new SpeechSynthesisUtterance(turno.texto)
          const { voz, langFinal, pitch } = elegirVozYConfig('es-ES', turno.genero)
          u.lang = langFinal
          u.rate = velocidadRef.current
          u.pitch = pitch
          if (voz) u.voice = voz

          u.onstart = () => {
            if (miSesion !== sesionRef.current) return
            setTextoActivo(claveDialogo)
            setIndiceDialogoActivo(idx)
            setPausado(false)
          }

          u.onend = () => {
            if (miSesion !== sesionRef.current) return
            if (idx + 1 < turnos.length) {
              dialogoTimerRef.current = setTimeout(() => {
                reproducirTurno(idx + 1)
              }, 120)
            } else {
              setTextoActivo(null)
              setIndiceDialogoActivo(-1)
              setPausado(false)
            }
          }

          u.onerror = () => {
            if (miSesion !== sesionRef.current) return
            setTextoActivo(null)
            setIndiceDialogoActivo(-1)
            setPausado(false)
          }

          hablarSeguro(u, miSesion, idx === 0 && estabaActiva)
        } catch {
          setTextoActivo(null)
          setIndiceDialogoActivo(-1)
          setPausado(false)
        }
      }

      reproducirTurno(0)
    },
    [cancelarSintesis, elegirVozYConfig, hablarSeguro]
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
    pronunciarDialogo,
    detener,
    pausar,
    reanudar,
    pausado,
    estaReproduciendo,
    textoActivo,
    indiceDialogoActivo,
    velocidad,
    cambiarVelocidad,
    VELOCIDADES,
    soportaAudio,
    vozEspañola,
    vocesDialogo,
  }
}
