import { useEffect, useRef, useState } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { Menu, X, Award, ChevronDown } from 'lucide-react'
import Logo from './Logo.jsx'
import { NAV_LINKS, MAS_LINKS, PROGRESO_LINK } from '../data/site.js'
import { getIcono } from '../utils/iconos.js'

const linkClase = ({ isActive }) =>
  `relative whitespace-nowrap rounded-lg px-2 py-1.5 text-[13px] font-semibold transition-all duration-150 xl:px-2.5 xl:text-sm ${
    isActive
      ? 'bg-white text-rojo shadow-sm ring-1 ring-charbon/10'
      : 'text-charbon/80 hover:bg-white/60 hover:text-charbon'
  }`

export default function Navbar() {
  const [abierto, setAbierto] = useState(false)
  const [masAbierto, setMasAbierto] = useState(false)
  const { pathname } = useLocation()
  const masRef = useRef(null)

  useEffect(() => {
    setAbierto(false)
    setMasAbierto(false)
  }, [pathname])

  useEffect(() => {
    if (!masAbierto) return
    const cerrarSiFuera = (e) => {
      if (masRef.current && !masRef.current.contains(e.target)) {
        setMasAbierto(false)
      }
    }
    document.addEventListener('mousedown', cerrarSiFuera)
    return () => document.removeEventListener('mousedown', cerrarSiFuera)
  }, [masAbierto])

  return (
    <header className="print:hidden sticky top-0 z-40 border-b border-charbon/10 bg-crema/95 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2.5 sm:px-5" aria-label="Navegación principal">
        <Logo />

        {/* Liens principaux visibles sur ordinateur */}
        <ul className="hidden items-center gap-0.5 lg:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.to}>
              <NavLink to={l.to} end={l.to === '/'} className={linkClase}>
                {l.label}
              </NavLink>
            </li>
          ))}

          {/* Menu déroulant des outils secondaires (Más) */}
          <li className="relative" ref={masRef}>
            <button
              type="button"
              aria-expanded={masAbierto}
              onClick={() => setMasAbierto((v) => !v)}
              className={`inline-flex items-center gap-1 whitespace-nowrap rounded-lg px-2 py-1.5 text-[13px] font-semibold transition-all duration-150 xl:px-2.5 xl:text-sm ${
                masAbierto ? 'bg-white text-rojo shadow-sm ring-1 ring-charbon/10' : 'text-charbon/80 hover:bg-white/60 hover:text-charbon'
              }`}
            >
              <span>Más</span>
              <ChevronDown size={14} className={`transition-transform ${masAbierto ? 'rotate-180' : ''}`} aria-hidden="true" />
            </button>

            {masAbierto && (
              <div className="absolute right-0 mt-2 w-72 rounded-2xl border border-charbon/10 bg-white p-2 shadow-elevada">
                <p className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-terracotta">
                  Recursos y herramientas
                </p>
                <ul className="grid gap-0.5">
                  {MAS_LINKS.map((r) => {
                    const Icono = getIcono(r.icono)
                    return (
                      <li key={r.to}>
                        <NavLink
                          to={r.to}
                          className={({ isActive }) =>
                            `flex items-start gap-2.5 rounded-xl px-3 py-2 text-sm transition-colors ${
                              isActive
                                ? 'bg-crema font-bold text-rojo'
                                : 'font-semibold text-charbon/85 hover:bg-crema/60 hover:text-rojo'
                            }`
                          }
                        >
                          <Icono size={15} className="mt-0.5 shrink-0 text-terracotta" aria-hidden="true" />
                          <span>
                            <span className="block">{r.label}</span>
                            <span className="block text-[11px] font-normal text-charbon/60 line-clamp-1">
                              {r.descripcion}
                            </span>
                          </span>
                        </NavLink>
                      </li>
                    )
                  })}
                </ul>
              </div>
            )}
          </li>
        </ul>

        {/* Bouton Mi Progreso & Menu Mobile */}
        <div className="flex shrink-0 items-center gap-2">
          <Link
            to={PROGRESO_LINK.to}
            className="group hidden items-center gap-1.5 whitespace-nowrap rounded-full bg-rojo px-3.5 py-2 text-xs font-bold text-white shadow-sm transition-all duration-200 hover:bg-[#73121A] hover:shadow-calida active:scale-95 sm:inline-flex xl:text-sm"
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

      {/* Menu mobile & tablette */}
      {abierto && (
        <div id="menu-movil" className="max-h-[82vh] overflow-y-auto border-t border-charbon/10 bg-white/95 px-4 pb-5 pt-3 shadow-elevada backdrop-blur-lg lg:hidden">
          <p className="px-2 pb-2 text-[11px] font-bold uppercase tracking-wider text-terracotta">
            Competencias y práctica
          </p>
          <ul className="grid gap-1 sm:grid-cols-2">
            {NAV_LINKS.map((l) => {
              const Icono = getIcono(l.icono)
              return (
                <li key={l.to}>
                  <NavLink
                    to={l.to}
                    end={l.to === '/'}
                    className={({ isActive }) =>
                      `flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors ${
                        isActive
                          ? 'bg-crema font-bold text-rojo'
                          : 'text-charbon/85 hover:bg-crema/60 hover:text-charbon'
                      }`
                    }
                  >
                    <Icono size={16} className="shrink-0 text-terracotta" aria-hidden="true" />
                    <span>{l.label}</span>
                  </NavLink>
                </li>
              )
            })}
          </ul>

          <div className="mt-3 border-t border-charbon/10 pt-3">
            <p className="px-2 pb-2 text-[11px] font-bold uppercase tracking-wider text-terracotta">
              Más recursos
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              {MAS_LINKS.map((r) => (
                <NavLink
                  key={r.to}
                  to={r.to}
                  className={({ isActive }) =>
                    `flex items-center rounded-lg px-3 py-2 text-xs font-semibold ${
                      isActive ? 'bg-crema font-bold text-rojo' : 'bg-crema/40 text-charbon hover:bg-crema hover:text-rojo'
                    }`
                  }
                >
                  <span>{r.label}</span>
                </NavLink>
              ))}
            </div>
          </div>

          <div className="mt-3 border-t border-charbon/10 pt-3">
            <NavLink
              to={PROGRESO_LINK.to}
              className="flex items-center justify-center gap-2 rounded-xl bg-rojo py-3 text-center text-base font-bold text-white shadow-sm"
            >
              <Award size={18} aria-hidden="true" className="text-amarillo" />
              <span>{PROGRESO_LINK.label}</span>
            </NavLink>
          </div>
        </div>
      )}
    </header>
  )
}
