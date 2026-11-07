import { Link } from 'react-router-dom'
import { ExternalLink, Heart } from 'lucide-react'
import Logo from './Logo.jsx'
import { NAV_LINKS, FUENTES, SITIO, PROGRESO_LINK } from '../data/site.js'

export default function Footer() {
  return (
    <footer className="print:hidden mt-28 border-t border-charbon/10 bg-charbon text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-12">
        {/* Colonne marque */}
        <div className="md:col-span-5">
          <Logo claro />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-crema/80">
            {SITIO.lema}
          </p>
          <div className="mt-4 flex items-center gap-2 text-xs text-crema/60">
            <span>Proyecto académico y universitario de lingüística española.</span>
          </div>
          <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-amarillo">
            <span className="h-1.5 w-1.5 rounded-full bg-amarillo" />
            <span>Sin recopilación de datos privados · Acceso libre</span>
          </div>
        </div>

        {/* Colonne Explorer */}
        <div className="md:col-span-4">
          <h2 className="font-display text-sm font-bold uppercase tracking-widest text-amarillo">
            Explorar el sitio
          </h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
            {[...NAV_LINKS, PROGRESO_LINK].map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  className="text-crema/75 transition-colors hover:text-amarillo hover:underline underline-offset-4"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Colonne Références */}
        <div className="md:col-span-3">
          <h2 className="font-display text-sm font-bold uppercase tracking-widest text-amarillo">
            Fuentes de referencia
          </h2>
          <ul className="mt-4 grid gap-2.5 text-sm">
            {FUENTES.map((f) => (
              <li key={f.url}>
                <a
                  href={f.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-crema/75 transition-colors hover:text-white hover:underline underline-offset-4"
                >
                  <span>{f.nombre}</span>
                  <ExternalLink size={13} aria-hidden="true" className="opacity-70" />
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-xs leading-relaxed text-crema/50">
            Terminología y categorización adaptadas a la <em>Nueva gramática de la lengua española</em> (RAE y ASALE).
          </p>
        </div>
      </div>

      <div className="border-t border-white/10 bg-black/20 py-5 text-center text-xs text-crema/60">
        © {new Date().getFullYear()} Aprende Español · Plataforma de divulgación gramatical.
      </div>
    </footer>
  )
}
