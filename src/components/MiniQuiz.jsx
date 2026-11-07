import { useState } from 'react'
import { CheckCircle2, XCircle, RotateCcw, Award } from 'lucide-react'

// Mini ejercicio: una pregunta cada vez, corrección inmediata, explicación y puntuación.
export default function MiniQuiz({ preguntas, onTerminar }) {
  const [i, setI] = useState(0)
  const [elegida, setElegida] = useState(null)
  const [aciertos, setAciertos] = useState(0)
  const [fin, setFin] = useState(false)

  const p = preguntas[i]
  const corregida = elegida !== null

  const elegir = (idx) => {
    if (corregida) return
    setElegida(idx)
    if (idx === p.correcta) setAciertos((a) => a + 1)
  }

  const siguiente = () => {
    if (i + 1 < preguntas.length) {
      setI(i + 1)
      setElegida(null)
    } else {
      setFin(true)
      onTerminar?.(aciertos)
    }
  }

  const reiniciar = () => {
    setI(0)
    setElegida(null)
    setAciertos(0)
    setFin(false)
  }

  if (fin) {
    const perfecto = aciertos === preguntas.length
    return (
      <div className="rounded-2xl border border-charbon/10 bg-white p-8 text-center shadow-sm" role="status">
        <span className={`mx-auto grid h-14 w-14 place-items-center rounded-2xl ${perfecto ? 'bg-amarillo text-charbon' : 'bg-crema text-rojo'}`}>
          <Award size={28} />
        </span>
        <p className="mt-4 font-display text-4xl font-extrabold text-charbon">{aciertos} / {preguntas.length}</p>
        <p className="mt-2 text-base text-charbon/75">
          {perfecto ? '¡Excelente trabajo! Has respondido correctamente a todas las preguntas.' : 'Buen intento. Repasa los puntos clave de la lección y vuelve a probar.'}
        </p>
        <button
          type="button"
          onClick={reiniciar}
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-charbon px-5 py-3 text-sm font-bold text-white shadow-sm transition-all hover:bg-rojo active:scale-95"
        >
          <RotateCcw size={16} aria-hidden="true" />
          <span>Volver a empezar</span>
        </button>
      </div>
    )
  }

  return (
    <div>
      <div className="flex items-center justify-between border-b border-charbon/10 pb-3">
        <span className="text-xs font-bold uppercase tracking-wider text-terracotta">
          Autoevaluación rápida
        </span>
        <p className="text-xs font-bold text-charbon/60">
          Pregunta {i + 1} de {preguntas.length}
        </p>
      </div>

      <p className="mt-4 font-display text-xl font-bold text-charbon sm:text-2xl">
        {p.pregunta}
      </p>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {p.opciones.map((o, idx) => {
          let clase = 'border-charbon/15 bg-white text-charbon hover:border-rojo/40 hover:bg-crema/40'
          if (corregida && idx === p.correcta) {
            clase = 'border-oliva bg-oliva/10 text-oliva font-bold ring-2 ring-oliva/30'
          } else if (corregida && idx === elegida) {
            clase = 'border-rojo bg-rojo/10 text-rojo font-bold ring-2 ring-rojo/30'
          }

          return (
            <button
              key={idx}
              type="button"
              onClick={() => elegir(idx)}
              disabled={corregida}
              className={`flex items-center justify-between gap-3 rounded-xl border-2 px-4 py-3.5 text-left font-semibold transition-all duration-150 ${clase}`}
            >
              <span>{o}</span>
              {corregida && idx === p.correcta && (
                <CheckCircle2 size={20} className="text-oliva shrink-0" aria-label="Respuesta correcta" />
              )}
              {corregida && idx === elegida && idx !== p.correcta && (
                <XCircle size={20} className="text-rojo shrink-0" aria-label="Respuesta incorrecta" />
              )}
            </button>
          )
        })}
      </div>

      {corregida && (
        <div className="mt-5 rounded-2xl border border-charbon/10 bg-niebla p-5 shadow-sm" role="status">
          <p className="font-display text-lg font-bold text-charbon">
            {elegida === p.correcta ? '¡Correcto!' : `Incorrecto. La respuesta es: ${p.opciones[p.correcta]}.`}
          </p>
          <p className="mt-1 text-sm leading-relaxed text-charbon/80">
            {p.explicacion}
          </p>
          <button
            type="button"
            onClick={siguiente}
            className="mt-4 inline-flex items-center gap-2 rounded-xl bg-rojo px-6 py-2.5 text-sm font-bold text-white shadow-calida transition-all hover:bg-[#72111A] active:scale-95"
          >
            <span>{i + 1 < preguntas.length ? 'Siguiente' : 'Ver resultado'}</span>
          </button>
        </div>
      )}
    </div>
  )
}
