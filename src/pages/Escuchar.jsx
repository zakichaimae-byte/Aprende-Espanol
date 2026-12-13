import { useState, useEffect, useMemo } from 'react'
import {
  Headphones,
  ArrowLeft,
  Play,
  Pause,
  Square,
  Eye,
  EyeOff,
  Languages,
  CheckCircle2,
  XCircle,
  Volume2,
} from 'lucide-react'
import { AUDIOS_ESCUCHAR, CONTEXTOS_ESCUCHAR, NIVELES_ESCUCHAR } from '../data/escuchar.js'
import { useAudio } from '../hooks/useAudio.js'
import { useProgreso } from '../hooks/useProgreso.js'

export default function Escuchar() {
  const [contextoFiltro, setContextoFiltro] = useState('todos')
  const [nivelFiltro, setNivelFiltro] = useState('todos')
  const [activo, setActivo] = useState(null)
  const [verTranscripcion, setVerTranscripcion] = useState(false)
  const [verTraduccion, setVerTraduccion] = useState(false)
  const [respuestas, setRespuestas] = useState({})

  const {
    pronunciar,
    pronunciarDialogo,
    detener,
    pausar,
    reanudar,
    pausado,
    estaReproduciendo,
    indiceDialogoActivo,
    velocidad,
    cambiarVelocidad,
    VELOCIDADES,
  } = useAudio()
  const { audiosCompletados, marcarEscucha, registrarActividad } = useProgreso()

  useEffect(() => {
    registrarActividad({
      ruta: '/escuchar',
      titulo: activo ? activo.titulo : 'Comprensión oral',
      subtitulo: 'Diálogos y conversaciones en español',
    })
  }, [activo, registrarActividad])

  const lista = useMemo(() => {
    return AUDIOS_ESCUCHAR.filter((a) => {
      if (contextoFiltro !== 'todos' && a.contexto !== contextoFiltro) return false
      if (nivelFiltro !== 'todos' && a.nivel !== nivelFiltro) return false
      return true
    })
  }, [contextoFiltro, nivelFiltro])

  const abrirDialogo = (d) => {
    detener()
    setActivo(d)
    setVerTranscripcion(false)
    setVerTraduccion(false)
    setRespuestas({})
  }

  const responder = (qIdx, opIdx) => {
    setRespuestas((r) => {
      const siguiente = { ...r, [qIdx]: opIdx }
      if (activo && Object.keys(siguiente).length >= activo.preguntas.length) {
        marcarEscucha(activo.id)
      }
      return siguiente
    })
  }

  if (activo) {
    const claveDialogo = activo.id
    const reproduciendoTodo = estaReproduciendo(claveDialogo)
    const langVoz = activo.lang || 'es-ES'
    const completado = audiosCompletados.includes(activo.id)

    return (
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-charbon/10 pb-4">
          <button
            type="button"
            onClick={() => {
              detener()
              setActivo(null)
            }}
            className="group inline-flex items-center gap-2 text-sm font-bold text-charbon/75 hover:text-rojo"
          >
            <ArrowLeft size={16} aria-hidden="true" className="transition-transform group-hover:-translate-x-1" />
            <span>Todos los audios</span>
          </button>

          <div className="flex items-center gap-1.5 rounded-xl bg-white px-3 py-1.5 text-xs font-bold shadow-sm border border-charbon/10">
            <span className="text-charbon/60">Velocidad:</span>
            {VELOCIDADES.map((v) => (
              <button
                key={v.valor}
                type="button"
                onClick={() => cambiarVelocidad(v.valor)}
                className={`rounded-lg px-2 py-0.5 transition-all ${
                  velocidad === v.valor ? 'bg-rojo text-white' : 'text-charbon hover:bg-crema'
                }`}
              >
                {v.valor}×
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 rounded-3xl border border-charbon/10 bg-white p-6 shadow-editorial sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
              <span className="rounded-full bg-rojo/10 px-3 py-1 text-rojo">Nivel {activo.nivel}</span>
              <span className="rounded-full bg-crema px-3 py-1 text-terracotta">{activo.contexto}</span>
              {activo.acento && (
                <span className="rounded-full bg-amarillo/30 px-3 py-1 text-charbon">{activo.acento}</span>
              )}
              <span className="rounded-full bg-charbon/5 px-3 py-1 text-charbon/75">{activo.duracion}</span>
            </div>

            <button
              type="button"
              onClick={() => marcarEscucha(activo.id)}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
                completado ? 'bg-oliva text-white' : 'bg-crema text-charbon hover:bg-oliva/15 hover:text-oliva'
              }`}
            >
              <CheckCircle2 size={13} aria-hidden="true" />
              <span>{completado ? 'Escucha completada' : 'Marcar completada'}</span>
            </button>
          </div>

          <h1 className="mt-4 font-display text-3xl font-extrabold text-charbon sm:text-4xl">
            {activo.titulo}
          </h1>

          {activo.imagen && (
            <figure className="mt-5 overflow-hidden rounded-xl border border-charbon/15 bg-crema/75 p-2 shadow-sm">
              <div className="mx-auto aspect-video w-full max-w-3xl overflow-hidden rounded-lg bg-crema/50">
                <img
                  src={activo.imagen}
                  alt={activo.altImagen || activo.titulo}
                  className="h-full w-full object-contain"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </figure>
          )}

          <p className="mt-4 text-sm text-charbon/75">
            {activo.situacionFr}
          </p>

          {/* Lecteur réel : fichier audio natif si disponible, sinon synthèse vocale du navigateur */}
          {activo.audioUrl ? (
            <div className="mt-6 rounded-2xl border border-charbon/10 bg-crema/45 p-5">
              <audio controls className="w-full" src={activo.audioUrl}>
                Tu navegador no soporta la reproducción de audio HTML5.
              </audio>
            </div>
          ) : (
            <div className="mt-6 space-y-3 rounded-2xl border border-charbon/10 bg-crema/45 p-5">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    if (!reproduciendoTodo) {
                      pronunciarDialogo(activo.dialogo, claveDialogo)
                    } else if (pausado) {
                      reanudar()
                    } else {
                      pausar()
                    }
                  }}
                  className={`inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-white shadow-sm transition-all ${
                    reproduciendoTodo ? 'bg-terracotta hover:bg-rojo' : 'bg-rojo hover:bg-[#73121A]'
                  }`}
                >
                  {reproduciendoTodo && !pausado ? <Pause size={16} /> : <Play size={16} />}
                  <span>
                    {!reproduciendoTodo
                      ? 'Escuchar diálogo completo'
                      : pausado
                      ? 'Reanudar audio'
                      : 'Pausar audio'}
                  </span>
                </button>

                {reproduciendoTodo && (
                  <button
                    type="button"
                    onClick={detener}
                    className="inline-flex items-center gap-2 rounded-xl bg-charbon px-4 py-3 text-sm font-bold text-white shadow-sm transition-all hover:bg-rojo"
                  >
                    <Square size={15} />
                    <span>Detener</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setVerTranscripcion((v) => !v)}
                  aria-pressed={verTranscripcion}
                  className="inline-flex items-center gap-2 rounded-xl border border-charbon/15 bg-white px-4 py-3 text-sm font-bold text-charbon hover:border-terracotta"
                >
                  {verTranscripcion ? <EyeOff size={16} /> : <Eye size={16} />}
                  <span>{verTranscripcion ? 'Ocultar transcripción' : 'Ver transcripción'}</span>
                </button>

                {verTranscripcion && (
                  <button
                    type="button"
                    onClick={() => setVerTraduccion((v) => !v)}
                    aria-pressed={verTraduccion}
                    className={`inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-bold transition-all ${
                      verTraduccion ? 'bg-charbon text-white' : 'border border-charbon/15 bg-white text-charbon'
                    }`}
                  >
                    <Languages size={16} />
                    <span>{verTraduccion ? 'Ocultar FR' : 'Traducción FR'}</span>
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Transcripción interactive */}
          {verTranscripcion && (
            <div className="mt-6 space-y-3 rounded-2xl border border-charbon/10 bg-niebla p-5">
              {activo.dialogo.map((linea, idx) => {
                const turnoActivo = reproduciendoTodo && indiceDialogoActivo === idx
                return (
                  <div
                    key={idx}
                    className={`flex items-start justify-between gap-3 rounded-xl p-3.5 shadow-sm transition-colors ${
                      turnoActivo ? 'bg-crema/80 ring-2 ring-rojo/40' : 'bg-white'
                    }`}
                  >
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-rojo">
                        {linea.hablante}
                      </span>
                      <p className="mt-0.5 text-sm font-medium text-charbon">{linea.es}</p>
                      {verTraduccion && (
                        <p className="mt-1 text-xs italic text-charbon/65">{linea.fr}</p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => pronunciar(linea.es, 'es-ES', { genero: linea.genero })}
                      aria-label={`Escuchar intervención de ${linea.hablante}`}
                      className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-crema text-charbon hover:bg-rojo hover:text-white"
                    >
                      <Volume2 size={14} />
                    </button>
                  </div>
                )
              })}
            </div>
          )}

          {/* Vocabulario asociado */}
          <div className="mt-8 border-t border-charbon/10 pt-6">
            <h2 className="font-display text-xl font-bold text-charbon">Vocabulario asociado</h2>
            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              {activo.vocabulario.map((v) => (
                <div key={v.es} className="flex items-center justify-between rounded-xl border border-charbon/10 bg-crema/40 p-3 text-sm">
                  <div>
                    <p className="font-bold text-charbon">{v.es}</p>
                    <p className="text-xs font-semibold text-rojo">FR : {v.fr}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => pronunciar(v.es, langVoz)}
                    aria-label={`Escuchar ${v.es}`}
                    className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-white text-charbon/70 hover:text-rojo"
                  >
                    <Volume2 size={14} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Preguntas de comprensión oral */}
          <div className="mt-8 border-t border-charbon/10 pt-6">
            <h2 className="font-display text-xl font-bold text-charbon">Quiz después de escuchar</h2>
            <div className="mt-4 space-y-5">
              {activo.preguntas.map((q, qIdx) => {
                const elegida = respuestas[qIdx]
                return (
                  <div key={qIdx} className="rounded-2xl border border-charbon/10 bg-crema/30 p-5">
                    <p className="font-bold text-charbon">{qIdx + 1}. {q.pregunta}</p>
                    <div className="mt-3 grid gap-2">
                      {q.opciones.map((op, opIdx) => {
                        const esCorrecta = opIdx === q.correcta
                        const seleccionada = elegida === opIdx
                        let estilo = 'border-charbon/15 bg-white text-charbon hover:border-terracotta'
                        if (elegida !== undefined) {
                          if (esCorrecta) estilo = 'border-oliva bg-oliva/10 text-oliva font-bold'
                          else if (seleccionada) estilo = 'border-rojo bg-rojo/10 text-rojo'
                          else estilo = 'border-charbon/10 bg-white/60 text-charbon/50'
                        }
                        return (
                          <button
                            key={op}
                            type="button"
                            disabled={elegida !== undefined}
                            onClick={() => responder(qIdx, opIdx)}
                            className={`flex items-center justify-between rounded-xl border px-4 py-2.5 text-left text-sm font-semibold transition-all ${estilo}`}
                          >
                            <span>{op}</span>
                            {elegida !== undefined && esCorrecta && <CheckCircle2 size={16} />}
                            {elegida !== undefined && seleccionada && !esCorrecta && <XCircle size={16} />}
                          </button>
                        )
                      })}
                    </div>
                    {elegida !== undefined && (
                      <p className="mt-3 rounded-xl bg-white p-3 text-xs leading-relaxed text-charbon/80" role="status">
                        {q.explicacion}
                      </p>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="flex flex-col gap-4 border-b border-charbon/10 pb-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-crema px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-terracotta ring-1 ring-charbon/10">
            <Headphones size={14} aria-hidden="true" />
            <span>Comprensión auditiva</span>
          </div>
          <h1 className="mt-3 font-display text-4xl font-extrabold text-charbon sm:text-5xl">
            Escuchar en español
          </h1>
          <p className="mt-3 max-w-2xl text-base text-charbon/75 sm:text-lg">
            Actividades de comprensión oral de A1 a C1: diálogos cotidianos, hotel, aeropuerto, entrevistas y acentos de distintos países hispanohablantes.
          </p>
        </div>

        <div className="rounded-2xl border border-charbon/10 bg-white px-4 py-2.5 text-xs shadow-sm self-start">
          <span className="block font-bold uppercase tracking-wider text-charbon/60">Audios completados</span>
          <span className="font-display text-lg font-extrabold text-oliva">
            {audiosCompletados.length} / {AUDIOS_ESCUCHAR.length}
          </span>
        </div>
      </div>

      {/* Filtres niveau & contexte */}
      <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-charbon/10 bg-white p-4 shadow-sm">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-charbon/60 mr-1">Nivel:</span>
          <button
            type="button"
            onClick={() => setNivelFiltro('todos')}
            className={`rounded-lg px-3 py-1 text-xs font-bold ${
              nivelFiltro === 'todos' ? 'bg-charbon text-white' : 'bg-crema text-charbon'
            }`}
          >
            Todos
          </button>
          {NIVELES_ESCUCHAR.map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setNivelFiltro(n)}
              className={`rounded-lg px-3 py-1 text-xs font-bold ${
                nivelFiltro === n ? 'bg-charbon text-white' : 'bg-crema text-charbon'
              }`}
            >
              {n}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-charbon/60 mr-1">Tema:</span>
          <button
            type="button"
            onClick={() => setContextoFiltro('todos')}
            className={`rounded-xl px-3.5 py-1.5 text-xs font-bold transition-all ${
              contextoFiltro === 'todos' ? 'bg-rojo text-white shadow-calida' : 'bg-white border border-charbon/15 text-charbon'
            }`}
          >
            Todos
          </button>
          {CONTEXTOS_ESCUCHAR.map((ctx) => (
            <button
              key={ctx}
              type="button"
              onClick={() => setContextoFiltro(ctx)}
              className={`rounded-xl px-3.5 py-1.5 text-xs font-bold transition-all ${
                contextoFiltro === ctx ? 'bg-rojo text-white shadow-calida' : 'bg-white border border-charbon/15 text-charbon'
              }`}
            >
              {ctx}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {lista.map((d) => {
          const terminado = audiosCompletados.includes(d.id)
          return (
            <button
              key={d.id}
              type="button"
              onClick={() => abrirDialogo(d)}
              className="group flex flex-col justify-between rounded-2xl border border-charbon/10 bg-white p-6 text-left shadow-sm transition-all hover:-translate-y-1 hover:border-rojo/40 hover:shadow-editorial"
            >
              <div>
                {d.imagen && (
                  <div className="mb-4 overflow-hidden rounded-xl border border-charbon/15 bg-crema/75 p-2">
                    <div className="aspect-video w-full overflow-hidden rounded-lg bg-crema/50">
                      <img
                        src={d.imagen}
                        alt={d.altImagen || d.titulo}
                        className="h-full w-full object-contain"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  </div>
                )}
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="rounded-full bg-rojo/10 px-2.5 py-0.5 text-rojo">Nivel {d.nivel}</span>
                    <span className="rounded-full bg-crema px-2.5 py-0.5 text-terracotta">{d.contexto}</span>
                    <span className="rounded-full bg-charbon/5 px-2.5 py-0.5 text-charbon/75">{d.duracion}</span>
                  </div>
                  <span className={`rounded-full px-2 py-0.5 text-[10px] ${terminado ? 'bg-oliva/15 text-oliva' : 'bg-charbon/5 text-charbon/60'}`}>
                    {terminado ? 'Terminado' : 'Disponible'}
                  </span>
                </div>
                <h2 className="mt-3 font-display text-xl font-bold text-charbon group-hover:text-rojo">
                  {d.titulo}
                </h2>
                <p className="mt-2 text-sm text-charbon/75">{d.situacionFr}</p>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-charbon/10 pt-3 text-xs font-bold text-rojo">
                <span>{d.acento || 'Español'} · {d.dialogo.length} intervenciones</span>
                <span>Escuchar diálogo →</span>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
