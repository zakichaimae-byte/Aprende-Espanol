// Daily Challenge — défi du jour basé sur DESAFIOS_DEL_DIA
import { useState } from 'react'
import { Flame, CheckCircle2, XCircle, ArrowRight, Trophy } from 'lucide-react'
import { crearPreguntasReto } from '../../utils/juegos.js'
import { useProgreso } from '../../hooks/useProgreso.js'

const mezclar = (arr) => [...arr].sort(() => Math.random() - 0.5)

export default function DailyChallenge({ onFin }) {
  const { racha } = useProgreso()
  // 7 questions from the main pool, shuffled
  const [preguntas] = useState(() => mezclar(crearPreguntasReto()).slice(0, 7))
  const [idx, setIdx] = useState(0)
  const [seleccion, setSeleccion] = useState(null)
  const [puntos, setPuntos] = useState(0)
  const [aciertos, setAciertos] = useState(0)

  const pregunta = preguntas[idx]
  const respondida = seleccion !== null
  const esCorrecta = seleccion === pregunta?.correcta

  const responder = (i) => {
    if (respondida) return
    setSeleccion(i)
    if (i === pregunta.correcta) {
      setPuntos((p) => p + 10)
      setAciertos((a) => a + 1)
    }
  }

  const siguiente = () => {
    if (idx + 1 >= preguntas.length) {
      const total = puntos + (esCorrecta ? 10 : 0)
      const estrellas = aciertos >= 6 ? 3 : aciertos >= 4 ? 2 : aciertos >= 2 ? 1 : 0
      onFin(total, estrellas)
      return
    }
    setIdx((i) => i + 1)
    setSeleccion(null)
  }

  if (!pregunta) return null

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-2 text-sm font-bold text-terracotta">
          <Flame size={16} className="text-rojo" />
          Desafío del día · {preguntas.length} preguntas
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-rojo/10 px-3 py-1 text-sm font-bold text-rojo">
          🔥 {racha.dias} {racha.dias === 1 ? 'día' : 'días'} de racha
        </span>
      </div>

      <div className="h-2 overflow-hidden rounded-full bg-charbon/10">
        <div
          className="h-full rounded-full bg-gradient-to-r from-rojo to-terracotta transition-all duration-300"
          style={{ width: `${(idx / preguntas.length) * 100}%` }}
        />
      </div>

      {/* Question */}
      <div className="rounded-2xl bg-crema/50 p-6 text-center">
        <p className="text-xs font-bold uppercase tracking-wider text-terracotta mb-2">
          Pregunta {idx + 1} de {preguntas.length}
        </p>
        <p className="font-display text-2xl font-extrabold text-charbon">{pregunta.pregunta}</p>
      </div>

      {/* Options */}
      <div className="grid gap-3 sm:grid-cols-2">
        {pregunta.opciones.map((op, i) => {
          const esEsta = seleccion === i
          const correctaEsta = i === pregunta.correcta
          let cls = 'rounded-xl border-2 p-4 text-left text-sm font-semibold transition-all '
          if (!respondida) cls += 'border-charbon/15 bg-white hover:border-rojo/40 hover:bg-rojo/5 cursor-pointer'
          else if (correctaEsta) cls += 'border-oliva bg-oliva/10 text-oliva'
          else if (esEsta) cls += 'border-rojo bg-rojo/10 text-rojo'
          else cls += 'border-charbon/10 bg-white/60 text-charbon/50'
          return (
            <button key={i} type="button" disabled={respondida} onClick={() => responder(i)} className={cls}>
              <span className="flex items-center gap-2">
                {respondida && correctaEsta && <CheckCircle2 size={14} className="text-oliva shrink-0" />}
                {respondida && esEsta && !correctaEsta && <XCircle size={14} className="text-rojo shrink-0" />}
                {op}
              </span>
            </button>
          )
        })}
      </div>

      {/* Feedback */}
      {respondida && (
        <>
          <div className={`rounded-xl p-4 text-sm font-semibold ${esCorrecta ? 'bg-oliva/10 text-oliva' : 'bg-rojo/10 text-rojo'}`}>
            {esCorrecta ? '¡Excelente! +10 puntos' : `Correcto: ${pregunta.opciones[pregunta.correcta]}`}
            {pregunta.explicacion && (
              <p className="mt-1 font-normal text-charbon/70">{pregunta.explicacion}</p>
            )}
          </div>
          <button
            type="button"
            onClick={siguiente}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-rojo to-terracotta px-6 py-3 font-bold text-white transition-all hover:opacity-90 active:scale-95"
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
