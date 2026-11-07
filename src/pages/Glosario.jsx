import { useMemo, useState } from 'react'
import { Search, X, Languages, Volume2 } from 'lucide-react'
import { TERMINOS } from '../data/glosario.js'
import { normalizar } from '../utils/texto.js'
import { useAudio } from '../hooks/useAudio.js'
import AudioButton from '../components/AudioButton.jsx'

export default function Glosario() {
  const [q, setQ] = useState('')
  const { pronunciar, detener, estaReproduciendo, velocidad, cambiarVelocidad, VELOCIDADES } = useAudio()

  const lista = useMemo(() => {
    const n = normalizar(q.trim())
    if (!n) return TERMINOS
    return TERMINOS.filter((t) => normalizar(`${t.es} ${t.fr} ${t.definicion} ${t.ejemplo}`).includes(n))
  }, [q])

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      {/* En-tête avec sélecteur de vitesse audio */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-charbon/10 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-crema px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-terracotta ring-1 ring-charbon/10">
            <Languages size={14} />
            <span>Diccionario bilingüe & Pronunciación</span>
          </div>
          <h1 className="mt-2 font-display text-4xl font-extrabold text-charbon sm:text-5xl">
            Glosario
          </h1>
          <p className="mt-1 text-base text-charbon/75">
            Términos gramaticales en español con su correspondencia en francés y audio nativo.
          </p>
        </div>

        {/* Contrôle de vitesse audio */}
        <div className="flex items-center gap-2 rounded-2xl border border-charbon/10 bg-white p-2 shadow-sm self-start sm:self-auto">
          <AudioButton
            texto="Glosario de gramática española"
            pronunciar={pronunciar}
            detener={detener}
            estaReproduciendo={estaReproduciendo}
            velocidad={velocidad}
            cambiarVelocidad={cambiarVelocidad}
            VELOCIDADES={VELOCIDADES}
            mostrarSelector
            label="Audio"
          />
        </div>
      </div>

      {/* Barre de recherche éditoriale */}
      <div className="relative mt-8">
        <label htmlFor="buscar" className="sr-only">
          Buscar un término
        </label>
        <Search
          size={18}
          className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-charbon/40"
          aria-hidden="true"
        />
        <input
          id="buscar"
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Busca en español o en francés (ej. sustantivo, adjetif, conjugación)…"
          className="w-full rounded-2xl border border-charbon/15 bg-white py-3.5 pl-11 pr-11 text-base text-charbon shadow-sm transition-all focus:border-rojo focus:outline-none focus:ring-2 focus:ring-rojo/20 placeholder:text-charbon/40"
        />
        {q && (
          <button
            type="button"
            onClick={() => setQ('')}
            aria-label="Borrar la búsqueda"
            className="absolute right-3 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-lg text-charbon/50 hover:bg-crema hover:text-charbon"
          >
            <X size={16} />
          </button>
        )}
      </div>

      <p className="mt-3 text-xs font-bold uppercase tracking-wider text-charbon/60" role="status">
        {lista.length} {lista.length === 1 ? 'término encontrado' : 'términos disponibles'}
      </p>

      {/* Liste des termes ou état vide */}
      {lista.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-charbon/10 bg-white p-8 text-center shadow-editorial">
          <p className="font-display text-2xl font-bold text-charbon">
            No hay resultados para «{q}».
          </p>
          <p className="mt-2 text-sm text-charbon/75">
            Prueba con otra palabra, revisa la ortografía o pulsa el botón para restablecer.
          </p>
          <button
            type="button"
            onClick={() => setQ('')}
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-rojo px-6 py-2.5 text-sm font-bold text-white shadow-calida transition-all hover:bg-[#72111A] active:scale-95"
          >
            Ver todos los términos
          </button>
        </div>
      ) : (
        <dl className="mt-6 grid gap-4">
          {lista.map((t) => (
            <div
              key={t.es}
              className="rounded-2xl border border-charbon/10 bg-white p-5 shadow-sm transition-all hover:border-terracotta/30 hover:shadow-editorial"
            >
              <dt className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="font-display text-xl font-bold text-charbon">
                    {t.es}
                  </span>
                  <span className="rounded-lg bg-amarillo/30 px-2.5 py-0.5 text-xs font-bold text-charbon">
                    FR : {t.fr}
                  </span>
                </div>

                <AudioButton
                  texto={t.es}
                  pronunciar={pronunciar}
                  detener={detener}
                  estaReproduciendo={estaReproduciendo}
                />
              </dt>

              <dd className="mt-2 text-sm leading-relaxed text-charbon/80">
                {t.definicion}
              </dd>

              <dd className="mt-3 flex items-center justify-between rounded-xl bg-niebla p-3 text-xs font-medium text-charbon/80">
                <div>
                  <span className="font-bold text-terracotta">Ejemplo : </span>
                  <span className="italic">{t.ejemplo}</span>
                </div>
                <button
                  type="button"
                  onClick={() => pronunciar(t.ejemplo)}
                  title={`Escuchar «${t.ejemplo}»`}
                  aria-label={`Escuchar ejemplo ${t.ejemplo}`}
                  className="grid h-6 w-6 shrink-0 place-items-center rounded-md text-charbon/40 hover:bg-crema hover:text-rojo"
                >
                  <Volume2 size={13} />
                </button>
              </dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  )
}
