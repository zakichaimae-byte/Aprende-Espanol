import { useMemo, useState } from 'react'
import { FRASES_BUILDER } from '../../data/juegos.js'
import { mezclar } from '../../utils/flashcards.js'
import { estrellasPor } from '../../utils/juegos.js'

const RONDAS = 5
const formatear = (palabras) => {
  const s = palabras.join(' ')
  return s.charAt(0).toUpperCase() + s.slice(1) + '.'
}
const barajar = (tokens) => {
  let b = mezclar(tokens)
  if (b.join() === tokens.join()) b = mezclar(tokens)
  return b
}

export default function SentenceBuilder({ onFin }) {
  const frases = useMemo(() => mezclar(FRASES_BUILDER).slice(0, RONDAS), [])
  const [i, setI] = useState(0)
  const [puntos, setPuntos] = useState(0)
  const [aciertos, setAciertos] = useState(0)
  const [colocadas, setColocadas] = useState([])
  const [res, setRes] = useState(null)

  const frase = frases[i]
  const banco = useMemo(() => barajar(frase.validas[0]), [i])

  const comprobar = () => {
    const intento = colocadas.map((k) => banco[k].toLowerCase())
    const ok = frase.validas.some((v) => v.map((w) => w.toLowerCase()).join(' ') === intento.join(' '))
    setRes(ok)
    if (ok) { setPuntos((p) => p + 20); setAciertos((a) => a + 1) }
  }
  const siguiente = () => {
    if (i + 1 < RONDAS) { setI(i + 1); setColocadas([]); setRes(null) }
    else onFin(puntos, estrellasPor(aciertos / RONDAS))
  }

  return (
    <div>
      <p className="text-sm font-semibold text-charbon/75">Frase {i + 1} de {RONDAS} · Puntos: {puntos}</p>
      <p className="mt-2 font-display text-2xl font-bold text-charbon">Forma una frase con estas palabras.</p>

      <div className="mt-5 flex min-h-[72px] flex-wrap items-center gap-2.5 rounded-2xl border-2 border-dashed border-charbon/20 bg-crema/40 p-4" aria-label="Tu frase">
        {colocadas.length === 0 && <span className="text-sm font-medium text-charbon/50">Toca las palabras de abajo para añadirlas a la oración…</span>}
        {colocadas.map((k, pos) => (
          <button key={k} type="button" disabled={res !== null} onClick={() => setColocadas(colocadas.filter((_, n) => n !== pos))} className="rounded-xl bg-rojo px-4 py-2 font-display text-xl font-bold text-white shadow-sm transition-all hover:bg-[#72111A]">{banco[k]}</button>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap gap-2.5" aria-label="Palabras disponibles">
        {banco.map((w, k) => (
          <button key={k} type="button" disabled={colocadas.includes(k) || res !== null} onClick={() => setColocadas([...colocadas, k])}
            className="rounded-xl border-2 border-charbon/15 bg-white px-4 py-2 font-display text-xl font-bold text-charbon shadow-sm hover:border-terracotta hover:bg-crema disabled:opacity-30">{w}</button>
        ))}
      </div>

      {res === null ? (
        <div className="mt-6 flex gap-3">
          <button type="button" disabled={colocadas.length !== banco.length} onClick={comprobar} className="rounded-xl bg-rojo px-6 py-3 font-bold text-white shadow-calida transition-all hover:bg-[#72111A] disabled:opacity-40">Comprobar</button>
          <button type="button" disabled={colocadas.length === 0} onClick={() => setColocadas([])} className="rounded-xl border border-charbon/15 bg-white px-5 py-3 font-bold text-charbon shadow-sm hover:bg-crema disabled:opacity-40">Borrar</button>
        </div>
      ) : (
        <div className="mt-6 rounded-2xl border border-charbon/10 bg-niebla p-5 shadow-sm" role="status">
          <p className={`font-display text-lg font-bold ${res ? 'text-oliva' : 'text-rojo'}`}>{res ? '¡Correcto! +20 puntos' : 'Incorrecto.'}</p>
          {!res && <p className="mt-1 text-sm text-charbon/80">Una frase correcta: <strong className="text-charbon">{formatear(frase.validas[0])}</strong></p>}
          <button type="button" onClick={siguiente} className="mt-4 inline-flex items-center gap-2 rounded-xl bg-rojo px-6 py-2.5 text-sm font-bold text-white shadow-calida transition-all hover:bg-[#72111A] active:scale-95">{i + 1 < RONDAS ? 'Siguiente' : 'Ver resultado'}</button>
        </div>
      )}
    </div>
  )
}
