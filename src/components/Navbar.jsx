import { useEffect, useState } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { Menu, X, Sparkles, Award } from 'lucide-react'
import Logo from './Logo.jsx'
import { NAV_LINKS, PROGRESO_LINK } from '../data/site.js'

const linkClase = ({ isActive }) =>
  `relative rounded-lg px-3 py-2 text-sm font-semibold transition-all duration-150 ${
    isActive
      ? 'bg-white text-rojo shadow-sm ring-1 ring-charbon/10'
      : 'text-charbon/75 hover:bg-white/60 hover:text-charbon'
  }`

export default function Navbar() {
  const [abierto, setAbierto] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    setAbierto(false)
  }, [pathname])

  return (
    <header className="print:hidden sticky top-0 z-40 border-b border-charbon/10 bg-crema/90 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6" aria-label="Navegación principal">
        <Logo />

        {/* Liens desktop */}
        <ul className="hidden items-center gap-1 lg:flex xl:gap-1.5">
          {NAV_LINKS.map((l) => (
            <li key={l.to}>
              <NavLink to={l.to} end={l.to === '/'} className={linkClase}>
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Bouton Mi Progreso & Menu Mobile */}
        <div className="flex items-center gap-3">
          <Link
            to={PROGRESO_LINK.to}
            className="group hidden items-center gap-2 rounded-full bg-rojo px-4 py-2 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:bg-[#73121A] hover:shadow-calida active:scale-95 sm:inline-flex"
          >
            <span className="grid h-5 w-5 place-items-center rounded-full bg-amarillo/20 text-amarillo transition-transform duration-200 group-hover:rotate-12">
              <Award size={13} aria-hidden="true" />
            </span>
            <span>{PROGRESO_LINK.label}</span>
          </Link>

          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-xl border border-charbon/15 bg-white/70 text-charbon transition-colors hover:bg-white hover:text-rojo lg:hidden"
            aria-expanded={abierto}
            aria-controls="menu-movil"
            aria-label={abierto ? 'Cerrar el menú' : 'Abrir el menú'}
            onClick={() => setAbierto((v) => !v)}
          >
            {abierto ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Menu mobile */}
      {abierto && (
        <div id="menu-movil" className="border-t border-charbon/10 bg-white/95 px-4 pb-5 pt-3 shadow-elevada backdrop-blur-lg lg:hidden">
          <ul className="grid gap-1">
            {NAV_LINKS.map((l) => (
              <li key={l.to}>
                <NavLink
                  to={l.to}
                  end={l.to === '/'}
                  className={({ isActive }) =>
                    `flex items-center justify-between rounded-lg px-3.5 py-2.5 text-base font-semibold transition-colors ${
                      isActive
                        ? 'bg-crema font-bold text-rojo'
                        : 'text-charbon/80 hover:bg-crema/60 hover:text-charbon'
                    }`
                  }
                >
                  <span>{l.label}</span>
                  {l.descripcion && (
                    <span className="text-xs font-normal text-charbon/50 line-clamp-1 max-w-[200px]">
                      {l.descripcion}
                    </span>
                  )}
                </NavLink>
              </li>
            ))}
            <li className="mt-2 border-t border-charbon/10 pt-2">
              <NavLink
                to={PROGRESO_LINK.to}
                className="flex items-center justify-center gap-2 rounded-xl bg-rojo py-3 text-center text-base font-bold text-white shadow-sm"
              >
                <Award size={18} aria-hidden="true" className="text-amarillo" />
                <span>{PROGRESO_LINK.label}</span>
              </NavLink>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
