import { useState, useEffect } from 'react'
import { ArrowLeft, ArrowRight, RotateCw, CheckCircle2, Heart } from 'lucide-react'
import AudioButton from '../AudioButton.jsx'

export default function VocabularioFlashcards({
  palabras,
  pronunciar,
  estaReproduciendo,
  esPalabraAprendida,
  alternarPalabraAprendida,
  esFavorito,
  alternarFavorito,
}) {
  const [indice, setIndice] = useState(0)
  const [volteada, setVolteada] = useState(false)

  useEffect(() => {
    setIndice(0)
    setVolteada(false)
  }, [palabras.length])

  if (!palabras || palabras.length === 0) {
    return (
      <div className="rounded-3xl border border-charbon/10 bg-white p-8 text-center shadow-sm">
        <p className="font-display text-xl font-bold text-charbon">
          No hay palabras en este filtro para repasar con tarjetas.
        </p>
      </div>
    )
  }

  const actual = palabras[indice] || palabras[0]
  const aprendida = esPalabraAprendida(actual.id)
  const favorita = esFavorito('palabras', actual.id)

  const irA = (nuevoIndice) => {
    setVolteada(false)
    setIndice(nuevoIndice)
  }

  return (
    <div className="mx-auto max-w-2xl">
      <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-charbon/65">
        <span>Tarjeta {indice + 1} de {palabras.length}</span>
        <span>{actual.categoria} · {actual.nivel}</span>
      </div>

      <div
        role="button"
        tabIndex={0}
        onClick={() => setVolteada((v) => !v)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            setVolteada((v) => !v)
          }
        }}
        className={`mt-4 flex min-h-[280px] cursor-pointer flex-col justify-between rounded-3xl border p-6 shadow-editorial transition-all sm:p-8 ${
          volteada
            ? 'border-charbon bg-charbon text-white'
            : 'border-charbon/10 bg-white text-charbon hover:border-rojo/30'
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <span
            className={`rounded-full px-3 py-1 text-xs font-bold ${
              volteada ? 'bg-white/10 text-amarillo' : 'bg-crema text-terracotta'
            }`}
          >
            {volteada ? 'Traducción y ejemplo' : `${actual.nivel} · ${actual.categoria}`}
          </span>

          <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => alternarFavorito('palabras', actual.id)}
              aria-label={favorita ? 'Quitar de favoritos' : 'Añadir a favoritos'}
              className={`grid h-8 w-8 place-items-center rounded-lg transition-colors ${
                favorita
                  ? 'bg-rojo text-white'
                  : volteada
                  ? 'bg-white/10 text-white/70 hover:text-white'
                  : 'bg-crema text-charbon/60 hover:text-rojo'
              }`}
            >
              <Heart size={15} className={favorita ? 'fill-current' : ''} />
            </button>
            <AudioButton
              texto={actual.es}
              pronunciar={pronunciar}
              estaReproduciendo={estaReproduciendo}
            />
          </div>
        </div>

        <div className="my-auto py-6 text-center">
          {!volteada ? (
            <>
              <p className="font-display text-3xl font-extrabold sm:text-4xl">{actual.es}</p>
              {actual.pronunciacion && (
                <p className="mt-2 text-sm font-medium text-charbon/60">{actual.pronunciacion}</p>
              )}
            </>
          ) : (
            <>
              <p className="font-display text-2xl font-extrabold text-amarillo sm:text-3xl">
                {actual.fr}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-crema">
                «{actual.ejemplo}»
              </p>
              <p className="mt-1 text-xs italic text-crema/70">{actual.ejemploFr}</p>
            </>
          )}
        </div>

        <div className="flex items-center justify-center gap-2 text-xs font-bold opacity-75">
          <RotateCw size={14} aria-hidden="true" />
          <span>Toca la tarjeta para ver {volteada ? 'el término en español' : 'la traducción'}</span>
        </div>
      </div>

      {/* Contrôles de navigation et statut */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => irA((indice - 1 + palabras.length) % palabras.length)}
          className="inline-flex items-center gap-1.5 rounded-xl border border-charbon/15 bg-white px-4 py-2.5 text-sm font-bold text-charbon hover:border-rojo"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Anterior</span>
        </button>

        <button
          type="button"
          onClick={() => alternarPalabraAprendida(actual.id)}
          className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-bold transition-all ${
            aprendida
              ? 'bg-oliva text-white shadow-sm'
              : 'border border-charbon/15 bg-crema/60 text-charbon hover:border-oliva hover:text-oliva'
          }`}
        >
          <CheckCircle2 size={16} aria-hidden="true" />
          <span>{aprendida ? 'Aprendida' : 'Marcar como aprendida'}</span>
        </button>

        <button
          type="button"
          onClick={() => irA((indice + 1) % palabras.length)}
          className="inline-flex items-center gap-1.5 rounded-xl bg-rojo px-4 py-2.5 text-sm font-bold text-white shadow-calida hover:bg-[#73121A]"
        >
          <span>Siguiente</span>
          <ArrowRight size={16} aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}
