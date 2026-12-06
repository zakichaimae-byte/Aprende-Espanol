// Tourism Challenge — quiz centré sur le vocabulaire tourisme
import { useState, useCallback } from 'react'
import { CheckCircle2, XCircle, ArrowRight, Trophy, Plane } from 'lucide-react'
import { DOMINIOS_VOCABULARIO } from '../../data/vocabulario/index.js'

const mezclar = (arr) => [...arr].sort(() => Math.random() - 0.5)

function crearPreguntas(n = 8) {
  const dominio = DOMINIOS_VOCABULARIO.find((d) => d.id === 'turismo')
  if (!dominio) return []
  const pool = mezclar(dominio.palabras).slice(0, n)
  return pool.map((p) => {
    const distractores = mezclar(dominio.palabras.filter((x) => x.id !== p.id))
      .slice(0, 3)
      .map((x) => x.fr)
    const opciones = mezclar([p.fr, ...distractores])
    return {
      es: p.es,
      fr: p.fr,
      categoria: p.categoria,
      ejemplo: p.ejemplo,
      opciones,
      correcta: opciones.indexOf(p.fr),
    }
  })
}

export default function TourismChallenge({ onFin }) {
  const [preguntas] = useState(() => crearPreguntas(8))
  const [idx, setIdx] = useState(0)
  const [seleccion, setSeleccion] = useState(null)
  const [puntos, setPuntos] = useState(0)
  const [aciertos, setAciertos] = useState(0)
  const [verEjemplo, setVerEjemplo] = useState(false)

  const pregunta = preguntas[idx]
  const respondida = seleccion !== null
  const esCorrecta = seleccion === pregunta?.correcta

  const responder = useCallback(
    (i) => {
      if (respondida) return
      setSeleccion(i)
      if (i === pregunta.correcta) {
        setPuntos((p) => p + 20)
        setAciertos((a) => a + 1)
      }
    },
    [respondida, pregunta]
  )

  const siguiente = () => {
    if (idx + 1 >= preguntas.length) {
      const total = puntos + (esCorrecta ? 20 : 0)
      const estrellas = aciertos >= 7 ? 3 : aciertos >= 5 ? 2 : aciertos >= 3 ? 1 : 0
      onFin(total, estrellas)
      return
    }
    setIdx((i) => i + 1)
    setSeleccion(null)
    setVerEjemplo(false)
  }

  if (!pregunta) return null

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between text-sm font-bold text-charbon/70">
        <span className="inline-flex items-center gap-1.5">
          <Plane size={14} className="text-terracotta" />
          Español para el Turismo
        </span>
        <span className="text-rojo">{puntos} pts</span>
      </div>

      <div className="h-2 overflow-hidden rounded-full bg-charbon/10">
        <div
          className="h-full rounded-full bg-terracotta transition-all duration-300"
          style={{ width: `${(idx / preguntas.length) * 100}%` }}
        />
      </div>

      <div className="rounded-2xl bg-crema/50 p-6 text-center">
        <p className="text-xs font-bold uppercase tracking-wider text-terracotta mb-1">
          {pregunta.categoria} · pregunta {idx + 1}/{preguntas.length}
        </p>
        <p className="font-display text-3xl font-extrabold text-charbon">{pregunta.es}</p>
        <p className="mt-2 text-sm text-charbon/60">¿Cuál es la traducción en francés?</p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {pregunta.opciones.map((op, i) => {
          const esEsta = seleccion === i
          const correctaEsta = i === pregunta.correcta
          let cls = 'rounded-xl border-2 p-4 text-left font-semibold transition-all '
          if (!respondida) cls += 'border-charbon/15 bg-white hover:border-terracotta/50 hover:bg-terracotta/5 cursor-pointer'
          else if (correctaEsta) cls += 'border-oliva bg-oliva/10 text-oliva'
          else if (esEsta) cls += 'border-rojo bg-rojo/10 text-rojo'
          else cls += 'border-charbon/10 bg-white/60 text-charbon/50'
          return (
            <button key={i} type="button" disabled={respondida} onClick={() => responder(i)} className={cls}>
              <span className="flex items-center gap-2">
                {respondida && correctaEsta && <CheckCircle2 size={16} className="text-oliva shrink-0" />}
                {respondida && esEsta && !correctaEsta && <XCircle size={16} className="text-rojo shrink-0" />}
                {op}
              </span>
            </button>
          )
        })}
      </div>

      {respondida && (
        <>
          <div className={`rounded-xl p-4 text-sm font-semibold ${esCorrecta ? 'bg-oliva/10 text-oliva' : 'bg-rojo/10 text-rojo'}`}>
            {esCorrecta ? '¡Perfecto! +20 puntos' : `Respuesta correcta: ${pregunta.fr}`}
          </div>
          {!verEjemplo && (
            <button type="button" onClick={() => setVerEjemplo(true)} className="text-sm font-bold text-terracotta underline underline-offset-4">
              Ver ejemplo en contexto
            </button>
          )}
          {verEjemplo && (
            <div className="rounded-xl bg-crema/70 p-4 text-sm text-charbon/80 italic">
              «{pregunta.ejemplo}»
            </div>
          )}
          <button
            type="button"
            onClick={siguiente}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-charbon px-6 py-3 font-bold text-white transition-all hover:bg-terracotta active:scale-95"
          >
            {idx + 1 < preguntas.length ? (
              <><span>Siguiente</span><ArrowRight size={16} /></>
            ) : (
              <><Trophy size={16} /><span>Ver resultado</span></>
            )}
          </button>
        </>
      )}
    </div>
  )
}
