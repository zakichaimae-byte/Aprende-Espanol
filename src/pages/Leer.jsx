import { useMemo, useState, useEffect } from 'react'
import {
  BookText,
  ArrowLeft,
  Clock,
  CheckCircle2,
  XCircle,
  Languages,
  Volume2,
  Bookmark,
  MousePointerClick,
} from 'lucide-react'
import {
  TEXTOS_LECTURA,
  DOMINIOS_LECTURA,
  LONGITUDES_LECTURA,
  NIVELES_LECTURA,
} from '../data/leer.js'
import { useAudio } from '../hooks/useAudio.js'
import { useProgreso } from '../hooks/useProgreso.js'
import AudioButton from '../components/AudioButton.jsx'

// Découpe un paragraphe pour rendre cliquables les mots du vocabulario difficile
function ParrafoInteractivo({ texto, vocabulario, alSeleccionar }) {
  if (!vocabulario || vocabulario.length === 0) return <p>{texto}</p>

  const terminos = [...vocabulario].sort((a, b) => b.es.length - a.es.length)
  const escapados = terminos.map((v) => v.es.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
  const regex = new RegExp(`(${escapados.join('|')})`, 'gi')
  const partes = texto.split(regex)

  return (
    <p>
      {partes.map((parte, idx) => {
        const encontrado = terminos.find((v) => v.es.toLowerCase() === parte.toLowerCase())
        if (!encontrado) return <span key={idx}>{parte}</span>
        return (
          <button
            key={idx}
            type="button"
            onClick={() => alSeleccionar(encontrado)}
            title={`Ver traducción: ${encontrado.fr}`}
            className="mx-0.5 inline rounded-md bg-amarillo/30 px-1.5 py-0.5 font-semibold text-charbon underline decoration-terracotta decoration-dotted underline-offset-4 transition-colors hover:bg-amarillo/60"
          >
            {parte}
          </button>
        )
      })}
    </p>
  )
}

export default function Leer() {
  const [nivelFiltro, setNivelFiltro] = useState('todos')
  const [dominioFiltro, setDominioFiltro] = useState('todos')
  const [longitudFiltro, setLongitudFiltro] = useState('todas')
  const [textoActivo, setTextoActivo] = useState(null)
  const [mostrarResumenFr, setMostrarResumenFr] = useState(false)
  const [palabraActiva, setPalabraActiva] = useState(null)
  const [respuestas, setRespuestas] = useState({})
  const [respInteractiva, setRespInteractiva] = useState(null)

  const { pronunciar, detener, estaReproduciendo, velocidad, cambiarVelocidad, VELOCIDADES } = useAudio()
  const { esFavorito, alternarFavorito, lecturasCompletadas, marcarLectura, registrarActividad } = useProgreso()

  useEffect(() => {
    registrarActividad({
      ruta: '/leer',
      titulo: textoActivo ? textoActivo.titulo : 'Lectura comprensiva',
      subtitulo: 'Biblioteca de textos graduados',
    })
  }, [textoActivo, registrarActividad])

  const lista = useMemo(() => {
    return TEXTOS_LECTURA.filter((t) => {
      if (nivelFiltro !== 'todos' && t.nivel !== nivelFiltro) return false
      if (dominioFiltro !== 'todos' && t.dominio !== dominioFiltro) return false
      if (longitudFiltro !== 'todas' && t.longitud !== longitudFiltro) return false
      return true
    })
  }, [nivelFiltro, dominioFiltro, longitudFiltro])

  const abrirTexto = (t) => {
    detener()
    setTextoActivo(t)
    setMostrarResumenFr(false)
    setPalabraActiva(null)
    setRespuestas({})
    setRespInteractiva(null)
  }

  const responderPregunta = (qIdx, opIdx) => {
    setRespuestas((r) => {
      const siguiente = { ...r, [qIdx]: opIdx }
      if (textoActivo && Object.keys(siguiente).length >= textoActivo.preguntas.length) {
        marcarLectura(textoActivo.id)
      }
      return siguiente
    })
  }

  if (textoActivo) {
    const textoCompleto = textoActivo.parrafos.join(' ')
    const fav = esFavorito('articulos', textoActivo.id)
    const completado = lecturasCompletadas.includes(textoActivo.id)

    return (
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-charbon/10 pb-4">
          <button
            type="button"
            onClick={() => {
              detener()
              setTextoActivo(null)
            }}
            className="group inline-flex items-center gap-2 text-sm font-bold text-charbon/75 hover:text-rojo"
          >
            <ArrowLeft size={16} aria-hidden="true" className="transition-transform group-hover:-translate-x-1" />
            <span>Todos los textos</span>
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => alternarFavorito('articulos', textoActivo.id)}
              aria-pressed={fav}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-bold transition-all ${
                fav ? 'bg-rojo text-white' : 'border border-charbon/15 bg-white text-charbon/80 hover:border-rojo'
              }`}
            >
              <Bookmark size={13} className={fav ? 'fill-current' : ''} />
              <span>{fav ? 'Guardado' : 'Guardar'}</span>
            </button>

            <button
              type="button"
              onClick={() => setMostrarResumenFr((v) => !v)}
              aria-pressed={mostrarResumenFr}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-bold transition-all ${
                mostrarResumenFr ? 'bg-charbon text-white' : 'border border-charbon/15 bg-white text-charbon/80'
              }`}
            >
              <Languages size={13} />
              <span>{mostrarResumenFr ? 'Ocultar resumen FR' : 'Resumen FR'}</span>
            </button>

            <AudioButton
              texto={textoCompleto}
              pronunciar={pronunciar}
              detener={detener}
              estaReproduciendo={estaReproduciendo}
              velocidad={velocidad}
              cambiarVelocidad={cambiarVelocidad}
              VELOCIDADES={VELOCIDADES}
              mostrarSelector
              label="Escuchar texto"
            />
          </div>
        </div>

        <article className="mt-8 rounded-3xl border border-charbon/10 bg-white p-6 shadow-editorial sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
              <span className="rounded-full bg-rojo/10 px-3 py-1 text-rojo">Nivel {textoActivo.nivel}</span>
              <span className="rounded-full bg-crema px-3 py-1 text-terracotta">{textoActivo.dominio}</span>
              <span className="inline-flex items-center gap-1 rounded-full bg-charbon/5 px-3 py-1 text-charbon/75">
                <Clock size={12} aria-hidden="true" />
                {textoActivo.tiempoLectura} · {textoActivo.longitud}
              </span>
            </div>

            <button
              type="button"
              onClick={() => marcarLectura(textoActivo.id)}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
                completado ? 'bg-oliva text-white' : 'bg-crema text-charbon hover:bg-oliva/15 hover:text-oliva'
              }`}
            >
              <CheckCircle2 size={13} aria-hidden="true" />
              <span>{completado ? 'Lectura terminada' : 'Marcar como leída'}</span>
            </button>
          </div>

          <h1 className="mt-4 font-display text-3xl font-extrabold text-charbon sm:text-4xl">
            {textoActivo.titulo}
          </h1>

          {textoActivo.imagen && (
            <figure className="mt-5 overflow-hidden rounded-xl border border-charbon/15 bg-crema/75 p-2 shadow-sm">
              <div className="mx-auto aspect-video w-full max-w-3xl overflow-hidden rounded-lg bg-crema/50">
                <img
                  src={textoActivo.imagen}
                  alt={textoActivo.altImagen || textoActivo.titulo}
                  className="h-full w-full object-contain"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </figure>
          )}

          <p className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-terracotta">
            <MousePointerClick size={14} aria-hidden="true" />
            <span>Toca las palabras resaltadas en amarillo dentro del texto para ver su traducción al francés.</span>
          </p>

          {palabraActiva && (
            <div
              className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amarillo bg-amarillo/20 px-4 py-3 text-sm"
              role="status"
            >
              <div>
                <span className="font-display font-bold text-charbon">{palabraActiva.es}</span>
                <span className="mx-2 text-charbon/40">→</span>
                <span className="font-bold text-rojo">{palabraActiva.fr}</span>
              </div>
              <button
                type="button"
                onClick={() => pronunciar(palabraActiva.es)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1 text-xs font-bold text-charbon hover:text-rojo"
              >
                <Volume2 size={13} />
                <span>Escuchar</span>
              </button>
            </div>
          )}

          {mostrarResumenFr && (
            <div className="mt-4 rounded-2xl border border-terracotta/25 bg-crema/50 p-4 text-sm text-charbon/85">
              <strong className="text-terracotta">Resumen (FR) : </strong>
              {textoActivo.resumenFr}
            </div>
          )}

          <div className="mt-6 space-y-4 text-base leading-relaxed text-charbon/90 sm:text-lg">
            {textoActivo.parrafos.map((p, idx) => (
              <ParrafoInteractivo
                key={idx}
                texto={p}
                vocabulario={textoActivo.vocabulario}
                alSeleccionar={(item) => setPalabraActiva(item)}
              />
            ))}
          </div>

          {/* Vocabulario clave */}
          <div className="mt-8 border-t border-charbon/10 pt-6">
            <h2 className="font-display text-xl font-bold text-charbon">Vocabulario clave</h2>
            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              {textoActivo.vocabulario.map((v) => (
                <div key={v.es} className="flex items-center justify-between rounded-xl border border-charbon/10 bg-niebla p-3 text-sm">
                  <div>
                    <p className="font-bold text-charbon">{v.es}</p>
                    <p className="text-xs text-rojo font-semibold">FR : {v.fr}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => pronunciar(v.es)}
                    aria-label={`Escuchar ${v.es}`}
                    className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-white text-charbon/70 hover:text-rojo"
                  >
                    <Volume2 size={14} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Preguntas de comprensión */}
          <div className="mt-8 border-t border-charbon/10 pt-6">
            <h2 className="font-display text-xl font-bold text-charbon">Preguntas de comprensión</h2>
            <div className="mt-4 space-y-5">
              {textoActivo.preguntas.map((q, qIdx) => {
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
                            onClick={() => responderPregunta(qIdx, opIdx)}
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

          {/* Ejercicio interactivo de consolidación */}
          {textoActivo.ejercicioInteractivo && (
            <div className="mt-8 border-t border-charbon/10 pt-6">
              <h2 className="font-display text-xl font-bold text-charbon">Ejercicio interactivo</h2>
              <div className="mt-3 rounded-2xl border border-terracotta/25 bg-crema/30 p-5">
                <p className="font-bold text-charbon">{textoActivo.ejercicioInteractivo.consigna}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {textoActivo.ejercicioInteractivo.opciones.map((op, i) => {
                    const correcta = i === textoActivo.ejercicioInteractivo.correcta
                    const sel = respInteractiva === i
                    let cls = 'border-charbon/15 bg-white text-charbon hover:border-rojo'
                    if (respInteractiva !== null) {
                      if (correcta) cls = 'border-oliva bg-oliva/10 text-oliva font-bold'
                      else if (sel) cls = 'border-rojo bg-rojo/10 text-rojo'
                    }
                    return (
                      <button
                        key={op}
                        type="button"
                        disabled={respInteractiva !== null}
                        onClick={() => setRespInteractiva(i)}
                        className={`rounded-xl border px-4 py-2 text-sm font-semibold transition-all ${cls}`}
                      >
                        {op}
                      </button>
                    )
                  })}
                </div>
                {respInteractiva !== null && (
                  <p className="mt-3 rounded-xl bg-white p-3 text-xs text-charbon/80" role="status">
                    {textoActivo.ejercicioInteractivo.explicacion}
                  </p>
                )}
              </div>
            </div>
          )}
        </article>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="flex flex-col gap-4 border-b border-charbon/10 pb-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-crema px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-terracotta ring-1 ring-charbon/10">
            <BookText size={14} aria-hidden="true" />
            <span>Comprensión lectora</span>
          </div>
          <h1 className="mt-3 font-display text-4xl font-extrabold text-charbon sm:text-5xl">
            Leer en español
          </h1>
          <p className="mt-3 max-w-2xl text-base text-charbon/75 sm:text-lg">
            Biblioteca de textos graduados (A1–C1) sobre vida cotidiana, historias, diálogos, viajes, países hispanos, cultura y actualidad, con traducción interactiva al tocar palabras clave.
          </p>
        </div>
        <div className="rounded-2xl border border-charbon/10 bg-white px-4 py-2.5 text-xs shadow-sm self-start">
          <span className="block font-bold uppercase tracking-wider text-charbon/60">Lecturas completadas</span>
          <span className="font-display text-lg font-extrabold text-oliva">
            {lecturasCompletadas.length} / {TEXTOS_LECTURA.length}
          </span>
        </div>
      </div>

      {/* Filtres */}
      <div className="mt-8 grid gap-3 rounded-2xl border border-charbon/10 bg-white p-4 shadow-sm sm:grid-cols-3">
        <div>
          <label htmlFor="leer-nivel" className="block text-[11px] font-bold uppercase tracking-wider text-charbon/60 mb-1">Nivel</label>
          <select
            id="leer-nivel"
            value={nivelFiltro}
            onChange={(e) => setNivelFiltro(e.target.value)}
            className="w-full rounded-xl border border-charbon/15 bg-white px-3 py-2 text-sm font-semibold text-charbon"
          >
            <option value="todos">Todos los niveles</option>
            {NIVELES_LECTURA.map((n) => <option key={n} value={n}>{n}</option>)}
          </select>
        </div>

        <div>
          <label htmlFor="leer-dominio" className="block text-[11px] font-bold uppercase tracking-wider text-charbon/60 mb-1">Tema / tipo</label>
          <select
            id="leer-dominio"
            value={dominioFiltro}
            onChange={(e) => setDominioFiltro(e.target.value)}
            className="w-full rounded-xl border border-charbon/15 bg-white px-3 py-2 text-sm font-semibold text-charbon"
          >
            <option value="todos">Todos los temas</option>
            {DOMINIOS_LECTURA.map((d) => <option key={d} value={d}>{d}</option>)}
          </select>
        </div>

        <div>
          <label htmlFor="leer-longitud" className="block text-[11px] font-bold uppercase tracking-wider text-charbon/60 mb-1">Longitud</label>
          <select
            id="leer-longitud"
            value={longitudFiltro}
            onChange={(e) => setLongitudFiltro(e.target.value)}
            className="w-full rounded-xl border border-charbon/15 bg-white px-3 py-2 text-sm font-semibold text-charbon"
          >
            <option value="todas">Todas las longitudes</option>
            {LONGITUDES_LECTURA.map((l) => <option key={l} value={l}>{l}</option>)}
          </select>
        </div>
      </div>

      {/* Liste des textes */}
      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {lista.map((t) => {
          const leida = lecturasCompletadas.includes(t.id)
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => abrirTexto(t)}
              className="group flex flex-col justify-between rounded-2xl border border-charbon/10 bg-white p-6 text-left shadow-sm transition-all hover:-translate-y-1 hover:border-rojo/40 hover:shadow-editorial"
            >
              <div>
                {t.imagen && (
                  <div className="mb-4 overflow-hidden rounded-xl border border-charbon/15 bg-crema/75 p-2">
                    <div className="aspect-video w-full overflow-hidden rounded-lg bg-crema/50">
                      <img
                        src={t.imagen}
                        alt={t.altImagen || t.titulo}
                        className="h-full w-full object-contain"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  </div>
                )}
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
                  <div className="flex items-center gap-1.5">
                    <span className="rounded-full bg-rojo/10 px-2.5 py-0.5 text-rojo">{t.nivel}</span>
                    <span className="rounded-full bg-crema px-2.5 py-0.5 text-terracotta">{t.dominio}</span>
                  </div>
                  <span className={`rounded-full px-2 py-0.5 text-[10px] ${leida ? 'bg-oliva/15 text-oliva' : 'bg-charbon/5 text-charbon/60'}`}>
                    {leida ? 'Terminado' : 'Disponible'}
                  </span>
                </div>
                <h2 className="mt-3 font-display text-xl font-bold text-charbon group-hover:text-rojo">
                  {t.titulo}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-charbon/75 line-clamp-3">
                  {t.parrafos[0]}
                </p>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-charbon/10 pt-3 text-xs font-bold text-charbon/60">
                <span>{t.longitud} · {t.tiempoLectura}</span>
                <span className="text-rojo">Leer texto →</span>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
