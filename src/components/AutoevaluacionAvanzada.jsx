import { useState, useMemo } from 'react'
import {
  CheckCircle2,
  XCircle,
  RotateCcw,
  Award,
  Sparkles,
  HelpCircle,
  Check,
  X,
  Layers,
  ChevronRight,
  Volume2,
} from 'lucide-react'

const TIPOS_BADGE = {
  qcm: { label: 'Opción múltiple', color: 'bg-crema text-charbon' },
  vf: { label: 'Verdadero o Falso', color: 'bg-amarillo/20 text-charbon' },
  completar: { label: 'Completar frase', color: 'bg-terracotta/15 text-terracotta' },
  identificar: { label: 'Identificación', color: 'bg-oliva/15 text-oliva' },
  corregir: { label: 'Detección de errores', color: 'bg-rojo/10 text-rojo' },
  analisis: { label: 'Análisis gramatical', color: 'bg-charbon/10 text-charbon' },
}

export default function AutoevaluacionAvanzada({
  autoevaluacion,
  ejercicioLegacy,
  onTerminar,
  pronunciar,
}) {
  const [nivel, setNivel] = useState('principiante') // 'principiante' | 'intermedio' | 'avanzado'
  const [indice, setIndice] = useState(0)
  const [seleccion, setSeleccion] = useState(null)
  const [aciertos, setAciertos] = useState(0)
  const [finalizado, setFinalizado] = useState(false)

  // Liste des questions pour le niveau actif
  const preguntasNivel = useMemo(() => {
    if (autoevaluacion && autoevaluacion[nivel] && autoevaluacion[nivel].length > 0) {
      return autoevaluacion[nivel]
    }
    // Fallback sur les questions classiques si le niveau n'existe pas
    return ejercicioLegacy || []
  }, [autoevaluacion, nivel, ejercicioLegacy])

  const p = preguntasNivel[indice] || preguntasNivel[0]
  const corregida = seleccion !== null

  const cambiarNivel = (nuevoNivel) => {
    setNivel(nuevoNivel)
    setIndice(0)
    setSeleccion(null)
    setAciertos(0)
    setFinalizado(false)
  }

  const elegirOpcion = (idx) => {
    if (corregida) return
    setSeleccion(idx)
    if (idx === p.correcta) {
      setAciertos((prev) => prev + 1)
    }
  }

  const siguientePregunta = () => {
    if (indice + 1 < preguntasNivel.length) {
      setIndice((prev) => prev + 1)
      setSeleccion(null)
    } else {
      setFinalizado(true)
      onTerminar?.(aciertos + (seleccion === p.correcta ? 0 : 0))
    }
  }

  const reiniciarNivel = () => {
    setIndice(0)
    setSeleccion(null)
    setAciertos(0)
    setFinalizado(false)
  }

  if (!p) return null

  const badgeInfo = TIPOS_BADGE[p.tipo] || TIPOS_BADGE.qcm

  return (
    <div className="rounded-3xl border border-charbon/10 bg-white p-6 shadow-editorial sm:p-8">
      {/* En-tête des niveaux (Débutant, Intermédiaire, Avancé) */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-charbon/10 pb-5">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-terracotta">
            Autoevaluación guiada
          </span>
          <h3 className="font-display text-2xl font-extrabold text-charbon sm:text-3xl">
            Pon a prueba tus conocimientos
          </h3>
        </div>

        {/* Sélecteur de niveau A1, A2-B1, B1-B2 */}
        <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Nivel del ejercicio">
          <button
            type="button"
            role="tab"
            aria-selected={nivel === 'principiante'}
            onClick={() => cambiarNivel('principiante')}
            className={`rounded-xl px-3.5 py-1.5 text-xs font-bold transition-all ${
              nivel === 'principiante'
                ? 'bg-charbon text-white shadow-sm'
                : 'bg-crema/60 text-charbon/80 hover:bg-crema border border-charbon/10'
            }`}
          >
            Principiante (A1)
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={nivel === 'intermedio'}
            onClick={() => cambiarNivel('intermedio')}
            className={`rounded-xl px-3.5 py-1.5 text-xs font-bold transition-all ${
              nivel === 'intermedio'
                ? 'bg-terracotta text-white shadow-sm'
                : 'bg-crema/60 text-charbon/80 hover:bg-crema border border-charbon/10'
            }`}
          >
            Intermedio (A2–B1)
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={nivel === 'avanzado'}
            onClick={() => cambiarNivel('avanzado')}
            className={`rounded-xl px-3.5 py-1.5 text-xs font-bold transition-all ${
              nivel === 'avanzado'
                ? 'bg-oliva text-white shadow-sm'
                : 'bg-crema/60 text-charbon/80 hover:bg-crema border border-charbon/10'
            }`}
          >
            Avanzado (B1–B2)
          </button>
        </div>
      </div>

      {/* ÉCRAN DE FIN DE NIVEAU */}
      {finalizado ? (
        <div className="mt-8 rounded-2xl border border-charbon/10 bg-gradient-to-br from-white to-crema/30 p-8 text-center shadow-sm">
          <span
            className={`mx-auto grid h-16 w-16 place-items-center rounded-2xl ${
              aciertos === preguntasNivel.length
                ? 'bg-amarillo text-charbon shadow-dorada'
                : 'bg-crema text-rojo'
            }`}
          >
            <Award size={32} />
          </span>

          <p className="mt-4 font-display text-4xl font-extrabold text-charbon">
            {aciertos} / {preguntasNivel.length}
          </p>

          <p className="mt-2 text-base font-medium text-charbon/80 max-w-md mx-auto">
            {aciertos === preguntasNivel.length
              ? '¡Excelente trabajo! Has respondido correctamente a todas las cuestiones de este nivel.'
              : 'Buen entrenamiento. Repasa los puntos clave y las tablas de la lección para volver a intentarlo.'}
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={reiniciarNivel}
              className="inline-flex items-center gap-2 rounded-xl bg-charbon px-5 py-3 text-sm font-bold text-white shadow-sm transition-all hover:bg-rojo active:scale-95"
            >
              <RotateCcw size={16} />
              <span>Volver a empezar</span>
            </button>

            {nivel === 'principiante' && (
              <button
                type="button"
                onClick={() => cambiarNivel('intermedio')}
                className="inline-flex items-center gap-2 rounded-xl bg-terracotta px-5 py-3 text-sm font-bold text-white shadow-sm transition-all hover:bg-[#B55F3D] active:scale-95"
              >
                <span>Pasar a nivel Intermedio</span>
                <ChevronRight size={16} />
              </button>
            )}

            {nivel === 'intermedio' && (
              <button
                type="button"
                onClick={() => cambiarNivel('avanzado')}
                className="inline-flex items-center gap-2 rounded-xl bg-oliva px-5 py-3 text-sm font-bold text-white shadow-sm transition-all hover:bg-[#1E523D] active:scale-95"
              >
                <span>Probar nivel Avanzado</span>
                <ChevronRight size={16} />
              </button>
            )}
          </div>
        </div>
      ) : (
        /* ÉCRAN DE QUESTION ACTIVE */
        <div className="mt-6">
          <div className="flex items-center justify-between">
            <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider ${badgeInfo.color}`}>
              {badgeInfo.label}
            </span>
            <span className="text-xs font-bold text-charbon/60">
              Pregunta {indice + 1} de {preguntasNivel.length}
            </span>
          </div>

          <p className="mt-4 font-display text-xl font-bold text-charbon sm:text-2xl leading-snug">
            {p.pregunta}
          </p>

          {/* Grille des choix */}
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {p.opciones.map((opc, idx) => {
              let estilo = 'border-charbon/15 bg-white text-charbon hover:border-rojo/40 hover:bg-crema/40'
              if (corregida) {
                if (idx === p.correcta) {
                  estilo = 'border-oliva bg-oliva/10 text-oliva font-bold ring-2 ring-oliva/30'
                } else if (idx === seleccion) {
                  estilo = 'border-rojo bg-rojo/10 text-rojo font-bold ring-2 ring-rojo/30'
                } else {
                  estilo = 'border-charbon/10 bg-white/60 text-charbon/40'
                }
              }

              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => elegirOpcion(idx)}
                  disabled={corregida}
                  className={`flex items-center justify-between gap-3 rounded-2xl border-2 px-4 py-3.5 text-left font-semibold transition-all duration-150 ${estilo}`}
                >
                  <span className="text-sm sm:text-base">{opc}</span>
                  {corregida && idx === p.correcta && (
                    <CheckCircle2 size={20} className="text-oliva shrink-0" aria-label="Respuesta correcta" />
                  )}
                  {corregida && idx === seleccion && idx !== p.correcta && (
                    <XCircle size={20} className="text-rojo shrink-0" aria-label="Respuesta incorrecta" />
                  )}
                </button>
              )
            })}
          </div>

          {/* Zone de correction et d'explication pédagogique immédiate */}
          {corregida && (
            <div className="mt-6 rounded-2xl border border-charbon/10 bg-crema/40 p-5">
              <div className="flex items-start gap-3">
                <span
                  className={`grid h-7 w-7 shrink-0 place-items-center rounded-lg ${
                    seleccion === p.correcta ? 'bg-oliva text-white' : 'bg-rojo text-white'
                  }`}
                >
                  {seleccion === p.correcta ? <Check size={16} /> : <X size={16} />}
                </span>
                <div className="flex-1">
                  <p className="font-bold text-charbon">
                    {seleccion === p.correcta
                      ? '¡Correcto!'
                      : `Incorrecto. La opción correcta es «${p.opciones[p.correcta]}».`}
                  </p>
                  <p className="mt-1 text-xs sm:text-sm leading-relaxed text-charbon/80">
                    {p.explicacion}
                  </p>

                  <div className="mt-4 flex items-center justify-between pt-3 border-t border-charbon/10">
                    {pronunciar && (
                      <button
                        type="button"
                        onClick={() => pronunciar(p.opciones[p.correcta])}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-charbon/70 hover:text-rojo"
                      >
                        <Volume2 size={14} />
                        <span>Escuchar respuesta</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={siguientePregunta}
                      className="ml-auto inline-flex items-center gap-2 rounded-xl bg-charbon px-5 py-2.5 text-xs font-bold text-white shadow-sm transition-all hover:bg-rojo active:scale-95"
                    >
                      <span>{indice + 1 < preguntasNivel.length ? 'Siguiente pregunta' : 'Ver resultados'}</span>
                      <ChevronRight size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
