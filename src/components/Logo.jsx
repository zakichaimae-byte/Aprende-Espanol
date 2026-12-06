import { Link } from 'react-router-dom'

export default function Logo({ claro = false }) {
  return (
    <Link to="/" className="group flex shrink-0 items-center gap-2.5 transition-transform duration-200 hover:scale-[1.02]" aria-label="Aprende Español, ir al inicio">
      {/* Insigne stylisé espagnol */}
      <span className="relative grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-rojo to-[#6D1119] shadow-sm ring-1 ring-black/10 transition-shadow duration-200 group-hover:shadow-md">
        <span className="font-display text-lg font-bold leading-none text-amarillo drop-shadow-sm select-none">
          Ñ
        </span>
        <span className="absolute -bottom-1 -right-1 h-2.5 w-2.5 rounded-full bg-terracotta ring-2 ring-white" aria-hidden="true" />
      </span>

      {/* Typographie éditoriale */}
      <div className="flex flex-col">
        <span className={`text-[9px] font-bold uppercase tracking-[0.18em] transition-colors ${claro ? 'text-amarillo' : 'text-terracotta'}`}>
          Español · A1 a C1
        </span>
        <span className={`font-display text-lg font-extrabold tracking-tight whitespace-nowrap transition-colors ${claro ? 'text-white' : 'text-charbon group-hover:text-rojo'}`}>
          Aprende Español
        </span>
      </div>
    </Link>
  )
}
