import { Link } from 'react-router-dom'
import { ArrowLeft, Compass, Sparkles } from 'lucide-react'
import { getIcono } from '../utils/iconos.js'

export default function Proximamente({ rubrica }) {
  const Icono = getIcono(rubrica.icono)

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <Link
        to="/"
        className="group inline-flex items-center gap-2 text-sm font-bold text-charbon/75 transition-colors hover:text-rojo"
      >
        <ArrowLeft size={16} aria-hidden="true" className="transition-transform group-hover:-translate-x-1" />
        <span>Volver al inicio</span>
      </Link>

      <div className="mt-6 rounded-3xl border border-charbon/10 bg-white p-8 shadow-editorial sm:p-12">
        <div className="inline-flex items-center gap-2 rounded-full bg-crema px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-terracotta ring-1 ring-charbon/10">
          <Sparkles size={14} aria-hidden="true" />
          <span>En desarrollo · {rubrica.fase}</span>
        </div>

        <div className="mt-5 flex items-center gap-4">
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-rojo text-amarillo shadow-calida">
            <Icono size={28} aria-hidden="true" />
          </span>
          <div>
            <h1 className="font-display text-3xl font-extrabold text-charbon sm:text-4xl">
              {rubrica.label}
            </h1>
            <p className="mt-1 text-sm font-semibold text-terracotta">
              Próximamente en Aprende Español
            </p>
          </div>
        </div>

        <p className="mt-6 text-base leading-relaxed text-charbon/80">
          {rubrica.descripcion}
        </p>

        <div className="mt-8 flex flex-wrap gap-3 border-t border-charbon/10 pt-6">
          <Link
            to="/curso"
            className="inline-flex items-center gap-2 rounded-xl bg-rojo px-5 py-3 text-sm font-bold text-white shadow-calida transition-all hover:bg-[#73121A]"
          >
            <Compass size={16} aria-hidden="true" />
            <span>Explorar El curso</span>
          </Link>
          <Link
            to="/ejercicios"
            className="inline-flex items-center gap-2 rounded-xl bg-amarillo px-5 py-3 text-sm font-bold text-charbon shadow-dorada transition-all hover:bg-[#E8B835]"
          >
            <span>Practicar ejercicios</span>
          </Link>
        </div>
      </div>
    </div>
  )
}
