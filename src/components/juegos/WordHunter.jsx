import { useEffect, useMemo, useRef, useState } from 'react'
import { FRASES_HUNTER } from '../../data/juegos.js'
import { nombreCorto } from '../../data/clases.js'
import { mezclar } from '../../utils/flashcards.js'
import { estrellasPor } from '../../utils/juegos.js'

const RONDAS = 6

export default function WordHunter({ onFin }) {
  const rondas = useMemo(
    () => mezclar(FRASES_HUNTER).slice(0, RONDAS).map((f) => {
      const n = {}
      f.palabras.forEach((p) => { n[p.clase] = (n[p.clase] ?? 0) + 1 })
      const unicas = Object.keys(n).filter((c) => n[c] === 1)
      return { ...f, objetivo: unicas[Math.floor(Math.random() * unicas.length)] }
    }),
    []
  )
  const [i, setI] = useState(0)
  const [puntos, setPuntos] = useState(0)
  const [aciertos, setAciertos] = useState(0)
  const [elegida, setElegida] = useState(null)
  const [bonus, setBonus] = useState(false)
  const inicio = useRef(Date.now())
  useEffect(() => { inicio.current = Date.now() }, [i])

  const r = rondas[i]
  const elegir = (idx) => {
    if (elegida !== null) return
    setElegida(idx)
    if (r.palabras[idx].clase === r.objetivo) {
      const rapido = Date.now() - inicio.current <= 5000
      setBonus(rapido)
      setPuntos((p) => p + 10 + (rapido ? 5 : 0))
      setAciertos((a) => a + 1)
    }
  }
  const siguiente = () => {
    if (i + 1 < RONDAS) { setI(i + 1); setElegida(null); setBonus(false) }
    else onFin(puntos, estrellasPor(aciertos / RONDAS))
  }
  const ok = elegida !== null && r.palabras[elegida].clase === r.objetivo

  return (
    <div>
      <p className="text-sm font-semibold text-charbon/75">Ronda {i + 1} de {RONDAS} · Puntos: {puntos}</p>
      <p className="mt-3 font-display text-2xl font-bold text-charbon">
        Toca el <span className="rounded-lg bg-amarillo px-2.5 py-0.5 text-charbon shadow-sm">{nombreCorto(r.objetivo)}</span>
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        {r.palabras.map((p, idx) => {
          let c = 'border-charbon/15 bg-white text-charbon hover:border-rojo hover:bg-crema'
          if (elegida !== null && p.clase === r.objetivo) c = 'border-oliva bg-oliva/10 text-oliva font-bold ring-2 ring-oliva/30'
          else if (elegida === idx) c = 'border-rojo bg-rojo/10 text-rojo font-bold ring-2 ring-rojo/30'
          return (
            <button
              key={idx}
              type="button"
              disabled={elegida !== null}
              onClick={() => elegir(idx)}
              className={`rounded-xl border-2 px-4 py-2.5 font-display text-2xl font-bold transition-all shadow-sm ${c}`}
            >
              {p.t}
            </button>
          )
        })}
      </div>
      {elegida !== null && (
        <div className="mt-6 rounded-2xl border border-charbon/10 bg-niebla p-5 shadow-sm" role="status">
          <p className={`font-display text-lg font-bold ${ok ? 'text-oliva' : 'text-rojo'}`}>
            {ok
              ? `¡Correcto! +${bonus ? 15 : 10} puntos${bonus ? ' (bonus de rapidez)' : ''}`
              : `Incorrecto. «${r.palabras[elegida].t}» es ${nombreCorto(r.palabras[elegida].clase)}.`}
          </p>
          <button
            type="button"
            onClick={siguiente}
            className="mt-4 inline-flex items-center gap-2 rounded-xl bg-rojo px-6 py-2.5 text-sm font-bold text-white shadow-calida transition-all hover:bg-[#72111A] active:scale-95"
          >
            {i + 1 < RONDAS ? 'Siguiente' : 'Ver resultado'}
          </button>
        </div>
      )}
    </div>
  )
}
