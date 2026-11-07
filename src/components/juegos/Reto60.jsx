import { useEffect, useMemo, useRef, useState } from 'react'
import { crearPreguntasReto, estrellasReto } from '../../utils/juegos.js'

const DURACION = 60

export default function Reto60({ onFin }) {
  const preguntas = useMemo(() => crearPreguntasReto(), [])
  const [jugando, setJugando] = useState(false)
  const [restante, setRestante] = useState(DURACION)
  const [q, setQ] = useState(0)
  const [elegida, setElegida] = useState(null)
  const [puntos, setPuntos] = useState(0)
  const [racha, setRacha] = useState(0)
  const ref = useRef({ puntos: 0, racha: 0, fin: 0 })
  const timeout = useRef(null)

  useEffect(() => {
    if (!jugando) return
    ref.current.fin = Date.now() + DURACION * 1000
    const id = setInterval(() => {
      const r = Math.max(0, Math.ceil((ref.current.fin - Date.now()) / 1000))
      setRestante(r)
      if (r === 0) { clearInterval(id); clearTimeout(timeout.current); onFin(ref.current.puntos, estrellasReto(ref.current.puntos)) }
    }, 200)
    return () => { clearInterval(id); clearTimeout(timeout.current) }
  }, [jugando])

  const p = preguntas[q % preguntas.length]
  const elegir = (idx) => {
    if (elegida !== null) return
    setElegida(idx)
    const ok = idx === p.correcta
    if (ok) {
      ref.current.puntos += 10 + (ref.current.racha >= 2 ? 5 : 0)
      ref.current.racha += 1
    } else ref.current.racha = 0
    setPuntos(ref.current.puntos)
    setRacha(ref.current.racha)
    timeout.current = setTimeout(() => { setQ((n) => n + 1); setElegida(null) }, ok ? 350 : 900)
  }

  if (!jugando) {
    return (
      <div className="rounded-2xl border border-charbon/10 bg-white p-8 text-center shadow-sm">
        <p className="font-display text-xl font-bold text-charbon">¿Listo para el desafío?</p>
        <p className="mt-2 text-sm text-charbon/75">El tiempo empieza al pulsar el botón.</p>
        <button
          type="button"
          onClick={() => setJugando(true)}
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-rojo px-8 py-3.5 text-base font-bold text-white shadow-calida transition-all hover:bg-[#72111A] active:scale-95"
        >
          Empezar
        </button>
      </div>
    )
  }

  return (
    <div>
      <div className="flex items-center justify-between rounded-2xl bg-charbon px-6 py-4 text-white shadow-sm" role="status" aria-live="off">
        <span className="font-display text-3xl font-extrabold text-amarillo">{restante} s</span>
        <span className="font-bold text-sm">Puntos: {puntos}{racha >= 3 ? ` · Racha ×${racha}` : ''}</span>
      </div>
      <p className="mt-6 font-display text-2xl font-bold text-charbon">{p.pregunta}</p>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {p.opciones.map((o, idx) => {
          let c = 'border-charbon/15 bg-white text-charbon hover:border-rojo hover:bg-crema/40'
          if (elegida !== null && idx === p.correcta) c = 'border-oliva bg-oliva/10 text-oliva font-bold ring-2 ring-oliva/30'
          else if (elegida === idx) c = 'border-rojo bg-rojo/10 text-rojo font-bold ring-2 ring-rojo/30'
          return <button key={idx} type="button" disabled={elegida !== null} onClick={() => elegir(idx)} className={`rounded-xl border-2 px-4 py-3.5 text-left font-semibold transition-all shadow-sm ${c}`}>{o}</button>
        })}
      </div>
    </div>
  )
}
