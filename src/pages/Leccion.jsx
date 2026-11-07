import { useState } from 'react'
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
} from 'lucide-react'
import { CLASES, getClase } from '../data/clases.js'
import { LECCIONES } from '../data/lecciones.js'
import { getIcono } from '../utils/iconos.js'
import { getIlustracion } from '../components/illustrations/GrammarIllustrations.jsx'
import { useProgreso } from '../hooks/useProgreso.js'
import { useAudio } from '../hooks/useAudio.js'
import AudioButton from '../components/AudioButton.jsx'
import MiniQuiz from '../components/MiniQuiz.jsx'
import NoEncontrada from './NoEncontrada.jsx'

const Seccion = ({ titulo, children, badge = null }) => (
  <section className="mt-14 border-t border-charbon/10 pt-8">
    <div className="flex items-center justify-between">
      <h2 className="font-display text-2xl font-bold text-charbon sm:text-3xl">{titulo}</h2>
      {badge && (
        <span className="rounded-full bg-crema px-3 py-1 text-xs font-bold uppercase tracking-wider text-terracotta ring-1 ring-charbon/10">
          {badge}
        </span>
      )}
    </div>
    <div className="mt-5">{children}</div>
  </section>
)

export default function Leccion() {
  const { id } = useParams()
  const clase = getClase(id)
  const { estado, alternarTerminada, guardarPuntuacion } = useProgreso()
  const { pronunciar, detener, estaReproduciendo, velocidad, cambiarVelocidad, VELOCIDADES } = useAudio()
  const [mostrarFr, setMostrarFr] = useState(false)

  if (!clase || !LECCIONES[id]) return <NoEncontrada />

  const L = LECCIONES[id]
  const Icono = getIcono(clase.icono)
  const Ilustracion = getIlustracion(clase.id)
  const idx = CLASES.findIndex((c) => c.id === id)
  const prev = CLASES[idx - 1]
  const sig = CLASES[idx + 1]
  const terminada = estado(id).terminada

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      {/* Barre supérieure : Fil d'ariane + Commutateur Traduction FR + Vitesse Audio */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-charbon/10 pb-4">
        <Link
          to="/curso"
          className="group inline-flex items-center gap-2 text-sm font-bold text-charbon/75 transition-colors hover:text-rojo"
        >
          <ArrowLeft size={16} aria-hidden="true" className="transition-transform group-hover:-translate-x-1" />
          <span>El curso</span>
        </Link>

        <div className="flex items-center gap-3">
          {/* Commutateur de traduction française */}
          <button
            type="button"
            onClick={() => setMostrarFr((v) => !v)}
            aria-pressed={mostrarFr}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold transition-all shadow-sm ${
              mostrarFr
                ? 'bg-rojo text-white shadow-calida'
                : 'bg-white text-charbon/80 border border-charbon/15 hover:border-terracotta'
            }`}
          >
            <Languages size={13} aria-hidden="true" />
            <span>{mostrarFr ? 'Ocultar FR' : 'Aide français (FR)'}</span>
          </button>

          {/* Vitesse audio */}
          <AudioButton
            texto={clase.titulo}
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

      {/* En-tête de la leçon avec Illustration Pédagogique */}
      <header className="mt-8 rounded-3xl border border-charbon/10 bg-white p-6 shadow-editorial sm:p-8">
        <div className="grid gap-6 sm:grid-cols-12 sm:items-center">
          <div className="sm:col-span-7">
            <span className="rounded-full bg-crema px-3 py-1 text-xs font-bold uppercase tracking-wider text-terracotta ring-1 ring-charbon/10">
              Lección {idx + 1} de {CLASES.length}
            </span>
            <div className="mt-3 flex items-center gap-3">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-rojo text-amarillo shadow-calida">
                <Icono size={24} aria-hidden="true" />
              </span>
              <h1 className="font-display text-3xl font-extrabold text-charbon sm:text-4xl">
                {clase.titulo}
              </h1>
            </div>
            <p className="mt-4 text-base leading-relaxed text-charbon/80 sm:text-lg">
              {L.definicion}
            </p>
            {mostrarFr && L.definicionFr && (
              <p className="mt-2 text-xs font-medium italic text-terracotta">
                FR : {L.definicionFr}
              </p>
            )}
          </div>

          <div className="sm:col-span-5">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl border border-charbon/10 bg-crema/40 p-2 shadow-inner">
              <Ilustracion className="h-full w-full object-contain" />
            </div>
          </div>
        </div>
      </header>

      {/* Astuce pour débutants (Mnémonique) */}
      {L.truco && (
        <div className="mt-6 flex items-start gap-3.5 rounded-2xl border border-amarillo/40 bg-gradient-to-r from-amarillo/20 to-crema p-5 shadow-sm">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-amarillo text-charbon shadow-sm">
            <Lightbulb size={18} />
          </span>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-charbon/70">
              Consejo para principiantes :
            </p>
            <p className="mt-0.5 text-sm font-semibold text-charbon">
              {L.truco}
            </p>
            {mostrarFr && L.trucoFr && (
              <p className="mt-1 text-xs italic text-charbon/70">
                {L.trucoFr}
              </p>
            )}
          </div>
        </div>
      )}

      {/* Explication */}
      <Seccion titulo="Explicación">
        <div className="grid gap-3.5 text-base leading-relaxed text-charbon/85 sm:text-lg">
          {L.explicacion.map((t, n) => (
            <div key={n} className="rounded-xl border border-charbon/5 bg-white p-4 shadow-sm">
              <p className="text-charbon">{t}</p>
              {mostrarFr && L.explicacionFr?.[n] && (
                <p className="mt-1.5 text-xs italic text-terracotta">
                  FR : {L.explicacionFr[n]}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* Mots exemples clés avec prononciation instantanée */}
        <div className="mt-6">
          <span className="text-xs font-bold uppercase tracking-wider text-charbon/60">
            Vocabulario y ejemplos clave (toca para escuchar) :
          </span>
          <ul className="mt-2.5 flex flex-wrap gap-2.5" aria-label="Ejemplos">
            {L.ejemplos.map((e) => (
              <li
                key={e}
                className="group inline-flex items-center gap-2 rounded-xl border border-charbon/10 bg-white px-3.5 py-1.5 font-display text-base font-bold text-charbon shadow-sm transition-all hover:border-rojo"
              >
                <span>{e}</span>
                <AudioButton
                  texto={e}
                  pronunciar={pronunciar}
                  detener={detener}
                  estaReproduciendo={estaReproduciendo}
                />
              </li>
            ))}
          </ul>
        </div>
      </Seccion>

      {/* Exemples en phrases */}
      <Seccion titulo="Ejemplos en frases" badge="En contexto">
        <ul className="grid gap-3.5">
          {L.frases.map((f, n) => {
            const fraseCompleta = `${f.pre}${f.palabra}${f.post}`
            return (
              <li
                key={n}
                className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 rounded-2xl border border-charbon/10 bg-white p-5 text-base sm:text-lg text-charbon shadow-sm"
              >
                <div>
                  <div className="font-medium">
                    {f.pre}
                    <mark className="rounded-md bg-amarillo/40 px-1.5 py-0.5 font-bold text-charbon border-b-2 border-amarillo">
                      {f.palabra}
                    </mark>
                    {f.post}
                  </div>
                  {mostrarFr && f.traduccionFr && (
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
                  label="Escuchar frase"
                />
              </li>
            )
          })}
        </ul>
      </Seccion>

      {/* Types et classification */}
      <Seccion titulo="Tipos y clasificación">
        <div className="grid gap-4 sm:grid-cols-2">
          {L.tipos.map((t) => (
            <div
              key={t.nombre}
              className="rounded-2xl border border-charbon/10 bg-white p-5 shadow-sm transition-all hover:border-terracotta/40 hover:shadow-editorial"
            >
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-display text-lg font-bold text-charbon">{t.nombre}</h3>
                {mostrarFr && t.nombreFr && (
                  <span className="text-[11px] font-semibold text-terracotta">
                    {t.nombreFr}
                  </span>
                )}
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-charbon/80">{t.descripcion}</p>
              {mostrarFr && t.descripcionFr && (
                <p className="mt-1 text-xs italic text-charbon/60">{t.descripcionFr}</p>
              )}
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
            </div>
          ))}
        </div>
      </Seccion>

      {/* Tableau récapitulatif */}
      <Seccion titulo={L.tablaTitulo ?? 'Tabla recapitulativa'}>
        <div className="overflow-x-auto rounded-2xl border border-charbon/10 bg-white shadow-sm">
          <table className="w-full min-w-[480px] text-left text-sm">
            <thead className="bg-charbon text-white">
              <tr>
                {L.tabla.cabeceras.map((c, n) => (
                  <th key={n} scope="col" className="px-5 py-3.5 font-bold tracking-wider">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-charbon/10">
              {L.tabla.filas.map((fila, n) => (
                <tr key={n} className={n % 2 ? 'bg-crema/40' : 'bg-white'}>
                  {fila.map((c, m) =>
                    m === 0 ? (
                      <th key={m} scope="row" className="px-5 py-3.5 font-bold text-charbon">
                        {c}
                      </th>
                    ) : (
                      <td key={m} className="px-5 py-3.5 text-charbon/80">
                        <span className="inline-flex items-center gap-1.5">
                          <span>{c}</span>
                          <button
                            type="button"
                            onClick={() => pronunciar(c)}
                            title={`Escuchar ${c}`}
                            aria-label={`Escuchar ${c}`}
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
      </Seccion>

      {/* Erreurs fréquentes */}
      <Seccion titulo="Errores frecuentes">
        <ul className="grid gap-3.5">
          {L.errores.map((e, n) => (
            <li
              key={n}
              className="rounded-2xl border border-charbon/10 bg-white p-5 shadow-sm"
            >
              <p className="flex items-start gap-2.5 text-rojo font-medium">
                <X size={18} className="mt-0.5 shrink-0" aria-label="Incorrecto" />
                <span className="line-through decoration-rojo/50">{e.mal}</span>
              </p>
              <div className="mt-1.5 flex items-center justify-between">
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

      {/* MiniQuiz */}
      <Seccion titulo="Pon a prueba lo aprendido">
        <div className="rounded-3xl border border-charbon/10 bg-white p-6 shadow-editorial sm:p-8">
          <MiniQuiz key={id} preguntas={L.ejercicio} onTerminar={(a) => guardarPuntuacion(id, a)} />
        </div>
      </Seccion>

      {/* Boutons d'action pour le statut de la leçon */}
      <div className="mt-12 flex flex-wrap items-center gap-4 border-t border-charbon/10 pt-8">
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

        <Link
          to="/ejercicios"
          className="rounded-xl bg-amarillo px-6 py-3.5 font-bold text-charbon shadow-dorada transition-all hover:bg-[#E8B835] active:scale-95"
        >
          Practicar
        </Link>
      </div>

      {/* Navigation précédente / suivante */}
      <nav className="mt-12 flex justify-between gap-4 border-t border-charbon/10 pt-6" aria-label="Lecciones">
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
