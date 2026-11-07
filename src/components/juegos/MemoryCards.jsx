import { useEffect, useMemo, useRef, useState } from 'react'
import { CLASES, nombreCorto } from '../../data/clases.js'
import { mezclar } from '../../utils/flashcards.js'
import { palabraEjemplo } from '../../utils/juegos.js'

const PAREJAS = 6

export default function MemoryCards({ onFin }) {
  const cartas = useMemo(
    () => mezclar(mezclar(CLASES).slice(0, PAREJAS).flatMap((c) => [
      { id: `${c.id}-c`, clase: c.id, texto: nombreCorto(c.id), tipo: 'clase' },
      { id: `${c.id}-p`, clase: c.id, texto: palabraEjemplo(c), tipo: 'ejemplo' },
    ])),
    []
  )
  const [abiertas, setAbiertas] = useState([])
  const [resueltas, setResueltas] = useState([])
  const [movs, setMovs] = useState(0)
  const [bloqueo, setBloqueo] = useState(false)
  const timer = useRef(null)
  useEffect(() => () => clearTimeout(timer.current), [])

  const puntos = Math.max(20, 130 - movs * 6)

  useEffect(() => {
    if (resueltas.length === PAREJAS) {
      const t = setTimeout(() => onFin(Math.max(20, 130 - movs * 6), movs <= 8 ? 3 : movs <= 12 ? 2 : 1), 700)
      return () => clearTimeout(t)
    }
  }, [resueltas.length])

  const abrir = (idx) => {
    const c = cartas[idx]
    if (bloqueo || abiertas.includes(idx) || resueltas.includes(c.clase)) return
    const nuevas = [...abiertas, idx]
    setAbiertas(nuevas)
    if (nuevas.length === 2) {
      setMovs((m) => m + 1)
      const [a, b] = nuevas.map((k) => cartas[k])
      if (a.clase === b.clase) { setResueltas((r) => [...r, a.clase]); setAbiertas([]) }
      else { setBloqueo(true); timer.current = setTimeout(() => { setAbiertas([]); setBloqueo(false) }, 900) }
    }
  }

  return (
    <div>
      <p className="text-sm font-semibold text-charbon/75" role="status">Movimientos: {movs} · Parejas: {resueltas.length} de {PAREJAS}{movs > 0 ? ` · Puntos si terminas ahora: ${puntos}` : ''}</p>
      <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-4">
        {cartas.map((c, idx) => {
          const visible = abiertas.includes(idx) || resueltas.includes(c.clase)
          const hecha = resueltas.includes(c.clase)
          return (
            <button key={c.id} type="button" onClick={() => abrir(idx)} aria-label={visible ? `${c.tipo === 'clase' ? 'Clase' : 'Ejemplo'}: ${c.texto}` : 'Carta boca abajo'}
              className={`grid h-24 place-items-center rounded-2xl border-2 p-2 text-center font-display text-lg font-bold transition-all sm:h-28 sm:text-xl shadow-sm ${hecha ? 'border-oliva bg-oliva/10 text-oliva' : visible ? 'border-rojo bg-white text-charbon shadow-editorial' : 'border-charbon bg-charbon text-amarillo hover:bg-rojo hover:border-rojo shadow-sm'}`}>
              {visible ? <span>{c.texto}<span className="mt-1 block font-sans text-xs font-semibold text-charbon/60">{c.tipo === 'clase' ? 'clase' : 'ejemplo'}</span></span> : <span className="font-display text-3xl font-extrabold text-amarillo">Ñ</span>}
            </button>
          )
        })}
      </div>
    </div>
  )
}
