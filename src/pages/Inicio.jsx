import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2, BookOpen, Layers, Award, Sparkles, Compass } from 'lucide-react'
import SentenceExplorer from '../components/SentenceExplorer.jsx'
import ClaseCard from '../components/ClaseCard.jsx'
import { CLASES, NOTA_ARTICULOS } from '../data/clases.js'
import { NAV_LINKS, OBJETIVOS } from '../data/site.js'
import { getIcono } from '../utils/iconos.js'

const FUNCIONES = NAV_LINKS.filter((l) =>
  ['/curso', '/flashcards', '/ejercicios', '/juegos', '/resumen', '/glosario'].includes(l.to)
)

export default function Inicio() {
  return (
    <>
      {/* Hero Section : Modern Spanish Editorial */}
      <section className="relative overflow-hidden border-b border-charbon/10 bg-gradient-to-b from-crema via-crema/80 to-white pt-10 pb-16 lg:pt-16 lg:pb-24">
        {/* Motif décoratif en arrière-plan */}
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-amarillo/15 blur-3xl" aria-hidden="true" />
        <div className="pointer-events-none absolute -left-24 bottom-0 h-96 w-96 rounded-full bg-terracotta/10 blur-3xl" aria-hidden="true" />

        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
          {/* Colonne gauche : Contenu éditorial */}
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-terracotta/25 bg-white/80 px-3.5 py-1.5 shadow-sm backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-rojo animate-pulse" aria-hidden="true" />
              <span className="text-xs font-bold uppercase tracking-widest text-terracotta">
                Plataforma EdTech de Español
              </span>
            </div>

            <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.12] text-charbon sm:text-5xl lg:text-[56px]">
              Aprende, practica y descubre el español.
            </h1>

            <p className="mt-5 max-w-xl text-lg leading-relaxed text-charbon/80">
              Una forma sencilla y divertida de descubrir la gramática española, aprender nuevas palabras y mejorar cada día.
            </p>

            {/* Boutons d'action */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/curso"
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

            {/* Indicateurs de confiance éditoriaux */}
            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-charbon/10 pt-6">
              <div>
                <p className="font-display text-2xl font-extrabold text-rojo">9</p>
                <p className="text-xs font-semibold text-charbon/70 uppercase tracking-wider">Clases de palabras</p>
              </div>
              <div>
                <p className="font-display text-2xl font-extrabold text-terracotta">100%</p>
                <p className="text-xs font-semibold text-charbon/70 uppercase tracking-wider">Interactivo & libre</p>
              </div>
              <div>
                <p className="font-display text-2xl font-extrabold text-charbon">A1 – B2</p>
                <p className="text-xs font-semibold text-charbon/70 uppercase tracking-wider">Nivel adaptado</p>
              </div>
            </div>
          </div>

          {/* Colonne droite : Composition visuelle & laboratoire interactif */}
          <div className="relative">
            <SentenceExplorer />
          </div>
        </div>
      </section>

      {/* Section 6 : Las nueve clases de palabras */}
      <section id="clases" className="mx-auto max-w-6xl scroll-mt-20 px-4 pt-20 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-terracotta">
              <Compass size={14} />
              <span>Fundamentos del idioma</span>
            </div>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-charbon sm:text-4xl">
              Las nueve clases de palabras
            </h2>
            <p className="mt-3 max-w-2xl text-base text-charbon/75 sm:text-lg">
              Cada palabra cumple una función única en la oración. Selecciona cualquiera de ellas para descubrir sus reglas, ejemplos y matices.
            </p>
          </div>

          <Link
            to="/curso"
            className="inline-flex items-center gap-2 text-sm font-bold text-rojo hover:underline underline-offset-4"
          >
            <span>Ver el plan de estudio completo</span>
            <ArrowRight size={16} />
          </Link>
        </div>

        {/* Grille des 9 cartes */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CLASES.map((c) => (
            <ClaseCard key={c.id} clase={c} />
          ))}
        </div>

        {/* Note pédagogique sur les articles */}
        <div className="mt-8 flex items-start gap-4 rounded-2xl border border-charbon/10 bg-white p-5 shadow-sm">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-terracotta/15 text-terracotta">
            <BookOpen size={20} aria-hidden="true" />
          </span>
          <div className="text-sm leading-relaxed text-charbon/80">
            <p className="font-bold text-charbon mb-0.5">Nota gramatical de la RAE :</p>
            <p>{NOTA_ARTICULOS}</p>
          </div>
        </div>
      </section>

      {/* Section Objectifs : ¿Para qué sirve este sitio? */}
      <section className="mx-auto mt-24 max-w-6xl px-4 sm:px-6">
        <div className="rounded-3xl border border-charbon/10 bg-gradient-to-br from-white to-niebla p-8 shadow-editorial sm:p-12">
          <div className="grid gap-10 lg:grid-cols-5 items-center">
            <div className="lg:col-span-2">
              <span className="text-xs font-bold uppercase tracking-widest text-rojo">
                Metodología pedagógica
              </span>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-charbon sm:text-4xl">
                ¿Para qué sirve este sitio?
              </h2>
              <p className="mt-4 text-base leading-relaxed text-charbon/80">
                Diseñado para estudiantes universitarios que se inician en el español o personas que desean consolidar sus bases gramaticales de manera autónoma y rigurosa.
              </p>
              <div className="mt-6 flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-amarillo/30 text-charbon">
                  <Award size={20} />
                </span>
                <span className="text-xs font-semibold text-charbon/75">
                  Basado en las directrices de la Real Academia Española y el Instituto Cervantes.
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

      {/* Section Fonctionnalités : Todo lo que puedes hacer */}
      <section className="mx-auto mt-24 max-w-6xl px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-widest text-terracotta">
            Ecosistema de aprendizaje
          </span>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-charbon sm:text-4xl">
            Todo lo que puedes hacer
          </h2>
          <p className="mt-3 text-base text-charbon/75">
            Una colección integrada de herramientas para estudiar, memorizar y evaluar tu nivel a tu propio ritmo.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FUNCIONES.map((f) => {
            const Icono = getIcono(f.icono)
            return (
              <Link
                key={f.to}
                to={f.to}
                className="group flex flex-col justify-between rounded-2xl border border-charbon/10 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-rojo/30 hover:shadow-editorial"
              >
                <div>
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-crema text-rojo transition-all duration-200 group-hover:bg-rojo group-hover:text-white group-hover:shadow-calida">
                    <Icono size={22} aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-display text-xl font-bold text-charbon transition-colors group-hover:text-rojo">
                    {f.label}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-charbon/75">
                    {f.descripcion}
                  </p>
                </div>
                <div className="mt-5 flex items-center gap-1.5 text-xs font-bold text-terracotta group-hover:text-rojo">
                  <span>Acceder</span>
                  <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            )
          })}
        </div>
      </section>
    </>
  )
}
