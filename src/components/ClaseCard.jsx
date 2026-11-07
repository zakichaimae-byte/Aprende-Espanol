import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { getIcono } from '../utils/iconos.js'
import { getIlustracion } from './illustrations/GrammarIllustrations.jsx'

// Couleurs d'accent harmonieuses pour les 9 classes (palette espagnole)
const ACCENTS_CLASE = {
  sustantivo: {
    numero: '01',
    badge: 'bg-rojo/10 text-rojo border-rojo/20',
    iconBg: 'bg-rojo text-white group-hover:bg-[#701018]',
  },
  adjetivo: {
    numero: '02',
    badge: 'bg-terracotta/10 text-terracotta border-terracotta/20',
    iconBg: 'bg-terracotta text-white group-hover:bg-[#BF6440]',
  },
  verbo: {
    numero: '03',
    badge: 'bg-amarillo/25 text-charbon border-amarillo/40',
    iconBg: 'bg-amarillo text-charbon group-hover:bg-[#E5B530]',
  },
  adverbio: {
    numero: '04',
    badge: 'bg-oliva/10 text-oliva border-oliva/20',
    iconBg: 'bg-oliva text-white group-hover:bg-[#205540]',
  },
  pronombre: {
    numero: '05',
    badge: 'bg-charbon/10 text-charbon border-charbon/20',
    iconBg: 'bg-charbon text-white group-hover:bg-rojo',
  },
  determinante: {
    numero: '06',
    badge: 'bg-terracotta/15 text-terracotta border-terracotta/30',
    iconBg: 'bg-[#C8663F] text-white group-hover:bg-terracotta',
  },
  preposicion: {
    numero: '07',
    badge: 'bg-rojo/10 text-rojo border-rojo/20',
    iconBg: 'bg-[#A31E29] text-white group-hover:bg-rojo',
  },
  conjuncion: {
    numero: '08',
    badge: 'bg-amarillo/25 text-charbon border-amarillo/40',
    iconBg: 'bg-[#E5B530] text-charbon group-hover:bg-amarillo',
  },
  interjeccion: {
    numero: '09',
    badge: 'bg-rojo/15 text-rojo border-rojo/30',
    iconBg: 'bg-rojo text-amarillo group-hover:bg-[#72111A]',
  },
}

export default function ClaseCard({ clase }) {
  const Icono = getIcono(clase.icono)
  const Ilustracion = getIlustracion(clase.id)
  const estilo = ACCENTS_CLASE[clase.id] || ACCENTS_CLASE.sustantivo

  return (
    <Link
      to={`/curso/${clase.id}`}
      className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-charbon/10 bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-rojo/40 hover:shadow-editorial"
    >
      {/* Vignette illustrée en haut de la carte */}
      <div className="relative h-32 w-full overflow-hidden border-b border-charbon/10 bg-crema/40 p-2 transition-transform duration-300 group-hover:scale-[1.02]">
        <Ilustracion className="h-full w-full object-contain" />
        <span className={`absolute right-3 top-3 rounded-full border px-2.5 py-0.5 font-display text-xs font-bold tracking-wider ${estilo.badge} bg-white/90 backdrop-blur-sm`}>
          {estilo.numero}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <div className="flex items-center gap-3">
            <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${estilo.iconBg} shadow-sm transition-all duration-200 group-hover:scale-105`}>
              <Icono size={20} aria-hidden="true" />
            </span>
            <h3 className="font-display text-2xl font-bold text-charbon transition-colors group-hover:text-rojo">
              {clase.titulo}
            </h3>
          </div>

          <p className="mt-3 text-[15px] leading-relaxed text-charbon/75">
            {clase.definicion}
          </p>

          {/* Exemples */}
          <div className="mt-4">
            <span className="text-[11px] font-bold uppercase tracking-wider text-charbon/50">
              Ejemplos :
            </span>
            <ul className="mt-1.5 flex flex-wrap gap-1.5" aria-label="Ejemplos">
              {clase.ejemplos.map((e) => (
                <li
                  key={e}
                  className="rounded-lg bg-crema px-2.5 py-1 text-xs font-semibold text-charbon/90 ring-1 ring-charbon/5"
                >
                  {e}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Lien explicite « Descubrir » exigé */}
        <div className="mt-6 flex items-center justify-between border-t border-charbon/10 pt-4">
          <span className="font-sans text-sm font-bold text-rojo group-hover:underline group-hover:underline-offset-4">
            Descubrir
          </span>
          <span className="grid h-8 w-8 place-items-center rounded-full bg-crema text-charbon/70 transition-all duration-200 group-hover:bg-rojo group-hover:text-white group-hover:translate-x-1">
            <ArrowRight size={15} aria-hidden="true" />
          </span>
        </div>
      </div>
    </Link>
  )
}
