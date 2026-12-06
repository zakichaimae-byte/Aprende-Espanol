import { useState, useEffect } from 'react'
import { PenTool, CheckCircle2, XCircle, Eye, EyeOff, Sparkles, BookOpen, Lightbulb } from 'lucide-react'
import { TRADUCCIONES_ESCRIBIR, TALLERES_REDACCION } from '../data/escribir.js'
import { normalizar } from '../utils/texto.js'
import { useProgreso } from '../hooks/useProgreso.js'

export default function Escribir() {
  const [pestana, setPestana] = useState('traduccion') // 'traduccion' | 'redaccion'
  const [idxTrad, setIdxTrad] = useState(0)
  const [textoTrad, setTextoTrad] = useState('')
  const [estadoTrad, setEstadoTrad] = useState(null) // null | boolean

  const [idxRed, setIdxRed] = useState(0)
  const [textoRed, setTextoRed] = useState('')
  const [verModelo, setVerModelo] = useState(false)

  const { escribirCompletados, marcarEscribir, registrarActividad } = useProgreso()

  useEffect(() => {
    registrarActividad({
      ruta: '/escribir',
      titulo: 'Expresión escrita',
      subtitulo: 'Traducción, mensajes, emails y redacción',
    })
  }, [registrarActividad])

  const tradActual = TRADUCCIONES_ESCRIBIR[idxTrad] || TRADUCCIONES_ESCRIBIR[0]
  const redActual = TALLERES_REDACCION[idxRed] || TALLERES_REDACCION[0]

  const limpiarParaComparar = (s) =>
    normalizar(String(s || ''))
      .replace(/[¡!¿?.,;:«»"']/g, '')
      .replace(/\s+/g, ' ')
      .trim()

  const comprobarTraduccion = (e) => {
    e.preventDefault()
    const limpio = limpiarParaComparar(textoTrad)
    if (!limpio) return
    const ok = tradActual.respuestasValidas.some((v) => limpiarParaComparar(v) === limpio)
    setEstadoTrad(ok)
    if (ok) marcarEscribir(tradActual.id)
  }

  const palabrasDetectadas = redActual.palabrasClave.filter((kw) =>
    normalizar(textoRed).includes(normalizar(kw))
  )

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <div className="flex flex-col gap-4 border-b border-charbon/10 pb-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-crema px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-terracotta ring-1 ring-charbon/10">
            <PenTool size={14} aria-hidden="true" />
            <span>Expresión escrita</span>
          </div>
          <h1 className="mt-3 font-display text-4xl font-extrabold text-charbon sm:text-5xl">
            Escribir en español
          </h1>
          <p className="mt-3 max-w-2xl text-base text-charbon/75 sm:text-lg">
            Practica la traducción y redacta presentaciones, mensajes, emails, descripciones, relatos de viaje y opiniones con vocabulario útil y modelos comentados.
          </p>
        </div>

        <div className="rounded-2xl border border-charbon/10 bg-white px-4 py-2.5 text-xs shadow-sm self-start">
          <span className="block font-bold uppercase tracking-wider text-charbon/60">Talleres completados</span>
          <span className="font-display text-lg font-extrabold text-oliva">
            {escribirCompletados.length} / {TRADUCCIONES_ESCRIBIR.length + TALLERES_REDACCION.length}
          </span>
        </div>
      </div>

      {/* Onglets */}
      <div className="mt-8 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setPestana('traduccion')}
          className={`rounded-xl px-4 py-2.5 text-sm font-bold transition-all ${
            pestana === 'traduccion' ? 'bg-rojo text-white shadow-calida' : 'bg-white border border-charbon/15 text-charbon'
          }`}
        >
          Traducción y construcción ({TRADUCCIONES_ESCRIBIR.length})
        </button>
        <button
          type="button"
          onClick={() => setPestana('redaccion')}
          className={`rounded-xl px-4 py-2.5 text-sm font-bold transition-all ${
            pestana === 'redaccion' ? 'bg-rojo text-white shadow-calida' : 'bg-white border border-charbon/15 text-charbon'
          }`}
        >
          Redacción guiada ({TALLERES_REDACCION.length} temas)
        </button>
      </div>

      {pestana === 'traduccion' ? (
        <div className="mt-6 rounded-3xl border border-charbon/10 bg-white p-6 shadow-editorial sm:p-8">
          <div className="flex items-center justify-between text-xs font-bold text-charbon/60">
            <span>{tradActual.contexto} · Nivel {tradActual.nivel}</span>
            <div className="flex items-center gap-2">
              {escribirCompletados.includes(tradActual.id) && (
                <span className="rounded-full bg-oliva/15 px-2.5 py-0.5 text-[11px] font-bold text-oliva">
                  Completado
                </span>
              )}
              <span>Ejercicio {idxTrad + 1} de {TRADUCCIONES_ESCRIBIR.length}</span>
            </div>
          </div>

          <p className="mt-4 text-xs font-bold uppercase tracking-wider text-terracotta">
            Traduce al español:
          </p>
          <h2 className="mt-1 font-display text-2xl font-extrabold text-charbon">
            «{tradActual.fr}»
          </h2>
          <p className="mt-2 text-xs text-charbon/70">
            <strong>Pista:</strong> {tradActual.pista}
          </p>

          <form onSubmit={comprobarTraduccion} className="mt-5 space-y-4">
            <label htmlFor="entrada-traduccion" className="sr-only">
              Tu traducción en español
            </label>
            <input
              id="entrada-traduccion"
              type="text"
              value={textoTrad}
              onChange={(e) => {
                setTextoTrad(e.target.value)
                setEstadoTrad(null)
              }}
              placeholder="Escribe la frase en español…"
              className="w-full rounded-xl border border-charbon/15 bg-crema/30 px-4 py-3 text-base text-charbon focus:border-rojo focus:bg-white focus:outline-none"
            />

            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="submit"
                className="rounded-xl bg-rojo px-5 py-2.5 text-sm font-bold text-white shadow-calida hover:bg-[#73121A]"
              >
                Comprobar
              </button>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setIdxTrad((i) => (i - 1 + TRADUCCIONES_ESCRIBIR.length) % TRADUCCIONES_ESCRIBIR.length)
                    setTextoTrad('')
                    setEstadoTrad(null)
                  }}
                  className="rounded-xl border border-charbon/15 px-3.5 py-2 text-xs font-bold text-charbon"
                >
                  Anterior
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIdxTrad((i) => (i + 1) % TRADUCCIONES_ESCRIBIR.length)
                    setTextoTrad('')
                    setEstadoTrad(null)
                  }}
                  className="rounded-xl bg-charbon px-3.5 py-2 text-xs font-bold text-white"
                >
                  Siguiente
                </button>
              </div>
            </div>
          </form>

          {estadoTrad !== null && (
            <div
              className={`mt-5 rounded-2xl border p-4 text-sm ${
                estadoTrad ? 'border-oliva/30 bg-oliva/10 text-oliva' : 'border-rojo/25 bg-rojo/5 text-rojo'
              }`}
              role="status"
            >
              <div className="flex items-center gap-2 font-bold">
                {estadoTrad ? <CheckCircle2 size={18} /> : <XCircle size={18} />}
                <span>{estadoTrad ? '¡Correcto!' : 'Revisa tu respuesta.'}</span>
              </div>
              <p className="mt-1 text-charbon">
                <strong>Modelo sugerido:</strong> {tradActual.modelo}
              </p>
            </div>
          )}
        </div>
      ) : (
        <div className="mt-6 space-y-6">
          <div className="flex flex-wrap gap-2">
            {TALLERES_REDACCION.map((t, i) => {
              const hecho = escribirCompletados.includes(t.id)
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    setIdxRed(i)
                    setTextoRed('')
                    setVerModelo(false)
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-all ${
                    idxRed === i ? 'bg-charbon text-white' : 'bg-white border border-charbon/15 text-charbon'
                  }`}
                >
                  {hecho && <CheckCircle2 size={12} className="text-oliva" />}
                  <span>{t.tipo} ({t.nivel})</span>
                </button>
              )
            })}
          </div>

          <div className="rounded-3xl border border-charbon/10 bg-white p-6 shadow-editorial sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-crema px-3 py-1 text-xs font-bold text-terracotta">
                <Sparkles size={12} />
                <span>{redActual.tipo} · Nivel {redActual.nivel}</span>
              </span>

              <button
                type="button"
                onClick={() => marcarEscribir(redActual.id)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
                  escribirCompletados.includes(redActual.id)
                    ? 'bg-oliva text-white'
                    : 'bg-crema text-charbon hover:bg-oliva/15 hover:text-oliva'
                }`}
              >
                <CheckCircle2 size={13} aria-hidden="true" />
                <span>{escribirCompletados.includes(redActual.id) ? 'Taller completado' : 'Marcar completado'}</span>
              </button>
            </div>

            <h2 className="mt-3 font-display text-2xl font-extrabold text-charbon">
              {redActual.titulo}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-charbon/80">
              {redActual.consignaFr}
            </p>

            {/* Vocabulario útil + Consejos */}
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {redActual.vocabularioUtil && (
                <div className="rounded-2xl bg-crema/40 p-3.5 text-xs">
                  <p className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-rojo">
                    <BookOpen size={13} aria-hidden="true" />
                    <span>Vocabulario útil</span>
                  </p>
                  <p className="mt-1.5 text-charbon/85">{redActual.vocabularioUtil.join(' · ')}</p>
                </div>
              )}
              {redActual.consejos && (
                <div className="rounded-2xl bg-niebla p-3.5 text-xs">
                  <p className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-terracotta">
                    <Lightbulb size={13} aria-hidden="true" />
                    <span>Consejos de redacción</span>
                  </p>
                  <p className="mt-1.5 text-charbon/85">{redActual.consejos}</p>
                </div>
              )}
            </div>

            {/* Conectores útiles */}
            <div className="mt-4">
              <p className="text-[11px] font-bold uppercase tracking-wider text-charbon/60">
                Expresiones y conectores (toca para insertar):
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {redActual.conectores.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setTextoRed((prev) => (prev ? `${prev} ${c}` : c))}
                    className="rounded-lg bg-crema px-2.5 py-1 text-xs font-semibold text-charbon hover:bg-amarillo/40"
                  >
                    + {c}
                  </button>
                ))}
              </div>
            </div>

            <label htmlFor="area-redaccion" className="sr-only">
              Tu redacción en español
            </label>
            <textarea
              id="area-redaccion"
              rows={6}
              value={textoRed}
              onChange={(e) => setTextoRed(e.target.value)}
              placeholder="Redacta tu texto en español aquí…"
              className="mt-5 w-full rounded-2xl border border-charbon/15 bg-crema/20 p-4 text-sm leading-relaxed text-charbon focus:border-rojo focus:bg-white focus:outline-none"
            />

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-bold text-charbon/65">
                Palabras clave sugeridas incluidas: {palabrasDetectadas.length} / {redActual.palabrasClave.length}
              </span>

              <button
                type="button"
                onClick={() => setVerModelo((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-charbon/15 bg-white px-4 py-2 text-xs font-bold text-charbon hover:border-rojo"
              >
                {verModelo ? <EyeOff size={14} /> : <Eye size={14} />}
                <span>{verModelo ? 'Ocultar modelo' : 'Ver modelo de respuesta'}</span>
              </button>
            </div>

            {verModelo && (
              <pre className="mt-4 whitespace-pre-wrap rounded-2xl border border-charbon/10 bg-niebla p-4 font-sans text-sm leading-relaxed text-charbon">
                {redActual.modelo}
              </pre>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
