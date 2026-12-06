import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Sparkles,
  BookOpen,
  ArrowRight,
  Compass,
  CheckCircle2,
  Flame,
  History,
  Target,
} from 'lucide-react'
import {
  NIVELES_CECRL,
  getPalabraDelDia,
  getLeccionDelDia,
  getDesafioDelDia,
} from '../data/inicioDiario.js'
import { useProgreso } from '../hooks/useProgreso.js'
import { useAudio } from '../hooks/useAudio.js'
import AudioButton from './AudioButton.jsx'

export default function EspacioDiario() {
  const {
    nivelActivo,
    cambiarNivel,
    ultimaActividad,
    racha,
    desafioCompletadoHoy,
    completarDesafioHoy,
  } = useProgreso()
  const { pronunciar, detener, estaReproduciendo } = useAudio()

  const palabraDia = getPalabraDelDia()
  const leccionDia = getLeccionDelDia()
  const desafioDia = getDesafioDelDia()
  const nivelInfo = NIVELES_CECRL.find((n) => n.id === nivelActivo) || NIVELES_CECRL[0]

  const yaCompletado = desafioCompletadoHoy(desafioDia.id)
  const [seleccion, setSeleccion] = useState(yaCompletado ? desafioDia.correcta : null)

  const responderDesafio = (idx) => {
    if (seleccion !== null) return
    setSeleccion(idx)
    if (idx === desafioDia.correcta) {
      completarDesafioHoy(desafioDia.id)
    }
  }

  return (
    <section
      aria-label="Tu espacio diario de aprendizaje"
      className="mx-auto max-w-6xl px-4 pt-14 sm:px-6"
    >
      {/* En-tête + Choix du niveau CECRL */}
      <div className="rounded-3xl border border-charbon/10 bg-white p-6 shadow-editorial sm:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-terracotta">
              <Compass size={14} aria-hidden="true" />
              <span>Tu ruta personalizada · Marco CECRL</span>
            </div>
            <h2 className="mt-1 font-display text-2xl font-extrabold text-charbon sm:text-3xl">
              Tu espacio de hoy
            </h2>
            <p className="mt-1 text-sm text-charbon/75">
              {nivelInfo.descripcion}
            </p>
          </div>

          {/* Sélecteur de niveau A1 - C1 */}
          <div className="flex flex-col gap-2 sm:items-end">
            <span className="text-[11px] font-bold uppercase tracking-wider text-charbon/60">
              Elige tu nivel actual :
            </span>
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Nivel CECRL">
              {NIVELES_CECRL.map((n) => {
                const activo = n.id === nivelActivo
                return (
                  <button
                    key={n.id}
                    type="button"
                    aria-pressed={activo}
                    onClick={() => cambiarNivel(n.id)}
                    className={`rounded-xl px-3.5 py-1.5 font-display text-sm font-bold transition-all ${
                      activo
                        ? 'bg-rojo text-white shadow-calida'
                        : 'border border-charbon/15 bg-crema/50 text-charbon hover:border-terracotta hover:bg-crema'
                    }`}
                  >
                    {n.id}
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* Bandeau reprise d'activité + série de jours */}
        <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-charbon/10 bg-crema/45 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white text-rojo shadow-sm">
              <History size={18} aria-hidden="true" />
            </span>
            <div className="text-sm">
              {ultimaActividad ? (
                <>
                  <p className="font-bold text-charbon">
                    Continuar : {ultimaActividad.titulo}
                  </p>
                  <p className="text-xs text-charbon/70">
                    {ultimaActividad.subtitulo || 'Última actividad registrada en este dispositivo'}
                  </p>
                </>
              ) : (
                <>
                  <p className="font-bold text-charbon">
                    Recomendado para nivel {nivelInfo.id} ({nivelInfo.nombre})
                  </p>
                  <p className="text-xs text-charbon/70">
                    {nivelInfo.etiquetaRuta}
                  </p>
                </>
              )}
            </div>
          </div>

          <div className="flex items-center gap-3">
            {racha.dias > 0 && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amarillo/30 px-3 py-1 text-xs font-bold text-charbon">
                <Flame size={14} className="text-rojo" aria-hidden="true" />
                <span>{racha.dias} {racha.dias === 1 ? 'día' : 'días'}</span>
              </span>
            )}
            <Link
              to={ultimaActividad?.ruta || nivelInfo.rutaRecomendada}
              className="inline-flex items-center gap-1.5 rounded-xl bg-charbon px-4 py-2 text-xs font-bold text-white transition-all hover:bg-rojo"
            >
              <span>{ultimaActividad ? 'Reanudar' : 'Ir ahora'}</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* 3 cartes quotidiennes : Mot du jour, Leçon du jour, Défi du jour */}
        <div className="mt-6 grid gap-5 lg:grid-cols-3">
          {/* 1. Palabra del día */}
          <div className="flex flex-col justify-between rounded-2xl border border-charbon/10 bg-gradient-to-br from-white to-crema/40 p-5 shadow-sm">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-terracotta/15 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-terracotta">
                  <Sparkles size={12} aria-hidden="true" />
                  <span>Palabra del día</span>
                </span>
                <span className="rounded-lg bg-crema px-2 py-0.5 text-[11px] font-bold text-charbon/75">
                  {palabraDia.nivel} · {palabraDia.clase}
                </span>
              </div>

              <div className="mt-3 flex items-center justify-between gap-2">
                <h3 className="font-display text-2xl font-extrabold text-charbon">
                  {palabraDia.es}
                </h3>
                <AudioButton
                  texto={palabraDia.es}
                  pronunciar={pronunciar}
                  detener={detener}
                  estaReproduciendo={estaReproduciendo}
                />
              </div>
              <p className="text-sm font-semibold text-rojo">
                FR : {palabraDia.fr}
              </p>

              <p className="mt-3 rounded-xl bg-white/80 p-3 text-xs leading-relaxed text-charbon/80 ring-1 ring-charbon/5">
                «{palabraDia.ejemplo}»
                <span className="mt-1 block italic text-charbon/60">
                  {palabraDia.ejemploFr}
                </span>
              </p>
            </div>
          </div>

          {/* 2. Lección del día */}
          <div className="flex flex-col justify-between rounded-2xl border border-charbon/10 bg-gradient-to-br from-white to-crema/40 p-5 shadow-sm">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-rojo/10 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-rojo">
                  <BookOpen size={12} aria-hidden="true" />
                  <span>Lección del día</span>
                </span>
                <span className="rounded-lg bg-crema px-2 py-0.5 text-[11px] font-bold text-charbon/75">
                  Gramática
                </span>
              </div>

              <h3 className="mt-3 font-display text-2xl font-extrabold text-charbon">
                {leccionDia.titulo}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-charbon/80">
                {leccionDia.definicion}
              </p>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {leccionDia.ejemplos.map((ej) => (
                  <span
                    key={ej}
                    className="rounded-lg bg-white px-2.5 py-1 text-xs font-semibold text-charbon ring-1 ring-charbon/10"
                  >
                    {ej}
                  </span>
                ))}
              </div>
            </div>

            <Link
              to={`/curso/${leccionDia.id}`}
              className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-rojo px-4 py-2.5 text-xs font-bold text-white shadow-sm transition-all hover:bg-[#73121A]"
            >
              <span>Estudiar esta lección</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>

          {/* 3. Reto del día */}
          <div className="flex flex-col justify-between rounded-2xl border border-charbon/10 bg-gradient-to-br from-white to-crema/40 p-5 shadow-sm">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amarillo/30 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-charbon">
                  <Target size={12} aria-hidden="true" />
                  <span>Reto del día</span>
                </span>
                <span className="rounded-lg bg-crema px-2 py-0.5 text-[11px] font-bold text-charbon/75">
                  Nivel {desafioDia.nivel}
                </span>
              </div>

              <p className="mt-3 text-sm font-bold leading-snug text-charbon">
                {desafioDia.pregunta}
              </p>

              <div className="mt-3 grid gap-2">
                {desafioDia.opciones.map((op, idx) => {
                  const esCorrecta = idx === desafioDia.correcta
                  const elegida = seleccion === idx
                  let claseBtn =
                    'border-charbon/15 bg-white text-charbon hover:border-terracotta hover:bg-crema/40'
                  if (seleccion !== null) {
                    if (esCorrecta) {
                      claseBtn = 'border-oliva bg-oliva/10 text-oliva font-bold'
                    } else if (elegida) {
                      claseBtn = 'border-rojo bg-rojo/10 text-rojo'
                    } else {
                      claseBtn = 'border-charbon/10 bg-white/60 text-charbon/50'
                    }
                  }

                  return (
                    <button
                      key={op}
                      type="button"
                      disabled={seleccion !== null}
                      onClick={() => responderDesafio(idx)}
                      className={`rounded-xl border px-3 py-2 text-left text-xs font-semibold transition-all ${claseBtn}`}
                    >
                      {op}
                    </button>
                  )
                })}
              </div>
            </div>

            {seleccion !== null && (
              <div className="mt-3 rounded-xl bg-niebla p-2.5 text-xs leading-relaxed text-charbon/85" role="status">
                <span className="inline-flex items-center gap-1 font-bold text-oliva">
                  <CheckCircle2 size={13} aria-hidden="true" />
                  {seleccion === desafioDia.correcta ? '¡Correcto!' : 'Explicación:'}
                </span>{' '}
                {desafioDia.explicacion}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
