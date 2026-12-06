import { useState } from 'react'
import { ArrowLeft, RotateCcw, Gamepad2, Award, Sparkles } from 'lucide-react'
import { JUEGOS } from '../data/juegos.js'
import { getIcono } from '../utils/iconos.js'
import { useProgreso } from '../hooks/useProgreso.js'
import Estrellas from '../components/juegos/Estrellas.jsx'
import WordHunter from '../components/juegos/WordHunter.jsx'
import MemoryCards from '../components/juegos/MemoryCards.jsx'
import SentenceBuilder from '../components/juegos/SentenceBuilder.jsx'
import Reto60 from '../components/juegos/Reto60.jsx'
import VocabularyChallenge from '../components/juegos/VocabularyChallenge.jsx'
import TourismChallenge from '../components/juegos/TourismChallenge.jsx'
import DailyChallenge from '../components/juegos/DailyChallenge.jsx'

const COMPONENTES = {
  wordhunter: WordHunter,
  memory: MemoryCards,
  builder: SentenceBuilder,
  reto: Reto60,
  vocabulary: VocabularyChallenge,
  tourism: TourismChallenge,
  daily: DailyChallenge,
}

export default function Juegos() {
  const [activo, setActivo] = useState(null)
  const [final, setFinal] = useState(null)
  const [ronda, setRonda] = useState(0)
  const { juego, registrarJuego } = useProgreso()

  const terminar = (puntos, estrellas) => {
    registrarJuego(activo.id, puntos, estrellas)
    setFinal({ puntos, estrellas })
  }
  const salir = () => {
    setActivo(null)
    setFinal(null)
  }
  const otraVez = () => {
    setFinal(null)
    setRonda((r) => r + 1)
  }

  if (activo) {
    const Juego = COMPONENTES[activo.id]
    const mejor = juego(activo.id)
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <button
          type="button"
          onClick={salir}
          className="group inline-flex items-center gap-2 text-sm font-bold text-charbon/75 transition-colors hover:text-rojo"
        >
          <ArrowLeft size={16} aria-hidden="true" className="transition-transform group-hover:-translate-x-1" />
          <span>Todos los juegos</span>
        </button>

        <div className="mt-4 border-b border-charbon/10 pb-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            {activo.imagen && (
              <div className="aspect-square w-24 sm:w-28 shrink-0 flex items-center justify-center rounded-2xl border border-charbon/15 bg-crema/70 p-2 shadow-sm">
                <img
                  src={activo.imagen}
                  alt={activo.altImagen || activo.titulo}
                  className="h-full w-full rounded-xl object-contain"
                />
              </div>
            )}
            <div className="min-w-0 flex-1">
              <h1 className="font-display text-3xl font-extrabold text-charbon sm:text-4xl">
                {activo.titulo}
              </h1>
              <p className="mt-3 rounded-2xl border border-charbon/10 bg-white p-4 text-sm leading-relaxed text-charbon/80 shadow-sm">
                <strong className="text-charbon font-bold">Reglas:</strong> {activo.reglas}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8">
          {final ? (
            <div className="rounded-3xl border border-charbon/10 bg-white p-8 text-center shadow-editorial sm:p-12" role="status">
              <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-amarillo text-charbon shadow-dorada">
                <Award size={32} />
              </span>
              <p className="mt-4 text-xs font-bold uppercase tracking-widest text-terracotta">Tu resultado</p>
              <p className="mt-1 font-display text-5xl font-extrabold text-charbon">
                {final.puntos} puntos
              </p>
              <div className="mt-4 flex justify-center">
                <Estrellas n={final.estrellas} size={32} />
              </div>
              {mejor && (
                <p className="mt-3 text-sm font-semibold text-charbon/70">
                  Tu mejor resultado: <span className="font-bold text-rojo">{mejor.mejor} puntos</span>
                </p>
              )}
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <button
                  type="button"
                  onClick={otraVez}
                  className="inline-flex items-center gap-2 rounded-xl bg-charbon px-6 py-3 font-bold text-white shadow-sm transition-all hover:bg-rojo active:scale-95"
                >
                  <RotateCcw size={16} aria-hidden="true" />
                  <span>Jugar otra vez</span>
                </button>
                <button
                  type="button"
                  onClick={salir}
                  className="rounded-xl bg-amarillo px-6 py-3 font-bold text-charbon shadow-dorada transition-all hover:bg-[#E8B835] active:scale-95"
                >
                  Elegir otro juego
                </button>
              </div>
            </div>
          ) : (
            <div className="rounded-3xl border border-charbon/10 bg-white p-6 shadow-editorial sm:p-8">
              <Juego key={ronda} onFin={terminar} />
            </div>
          )}
        </div>
      </div>
    )
  }

  const totalEstrellas = JUEGOS.reduce((s, j) => s + (juego(j.id)?.estrellas ?? 0), 0)

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      {/* En-tête */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 border-b border-charbon/10 pb-8">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-crema px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-terracotta ring-1 ring-charbon/10">
            <Gamepad2 size={14} />
            <span>Ludificación & Retos</span>
          </div>
          <h1 className="mt-3 font-display text-4xl font-extrabold text-charbon sm:text-5xl">
            Juegos
          </h1>
          <p className="mt-3 text-base text-charbon/75 sm:text-lg">
            Aprende jugando. Gana puntos y estrellas en cada partida para reforzar tus reflejos.
          </p>
        </div>

        <div className="flex items-center gap-3 rounded-2xl border border-charbon/10 bg-white p-4 shadow-sm">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-amarillo/30 text-charbon">
            <Award size={20} />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-charbon/60">Trofeos ganados</p>
            <p className="font-display text-lg font-bold text-charbon">
              Estrellas conseguidas: {totalEstrellas} de {JUEGOS.length * 3}
            </p>
          </div>
        </div>
      </div>

      {/* Grille des 7 jeux */}
      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {JUEGOS.map((j) => {
          const Icono = getIcono(j.icono)
          const r = juego(j.id)
          return (
            <button
              key={j.id}
              type="button"
              onClick={() => {
                setRonda((n) => n + 1)
                setActivo(j)
              }}
              className="group flex flex-col justify-between rounded-2xl border border-charbon/15 bg-white p-5 text-left shadow-editorial transition-all duration-200 hover:-translate-y-1 hover:border-rojo/35 hover:shadow-elevada"
            >
              <div>
                {/* Cadre d'illustration 1:1 complet sans recadrage */}
                {j.imagen && (
                  <div className="mb-4 aspect-square w-full flex items-center justify-center rounded-xl border border-charbon/15 bg-crema/75 p-2.5 shadow-suave">
                    <img
                      src={j.imagen}
                      alt={j.altImagen || j.titulo}
                      className="h-full w-full rounded-lg object-contain"
                      loading="lazy"
                    />
                  </div>
                )}

                <div className="flex items-center justify-between gap-2">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-crema text-rojo transition-all duration-200 group-hover:bg-rojo group-hover:text-white group-hover:shadow-calida">
                    <Icono size={20} aria-hidden="true" />
                  </span>
                  <div className="flex items-center gap-2">
                    {j.esNuevo && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-amarillo px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-charbon">
                        <Sparkles size={10} />Nuevo
                      </span>
                    )}
                    <Estrellas n={r?.estrellas ?? 0} size={18} />
                  </div>
                </div>

                <h2 className="mt-4 font-display text-xl font-bold text-charbon transition-colors group-hover:text-rojo">
                  {j.titulo}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-charbon/75">
                  {j.descripcion}
                </p>
              </div>

              <div className="mt-5 border-t border-charbon/10 pt-4 flex items-center justify-between text-xs">
                <span className="font-bold text-charbon/70">
                  {r ? `Mejor: ${r.mejor} puntos` : 'Sin jugar'}
                </span>
                <span className="font-bold text-rojo group-hover:translate-x-1 transition-transform">
                  Jugar ahora →
                </span>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
