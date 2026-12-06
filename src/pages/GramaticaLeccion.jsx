import { useState, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Circle,
  BookOpen,
  Languages,
  AlertTriangle,
  Check,
  X,
  Sparkles,
  Target,
  PencilLine,
  Clock,
  Volume2,
  Eye,
  EyeOff,
  Mic,
  Compass,
  Scale,
} from 'lucide-react'
import {
  getCursoGramatica,
  getCategoriaGramatica,
  getCursosPorCategoria,
} from '../data/gramatica/index.js'
import { useProgreso } from '../hooks/useProgreso.js'
import { useAudio } from '../hooks/useAudio.js'
import AudioButton from '../components/AudioButton.jsx'
import NoEncontrada from './NoEncontrada.jsx'

function BloqueEjercicios({ titulo, badge, preguntas, respuestas, alResponder, mostrarTodas, offsetId = 0 }) {
  if (!preguntas || preguntas.length === 0) return null

  return (
    <div className="mt-6">
      <div className="flex items-center justify-between gap-2">
        <h3 className="font-display text-lg font-bold text-charbon">{titulo}</h3>
        {badge && (
          <span className="rounded-full bg-crema px-3 py-0.5 text-xs font-bold text-terracotta">
            {badge}
          </span>
        )}
      </div>

      <div className="mt-4 space-y-4">
        {preguntas.map((q, idx) => {
          const clave = `${offsetId}-${idx}`
          const elegida = respuestas[clave]
          const revelado = elegida !== undefined || mostrarTodas
          return (
            <div key={`${clave}-${q.pregunta}`} className="rounded-2xl border border-charbon/10 bg-crema/30 p-5">
              <p className="font-bold text-charbon text-sm sm:text-base">
                {idx + 1}. {q.pregunta}
              </p>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {q.opciones.map((op, opIdx) => {
                  const esCorrecta = opIdx === q.correcta
                  const seleccionada = elegida === opIdx
                  let cls = 'border-charbon/15 bg-white text-charbon hover:border-terracotta'
                  if (revelado) {
                    if (esCorrecta) cls = 'border-oliva bg-oliva/10 text-oliva font-bold'
                    else if (seleccionada) cls = 'border-rojo bg-rojo/10 text-rojo'
                    else cls = 'border-charbon/10 bg-white/60 text-charbon/50'
                  }
                  return (
                    <button
                      key={`${clave}-${opIdx}`}
                      type="button"
                      disabled={elegida !== undefined}
                      onClick={() => alResponder(clave, opIdx)}
                      className={`flex items-center justify-between rounded-xl border px-4 py-2.5 text-left text-sm font-semibold transition-all ${cls}`}
                    >
                      <span>{op}</span>
                      {revelado && esCorrecta && <Check size={16} />}
                      {revelado && seleccionada && !esCorrecta && <X size={16} />}
                    </button>
                  )
                })}
              </div>
              {revelado && (
                <p className="mt-3 rounded-xl bg-white p-3 text-xs leading-relaxed text-charbon/85" role="status">
                  <strong className={elegida === q.correcta || mostrarTodas ? 'text-oliva' : 'text-rojo'}>
                    {elegida === undefined ? 'Corrección: ' : elegida === q.correcta ? '¡Correcto! ' : 'Explicación: '}
                  </strong>
                  {q.explicacion}
                </p>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default function GramaticaLeccion() {
  const { id } = useParams()
  const curso = getCursoGramatica(id)
  const categoria = curso ? getCategoriaGramatica(curso.categoria) : null
  const cursosCategoria = curso ? getCursosPorCategoria(curso.categoria) : []

  const { estado, alternarTerminada, guardarPuntuacion, registrarActividad } = useProgreso()
  const { pronunciar, detener, estaReproduciendo, soportaAudio } = useAudio()

  const [respuestas, setRespuestas] = useState({})
  const [mostrarCorrecciones, setMostrarCorrecciones] = useState(false)
  const [progresoLectura, setProgresoLectura] = useState(0)
  const [nombreDeletrear, setNombreDeletrear] = useState('Sofía')

  useEffect(() => {
    setRespuestas({})
    setMostrarCorrecciones(false)
    if (curso) {
      registrarActividad({
        ruta: `/gramatica/leccion/${curso.id}`,
        titulo: curso.titulo,
        subtitulo: categoria ? `Gramática · ${categoria.titulo}` : 'Gramática Española',
      })
    }
  }, [id, curso, categoria, registrarActividad])

  useEffect(() => {
    const calcularProgreso = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight
      if (total > 0) {
        const pct = Math.min(Math.max((window.scrollY / total) * 100, 0), 100)
        setProgresoLectura(pct)
      }
    }
    window.addEventListener('scroll', calcularProgreso, { passive: true })
    return () => window.removeEventListener('scroll', calcularProgreso)
  }, [])

  if (!curso || !categoria) return <NoEncontrada />

  const progresoCurso = estado(curso.id)
  const idxActual = cursosCategoria.findIndex((c) => c.id === curso.id)
  const anterior = idxActual > 0 ? cursosCategoria[idxActual - 1] : null
  const siguiente = idxActual >= 0 && idxActual + 1 < cursosCategoria.length ? cursosCategoria[idxActual + 1] : null

  const tablas = curso.tablas || (curso.tabla ? [{ titulo: 'Tabla de referencia', ...curso.tabla }] : [])
  const objetivos = curso.objetivos || (curso.objetivo ? [curso.objetivo] : [])

  // Recopilación de preguntas para puntuación global
  const bloquesEjercicios = [
    ...(curso.ejerciciosFaciles ? [{ key: 'facil', titulo: 'Ejercicios fáciles', badge: 'Nivel inicial', preguntas: curso.ejerciciosFaciles }] : []),
    ...(curso.ejerciciosIntermedios ? [{ key: 'intermedio', titulo: 'Ejercicios intermedios', badge: 'Práctica guiada', preguntas: curso.ejerciciosIntermedios }] : []),
    ...(curso.ejerciciosAvanzados ? [{ key: 'avanzado', titulo: 'Ejercicios avanzados', badge: `Nivel ${curso.nivel}`, preguntas: curso.ejerciciosAvanzados }] : []),
  ]
  const usarBloques = bloquesEjercicios.length > 0
  const listaUnica = !usarBloques ? curso.ejercicios || [] : []

  const responder = (clave, opIdx) => {
    if (respuestas[clave] !== undefined) return
    const nuevas = { ...respuestas, [clave]: opIdx }
    setRespuestas(nuevas)

    // Calculamos aciertos sobre el test final si existe, o sobre los ejercicios base
    const baseEval = curso.testFinal || curso.ejercicios || []
    const prefijo = curso.testFinal ? 'testfinal-' : usarBloques ? 'facil-' : 'base-'
    const respondidasBase = baseEval.filter((_, idx) => nuevas[`${prefijo}${idx}`] !== undefined)
    if (baseEval.length > 0 && respondidasBase.length === baseEval.length) {
      const aciertos = baseEval.filter((q, idx) => nuevas[`${prefijo}${idx}`] === q.correcta).length
      guardarPuntuacion(curso.id, aciertos)
    }
  }

  // Sommaire cliquable
  const sommaire = [
    curso.introduccion && { id: 'sec-intro', label: 'Introducción' },
    { id: 'sec-definicion', label: 'Definición y explicación' },
    { id: 'sec-reglas', label: 'Reglas' },
    tablas.length > 0 && { id: 'sec-tablas', label: 'Tablas' },
    curso.seccionesDetalladas?.length > 0 && { id: 'sec-profundizacion', label: 'Pronunciación y detalle' },
    curso.comparacion && { id: 'sec-comparacion', label: 'Comparación' },
    { id: 'sec-ejemplos', label: 'Ejemplos y errores' },
    { id: 'sec-ejercicios', label: 'Ejercicios' },
    curso.actividadOral && { id: 'sec-oral', label: 'Actividad oral' },
    curso.testFinal?.length > 0 && { id: 'sec-test', label: 'Test final' },
    { id: 'sec-resumen', label: 'Resumen' },
  ].filter(Boolean)

  const nombresLetras = {
    a: 'a', b: 'be', c: 'ce', d: 'de', e: 'e', f: 'efe', g: 'ge', h: 'hache', i: 'i',
    j: 'jota', k: 'ka', l: 'ele', m: 'eme', n: 'ene', ñ: 'eñe', o: 'o', p: 'pe', q: 'cu',
    r: 'erre', s: 'ese', t: 'te', u: 'u', v: 'uve', w: 'uve doble', x: 'equis', y: 'ye', z: 'zeta',
    á: 'a con tilde', é: 'e con tilde', í: 'i con tilde', ó: 'o con tilde', ú: 'u con tilde', ü: 'u con diéresis',
  }

  const letrasDeletreadas = nombreDeletrear
    .trim()
    .toLowerCase()
    .split('')
    .filter((ch) => /[a-zñáéíóúü]/.test(ch))

  return (
    <>
      {/* Barre de progression de lecture fixe en haut */}
      <div className="print:hidden sticky top-[61px] z-30 h-1 w-full bg-crema">
        <div
          className="h-full bg-gradient-to-r from-amarillo via-terracotta to-rojo transition-all duration-150"
          style={{ width: `${progresoLectura}%` }}
          aria-hidden="true"
        />
      </div>

      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        {/* Barra superior de navegación */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-charbon/10 pb-4">
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <Link to="/gramatica" className="text-xs font-bold text-charbon/65 hover:text-rojo">
              Gramática Española
            </Link>
            <span className="text-charbon/30">/</span>
            <Link
              to={`/gramatica/categoria/${categoria.id}`}
              className="group inline-flex items-center gap-1.5 text-sm font-bold text-charbon/80 hover:text-rojo"
            >
              <ArrowLeft size={15} aria-hidden="true" className="transition-transform group-hover:-translate-x-0.5" />
              <span>{categoria.numero}. {categoria.titulo}</span>
            </Link>
          </div>

          <button
            type="button"
            onClick={() => alternarTerminada(curso.id)}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold transition-all ${
              progresoCurso.terminada
                ? 'bg-oliva text-white shadow-sm'
                : 'border border-charbon/15 bg-white text-charbon hover:border-oliva hover:text-oliva'
            }`}
          >
            {progresoCurso.terminada ? <CheckCircle2 size={14} /> : <Circle size={14} />}
            <span>{progresoCurso.terminada ? 'Lección completada' : 'Marcar como completada'}</span>
          </button>
        </div>

        {/* 1-4. Cabecera, nivel, duración y objetivos */}
        <header className="mt-8 rounded-3xl border border-charbon/10 bg-white p-6 shadow-editorial sm:p-8">
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
            <span className="rounded-full bg-rojo/10 px-3 py-1 text-rojo">Nivel {curso.nivel}</span>
            <span className="rounded-full bg-crema px-3 py-1 text-terracotta">
              Categoría {categoria.numero} · {categoria.filtroLabel}
            </span>
            {curso.duracion && (
              <span className="inline-flex items-center gap-1 rounded-full bg-charbon/5 px-3 py-1 text-charbon/75">
                <Clock size={12} aria-hidden="true" />
                <span>{curso.duracion}</span>
              </span>
            )}
          </div>

          <h1 className="mt-3 font-display text-3xl font-extrabold text-charbon sm:text-4xl">
            {curso.titulo}
          </h1>

          {curso.imagen && (
            <figure className="mt-6 rounded-2xl border border-charbon/15 bg-crema/75 p-3 shadow-suave">
              <div className="flex items-center justify-center rounded-xl border border-charbon/10 bg-white p-2 sm:p-3">
                <img
                  src={curso.imagen}
                  alt={curso.altImagen || `Ilustración de ${curso.titulo}`}
                  className="max-h-[540px] w-full rounded-lg object-contain"
                />
              </div>
              {curso.altImagen && (
                <figcaption className="mt-2 text-center text-xs font-semibold text-charbon/70">
                  {curso.altImagen}
                </figcaption>
              )}
            </figure>
          )}

          {objetivos.length > 0 && (
            <div className="mt-5 rounded-2xl bg-crema/45 p-4 text-sm text-charbon/85">
              <p className="flex items-center gap-2 font-bold text-rojo">
                <Target size={16} aria-hidden="true" />
                <span>Objetivos pedagógicos</span>
              </p>
              <ul className="mt-2 space-y-1.5">
                {objetivos.map((obj) => (
                  <li key={obj} className="flex items-start gap-2">
                    <span className="text-terracotta font-bold">•</span>
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Sommaire cliquable */}
          <nav aria-label="Índice de la lección" className="mt-6 border-t border-charbon/10 pt-4">
            <p className="text-[11px] font-bold uppercase tracking-wider text-charbon/55">
              Contenido del capítulo:
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {sommaire.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className="rounded-lg bg-crema/60 px-2.5 py-1 text-xs font-semibold text-charbon hover:bg-rojo hover:text-white transition-colors"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </nav>
        </header>

        {/* 5. Introducción */}
        {curso.introduccion && (
          <section id="sec-intro" className="mt-8 scroll-mt-24 rounded-3xl border border-charbon/10 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="flex items-center gap-2 font-display text-2xl font-bold text-charbon">
              <Compass size={20} className="text-terracotta" aria-hidden="true" />
              <span>Introducción</span>
            </h2>
            <div className="mt-3 space-y-3 text-base leading-relaxed text-charbon/85">
              {(Array.isArray(curso.introduccion) ? curso.introduccion : [curso.introduccion]).map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </section>
        )}

        {/* 6-8. Definición ES + Traducción FR + Explicación detallada FR */}
        <section id="sec-definicion" className="mt-8 scroll-mt-24 grid gap-5 md:grid-cols-2">
          <div className="rounded-3xl border border-charbon/10 bg-white p-6 shadow-sm">
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-rojo">
              <BookOpen size={14} aria-hidden="true" />
              <span>Definición en español</span>
            </p>
            <p className="mt-2 text-base leading-relaxed text-charbon/90">
              {curso.definicionEs}
            </p>
          </div>

          <div className="rounded-3xl border border-charbon/10 bg-white p-6 shadow-sm">
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-terracotta">
              <Languages size={14} aria-hidden="true" />
              <span>Traduction française</span>
            </p>
            <p className="mt-2 text-base font-medium leading-relaxed text-charbon/90">
              {curso.definicionFr}
            </p>
          </div>
        </section>

        <section className="mt-6 rounded-3xl border border-terracotta/25 bg-crema/35 p-6 sm:p-8">
          <h2 className="font-display text-xl font-bold text-charbon">
            Explication détaillée en français
          </h2>
          <div className="mt-2 space-y-3 text-base leading-relaxed text-charbon/85">
            {(Array.isArray(curso.explicacionFr) ? curso.explicacionFr : [curso.explicacionFr]).map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </section>

        {/* 9. Reglas completas */}
        <section id="sec-reglas" className="mt-8 scroll-mt-24 rounded-3xl border border-charbon/10 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="font-display text-2xl font-bold text-charbon">Reglas fundamentales</h2>
          <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-charbon/85 sm:text-base">
            {curso.reglas.map((r) => (
              <li key={r} className="flex items-start gap-2.5">
                <CheckCircle2 size={17} className="mt-1 shrink-0 text-oliva" aria-hidden="true" />
                <span>{r}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* 10. Tablas explicativas */}
        {tablas.length > 0 && (
          <section id="sec-tablas" className="mt-8 scroll-mt-24 space-y-6">
            {tablas.map((tbl, tIdx) => (
              <div key={tbl.titulo || tIdx} className="rounded-3xl border border-charbon/10 bg-white p-6 shadow-sm sm:p-8">
                <h2 className="font-display text-2xl font-bold text-charbon">
                  {tbl.titulo || 'Tabla explicativa'}
                </h2>
                {tbl.nota && (
                  <p className="mt-1 text-sm text-charbon/70">{tbl.nota}</p>
                )}
                <div className="mt-4 overflow-x-auto rounded-2xl border border-charbon/10">
                  <table className="w-full min-w-[540px] text-left text-sm">
                    <thead className="bg-charbon text-white">
                      <tr>
                        {tbl.cabeceras.map((h) => (
                          <th key={h} className="px-3.5 py-3 font-bold">{h}</th>
                        ))}
                        {tbl.conAudio && soportaAudio && (
                          <th className="px-3.5 py-3 font-bold text-center">Audio</th>
                        )}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-charbon/10">
                      {tbl.filas.map((fila, i) => (
                        <tr key={i} className={i % 2 ? 'bg-crema/30' : 'bg-white'}>
                          {fila.map((celda, j) => (
                            <td key={j} className={`px-3.5 py-2.5 ${j === 0 ? 'font-bold text-rojo' : 'text-charbon/85'}`}>
                              {celda}
                            </td>
                          ))}
                          {tbl.conAudio && soportaAudio && (
                            <td className="px-3.5 py-2 text-center">
                              <button
                                type="button"
                                onClick={() => pronunciar(fila[tbl.columnaAudio ?? 4] || fila[0])}
                                aria-label={`Escuchar ${fila[0]}`}
                                className="inline-grid h-7 w-7 place-items-center rounded-lg bg-crema text-charbon hover:bg-rojo hover:text-white"
                              >
                                <Volume2 size={13} />
                              </button>
                            </td>
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </section>
        )}

        {/* 12. Secciones detalladas (pronunciación AFI, vocales, consonantes, sílabas, variantes regionales) */}
        {curso.seccionesDetalladas && curso.seccionesDetalladas.length > 0 && (
          <section id="sec-profundizacion" className="mt-8 scroll-mt-24 space-y-6">
            {curso.seccionesDetalladas.map((sec) => (
              <article key={sec.titulo} className="rounded-3xl border border-charbon/10 bg-white p-6 shadow-sm sm:p-8">
                <h2 className="font-display text-2xl font-bold text-charbon">{sec.titulo}</h2>
                {sec.intro && (
                  <p className="mt-2 text-sm leading-relaxed text-charbon/80 sm:text-base">{sec.intro}</p>
                )}
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  {sec.items.map((item) => (
                    <div key={item.clave} className="rounded-2xl border border-charbon/10 bg-niebla p-4">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="font-display text-lg font-extrabold text-rojo">{item.clave}</p>
                          {item.afi && (
                            <p className="text-xs font-mono font-bold text-terracotta">AFI: {item.afi}</p>
                          )}
                        </div>
                        {item.ejemploAudio && soportaAudio && (
                          <button
                            type="button"
                            onClick={() => pronunciar(item.ejemploAudio)}
                            aria-label={`Escuchar ${item.ejemploAudio}`}
                            className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-white text-charbon hover:text-rojo shadow-sm"
                          >
                            <Volume2 size={14} />
                          </button>
                        )}
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-charbon/85">{item.explicacion}</p>
                      {item.ejemplos && (
                        typeof item.ejemplos === 'string' ? (
                          <p className="mt-2 rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-charbon">
                            {item.ejemplos}
                          </p>
                        ) : Array.isArray(item.ejemplos) && item.ejemplos.length > 0 ? (
                          <div className="mt-2.5 space-y-1.5">
                            {item.ejemplos.map((ex, exIdx) => (
                              <div key={exIdx} className="rounded-lg bg-white px-3 py-2 text-xs text-charbon">
                                {typeof ex === 'string' ? (
                                  <span className="font-semibold">{ex}</span>
                                ) : (
                                  <>
                                    <p className="font-bold text-charbon">{ex.es}</p>
                                    {ex.fr && <p className="mt-0.5 italic text-charbon/70">FR : {ex.fr}</p>}
                                  </>
                                )}
                              </div>
                            ))}
                          </div>
                        ) : null
                      )}
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </section>
        )}

        {/* 13. Comparación con nociones cercanas */}
        {curso.comparacion && (
          <section id="sec-comparacion" className="mt-8 scroll-mt-24 rounded-3xl border border-charbon/10 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="flex items-center gap-2 font-display text-2xl font-bold text-charbon">
              <Scale size={20} className="text-terracotta" aria-hidden="true" />
              <span>{curso.comparacion.titulo}</span>
            </h2>
            <p className="mt-2 text-base leading-relaxed text-charbon/85">{curso.comparacion.texto}</p>
            {curso.comparacion.puntos && (
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {curso.comparacion.puntos.map((p) => (
                  <li key={p} className="rounded-xl bg-crema/40 p-3 text-sm text-charbon/85">• {p}</li>
                ))}
              </ul>
            )}
          </section>
        )}

        {/* 11 & 14. Ejemplos y errores frecuentes */}
        <section id="sec-ejemplos" className="mt-8 scroll-mt-24 rounded-3xl border border-charbon/10 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="font-display text-2xl font-bold text-charbon">Ejemplos en contexto</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {curso.ejemplos.map((ej) => (
              <div key={ej.es} className="flex items-start justify-between gap-3 rounded-2xl border border-charbon/10 bg-niebla p-4">
                <div>
                  <p className="font-display text-base font-bold text-charbon">{ej.es}</p>
                  <p className="mt-1 text-xs italic text-charbon/70">FR : {ej.fr}</p>
                </div>
                {soportaAudio && (
                  <AudioButton
                    texto={ej.es}
                    pronunciar={pronunciar}
                    detener={detener}
                    estaReproduciendo={estaReproduciendo}
                  />
                )}
              </div>
            ))}
          </div>
        </section>

        {curso.errores && curso.errores.length > 0 && (
          <section className="mt-8 rounded-3xl border border-rojo/15 bg-rojo/5 p-6 sm:p-8">
            <h2 className="flex items-center gap-2 font-display text-2xl font-bold text-rojo">
              <AlertTriangle size={22} aria-hidden="true" />
              <span>Errores frecuentes</span>
            </h2>
            <div className="mt-4 space-y-3">
              {curso.errores.map((err, idx) => (
                <div key={idx} className="rounded-2xl bg-white p-4 shadow-sm text-sm">
                  <p>
                    <span className="font-bold text-rojo line-through">{err.mal}</span>
                    <span className="mx-2 text-charbon/40">→</span>
                    <span className="font-bold text-oliva">{err.bien}</span>
                  </p>
                  <p className="mt-1 text-xs text-charbon/75">{err.porque}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 15-18. Ejercicios progresivos + botón Mostrar todas las correcciones */}
        <section id="sec-ejercicios" className="mt-8 scroll-mt-24 rounded-3xl border border-charbon/10 bg-white p-6 shadow-editorial sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-charbon/10 pb-4">
            <h2 className="font-display text-2xl font-bold text-charbon">
              Ejercicios progresivos y correcciones
            </h2>
            <button
              type="button"
              onClick={() => setMostrarCorrecciones((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-charbon/15 bg-crema/50 px-3.5 py-2 text-xs font-bold text-charbon hover:border-rojo hover:text-rojo"
            >
              {mostrarCorrecciones ? <EyeOff size={14} /> : <Eye size={14} />}
              <span>{mostrarCorrecciones ? 'Ocultar correcciones' : 'Mostrar todas las correcciones'}</span>
            </button>
          </div>

          {usarBloques ? (
            bloquesEjercicios.map((blq) => (
              <BloqueEjercicios
                key={blq.key}
                titulo={blq.titulo}
                badge={blq.badge}
                preguntas={blq.preguntas}
                respuestas={respuestas}
                alResponder={responder}
                mostrarTodas={mostrarCorrecciones}
                offsetId={blq.key}
              />
            ))
          ) : (
            <BloqueEjercicios
              titulo="Práctica de la lección"
              preguntas={listaUnica}
              respuestas={respuestas}
              alResponder={responder}
              mostrarTodas={mostrarCorrecciones}
              offsetId="base"
            />
          )}
        </section>

        {/* J. Actividad oral (cuando esté definida en el curso) */}
        {curso.actividadOral && (
          <section id="sec-oral" className="mt-8 scroll-mt-24 rounded-3xl border border-charbon/10 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="flex items-center gap-2 font-display text-2xl font-bold text-charbon">
              <Mic size={20} className="text-rojo" aria-hidden="true" />
              <span>Actividad oral y lectura guiada</span>
            </h2>
            <p className="mt-2 text-sm text-charbon/75">{curso.actividadOral.instruccion}</p>

            {/* Palabras para leer */}
            {curso.actividadOral.palabras && (
              <div className="mt-4">
                <p className="text-xs font-bold uppercase tracking-wider text-terracotta">
                  Palabras para leer en voz alta:
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {curso.actividadOral.palabras.map((p) => (
                    <span
                      key={p.es}
                      className="inline-flex items-center gap-2 rounded-xl border border-charbon/10 bg-niebla px-3 py-1.5 text-sm font-bold text-charbon"
                    >
                      <span>{p.es}</span>
                      <span className="text-xs font-normal text-charbon/60">({p.fr})</span>
                      {soportaAudio && (
                        <button
                          type="button"
                          onClick={() => pronunciar(p.es)}
                          aria-label={`Escuchar ${p.es}`}
                          className="text-rojo hover:scale-110"
                        >
                          <Volume2 size={13} />
                        </button>
                      )}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Taller interactivo de deletreo */}
            {curso.actividadOral.deletrear && (
              <div className="mt-6 rounded-2xl border border-terracotta/25 bg-crema/40 p-5">
                <label htmlFor="deletrear-nombre" className="block text-xs font-bold uppercase tracking-wider text-charbon">
                  Practica cómo deletrear tu nombre o cualquier palabra en español:
                </label>
                <div className="mt-2 flex flex-wrap gap-2">
                  <input
                    id="deletrear-nombre"
                    type="text"
                    value={nombreDeletrear}
                    onChange={(e) => setNombreDeletrear(e.target.value)}
                    placeholder="Escribe un nombre…"
                    className="rounded-xl border border-charbon/15 bg-white px-3.5 py-2 text-sm font-bold text-charbon"
                  />
                  {soportaAudio && nombreDeletrear.trim() && (
                    <button
                      type="button"
                      onClick={() => pronunciar(letrasDeletreadas.map((l) => nombresLetras[l] || l).join(', '))}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-rojo px-4 py-2 text-xs font-bold text-white"
                    >
                      <Volume2 size={14} />
                      <span>Escuchar deletreo</span>
                    </button>
                  )}
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {letrasDeletreadas.map((l, idx) => (
                    <span key={`${l}-${idx}`} className="rounded-lg bg-white px-2.5 py-1 text-xs font-bold text-charbon ring-1 ring-charbon/10">
                      {l.toUpperCase()} → <span className="text-rojo">{nombresLetras[l] || l}</span>
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Frases para pronunciar */}
            {curso.actividadOral.frases && (
              <div className="mt-5 space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-terracotta">
                  Frases para pronunciar con ritmo natural:
                </p>
                {curso.actividadOral.frases.map((f) => (
                  <div key={f} className="flex items-center justify-between gap-2 rounded-xl bg-crema/30 px-4 py-2.5 text-sm font-semibold text-charbon">
                    <span>«{f}»</span>
                    {soportaAudio && (
                      <button
                        type="button"
                        onClick={() => pronunciar(f)}
                        aria-label={`Escuchar ${f}`}
                        className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-white text-charbon hover:text-rojo"
                      >
                        <Volume2 size={13} />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* 20. Petit test final */}
        {curso.testFinal && curso.testFinal.length > 0 && (
          <section id="sec-test" className="mt-8 scroll-mt-24 rounded-3xl border border-charbon/10 bg-white p-6 shadow-editorial sm:p-8">
            <BloqueEjercicios
              titulo="Pequeño test final de verificación"
              badge={`${curso.testFinal.length} preguntas`}
              preguntas={curso.testFinal}
              respuestas={respuestas}
              alResponder={responder}
              mostrarTodas={mostrarCorrecciones}
              offsetId="testfinal"
            />
          </section>
        )}

        {/* 19. Resumen a recordar */}
        <section id="sec-resumen" className="mt-8 scroll-mt-24 rounded-3xl border border-amarillo bg-amarillo/15 p-6 sm:p-8">
          <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-charbon">
            <Sparkles size={14} aria-hidden="true" />
            <span>Resumen para recordar</span>
          </p>
          <p className="mt-2 font-display text-lg font-bold text-charbon">
            {curso.resumen}
          </p>
        </section>

        {/* Navegación: Cours précédent → Cours actuel → Cours suivant */}
        <nav aria-label="Navegación entre lecciones" className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-charbon/10 pt-6">
          <div className="flex flex-wrap gap-3">
            {anterior && (
              <Link
                to={`/gramatica/leccion/${anterior.id}`}
                className="inline-flex items-center gap-1.5 rounded-xl border border-charbon/15 bg-white px-4 py-2.5 text-xs font-bold text-charbon hover:border-rojo"
              >
                <ArrowLeft size={14} aria-hidden="true" />
                <span>Anterior: {anterior.titulo}</span>
              </Link>
            )}
            <Link
              to="/ejercicios"
              className="inline-flex items-center gap-1.5 rounded-xl bg-amarillo px-4 py-2.5 text-xs font-bold text-charbon shadow-sm hover:bg-[#E8B835]"
            >
              <PencilLine size={14} aria-hidden="true" />
              <span>Ir a Ejercicios</span>
            </Link>
          </div>

          {siguiente ? (
            <Link
              to={`/gramatica/leccion/${siguiente.id}`}
              className="inline-flex items-center gap-2 rounded-xl bg-rojo px-5 py-2.5 text-sm font-bold text-white shadow-calida hover:bg-[#73121A]"
            >
              <span>Siguiente: {siguiente.titulo}</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          ) : (
            <Link
              to={`/gramatica/categoria/${categoria.id}`}
              className="inline-flex items-center gap-2 rounded-xl bg-charbon px-5 py-2.5 text-sm font-bold text-white hover:bg-rojo"
            >
              <span>Volver a {categoria.titulo}</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          )}
        </nav>
      </div>
    </>
  )
}
