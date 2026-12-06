import { useState, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Circle,
  AlertTriangle,
  Check,
  X,
  Languages,
  Sparkles,
  Lightbulb,
  BookOpen,
  HelpCircle,
  FileText,
  Presentation,
  Compass,
  Award,
  Layers,
  ListOrdered,
  ChevronRight,
  ExternalLink,
} from 'lucide-react'
import { CLASES, getClase } from '../data/clases.js'
import { getCurso } from '../data/cursos/index.js'
import { getSoporteCurso } from '../data/soportesCursos.js'
import { getIcono } from '../utils/iconos.js'
import { getIlustracion } from '../components/illustrations/GrammarIllustrations.jsx'
import { useProgreso } from '../hooks/useProgreso.js'
import { useAudio } from '../hooks/useAudio.js'
import AudioButton from '../components/AudioButton.jsx'
import MiniQuiz from '../components/MiniQuiz.jsx'
import SoportePresentacion from '../components/SoportePresentacion.jsx'
import ResumenDescargable from '../components/ResumenDescargable.jsx'
import CursoSustantivoDetallado from '../components/CursoSustantivoDetallado.jsx'
import CursoVerboDetallado from '../components/CursoVerboDetallado.jsx'
import ConjugadorInteractivo from '../components/ConjugadorInteractivo.jsx'
import PracticaSustantivo from '../components/PracticaSustantivo.jsx'
import NoEncontrada from './NoEncontrada.jsx'

const Seccion = ({ id, titulo, numero, children, badge = null }) => (
  <section id={id} className="mt-14 scroll-mt-24 border-t border-charbon/10 pt-10">
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
      <div className="flex items-center gap-3">
        {numero && (
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-crema font-display text-sm font-bold text-rojo ring-1 ring-charbon/10">
            {numero}
          </span>
        )}
        <h2 className="font-display text-2xl font-bold text-charbon sm:text-3xl">
          {titulo}
        </h2>
      </div>

      {badge && (
        <span className="self-start rounded-full bg-crema px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-terracotta ring-1 ring-charbon/10 sm:self-auto">
          {badge}
        </span>
      )}
    </div>
    <div className="mt-6">{children}</div>
  </section>
)

export default function Leccion() {
  const { id } = useParams()
  const clase = getClase(id)
  const curso = getCurso(id)
  const soporte = getSoporteCurso(id)
  const { estado, alternarTerminada, guardarPuntuacion, registrarActividad } = useProgreso()
  const { pronunciar, detener, estaReproduciendo, velocidad, cambiarVelocidad, VELOCIDADES } = useAudio()
  
  const [mostrarFr, setMostrarFr] = useState(false)
  const [progresoLectura, setProgresoLectura] = useState(0)
  const [nivelQuiz, setNivelQuiz] = useState('principiante')

  useEffect(() => {
    if (clase) {
      registrarActividad({
        ruta: `/curso/${clase.id}`,
        titulo: clase.titulo,
        subtitulo: 'Lección de gramática',
      })
    }
  }, [id, clase, registrarActividad])

  // Suivi de la barre de progression de lecture au défilement
  useEffect(() => {
    const calcularProgreso = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight
      if (total > 0) {
        const actual = window.scrollY
        const porcentaje = Math.min(Math.max((actual / total) * 100, 0), 100)
        setProgresoLectura(porcentaje)
      }
    }
    window.addEventListener('scroll', calcularProgreso, { passive: true })
    return () => window.removeEventListener('scroll', calcularProgreso)
  }, [])

  if (!clase || !curso) return <NoEncontrada />

  const Icono = getIcono(clase.icono)
  const Ilustracion = getIlustracion(clase.id)
  const idx = CLASES.findIndex((c) => c.id === id)
  const prev = CLASES[idx - 1]
  const sig = CLASES[idx + 1]
  const terminada = estado(id).terminada

  const itemsSommaire = id === 'sustantivo' ? [
    { id: 'parte1', label: '1. ¿Qué es?' },
    { id: 'parte2', label: '2. Clasificación' },
    { id: 'parte3', label: '3. El género' },
    { id: 'parte4', label: '4. El número' },
    { id: 'parte5', label: '5. Formación' },
    { id: 'parte6', label: '6. Funciones' },
    { id: 'parte7', label: '7. Acompañantes' },
    { id: 'parte8', label: '8. Errores' },
    { id: 'parte9', label: '9. Análisis' },
    { id: 'presentacion', label: '10. PowerPoint' },
    { id: 'autoevaluacion', label: '11. Práctica y Test' },
    { id: 'resumen', label: '12. Ficha A4' },
  ] : id === 'verbo' ? [
    { id: 'parte1', label: '1. ¿Qué es el verbo?' },
    { id: 'parte2', label: '2. Pronombres' },
    { id: 'parte3', label: '3. Las 3 conjugaciones' },
    { id: 'parte4', label: '4. Estructura' },
    { id: 'parte5', label: '5. Modos verbales' },
    { id: 'parte6', label: '6. Tiempos verbales' },
    { id: 'parte7', label: '7. Verbos regulares' },
    { id: 'parte8', label: '8. Verbos irregulares' },
    { id: 'parte9', label: '9. Verbos reflexivos' },
    { id: 'parte10', label: '10. Ser, Estar y Haber' },
    { id: 'parte11', label: '11. Perífrasis' },
    { id: 'parte12', label: '12. Voz pasiva' },
    { id: 'parte13', label: '13. Errores' },
    { id: 'parte14', label: '14. Pasados' },
    { id: 'conjugador', label: '15. Conjugador' },
    { id: 'presentacion', label: '16. Presentación Canva' },
    { id: 'autoevaluacion', label: '17. Autoevaluación' },
    { id: 'resumen', label: '18. Ficha A4' },
  ] : [
    { id: 'introduccion', label: 'Introducción' },
    { id: 'definicion', label: 'Definición' },
    { id: 'caracteristicas', label: 'Características' },
    { id: 'tipos', label: 'Clasificación' },
    { id: 'reglas', label: 'Reglas y excepciones' },
    { id: 'ejemplos', label: 'Ejemplos analizados' },
    { id: 'tablas', label: 'Tablas' },
    { id: 'errores', label: 'Errores' },
    { id: 'presentacion', label: 'PowerPoint' },
    { id: 'autoevaluacion', label: 'Autoevaluación' },
    { id: 'resumen', label: 'Ficha A4' },
  ]

  return (
    <article className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Barre de progression de lecture sticky en haut de l'écran */}
      <div className="fixed left-0 top-0 z-50 h-1.5 w-full bg-charbon/5 print:hidden">
        <div
          className="h-full bg-gradient-to-r from-rojo via-terracotta to-amarillo transition-all duration-150"
          style={{ width: `${progresoLectura}%` }}
        />
      </div>

      {/* Barre supérieure : Fil d'ariane + Commutateur Traduction FR + Vitesse Audio */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-charbon/10 pb-4 print:hidden">
        <Link
          to="/curso"
          className="group inline-flex items-center gap-2 text-sm font-bold text-charbon/75 transition-colors hover:text-rojo"
        >
          <ArrowLeft size={16} aria-hidden="true" className="transition-transform group-hover:-translate-x-1" />
          <span>El curso completo</span>
        </Link>

        <div className="flex items-center gap-3">
          {/* Commutateur d'aide en français */}
          <button
            type="button"
            onClick={() => setMostrarFr((v) => !v)}
            aria-pressed={mostrarFr}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-bold transition-all shadow-sm ${
              mostrarFr
                ? 'bg-rojo text-white shadow-calida'
                : 'bg-white text-charbon/80 border border-charbon/15 hover:border-terracotta'
            }`}
          >
            <Languages size={13} aria-hidden="true" />
            <span>{mostrarFr ? 'Ocultar francés' : 'Aide français (FR)'}</span>
          </button>

          {/* Vitesse et contrôle audio */}
          <AudioButton
            texto={curso.tituloCompleto || clase.titulo}
            pronunciar={pronunciar}
            detener={detener}
            estaReproduciendo={estaReproduciendo}
            velocidad={velocidad}
            cambiarVelocidad={cambiarVelocidad}
            VELOCIDADES={VELOCIDADES}
            mostrarSelector
            label="Audio"
          />
        </div>
      </div>

      {/* EN-TÊTE DU COURS AVEC ILLUSTRATION PÉDAGOGIQUE PLEIN CADRE */}
      <header className="mt-8 rounded-3xl border border-charbon/10 bg-white p-6 shadow-editorial sm:p-8">
        <div className="grid gap-6 sm:grid-cols-12 sm:items-center">
          <div className="sm:col-span-7">
            <span className="rounded-full bg-crema px-3 py-1 text-xs font-bold uppercase tracking-wider text-terracotta ring-1 ring-charbon/10">
              Capítulo {idx + 1} de {CLASES.length} · Curso Académico
            </span>

            <div className="mt-3 flex items-center gap-3">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-rojo text-amarillo shadow-calida">
                <Icono size={24} aria-hidden="true" />
              </span>
              <div>
                <h1 className="font-display text-3xl font-extrabold text-charbon sm:text-4xl">
                  {curso.tituloCompleto || clase.titulo}
                </h1>
                {curso.subtitulo && (
                  <p className="font-display text-base sm:text-lg font-bold italic text-terracotta mt-0.5">
                    {curso.subtitulo}
                  </p>
                )}
              </div>
            </div>

            <p className="mt-4 text-base leading-relaxed text-charbon/80 sm:text-lg">
              {curso.descripcionCorta || curso.definicion}
            </p>

            {mostrarFr && curso.definicionFr && (
              <p className="mt-2 text-xs font-medium italic text-terracotta">
                FR : {curso.definicionFr}
              </p>
            )}
          </div>

          <div className="sm:col-span-5">
            {/* Cadre carré 1:1 épousant parfaitement l'illustration */}
            <div className="aspect-square w-full max-w-xs sm:max-w-none mx-auto flex items-center justify-center rounded-2xl border border-charbon/15 bg-crema/75 p-2.5 shadow-inner">
              <Ilustracion className="h-full w-full rounded-xl object-contain" />
            </div>
          </div>
        </div>
      </header>

      {/* SOMMAIRE DU COURS (Barre de navigation interne) */}
      <nav aria-label="Sumario del curso" className="mt-6 overflow-x-auto pb-2 print:hidden">
        <ul className="flex items-center gap-2 text-xs font-bold whitespace-nowrap">
          {itemsSommaire.map((item, n) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className="inline-flex items-center rounded-xl border border-charbon/10 bg-white px-3 py-1.5 text-charbon/75 shadow-sm transition-all hover:border-rojo hover:text-rojo hover:bg-crema/40"
              >
                <span>{n + 1}. {item.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* CONSEIL MNÉMONIQUE POUR DÉBUTANTS */}
      {(curso.definicionDetallada?.truco || curso.truco) && (
        <div className="mt-6 flex items-start gap-3.5 rounded-2xl border border-amarillo/40 bg-gradient-to-r from-amarillo/20 to-crema p-5 shadow-sm">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-amarillo text-charbon shadow-sm">
            <Lightbulb size={18} />
          </span>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-charbon/70">
              Consejo mnemotécnico para principiantes :
            </p>
            <p className="mt-0.5 text-sm font-semibold text-charbon">
              {curso.definicionDetallada?.truco || curso.truco}
            </p>
            {mostrarFr && (curso.definicionDetallada?.trucoFr || curso.trucoFr) && (
              <p className="mt-1 text-xs italic text-charbon/70">
                FR : {curso.definicionDetallada?.trucoFr || curso.trucoFr}
              </p>
            )}
          </div>
        </div>
      )}

      {/* CONTENIDO DEL CURSO: MÓDULO EXHAUSTIVO PARA EL SUSTANTIVO O EL VERBO O SECCIONES ESTÁNDAR */}
      {id === 'sustantivo' && curso.parte1 ? (
        <CursoSustantivoDetallado
          curso={curso}
          mostrarFr={mostrarFr}
          pronunciar={pronunciar}
          estaReproduciendo={estaReproduciendo}
          detener={detener}
        />
      ) : id === 'verbo' && curso.parte1 ? (
        <>
          <CursoVerboDetallado
            curso={curso}
            mostrarFr={mostrarFr}
            pronunciar={pronunciar}
            estaReproduciendo={estaReproduciendo}
            detener={detener}
          />

          {/* MÓDULO INTERACTIVO DE CONJUGACIÓN COMPLETA */}
          <section id="conjugador" className="mt-14 scroll-mt-24 border-t border-charbon/10 pt-10">
            <ConjugadorInteractivo />
          </section>
        </>
      ) : (
        <>
          {/* SECTION A : INTRODUCCIÓN */}
          {curso.introduccion && (
            <Seccion id="introduccion" numero="A" titulo="Introducción al tema" badge="Fundamentos">
          <div className="grid gap-4 text-base leading-relaxed text-charbon/85 sm:text-lg">
            <div className="rounded-2xl border border-charbon/10 bg-white p-5 shadow-sm">
              <p className="text-charbon">{curso.introduccion.presentacion}</p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-charbon/10 bg-crema/40 p-5">
                <h3 className="font-display text-base font-bold text-charbon flex items-center gap-2">
                  <Compass size={18} className="text-rojo" />
                  <span>Función en la lengua española</span>
                </h3>
                <p className="mt-2 text-sm text-charbon/80 leading-relaxed">
                  {curso.introduccion.rolEnLaLengua}
                </p>
              </div>

              <div className="rounded-2xl border border-charbon/10 bg-crema/40 p-5">
                <h3 className="font-display text-base font-bold text-charbon flex items-center gap-2">
                  <Sparkles size={18} className="text-amarillo fill-amarillo" />
                  <span>¿Por qué es fundamental dominarlo?</span>
                </h3>
                <p className="mt-2 text-sm text-charbon/80 leading-relaxed">
                  {curso.introduccion.importancia}
                </p>
              </div>
            </div>

            {/* Exemples introductifs avec écoute */}
            {curso.introduccion.ejemplosIntroductivos && (
              <div className="mt-2">
                <span className="text-xs font-bold uppercase tracking-wider text-charbon/60">
                  Primeros ejemplos representativos :
                </span>
                <div className="mt-2.5 grid gap-3 sm:grid-cols-3">
                  {curso.introduccion.ejemplosIntroductivos.map((ej, n) => (
                    <div key={n} className="rounded-xl border border-charbon/10 bg-white p-4 shadow-sm">
                      <div className="flex items-center justify-between">
                        <span className="font-display font-bold text-rojo">{ej.palabra}</span>
                        <AudioButton texto={ej.oracion} pronunciar={pronunciar} estaReproduciendo={estaReproduciendo} />
                      </div>
                      <p className="mt-1 text-xs text-charbon/60 italic">{ej.traduccion}</p>
                      <p className="mt-2 text-xs font-medium text-charbon border-t border-charbon/5 pt-2">
                        {ej.oracion}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </Seccion>
      )}

      {/* SECTION B : DEFINICIÓN DETALLADA */}
      <Seccion id="definicion" numero="B" titulo="Definición detallada" badge="Conceptos clave">
        <div className="space-y-4">
          <div className="rounded-2xl border-2 border-rojo/20 bg-rojo/5 p-6">
            <h3 className="text-xs font-bold uppercase tracking-wider text-rojo">
              Definición gramatical completa (RAE / ASALE) :
            </h3>
            <p className="mt-2 font-display text-lg font-bold text-charbon leading-relaxed">
              {curso.definicionDetallada?.academica || curso.definicion}
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-charbon/10 bg-white p-5 shadow-sm">
              <h4 className="text-xs font-bold uppercase tracking-wider text-charbon/60">
                Explicación simplificada para principiantes :
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-charbon/80">
                {curso.definicionDetallada?.sencilla || curso.explicacion?.[0]}
              </p>
            </div>

            <div className="rounded-2xl border border-charbon/10 bg-white p-5 shadow-sm">
              <h4 className="text-xs font-bold uppercase tracking-wider text-terracotta">
                Explication et équivalence en français (FR) :
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-charbon/80 italic">
                {curso.definicionDetallada?.traduccionFr || curso.definicionFr}
              </p>
            </div>
          </div>
        </div>
      </Seccion>

      {/* SECTION C : CARACTERÍSTICAS GRAMATICALES */}
      {curso.caracteristicas && (
        <Seccion id="caracteristicas" numero="C" titulo="Características gramaticales" badge="Morfosintaxis">
          <div className="grid gap-4 sm:grid-cols-2">
            {curso.caracteristicas.map((carac, n) => (
              <div
                key={n}
                className="flex flex-col justify-between rounded-2xl border border-charbon/10 bg-white p-5 shadow-sm transition-all hover:border-rojo/30 hover:shadow-editorial"
              >
                <div>
                  <h3 className="font-display text-lg font-bold text-charbon">
                    {carac.titulo}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-charbon/80">
                    {carac.descripcion}
                  </p>
                </div>

                {carac.detalles && carac.detalles.length > 0 && (
                  <ul className="mt-3 space-y-1.5 border-t border-charbon/5 pt-3 text-xs text-charbon/75">
                    {carac.detalles.map((d, m) => (
                      <li key={m} className="flex items-start gap-1.5">
                        <span className="text-rojo font-bold">•</span>
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </Seccion>
      )}

      {/* SECTION D : CLASIFICACIÓN Y TIPOS */}
      <Seccion id="tipos" numero="D" titulo="Tipos y clasificación" badge="Categorías">
        <div className="grid gap-4 sm:grid-cols-2">
          {(curso.tiposCompletos || curso.tipos || []).map((t) => (
            <div
              key={t.nombre}
              className="rounded-2xl border border-charbon/10 bg-white p-5 shadow-sm transition-all hover:border-terracotta/40 hover:shadow-editorial"
            >
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-display text-lg font-bold text-charbon">{t.nombre}</h3>
                {(mostrarFr || t.nombreFr) && (
                  <span className="text-[11px] font-semibold text-terracotta">
                    {t.nombreFr}
                  </span>
                )}
              </div>

              <p className="mt-2 text-sm leading-relaxed text-charbon/80">
                {t.definicion || t.descripcion}
              </p>

              {/* Phrase d'exemple en contexte */}
              {t.frase && (
                <div className="mt-3 rounded-xl bg-crema/40 p-3 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-charbon">{t.frase}</span>
                    <AudioButton texto={t.frase} pronunciar={pronunciar} estaReproduciendo={estaReproduciendo} />
                  </div>
                  {mostrarFr && t.fraseFr && (
                    <p className="mt-1 italic text-charbon/60">FR : {t.fraseFr}</p>
                  )}
                </div>
              )}

              {/* Mots exemples */}
              {t.ejemplos && (
                <div className="mt-3 flex flex-wrap gap-1.5 pt-2 border-t border-charbon/5">
                  {t.ejemplos.map((ej) => (
                    <span
                      key={ej}
                      onClick={() => pronunciar(ej)}
                      title={`Escuchar ${ej}`}
                      className="cursor-pointer rounded-lg bg-crema px-2 py-0.5 text-xs font-bold text-charbon hover:bg-amarillo transition-colors"
                    >
                      {ej}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </Seccion>

      {/* SECTION E : REGLAS GRAMATICALES Y PARTICULARIDADES */}
      {curso.reglasYParticularidades && (
        <Seccion id="reglas" numero="E" titulo="Reglas gramaticales y particularidades" badge="Esencial">
          <div className="space-y-4">
            {curso.reglasYParticularidades.map((r, n) => (
              <div
                key={n}
                className="rounded-2xl border border-charbon/10 bg-white p-5 shadow-sm"
              >
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-amarillo/30 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-charbon">
                    {r.tipo}
                  </span>
                  <h3 className="font-display text-base sm:text-lg font-bold text-charbon">
                    {r.titulo}
                  </h3>
                </div>
                <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-charbon/85 whitespace-pre-line">
                  {r.contenido}
                </p>
              </div>
            ))}
          </div>
        </Seccion>
      )}

      {/* SECTION F : EJEMPLOS DETALLADOS CON ANÁLISIS */}
      <Seccion id="ejemplos" numero="F" titulo="Ejemplos detallados con análisis morfosintáctico" badge="En contexto">
        <ul className="grid gap-4">
          {(curso.ejemplosDetallados || curso.frases || []).map((f, n) => {
            const fraseCompleta = f.oracion || `${f.pre}${f.palabra}${f.post}`
            return (
              <li
                key={n}
                className="rounded-2xl border border-charbon/10 bg-white p-5 text-base sm:text-lg text-charbon shadow-sm"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <div className="font-medium">
                    {f.oracion ? (
                      <p className="font-display text-lg font-bold text-charbon">
                        {f.oracion}
                      </p>
                    ) : (
                      <>
                        {f.pre}
                        <mark className="rounded-md bg-amarillo/40 px-1.5 py-0.5 font-bold text-charbon border-b-2 border-amarillo">
                          {f.palabra}
                        </mark>
                        {f.post}
                      </>
                    )}

                    {(mostrarFr || f.traduccionFr) && (
                      <p className="mt-1 text-xs italic text-charbon/60">
                        FR : {f.traduccionFr}
                      </p>
                    )}
                  </div>

                  <AudioButton
                    texto={fraseCompleta}
                    pronunciar={pronunciar}
                    detener={detener}
                    estaReproduciendo={estaReproduciendo}
                    variant="chip"
                    label="Escuchar"
                  />
                </div>

                {/* Analyse linguistique approfondie */}
                {f.explicacionGramatical && (
                  <div className="mt-3 rounded-xl border border-charbon/5 bg-crema/30 p-3.5 text-xs sm:text-sm text-charbon/80">
                    <span className="font-bold text-rojo">Análisis morfosintáctico : </span>
                    <span>{f.explicacionGramatical}</span>
                  </div>
                )}
              </li>
            )
          })}
        </ul>
      </Seccion>

      {/* SECTION G : TABLAS PEDAGÓGICAS */}
      <Seccion id="tablas" numero="G" titulo="Tablas pedagógicas de referencia" badge="Memorización">
        <div className="space-y-6">
          {(curso.tablas || (curso.tabla ? [curso.tabla] : [])).map((t, n) => (
            <div key={n} className="overflow-hidden rounded-2xl border border-charbon/10 bg-white shadow-sm">
              <div className="border-b border-charbon/10 bg-crema/60 px-5 py-3">
                <h3 className="font-display text-base font-bold text-charbon">
                  {t.titulo || curso.tablaTitulo || `Tabla de referencia ${n + 1}`}
                </h3>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[500px] text-left text-sm">
                  <thead className="bg-charbon text-white">
                    <tr>
                      {t.cabeceras.map((c, m) => (
                        <th key={m} scope="col" className="px-5 py-3.5 font-bold tracking-wider">
                          {c}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-charbon/10">
                    {t.filas.map((fila, m) => (
                      <tr key={m} className={m % 2 ? 'bg-crema/30' : 'bg-white'}>
                        {fila.map((celda, k) =>
                          k === 0 ? (
                            <th key={k} scope="row" className="px-5 py-3.5 font-bold text-charbon">
                              {celda}
                            </th>
                          ) : (
                            <td key={k} className="px-5 py-3.5 text-charbon/80">
                              <span className="inline-flex items-center gap-1.5">
                                <span>{celda}</span>
                                <button
                                  type="button"
                                  onClick={() => pronunciar(celda)}
                                  title={`Escuchar ${celda}`}
                                  aria-label={`Escuchar ${celda}`}
                                  className="text-charbon/30 hover:text-rojo"
                                >
                                  🔊
                                </button>
                              </span>
                            </td>
                          )
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      </Seccion>

      {/* SECTION H : ERRORES FRECUENTES */}
      <Seccion id="errores" numero="H" titulo="Errores frecuentes y trampas a evitar" badge="¡Cuidado!">
        <ul className="grid gap-3.5">
          {(curso.erroresFrecuentes || curso.errores || []).map((e, n) => (
            <li
              key={n}
              className="rounded-2xl border border-charbon/10 bg-white p-5 shadow-sm"
            >
              <div className="grid gap-2 sm:grid-cols-2">
                <p className="flex items-start gap-2.5 text-rojo font-medium">
                  <X size={18} className="mt-0.5 shrink-0" aria-label="Incorrecto" />
                  <span className="line-through decoration-rojo/50">{e.mal}</span>
                </p>

                <div className="flex items-center justify-between">
                  <p className="flex items-start gap-2.5 text-oliva font-bold">
                    <Check size={18} className="mt-0.5 shrink-0" aria-label="Correcto" />
                    <span className="text-charbon">{e.bien}</span>
                  </p>
                  <AudioButton
                    texto={e.bien}
                    pronunciar={pronunciar}
                    detener={detener}
                    estaReproduciendo={estaReproduciendo}
                  />
                </div>
              </div>

              <p className="mt-3 flex items-start gap-2 rounded-xl bg-niebla p-3 text-sm text-charbon/80">
                <AlertTriangle size={16} className="mt-0.5 shrink-0 text-amarillo fill-amarillo" aria-hidden="true" />
                <span>{e.explicacion}</span>
              </p>

              {mostrarFr && e.explicacionFr && (
                <p className="mt-1 px-3 text-xs italic text-charbon/60">
                  FR : {e.explicacionFr}
                </p>
              )}
            </li>
          ))}
        </ul>
      </Seccion>
      </>
      )}

      {/* SECTION I : PRESENTACIÓN DEL CURSO (POWERPOINT) */}
      <section id="presentacion" className="mt-14 scroll-mt-24 border-t border-charbon/10 pt-10">
        <SoportePresentacion soporte={soporte} />
      </section>

      {/* SECTION J : AUTOEVALUACIÓN Y EJERCICIOS */}
      <section id="autoevaluacion" className="mt-14 scroll-mt-24 border-t border-charbon/10 pt-10">
        <div className="rounded-3xl border border-charbon/10 bg-white p-6 shadow-editorial sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-charbon/10 pb-5 mb-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-terracotta">
                Autoevaluación guiada
              </span>
              <h3 className="font-display text-2xl font-extrabold text-charbon sm:text-3xl">
                Pon a prueba lo aprendido
              </h3>
            </div>

            {/* Sélecteur de niveaux A1, A2-B1, B1-B2 */}
            <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Nivel del ejercicio">
              <button
                type="button"
                onClick={() => setNivelQuiz('principiante')}
                className={`rounded-xl px-3.5 py-1.5 text-xs font-bold transition-all ${
                  nivelQuiz === 'principiante'
                    ? 'bg-charbon text-white shadow-sm'
                    : 'bg-crema/60 text-charbon/80 hover:bg-crema border border-charbon/10'
                }`}
              >
                Principiante (A1)
              </button>
              <button
                type="button"
                onClick={() => setNivelQuiz('intermedio')}
                className={`rounded-xl px-3.5 py-1.5 text-xs font-bold transition-all ${
                  nivelQuiz === 'intermedio'
                    ? 'bg-terracotta text-white shadow-sm'
                    : 'bg-crema/60 text-charbon/80 hover:bg-crema border border-charbon/10'
                }`}
              >
                Intermedio (A2–B1)
              </button>
              <button
                type="button"
                onClick={() => setNivelQuiz('avanzado')}
                className={`rounded-xl px-3.5 py-1.5 text-xs font-bold transition-all ${
                  nivelQuiz === 'avanzado'
                    ? 'bg-oliva text-white shadow-sm'
                    : 'bg-crema/60 text-charbon/80 hover:bg-crema border border-charbon/10'
                }`}
              >
                Avanzado (B1–B2)
              </button>
            </div>
          </div>

          <MiniQuiz
            key={`${id}-${nivelQuiz}`}
            preguntas={curso.autoevaluacion?.[nivelQuiz] || curso.ejercicio || []}
            onTerminar={(a) => guardarPuntuacion(id, a)}
          />

          {/* MÓDULO INTEGRAL DE 9 TIPOS DE ACTIVIDADES DIDÁCTICAS */}
          {curso.ejerciciosCompletos && (
            <div className="mt-8 border-t border-charbon/10 pt-8">
              <PracticaSustantivo
                ejercicios={curso.ejerciciosCompletos}
                pronunciar={pronunciar}
              />
            </div>
          )}
        </div>
      </section>

      {/* SECTION K : RESUMEN DESCARGABLE E IMPRIMIBLE A4 */}
      <section id="resumen" className="mt-14 scroll-mt-24 border-t border-charbon/10 pt-10">
        <ResumenDescargable curso={curso} soporte={soporte} />
      </section>

      {/* ACTIONS DE FIN DE LEÇON : MARQUER TERMINÉE & S'ENTRAÎNER */}
      <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-charbon/10 pt-8 print:hidden">
        <button
          type="button"
          onClick={() => alternarTerminada(id)}
          aria-pressed={terminada}
          className={`inline-flex items-center gap-2.5 rounded-xl px-6 py-3.5 font-bold transition-all duration-200 shadow-sm active:scale-95 ${
            terminada
              ? 'bg-oliva text-white shadow-sm hover:bg-[#1E523D]'
              : 'bg-rojo text-white shadow-calida hover:bg-[#72111A]'
          }`}
        >
          {terminada ? <CheckCircle2 size={18} aria-hidden="true" /> : <Circle size={18} aria-hidden="true" />}
          <span>{terminada ? 'Lección terminada' : 'Marcar como terminada'}</span>
        </button>

        <div className="flex items-center gap-3">
          <Link
            to="/flashcards"
            className="rounded-xl border border-charbon/15 bg-white px-5 py-3.5 text-sm font-bold text-charbon shadow-sm hover:border-terracotta"
          >
            Flashcards
          </Link>
          <Link
            to="/ejercicios"
            className="rounded-xl bg-amarillo px-6 py-3.5 font-bold text-charbon shadow-dorada transition-all hover:bg-[#E8B835] active:scale-95"
          >
            Practicar ejercicios
          </Link>
        </div>
      </div>

      {/* NAVIGATION PRÉCÉDENTE / SUIVANTE */}
      <nav className="mt-10 flex justify-between gap-4 border-t border-charbon/10 pt-6 print:hidden" aria-label="Navegación entre lecciones">
        {prev ? (
          <Link
            to={`/curso/${prev.id}`}
            className="group inline-flex items-center gap-2 font-display text-base font-bold text-charbon hover:text-rojo"
          >
            <ArrowLeft size={18} aria-hidden="true" className="transition-transform group-hover:-translate-x-1" />
            <span>{prev.titulo}</span>
          </Link>
        ) : (
          <span />
        )}

        {sig ? (
          <Link
            to={`/curso/${sig.id}`}
            className="group inline-flex items-center gap-2 font-display text-base font-bold text-charbon hover:text-rojo"
          >
            <span>{sig.titulo}</span>
            <ArrowRight size={18} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </article>
  )
}
