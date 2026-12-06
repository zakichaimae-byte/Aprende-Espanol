import { useMemo, useState } from 'react'
import { Check, X } from 'lucide-react'
import { nombreCorto } from '../data/clases.js'

const mezclar = (arr) => [...arr].sort(() => Math.random() - 0.5)

// Formatos de ejercicio. Cada uno llama a onResponder(ok) una sola vez.
export function Opciones({ item, onResponder, bloqueado }) {
  const [elegida, setElegida] = useState(null)
  const elegir = (idx) => {
    if (bloqueado) return
    setElegida(idx)
    onResponder(idx === item.correcta)
  }

  return (
    <div className="mt-5 grid gap-3 sm:grid-cols-2">
      {item.opciones.map((o, idx) => {
        let c = 'border-charbon/15 bg-white text-charbon hover:border-rojo/50 hover:bg-crema/40'
        if (bloqueado && idx === item.correcta) {
          c = 'border-oliva bg-oliva/10 text-oliva font-bold ring-2 ring-oliva/30'
        } else if (bloqueado && idx === elegida) {
          c = 'border-rojo bg-rojo/10 text-rojo font-bold ring-2 ring-rojo/30'
        }

        return (
          <button
            key={idx}
            type="button"
            disabled={bloqueado}
            onClick={() => elegir(idx)}
            className={`rounded-lg border-2 px-4 py-3.5 text-left font-semibold transition-all duration-150 shadow-sm ${c}`}
          >
            {o}
          </button>
        )
      })}
    </div>
  )
}

export function Tokens({ item, onResponder, bloqueado }) {
  const [elegida, setElegida] = useState(null)
  const elegir = (idx) => {
    if (bloqueado) return
    setElegida(idx)
    onResponder(idx === item.correcta)
  }

  return (
    <div className="mt-5 flex flex-wrap gap-2.5">
      {item.tokens.map((w, idx) => {
        let c = 'border-charbon/15 bg-white text-charbon hover:border-rojo hover:bg-crema'
        if (bloqueado && idx === item.correcta) {
          c = 'border-oliva bg-oliva/10 text-oliva font-bold ring-2 ring-oliva/30'
        } else if (bloqueado && idx === elegida) {
          c = 'border-rojo bg-rojo/10 text-rojo font-bold ring-2 ring-rojo/30'
        }

        return (
          <button
            key={idx}
            type="button"
            disabled={bloqueado}
            onClick={() => elegir(idx)}
            className={`rounded-lg border-2 px-4 py-2.5 font-display text-xl font-bold transition-all shadow-sm ${c}`}
          >
            {w}
          </button>
        )
      })}
    </div>
  )
}

export function Asignar({ item, onResponder, bloqueado }) {
  const [resp, setResp] = useState({})
  const completo = item.palabras.every((_, n) => resp[n])
  const comprobar = () => onResponder(item.palabras.every((p, n) => resp[n] === p.clase))

  return (
    <div className="mt-5">
      <ul className="grid gap-3 sm:grid-cols-2">
        {item.palabras.map((p, n) => {
          const ok = bloqueado && resp[n] === p.clase
          const ko = bloqueado && resp[n] !== p.clase
          return (
            <li
              key={n}
              className={`flex items-center justify-between gap-3 rounded-xl border-2 px-4 py-3 shadow-sm transition-all ${
                ok
                  ? 'border-oliva bg-oliva/10 text-oliva'
                  : ko
                  ? 'border-rojo bg-rojo/10 text-rojo'
                  : 'border-charbon/15 bg-white text-charbon'
              }`}
            >
              <span className="font-display text-xl font-bold">{p.t}</span>
              {bloqueado ? (
                <span className="flex items-center gap-1.5 text-sm font-bold">
                  {ok ? (
                    <Check size={18} className="text-oliva" aria-label="Correcto" />
                  ) : (
                    <X size={18} className="text-rojo" aria-label="Incorrecto" />
                  )}
                  <span>{nombreCorto(p.clase)}</span>
                </span>
              ) : (
                <select
                  aria-label={`Clase de «${p.t}»`}
                  value={resp[n] ?? ''}
                  onChange={(e) => setResp({ ...resp, [n]: e.target.value })}
                  className="rounded-lg border border-charbon/20 bg-crema/60 px-3 py-1.5 text-sm font-semibold text-charbon focus:ring-2 focus:ring-terracotta"
                >
                  <option value="" disabled>Elige…</option>
                  {item.categorias.map((c) => (
                    <option key={c} value={c}>
                      {nombreCorto(c)}
                    </option>
                  ))}
                </select>
              )}
            </li>
          )
        })}
      </ul>
      {!bloqueado && (
        <button
          type="button"
          disabled={!completo}
          onClick={comprobar}
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-rojo px-6 py-3 font-bold text-white shadow-calida transition-all hover:bg-[#72111A] disabled:opacity-40"
        >
          Comprobar
        </button>
      )}
    </div>
  )
}

export function Asociar({ item, onResponder, bloqueado }) {
  const [resp, setResp] = useState({})
  const opcionesFr = useMemo(() => mezclar(item.pares.map((p) => p.fr)), [item])
  const completo = item.pares.every((_, n) => resp[n])
  const comprobar = () => onResponder(item.pares.every((p, n) => resp[n] === p.fr))

  return (
    <div className="mt-5">
      <ul className="grid gap-3">
        {item.pares.map((p, n) => {
          const ok = bloqueado && resp[n] === p.fr
          const ko = bloqueado && resp[n] !== p.fr
          return (
            <li
              key={p.es}
              className={`flex flex-wrap items-center justify-between gap-3 rounded-xl border-2 px-4 py-3 shadow-sm ${
                ok
                  ? 'border-oliva bg-oliva/10 text-oliva'
                  : ko
                  ? 'border-rojo bg-rojo/10 text-rojo'
                  : 'border-charbon/15 bg-white text-charbon'
              }`}
            >
              <span className="font-display text-lg font-bold">{p.es}</span>
              {bloqueado ? (
                <span className="flex items-center gap-1.5 text-sm font-bold">
                  {ok ? <Check size={16} /> : <X size={16} />}
                  <span>{p.fr}</span>
                </span>
              ) : (
                <select
                  aria-label={`Traducción de «${p.es}»`}
                  value={resp[n] ?? ''}
                  onChange={(e) => setResp({ ...resp, [n]: e.target.value })}
                  className="rounded-lg border border-charbon/20 bg-crema/60 px-3 py-1.5 text-sm font-semibold text-charbon"
                >
                  <option value="" disabled>Elige traducción…</option>
                  {opcionesFr.map((fr) => (
                    <option key={fr} value={fr}>
                      {fr}
                    </option>
                  ))}
                </select>
              )}
            </li>
          )
        })}
      </ul>
      {!bloqueado && (
        <button
          type="button"
          disabled={!completo}
          onClick={comprobar}
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-rojo px-6 py-3 font-bold text-white shadow-calida transition-all hover:bg-[#72111A] disabled:opacity-40"
        >
          Comprobar
        </button>
      )}
    </div>
  )
}

export const RENDER = {
  qcm: Opciones,
  completar: Opciones,
  corregir: Opciones,
  conjugacion: Opciones,
  vocabulario: Opciones,
  comprension: Opciones,
  identificacion: Tokens,
  clasificacion: Asignar,
  analisis: Asignar,
  asociacion: Asociar,
}
