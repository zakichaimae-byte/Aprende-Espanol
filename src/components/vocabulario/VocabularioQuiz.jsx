import { useMemo, useState } from 'react'
import { Award, RotateCcw, CheckCircle2, XCircle } from 'lucide-react'
import { VOCABULARIO_COMPLETO } from '../../data/vocabulario/index.js'

function construirPreguntas(palabras) {
  const seleccion = palabras.slice(0, 6)
  return seleccion.map((palabra, idx) => {
    const distractores = VOCABULARIO_COMPLETO.filter((p) => p.id !== palabra.id)
      .slice(idx * 3, idx * 3 + 3)
      .map((p) => p.fr)

    // Fallback si moins de 3 distracteurs
    while (distractores.length < 3) {
      distractores.push(`Término ${distractores.length + 1}`)
    }

    const posCorrecta = idx % 4
    const opciones = [...distractores]
    opciones.splice(posCorrecta, 0, palabra.fr)

    return {
      id: palabra.id,
      es: palabra.es,
      ejemplo: palabra.ejemplo,
      opciones,
      correcta: posCorrecta,
    }
  })
}

export default function VocabularioQuiz({ palabras }) {
  const [ronda, setRonda] = useState(0)
  const preguntas = useMemo(() => construirPreguntas(palabras), [palabras, ronda])
  const [indice, setIndice] = useState(0)
  const [seleccion, setSeleccion] = useState(null)
  const [aciertos, setAciertos] = useState(0)
  const [terminado, setTerminado] = useState(false)

  if (!palabras || palabras.length < 2) {
    return (
      <div className="rounded-3xl border border-charbon/10 bg-white p-8 text-center shadow-sm">
        <p className="font-display text-xl font-bold text-charbon">
          Selecciona un filtro con al menos 2 palabras para iniciar el quiz.
        </p>
      </div>
    )
  }

  const actual = preguntas[indice]

  const responder = (idx) => {
    if (seleccion !== null) return
    setSeleccion(idx)
    if (idx === actual.correcta) {
      setAciertos((a) => a + 1)
    }
  }

  const siguiente = () => {
    if (indice + 1 < preguntas.length) {
      setIndice((i) => i + 1)
      setSeleccion(null)
    } else {
      setTerminado(true)
    }
  }

  const reiniciar = () => {
    setIndice(0)
    setSeleccion(null)
    setAciertos(0)
    setTerminado(false)
    setRonda((r) => r + 1)
  }

  if (terminado) {
    return (
      <div className="mx-auto max-w-xl rounded-3xl border border-charbon/10 bg-white p-8 text-center shadow-editorial">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-amarillo text-charbon shadow-dorada">
          <Award size={28} />
        </span>
        <p className="mt-4 text-xs font-bold uppercase tracking-widest text-terracotta">
          Resultado del quiz
        </p>
        <p className="mt-1 font-display text-4xl font-extrabold text-charbon">
          {aciertos} / {preguntas.length}
        </p>
        <button
          type="button"
          onClick={reiniciar}
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-rojo px-6 py-3 text-sm font-bold text-white shadow-calida hover:bg-[#73121A]"
        >
          <RotateCcw size={16} aria-hidden="true" />
          <span>Repetir quiz</span>
        </button>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-2xl rounded-3xl border border-charbon/10 bg-white p-6 shadow-editorial sm:p-8">
      <div className="flex items-center justify-between border-b border-charbon/10 pb-3 text-xs font-bold text-charbon/65">
        <span>Pregunta {indice + 1} de {preguntas.length}</span>
        <span>Aciertos: {aciertos}</span>
      </div>

      <p className="mt-5 text-xs font-bold uppercase tracking-wider text-terracotta">
        ¿Qué significa en francés?
      </p>
      <h3 className="mt-1 font-display text-2xl font-extrabold text-charbon sm:text-3xl">
        {actual.es}
      </h3>
      <p className="mt-2 text-xs italic text-charbon/65">
        Contexto: «{actual.ejemplo}»
      </p>

      <div className="mt-5 grid gap-2.5">
        {actual.opciones.map((op, idx) => {
          const esCorrecta = idx === actual.correcta
          const elegida = seleccion === idx
          let estilo = 'border-charbon/15 bg-white text-charbon hover:border-terracotta hover:bg-crema/40'
          if (seleccion !== null) {
            if (esCorrecta) estilo = 'border-oliva bg-oliva/10 text-oliva font-bold'
            else if (elegida) estilo = 'border-rojo bg-rojo/10 text-rojo'
            else estilo = 'border-charbon/10 bg-white/60 text-charbon/50'
          }

          return (
            <button
              key={`${actual.id}-${idx}`}
              type="button"
              disabled={seleccion !== null}
              onClick={() => responder(idx)}
              className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left text-sm font-semibold transition-all ${estilo}`}
            >
              <span>{op}</span>
              {seleccion !== null && esCorrecta && <CheckCircle2 size={16} />}
              {seleccion !== null && elegida && !esCorrecta && <XCircle size={16} />}
            </button>
          )
        })}
      </div>

      {seleccion !== null && (
        <div className="mt-5 flex justify-end">
          <button
            type="button"
            onClick={siguiente}
            className="rounded-xl bg-rojo px-5 py-2.5 text-sm font-bold text-white shadow-calida hover:bg-[#73121A]"
          >
            {indice + 1 < preguntas.length ? 'Siguiente' : 'Ver resultado'}
          </button>
        </div>
      )}
    </div>
  )
}
