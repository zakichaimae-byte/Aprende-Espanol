// Vocabulary Challenge — quiz multi-domaine (tourisme + tech + data)
import { useState, useCallback } from 'react'
import { CheckCircle2, XCircle, ArrowRight, Trophy } from 'lucide-react'
import { VOCABULARIO_COMPLETO } from '../../data/vocabulario/index.js'

const mezclar = (arr) => [...arr].sort(() => Math.random() - 0.5)

function crearPreguntas(n = 10) {
  const pool = mezclar(VOCABULARIO_COMPLETO).slice(0, n)
  return pool.map((p) => {
    const distractores = mezclar(
      VOCABULARIO_COMPLETO.filter((x) => x.id !== p.id)
    )
      .slice(0, 3)
      .map((x) => x.fr)
    const opciones = mezclar([p.fr, ...distractores])
    return { es: p.es, fr: p.fr, dominio: p.dominio, opciones, correcta: opciones.indexOf(p.fr) }
  })
}

export default function VocabularyChallenge({ onFin }) {
  const [preguntas] = useState(() => crearPreguntas(10))
  const [idx, setIdx] = useState(0)
  const [seleccion, setSeleccion] = useState(null)
  const [puntos, setPuntos] = useState(0)
  const [aciertos, setAciertos] = useState(0)

  const pregunta = preguntas[idx]
  const respondida = seleccion !== null
  const esCorrecta = seleccion === pregunta?.correcta

  const responder = useCallback(
    (i) => {
      if (respondida) return
      setSeleccion(i)
      if (i === pregunta.correcta) {
        setPuntos((p) => p + 15)
        setAciertos((a) => a + 1)
      }
    },
    [respondida, pregunta]
  )

  const siguiente = () => {
    if (idx + 1 >= preguntas.length) {
      const estrellas = aciertos >= 9 ? 3 : aciertos >= 6 ? 2 : aciertos >= 3 ? 1 : 0
      onFin(puntos + (esCorrecta ? 15 : 0), estrellas)
      return
    }
    setIdx((i) => i + 1)
    setSeleccion(null)
  }

  if (!pregunta) return null

  return (
    <div className="space-y-6">
      {/* Progression */}
      <div className="flex items-center justify-between text-sm font-bold text-charbon/70">
        <span>Pregunta {idx + 1} de {preguntas.length}</span>
        <span className="text-rojo">{puntos} pts</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-charbon/10">
        <div
          className="h-full rounded-full bg-rojo transition-all duration-300"
          style={{ width: `${((idx) / preguntas.length) * 100}%` }}
        />
      </div>

      {/* Question */}
      <div className="rounded-2xl bg-crema/50 p-6 text-center">
        <p className="text-xs font-bold uppercase tracking-wider text-terracotta mb-1">
          Domaine : {pregunta.dominio}
        </p>
        <p className="font-display text-3xl font-extrabold text-charbon">{pregunta.es}</p>
        <p className="mt-2 text-sm text-charbon/60">¿Cuál es la traducción correcta en francés?</p>
      </div>

      {/* Options */}
      <div className="grid gap-3 sm:grid-cols-2">
        {pregunta.opciones.map((op, i) => {
          const esEsta = seleccion === i
          const correctaEsta = i === pregunta.correcta
          let cls = 'rounded-xl border-2 p-4 text-left font-semibold transition-all '
          if (!respondida) cls += 'border-charbon/15 bg-white hover:border-rojo/50 hover:bg-rojo/5 cursor-pointer'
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

      {/* Feedback + Next */}
      {respondida && (
        <div className={`rounded-xl p-4 text-sm font-semibold ${esCorrecta ? 'bg-oliva/10 text-oliva' : 'bg-rojo/10 text-rojo'}`}>
          {esCorrecta ? '¡Correcto! +15 puntos' : `La respuesta correcta es: ${pregunta.fr}`}
        </div>
      )}
      {respondida && (
        <button
          type="button"
          onClick={siguiente}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-charbon px-6 py-3 font-bold text-white transition-all hover:bg-rojo active:scale-95"
        >
          {idx + 1 < preguntas.length ? (
            <><span>Siguiente</span><ArrowRight size={16} /></>
          ) : (
            <><Trophy size={16} /><span>Ver resultado</span></>
          )}
        </button>
      )}
    </div>
  )
}
