import { useState, useRef, useEffect } from 'react'
import {
  Mic,
  MicOff,
  AlertCircle,
  Info,
  RotateCcw,
  CheckCircle2,
  Volume2,
  MessageSquare,
  Play,
  Pause,
  Square,
} from 'lucide-react'
import {
  EJERCICIOS_HABLAR,
  SIMULACIONES_HABLAR,
  CATEGORIAS_HABLAR,
} from '../data/hablar.js'
import {
  obtenerSpeechRecognition,
  soportaReconocimientoVoz,
  mensajeErrorVoz,
  compararTranscripcion,
} from '../services/speechRecognitionService.js'
import { useAudio } from '../hooks/useAudio.js'
import { useProgreso } from '../hooks/useProgreso.js'
import AudioButton from '../components/AudioButton.jsx'

export default function Hablar() {
  const [pestana, setPestana] = useState('practica') // 'practica' | 'simulaciones'
  const [catFiltro, setCatFiltro] = useState('todas')
  const [indice, setIndice] = useState(0)
  const [simIndice, setSimIndice] = useState(0)

  // Dictée vocale (optionnelle selon navigateur)
  const [escuchando, setEscuchando] = useState(false)
  const [transcripcion, setTranscripcion] = useState('')
  const [resultado, setResultado] = useState(null)
  const [errorVoz, setErrorVoz] = useState(null)

  // Enregistrement audio réel via MediaRecorder pour s'écouter
  const [grabandoAudio, setGrabandoAudio] = useState(false)
  const [audioGrabadoUrl, setAudioGrabadoUrl] = useState(null)
  const [errorGrabacion, setErrorGrabacion] = useState(null)

  const [autoevaluado, setAutoevaluado] = useState(false)

  const recognitionRef = useRef(null)
  const mediaRecorderRef = useRef(null)
  const chunksRef = useRef([])
  const soportaVoz = soportaReconocimientoVoz()
  const soportaGrabacion =
    typeof navigator !== 'undefined' &&
    Boolean(navigator.mediaDevices?.getUserMedia) &&
    typeof MediaRecorder !== 'undefined'

  const {
    pronunciar,
    pronunciarDialogo,
    detener,
    pausar,
    reanudar,
    pausado,
    estaReproduciendo,
    velocidad,
    cambiarVelocidad,
    VELOCIDADES,
  } = useAudio()
  const { hablarCompletados, marcarHablar, registrarActividad } = useProgreso()

  useEffect(() => {
    registrarActividad({
      ruta: '/hablar',
      titulo: 'Expresión oral y pronunciación',
      subtitulo: 'Diálogos, repetición y grabación de voz',
    })
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort()
        } catch {
          // ignorar
        }
      }
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
        try {
          mediaRecorderRef.current.stop()
        } catch {
          // ignorar
        }
      }
    }
  }, [registrarActividad])

  useEffect(() => {
    return () => {
      if (audioGrabadoUrl) URL.revokeObjectURL(audioGrabadoUrl)
    }
  }, [audioGrabadoUrl])

  const lista = catFiltro === 'todas'
    ? EJERCICIOS_HABLAR
    : EJERCICIOS_HABLAR.filter((e) => e.categoria === catFiltro)

  const actual = lista[indice] || lista[0]
  const simActual = SIMULACIONES_HABLAR[simIndice] || SIMULACIONES_HABLAR[0]

  const itemId = pestana === 'practica' ? actual.id : simActual.id
  const fraseObjetivo = pestana === 'practica' ? actual.frase : simActual.respuestaSugerida
  const completadoActual = hablarCompletados.includes(itemId)

  const reiniciarEstadoVoz = () => {
    setTranscripcion('')
    setResultado(null)
    setErrorVoz(null)
    setErrorGrabacion(null)
    if (audioGrabadoUrl) {
      URL.revokeObjectURL(audioGrabadoUrl)
      setAudioGrabadoUrl(null)
    }
    setAutoevaluado(false)
  }

  const iniciarGrabacionAudio = async () => {
    if (!soportaGrabacion) {
      setErrorGrabacion('Tu navegador no admite la grabación de audio local mediante MediaRecorder.')
      return
    }
    detener()
    setErrorGrabacion(null)
    if (audioGrabadoUrl) {
      URL.revokeObjectURL(audioGrabadoUrl)
      setAudioGrabadoUrl(null)
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const recorder = new MediaRecorder(stream)
      chunksRef.current = []

      recorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) chunksRef.current.push(ev.data)
      }

      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' })
        const url = URL.createObjectURL(blob)
        setAudioGrabadoUrl(url)
        stream.getTracks().forEach((t) => t.stop())
        setGrabandoAudio(false)
        marcarHablar(itemId)
      }

      mediaRecorderRef.current = recorder
      recorder.start()
      setGrabandoAudio(true)
    } catch {
      setGrabandoAudio(false)
      setErrorGrabacion('No se pudo acceder al micrófono. Revisa los permisos del navegador.')
    }
  }

  const detenerGrabacionAudio = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop()
    }
  }

  const iniciarDictado = () => {
    const SpeechRecognition = obtenerSpeechRecognition()
    if (!SpeechRecognition) {
      setErrorVoz('Tu navegador no admite SpeechRecognition. Puedes grabarte y escucharte con el botón «Grabar mi voz».')
      return
    }

    detener()
    setTranscripcion('')
    setResultado(null)
    setErrorVoz(null)

    try {
      const rec = new SpeechRecognition()
      rec.lang = 'es-ES'
      rec.interimResults = false
      rec.maxAlternatives = 1

      rec.onstart = () => setEscuchando(true)
      rec.onresult = (event) => {
        const texto = event.results?.[0]?.[0]?.transcript || ''
        setTranscripcion(texto)
        setResultado(compararTranscripcion(fraseObjetivo, texto))
        marcarHablar(itemId)
      }
      rec.onerror = (event) => {
        setErrorVoz(mensajeErrorVoz(event.error))
        setEscuchando(false)
      }
      rec.onend = () => setEscuchando(false)

      recognitionRef.current = rec
      rec.start()
    } catch {
      setEscuchando(false)
      setErrorVoz('No se pudo iniciar el reconocimiento de voz. Verifica los permisos del navegador.')
    }
  }

  const detenerDictado = () => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop()
      } catch {
        // ignorar
      }
    }
    setEscuchando(false)
  }

  const marcarCompletado = () => {
    setAutoevaluado(true)
    marcarHablar(itemId)
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <div className="flex flex-col gap-4 border-b border-charbon/10 pb-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-crema px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-terracotta ring-1 ring-charbon/10">
            <Mic size={14} aria-hidden="true" />
            <span>Expresión oral & Pronunciación</span>
          </div>
          <h1 className="mt-3 font-display text-4xl font-extrabold text-charbon sm:text-5xl">
            Hablar en español
          </h1>
          <p className="mt-2 max-w-xl text-base text-charbon/75">
            Practica situaciones cotidianas y profesionales: escucha el modelo, repite en voz alta, graba tu voz para autoevaluarte y entrena con diálogos de dos interlocutores.
          </p>
        </div>

        <div className="flex items-center gap-3 self-start">
          <div className="rounded-2xl border border-charbon/10 bg-white px-4 py-2 text-xs shadow-sm">
            <span className="block font-bold uppercase tracking-wider text-charbon/60">Practicados</span>
            <span className="font-display text-lg font-extrabold text-oliva">
              {hablarCompletados.length} / {EJERCICIOS_HABLAR.length + SIMULACIONES_HABLAR.length}
            </span>
          </div>
          <div className="rounded-2xl border border-charbon/10 bg-white p-2 shadow-sm">
            <AudioButton
              texto={fraseObjetivo}
              pronunciar={pronunciar}
              detener={detener}
              estaReproduciendo={estaReproduciendo}
              velocidad={velocidad}
              cambiarVelocidad={cambiarVelocidad}
              VELOCIDADES={VELOCIDADES}
              mostrarSelector
              label="Modelo"
            />
          </div>
        </div>
      </div>

      {/* Aviso transparente sobre permiso de micrófono y límites técnicos */}
      <div className="mt-6 flex items-start gap-3 rounded-2xl border border-charbon/10 bg-white p-4 text-xs leading-relaxed text-charbon/80 shadow-sm">
        <Info size={18} className="mt-0.5 shrink-0 text-terracotta" aria-hidden="true" />
        <div>
          <p>
            <strong className="text-charbon">Privacidad y micrófono:</strong> Tu micrófono solo se activa cuando pulsas explícitamente «Grabar mi voz» o «Transcribir (SpeechRecognition)». La grabación se procesa localmente en tu navegador para que puedas escucharte y compararte con el modelo, sin enviar audios a ningún servidor y sin realizar evaluación fonética automática.
          </p>
        </div>
      </div>

      {/* Onglets */}
      <div className="mt-6 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => {
            setPestana('practica')
            reiniciarEstadoVoz()
          }}
          className={`rounded-xl px-4 py-2 text-sm font-bold transition-all ${
            pestana === 'practica' ? 'bg-rojo text-white shadow-calida' : 'bg-white border border-charbon/15 text-charbon'
          }`}
        >
          Repetición y expresiones ({EJERCICIOS_HABLAR.length})
        </button>
        <button
          type="button"
          onClick={() => {
            setPestana('simulaciones')
            reiniciarEstadoVoz()
          }}
          className={`rounded-xl px-4 py-2 text-sm font-bold transition-all ${
            pestana === 'simulaciones' ? 'bg-rojo text-white shadow-calida' : 'bg-white border border-charbon/15 text-charbon'
          }`}
        >
          Diálogos y simulaciones ({SIMULACIONES_HABLAR.length})
        </button>
      </div>

      {pestana === 'practica' ? (
        <div className="mt-6 space-y-6">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setCatFiltro('todas')
                setIndice(0)
                reiniciarEstadoVoz()
              }}
              className={`rounded-lg px-3 py-1 text-xs font-bold ${
                catFiltro === 'todas' ? 'bg-charbon text-white' : 'bg-crema text-charbon'
              }`}
            >
              Todas
            </button>
            {CATEGORIAS_HABLAR.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => {
                  setCatFiltro(c)
                  setIndice(0)
                  reiniciarEstadoVoz()
                }}
                className={`rounded-lg px-3 py-1 text-xs font-bold ${
                  catFiltro === c ? 'bg-charbon text-white' : 'bg-crema text-charbon'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="rounded-3xl border border-charbon/10 bg-white p-6 shadow-editorial sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-charbon/60">
              <span>{actual.categoria} · Nivel {actual.nivel}</span>
              <div className="flex items-center gap-2">
                {completadoActual && (
                  <span className="rounded-full bg-oliva/15 px-2.5 py-0.5 text-[11px] font-bold text-oliva">
                    Practicado
                  </span>
                )}
                <span>Ejercicio {indice + 1} de {lista.length}</span>
              </div>
            </div>

            <h2 className="mt-2 font-display text-xl font-bold text-terracotta">
              {actual.titulo}
            </h2>
            <p className="mt-3 font-display text-2xl font-extrabold text-charbon sm:text-3xl">
              «{actual.frase}»
            </p>
            <p className="mt-2 text-sm italic text-charbon/65">FR : {actual.fr}</p>

            <div className="mt-4 rounded-xl bg-niebla p-3.5 text-xs text-charbon/80">
              <strong className="text-charbon">Consejo de pronunciación:</strong> {actual.consejo}
            </div>

            {actual.expresionesUtiles && (
              <div className="mt-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-charbon/60">
                  Expresiones útiles para reutilizar:
                </p>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {actual.expresionesUtiles.map((exp) => (
                    <button
                      key={exp}
                      type="button"
                      onClick={() => pronunciar(exp)}
                      className="inline-flex items-center gap-1 rounded-lg bg-crema px-2.5 py-1 text-xs font-semibold text-charbon hover:bg-amarillo/40"
                    >
                      <Volume2 size={11} />
                      <span>{exp}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Controles audio, grabación local y micrófono */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => pronunciar(actual.frase)}
                className="inline-flex items-center gap-2 rounded-xl border border-charbon/15 bg-crema/60 px-4 py-3 text-sm font-bold text-charbon hover:border-rojo"
              >
                <Volume2 size={16} />
                <span>Escuchar modelo</span>
              </button>

              {soportaGrabacion && (
                <button
                  type="button"
                  onClick={grabandoAudio ? detenerGrabacionAudio : iniciarGrabacionAudio}
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-bold text-white shadow-sm transition-all ${
                    grabandoAudio ? 'bg-charbon animate-pulse' : 'bg-terracotta hover:bg-rojo'
                  }`}
                >
                  {grabandoAudio ? <Square size={15} /> : <Mic size={16} />}
                  <span>{grabandoAudio ? 'Detener grabación' : 'Grabar mi voz'}</span>
                </button>
              )}

              {soportaVoz && (
                <button
                  type="button"
                  onClick={escuchando ? detenerDictado : iniciarDictado}
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-bold text-white shadow-sm transition-all ${
                    escuchando ? 'bg-charbon animate-pulse' : 'bg-rojo hover:bg-[#73121A]'
                  }`}
                >
                  {escuchando ? <MicOff size={16} /> : <Mic size={16} />}
                  <span>{escuchando ? 'Detener dictado' : 'Hablar ahora (texto)'}</span>
                </button>
              )}

              <button
                type="button"
                onClick={marcarCompletado}
                className="inline-flex items-center gap-2 rounded-xl border border-oliva/30 bg-oliva/10 px-4 py-3 text-sm font-bold text-oliva hover:bg-oliva hover:text-white"
              >
                <CheckCircle2 size={16} />
                <span>Ya lo practiqué</span>
              </button>
            </div>

            {audioGrabadoUrl && (
              <div className="mt-4 rounded-2xl border border-terracotta/25 bg-crema/40 p-4" role="status">
                <p className="mb-2 text-xs font-bold uppercase tracking-wider text-terracotta">
                  Tu grabación local (escúchate y compara con el modelo):
                </p>
                <audio controls src={audioGrabadoUrl} className="w-full" />
              </div>
            )}

            {(errorVoz || errorGrabacion) && (
              <div className="mt-4 flex items-start gap-2 rounded-xl border border-rojo/25 bg-rojo/5 p-3.5 text-xs text-rojo" role="alert">
                <AlertCircle size={16} className="shrink-0 mt-0.5" />
                <span>{errorGrabacion || errorVoz}</span>
              </div>
            )}

            {resultado && (
              <div className="mt-5 rounded-2xl border border-charbon/10 bg-crema/40 p-4" role="status">
                <p className="text-xs font-bold uppercase tracking-wider text-charbon/60">
                  Transcripción orientativa detectada por el navegador:
                </p>
                <p className="mt-1 font-display text-lg font-bold text-charbon">
                  «{transcripcion}»
                </p>
                <p className="mt-2 text-sm font-bold text-oliva">
                  Coincidencia léxica: {resultado.porcentaje}% ({resultado.coincidencias} / {resultado.total})
                </p>
                {resultado.faltantes.length > 0 && (
                  <p className="mt-1 text-xs text-charbon/75">
                    Palabras por revisar: {resultado.faltantes.join(', ')}
                  </p>
                )}
                <button
                  type="button"
                  onClick={reiniciarEstadoVoz}
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-rojo hover:underline"
                >
                  <RotateCcw size={13} />
                  <span>Intentar de nuevo</span>
                </button>
              </div>
            )}

            {autoevaluado && !resultado && (
              <div className="mt-4 rounded-xl bg-oliva/10 p-3 text-xs font-bold text-oliva" role="status">
                ¡Excelente práctica! Tu avance oral ha quedado registrado en Mi progreso.
              </div>
            )}

            <div className="mt-6 flex justify-between border-t border-charbon/10 pt-4">
              <button
                type="button"
                onClick={() => {
                  setIndice((i) => (i - 1 + lista.length) % lista.length)
                  reiniciarEstadoVoz()
                }}
                className="rounded-xl border border-charbon/15 px-4 py-2 text-xs font-bold text-charbon hover:border-rojo"
              >
                Anterior
              </button>
              <button
                type="button"
                onClick={() => {
                  setIndice((i) => (i + 1) % lista.length)
                  reiniciarEstadoVoz()
                }}
                className="rounded-xl bg-charbon px-4 py-2 text-xs font-bold text-white hover:bg-rojo"
              >
                Siguiente frase
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-6 rounded-3xl border border-charbon/10 bg-white p-6 shadow-editorial sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-charbon/60">
            <span>Rol: {simActual.rolUsuario} · Nivel {simActual.nivel}</span>
            <span>Simulación {simIndice + 1} de {SIMULACIONES_HABLAR.length}</span>
          </div>

          <h2 className="mt-2 font-display text-2xl font-extrabold text-charbon">
            {simActual.titulo}
          </h2>
          <p className="mt-2 text-sm text-charbon/75">{simActual.contextoFr}</p>

          <div className="mt-5 rounded-2xl border border-terracotta/25 bg-crema/45 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-terracotta">
                <MessageSquare size={13} />
                <span>Interlocutor</span>
              </span>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => pronunciar(simActual.mensajeInterlocutor, 'es-ES', { genero: simActual.interlocutorGenero || 'M' })}
                  className="text-xs font-bold text-rojo hover:underline"
                >
                  Escuchar intervención
                </button>
                {simActual.dialogo?.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        const reproduciendoSim = estaReproduciendo(simActual.id)
                        if (!reproduciendoSim) {
                          pronunciarDialogo(simActual.dialogo, simActual.id)
                        } else if (pausado) {
                          reanudar()
                        } else {
                          pausar()
                        }
                      }}
                      className="inline-flex items-center gap-1 rounded-lg bg-rojo px-2.5 py-1 text-xs font-bold text-white hover:bg-[#73121A]"
                    >
                      {estaReproduciendo(simActual.id) && !pausado ? <Pause size={12} /> : <Play size={12} />}
                      <span>
                        {!estaReproduciendo(simActual.id)
                          ? 'Escuchar diálogo'
                          : pausado
                          ? 'Reanudar'
                          : 'Pausar'}
                      </span>
                    </button>
                    {estaReproduciendo(simActual.id) && (
                      <button
                        type="button"
                        onClick={detener}
                        className="inline-flex items-center gap-1 rounded-lg bg-charbon px-2.5 py-1 text-xs font-bold text-white hover:bg-rojo"
                      >
                        <Square size={11} />
                        <span>Detener</span>
                      </button>
                    )}
                  </>
                )}
              </div>
            </div>
            <p className="mt-2 font-display text-lg font-bold text-charbon">
              «{simActual.mensajeInterlocutor}»
            </p>
          </div>

          <div className="mt-5 rounded-2xl border border-charbon/10 bg-niebla p-4">
            <p className="text-xs font-bold uppercase tracking-wider text-charbon/60">
              Modelo de respuesta para practicar en voz alta:
            </p>
            <p className="mt-1 text-base font-bold text-charbon">
              «{simActual.respuestaSugerida}»
            </p>

            {simActual.expresionesUtiles && (
              <div className="mt-3 flex flex-wrap gap-1.5">
                {simActual.expresionesUtiles.map((ex) => (
                  <span key={ex} className="rounded-lg bg-white px-2.5 py-1 text-xs font-semibold text-charbon ring-1 ring-charbon/10">
                    {ex}
                  </span>
                ))}
              </div>
            )}

            <div className="mt-4 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => pronunciar(simActual.respuestaSugerida, 'es-ES', { genero: simActual.respuestaGenero || 'F' })}
                className="inline-flex items-center gap-2 rounded-xl border border-charbon/15 bg-white px-4 py-2 text-xs font-bold text-charbon hover:border-rojo"
              >
                <Volume2 size={14} />
                <span>Escuchar respuesta modelo</span>
              </button>
              {soportaGrabacion && (
                <button
                  type="button"
                  onClick={grabandoAudio ? detenerGrabacionAudio : iniciarGrabacionAudio}
                  className="inline-flex items-center gap-2 rounded-xl bg-terracotta px-4 py-2 text-xs font-bold text-white"
                >
                  {grabandoAudio ? <Square size={13} /> : <Mic size={14} />}
                  <span>{grabandoAudio ? 'Detener' : 'Grabar mi respuesta'}</span>
                </button>
              )}
              {soportaVoz && (
                <button
                  type="button"
                  onClick={escuchando ? detenerDictado : iniciarDictado}
                  className="inline-flex items-center gap-2 rounded-xl bg-rojo px-4 py-2 text-xs font-bold text-white"
                >
                  <Mic size={14} />
                  <span>{escuchando ? 'Detener' : 'Hablar (texto)'}</span>
                </button>
              )}
              <button
                type="button"
                onClick={marcarCompletado}
                className="inline-flex items-center gap-1.5 rounded-xl border border-oliva/30 bg-oliva/10 px-4 py-2 text-xs font-bold text-oliva"
              >
                <CheckCircle2 size={14} />
                <span>Completado</span>
              </button>
            </div>
          </div>

          {audioGrabadoUrl && (
            <div className="mt-4 rounded-2xl border border-terracotta/25 bg-crema/40 p-4">
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-terracotta">
                Tu grabación:
              </p>
              <audio controls src={audioGrabadoUrl} className="w-full" />
            </div>
          )}

          <div className="mt-6 flex justify-between border-t border-charbon/10 pt-4">
            <button
              type="button"
              onClick={() => {
                setSimIndice((i) => (i - 1 + SIMULACIONES_HABLAR.length) % SIMULACIONES_HABLAR.length)
                reiniciarEstadoVoz()
              }}
              className="rounded-xl border border-charbon/15 px-4 py-2 text-xs font-bold text-charbon hover:border-rojo"
            >
              Anterior
            </button>
            <button
              type="button"
              onClick={() => {
                setSimIndice((i) => (i + 1) % SIMULACIONES_HABLAR.length)
                reiniciarEstadoVoz()
              }}
              className="rounded-xl bg-charbon px-4 py-2 text-xs font-bold text-white hover:bg-rojo"
            >
              Otra simulación
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
