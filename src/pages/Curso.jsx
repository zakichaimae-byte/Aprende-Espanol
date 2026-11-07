import { Link } from 'react-router-dom'
import { CheckCircle2, ArrowRight, BookOpen } from 'lucide-react'
import { CLASES, NOTA_ARTICULOS } from '../data/clases.js'
import { getIcono } from '../utils/iconos.js'
import { getIlustracion } from '../components/illustrations/GrammarIllustrations.jsx'
import { useProgreso } from '../hooks/useProgreso.js'

export default function Curso() {
  const { estado } = useProgreso()
  const hechas = CLASES.filter((c) => estado(c.id).terminada).length
  const porcentaje = Math.round((hechas / CLASES.length) * 100)

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      {/* En-tête éditorial */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 border-b border-charbon/10 pb-8">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-crema px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-terracotta ring-1 ring-charbon/10">
            <BookOpen size={14} />
            <span>Itinerario formativo completo</span>
          </div>
          <h1 className="mt-3 font-display text-4xl font-extrabold text-charbon sm:text-5xl">
            El curso
          </h1>
          <p className="mt-3 max-w-2xl text-base text-charbon/75 sm:text-lg">
            Nueve lecciones, una para cada clase de palabras. Lecciones terminadas: {hechas} de {CLASES.length}.
          </p>
        </div>

        {/* Jauge de progression éditoriale */}
        <div className="rounded-2xl border border-charbon/10 bg-white p-4 shadow-sm min-w-[240px]">
          <div className="flex items-center justify-between text-xs font-bold">
            <span className="text-charbon/70 uppercase tracking-wider">Tu avance</span>
            <span className="text-rojo font-display text-sm">{porcentaje}%</span>
          </div>
          <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-crema">
            <div
              className="h-full rounded-full bg-gradient-to-r from-amarillo to-rojo transition-all duration-500"
              style={{ width: `${porcentaje}%` }}
              role="progressbar"
              aria-valuenow={porcentaje}
              aria-valuemin="0"
              aria-valuemax="100"
            />
          </div>
          <p className="mt-2 text-xs text-charbon/60">
            {hechas === CLASES.length ? '¡Felicidades! Completaste todas las lecciones.' : `${CLASES.length - hechas} lecciones restantes.`}
          </p>
        </div>
      </div>

      {/* Grille des 9 leçons avec illustrations intégrées */}
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {CLASES.map((c, n) => {
          const Icono = getIcono(c.icono)
          const Ilustracion = getIlustracion(c.id)
          const e = estado(c.id)
          return (
            <Link
              key={c.id}
              to={`/curso/${c.id}`}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-charbon/10 bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-rojo/30 hover:shadow-editorial"
            >
              {/* Vignette illustrée */}
              <div className="relative h-28 w-full overflow-hidden border-b border-charbon/10 bg-crema/40 p-2 transition-transform duration-300 group-hover:scale-[1.02]">
                <Ilustracion className="h-full w-full object-contain" />
                <span className="absolute right-3 top-3 rounded-full bg-white/90 px-2 py-0.5 font-display text-xs font-bold text-charbon shadow-sm ring-1 ring-charbon/10">
                  #{String(n + 1).padStart(2, '0')}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-crema text-rojo transition-all duration-200 group-hover:bg-rojo group-hover:text-white group-hover:shadow-calida">
                      <Icono size={20} aria-hidden="true" />
                    </span>
                    {e.terminada && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-oliva/10 px-2.5 py-1 text-xs font-bold text-oliva">
                        <CheckCircle2 size={14} aria-hidden="true" />
                        <span>Terminada</span>
                      </span>
                    )}
                  </div>

                  <h2 className="mt-4 font-display text-xl font-bold text-charbon transition-colors group-hover:text-rojo">
                    Lección {n + 1}: {c.titulo}
                  </h2>
                  <p className="mt-2 text-[15px] leading-relaxed text-charbon/75">
                    {c.definicion}
                  </p>
                </div>

                <div className="mt-6 border-t border-charbon/10 pt-4">
                  <div className="flex items-center justify-between text-xs">
                    {e.mejor !== null ? (
                      <span className="font-semibold text-charbon/80">
                        Mejor resultado: <span className="font-bold text-rojo">{e.mejor} / 3</span>
                      </span>
                    ) : (
                      <span className="text-charbon/50 font-medium">Sin intentar aún</span>
                    )}
                    <span className="inline-flex items-center gap-1 font-bold text-rojo group-hover:translate-x-1 transition-transform">
                      <span>Estudiar</span>
                      <ArrowRight size={13} />
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          )
        })}
      </div>

      {/* Note RAE sur les articles */}
      <div className="mt-10 flex items-start gap-4 rounded-2xl border border-charbon/10 bg-white p-5 shadow-sm">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-amarillo/30 text-charbon">
          <BookOpen size={20} aria-hidden="true" />
        </span>
        <div className="text-sm leading-relaxed text-charbon/80">
          <p className="font-bold text-charbon mb-0.5">Nota gramatical :</p>
          <p>{NOTA_ARTICULOS}</p>
        </div>
      </div>
    </div>
  )
}
