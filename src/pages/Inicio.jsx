import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2, Award, Compass, Sparkles } from 'lucide-react'
import EspacioDiario from '../components/EspacioDiario.jsx'
import { NAV_LINKS, MAS_LINKS, OBJETIVOS, SITIO } from '../data/site.js'
import { getIcono } from '../utils/iconos.js'
import { IMAGEN_GLOBAL, IMAGENES_COMPETENCIAS } from '../assets/images/index.js'

const COMPETENCIAS = NAV_LINKS.filter((l) => l.to !== '/')

export default function Inicio() {
  return (
    <>
      {/* Hero Section : Modern Spanish Editorial */}
      <section className="relative overflow-hidden border-b border-charbon/10 bg-gradient-to-b from-crema via-crema/80 to-white pt-10 pb-16 lg:pt-16 lg:pb-24">
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-amarillo/15 blur-3xl" aria-hidden="true" />
        <div className="pointer-events-none absolute -left-24 bottom-0 h-96 w-96 rounded-full bg-terracotta/10 blur-3xl" aria-hidden="true" />

        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
          {/* Colonne gauche : Contenu éditorial */}
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-terracotta/25 bg-white/80 px-3.5 py-1.5 shadow-sm backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-rojo animate-pulse" aria-hidden="true" />
              <span className="text-xs font-bold uppercase tracking-widest text-terracotta">
                {SITIO.lema}
              </span>
            </div>

            <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.12] text-charbon sm:text-5xl lg:text-[50px]">
              {SITIO.tituloHero}
            </h1>

            <p className="mt-5 max-w-xl text-lg leading-relaxed text-charbon/80">
              {SITIO.descripcionHero}
            </p>

            {/* Boutons d'action */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/gramatica"
                className="group inline-flex items-center gap-2.5 rounded-xl bg-rojo px-7 py-3.5 text-base font-bold text-white shadow-calida transition-all duration-200 hover:bg-[#73121A] hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>Empezar a aprender</span>
                <ArrowRight size={18} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
              <Link
                to="/ejercicios"
                className="inline-flex items-center gap-2 rounded-xl bg-amarillo px-7 py-3.5 text-base font-bold text-charbon shadow-dorada transition-all duration-200 hover:bg-[#E8B835] hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>Practicar ahora</span>
              </Link>
            </div>

            {/* Indicateurs clés de la plateforme */}
            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-charbon/10 pt-6">
              <div>
                <p className="font-display text-2xl font-extrabold text-rojo">A1 – C1</p>
                <p className="text-xs font-semibold text-charbon/70 uppercase tracking-wider">Todos los niveles</p>
              </div>
              <div>
                <p className="font-display text-2xl font-extrabold text-terracotta">8</p>
                <p className="text-xs font-semibold text-charbon/70 uppercase tracking-wider">Áreas y destrezas</p>
              </div>
              <div>
                <p className="font-display text-2xl font-extrabold text-charbon">20</p>
                <p className="text-xs font-semibold text-charbon/70 uppercase tracking-wider">Países hispanos</p>
              </div>
            </div>
          </div>

          {/* Colonne droite : Illustration principale */}
          <div className="relative flex flex-col gap-6">
            <div className="rounded-3xl border border-charbon/15 bg-crema/75 p-2.5 shadow-editorial">
              <div className="aspect-video w-full flex items-center justify-center rounded-2xl bg-white/60">
                <img
                  src={IMAGEN_GLOBAL.src}
                  alt={IMAGEN_GLOBAL.alt}
                  className="h-full w-full rounded-2xl object-contain block"
                  loading="eager"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Espace quotidien : niveau CECRL, reprise, mot/leçon/défi du jour */}
      <EspacioDiario />

      {/* Section Compétences principales : Gramática, Vocabulario, Leer, Escuchar, Hablar, Escribir, Cultura, Ejercicios, Juegos */}
      <section id="competencias" className="mx-auto max-w-6xl scroll-mt-20 px-4 pt-20 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-terracotta">
              <Compass size={14} aria-hidden="true" />
              <span>Plataforma completa</span>
            </div>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-charbon sm:text-4xl">
              Aprende español en todas sus dimensiones
            </h2>
            <p className="mt-3 max-w-2xl text-base text-charbon/75 sm:text-lg">
              Elige tu próxima actividad entre gramática, vocabulario, comprensión lectora y auditiva, expresión oral y escrita, cultura hispana y práctica interactiva.
            </p>
          </div>

          <Link
            to="/progreso"
            className="inline-flex items-center gap-2 text-sm font-bold text-rojo hover:underline underline-offset-4"
          >
            <span>Ver mi progreso</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {COMPETENCIAS.map((c) => {
            const Icono = getIcono(c.icono)
            const imgComp = IMAGENES_COMPETENCIAS[c.to]
            return (
              <Link
                key={c.to}
                to={c.to}
                className="group flex flex-col justify-between rounded-2xl border border-charbon/15 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-rojo/35 hover:shadow-editorial"
              >
                <div>
                  {imgComp && (
                    <div className="mb-4 aspect-[4/3] w-full flex items-center justify-center rounded-xl border border-charbon/15 bg-crema/75 p-2 shadow-suave">
                      <img
                        src={imgComp.src}
                        alt={imgComp.alt}
                        className="h-full w-full rounded-lg object-contain"
                        loading="lazy"
                      />
                    </div>
                  )}
                  <div className="flex items-center justify-between">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-crema text-rojo transition-all duration-200 group-hover:bg-rojo group-hover:text-white group-hover:shadow-calida">
                      <Icono size={20} aria-hidden="true" />
                    </span>
                    <span className="rounded-full bg-oliva/10 px-2.5 py-0.5 text-[11px] font-bold text-oliva">
                      Disponible
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold text-charbon transition-colors group-hover:text-rojo">
                    {c.label}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-charbon/75">
                    {c.descripcion}
                  </p>
                </div>
                <div className="mt-5 flex items-center gap-1.5 border-t border-charbon/10 pt-3 text-xs font-bold text-terracotta group-hover:text-rojo">
                  <span>Explorar {c.label}</span>
                  <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </div>
              </Link>
            )
          })}
        </div>
      </section>

      {/* Section Metodología & Objetivos */}
      <section className="mx-auto mt-24 max-w-6xl px-4 sm:px-6">
        <div className="rounded-3xl border border-charbon/10 bg-gradient-to-br from-white to-niebla p-8 shadow-editorial sm:p-12">
          <div className="grid gap-10 lg:grid-cols-5 items-center">
            <div className="lg:col-span-2">
              <span className="text-xs font-bold uppercase tracking-widest text-rojo">
                Metodología pedagógica
              </span>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-charbon sm:text-4xl">
                Un método progresivo y práctico
              </h2>
              <p className="mt-4 text-base leading-relaxed text-charbon/80">
                Diseñado para estudiantes, viajeros y profesionales que desean hablar, leer, escuchar y escribir español con seguridad en situaciones reales.
              </p>
              <div className="mt-6 flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-amarillo/30 text-charbon">
                  <Award size={20} aria-hidden="true" />
                </span>
                <span className="text-xs font-semibold text-charbon/75">
                  Basado en el Marco Común Europeo (CECRL) y las directrices de la RAE y el Instituto Cervantes.
                </span>
              </div>
            </div>

            <ul className="grid gap-3.5 lg:col-span-3">
              {OBJETIVOS.map((o) => (
                <li
                  key={o}
                  className="flex items-start gap-3.5 rounded-2xl border border-charbon/10 bg-white p-4 shadow-sm transition-all hover:border-terracotta/30"
                >
                  <CheckCircle2 className="mt-0.5 shrink-0 text-oliva" size={22} aria-hidden="true" />
                  <span className="text-base font-medium leading-relaxed text-charbon">{o}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Section Herramientas complementarias (Más) */}
      <section className="mx-auto mt-20 max-w-6xl px-4 sm:px-6">
        <div className="rounded-3xl border border-charbon/10 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-terracotta">
                <Sparkles size={13} aria-hidden="true" />
                <span>Recursos de apoyo</span>
              </span>
              <h2 className="mt-1 font-display text-2xl font-extrabold text-charbon">
                Herramientas para repasar y profundizar
              </h2>
            </div>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {MAS_LINKS.map((r) => {
              const IconoMas = getIcono(r.icono)
              return (
                <Link
                  key={r.to}
                  to={r.to}
                  className="group flex flex-col justify-between rounded-2xl border border-charbon/10 bg-crema/35 p-4 transition-all hover:border-terracotta/40 hover:bg-white hover:shadow-sm"
                >
                  <div>
                    <span className="grid h-9 w-9 place-items-center rounded-xl bg-white text-rojo shadow-sm">
                      <IconoMas size={18} aria-hidden="true" />
                    </span>
                    <p className="mt-3 font-display text-sm font-bold text-charbon group-hover:text-rojo">
                      {r.label}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-charbon/70">
                      {r.descripcion}
                    </p>
                  </div>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-terracotta group-hover:text-rojo">
                    <span>Abrir</span>
                    <ArrowRight size={12} aria-hidden="true" />
                  </span>
                </Link>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}
