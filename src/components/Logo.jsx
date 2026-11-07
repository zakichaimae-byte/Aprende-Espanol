import { Link } from 'react-router-dom'

export default function Logo({ claro = false }) {
  return (
    <Link to="/" className="group flex items-center gap-3 transition-transform duration-200 hover:scale-[1.02]" aria-label="Aprende Español, ir al inicio">
      {/* Insigne stylisé espagnol */}
      <span className="relative grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-rojo to-[#6D1119] shadow-sm ring-1 ring-black/10 transition-shadow duration-200 group-hover:shadow-md">
        <span className="font-display text-xl font-bold leading-none text-amarillo drop-shadow-sm select-none">
          Ñ
        </span>
        <span className="absolute -bottom-1 -right-1 h-3 w-3 rounded-full bg-terracotta ring-2 ring-white" aria-hidden="true" />
      </span>

      {/* Typographie éditoriale */}
      <div className="flex flex-col">
        <span className={`text-[10px] font-bold uppercase tracking-[0.2em] transition-colors ${claro ? 'text-amarillo' : 'text-terracotta'}`}>
          Lengua & Gramática
        </span>
        <span className={`font-display text-xl font-extrabold tracking-tight transition-colors ${claro ? 'text-white' : 'text-charbon group-hover:text-rojo'}`}>
          Aprende Español
        </span>
      </div>
    </Link>
  )
}
