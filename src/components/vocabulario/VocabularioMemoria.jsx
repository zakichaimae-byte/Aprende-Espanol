import { useMemo, useState } from 'react'
import { CheckCircle2, RotateCcw, Sparkles, Volume2 } from 'lucide-react'

const mezclar = (arr) => [...arr].sort(() => Math.random() - 0.5)

export default function VocabularioMemoria({ palabras, pronunciar }) {
  const [ronda, setRonda] = useState(0)

  const grupo = useMemo(() => {
    const seleccion = mezclar(palabras).slice(0, 6)
    return {
      es: seleccion,
      fr: mezclar(seleccion),
    }
  }, [palabras, ronda])

  const [esActivo, setEsActivo] = useState(null)
  const [emparejadas, setEmparejadas] = useState([])
  const [errorPair, setErrorPair] = useState(null)
  const [intentos, setIntentos] = useState(0)

  if (palabras.length < 3) {
    return (
      <div className="rounded-3xl border border-charbon/10 bg-white p-8 text-center shadow-sm">
        <p className="font-display text-xl font-bold text-charbon">
          Selecciona al menos 3 palabras para jugar a asociar términos.
        </p>
      </div>
    )
  }

  const seleccionarFr = (itemFr) => {
    if (!esActivo || emparejadas.includes(itemFr.id)) return
    setIntentos((n) => n + 1)
    if (esActivo.id === itemFr.id) {
      setEmparejadas((prev) => [...prev, itemFr.id])
      setEsActivo(null)
      setErrorPair(null)
    } else {
      setErrorPair(itemFr.id)
      setTimeout(() => setErrorPair(null), 650)
    }
  }

  const terminado = emparejadas.length === grupo.es.length && grupo.es.length > 0

  const reiniciar = () => {
    setEmparejadas([])
    setEsActivo(null)
    setErrorPair(null)
    setIntentos(0)
    setRonda((r) => r + 1)
  }

  return (
    <div className="rounded-3xl border border-charbon/10 bg-white p-6 shadow-editorial sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-charbon/10 pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-terracotta">
            <Sparkles size={13} aria-hidden="true" />
            <span>Ejercicio de memorización</span>
          </span>
          <h2 className="mt-1 font-display text-xl font-extrabold text-charbon">
            Asocia cada palabra con su traducción
          </h2>
        </div>
        <span className="rounded-full bg-crema px-3.5 py-1 text-xs font-bold text-charbon">
          Parejas: {emparejadas.length} / {grupo.es.length} · Intentos: {intentos}
        </span>
      </div>

      {terminado ? (
        <div className="mt-6 rounded-2xl border border-oliva/30 bg-oliva/10 p-6 text-center" role="status">
          <CheckCircle2 size={32} className="mx-auto text-oliva" aria-hidden="true" />
          <p className="mt-2 font-display text-2xl font-extrabold text-charbon">
            ¡Serie completada!
          </p>
          <p className="mt-1 text-sm text-charbon/75">
            Has emparejado {grupo.es.length} términos en {intentos} intentos.
          </p>
          <button
            type="button"
            onClick={reiniciar}
            className="mt-4 inline-flex items-center gap-2 rounded-xl bg-rojo px-5 py-2.5 text-sm font-bold text-white shadow-calida"
          >
            <RotateCcw size={15} aria-hidden="true" />
            <span>Nueva serie</span>
          </button>
        </div>
      ) : (
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div className="space-y-2.5">
            <p className="text-xs font-bold uppercase tracking-wider text-charbon/60">1. Elige en español</p>
            {grupo.es.map((item) => {
              const ok = emparejadas.includes(item.id)
              const sel = esActivo?.id === item.id
              return (
                <div key={item.id} className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={ok}
                    onClick={() => setEsActivo(item)}
                    className={`flex-1 rounded-xl border-2 px-4 py-3 text-left text-sm font-bold transition-all ${
                      ok
                        ? 'border-oliva/30 bg-oliva/10 text-oliva'
                        : sel
                        ? 'border-rojo bg-rojo text-white shadow-calida'
                        : 'border-charbon/15 bg-crema/30 text-charbon hover:border-terracotta'
                    }`}
                  >
                    {item.es}
                  </button>
                  {pronunciar && (
                    <button
                      type="button"
                      onClick={() => pronunciar(item.es)}
                      aria-label={`Escuchar ${item.es}`}
                      className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-charbon/15 bg-white text-charbon/70 hover:text-rojo"
                    >
                      <Volume2 size={15} />
                    </button>
                  )}
                </div>
              )
            })}
          </div>

          <div className="space-y-2.5">
            <p className="text-xs font-bold uppercase tracking-wider text-charbon/60">2. Empareja en francés</p>
            {grupo.fr.map((item) => {
              const ok = emparejadas.includes(item.id)
              const ko = errorPair === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  disabled={ok || !esActivo}
                  onClick={() => seleccionarFr(item)}
                  className={`w-full rounded-xl border-2 px-4 py-3 text-left text-sm font-semibold transition-all ${
                    ok
                      ? 'border-oliva/30 bg-oliva/10 text-oliva font-bold'
                      : ko
                      ? 'border-rojo bg-rojo/10 text-rojo'
                      : esActivo
                      ? 'border-charbon/15 bg-white text-charbon hover:border-rojo hover:bg-crema/40'
                      : 'border-charbon/10 bg-white/60 text-charbon/60'
                  }`}
                >
                  {item.fr}
                </button>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
