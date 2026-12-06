import { useState } from 'react'
import {
  CheckCircle2,
  XCircle,
  HelpCircle,
  RotateCcw,
  Award,
  ChevronRight,
  Sparkles,
  BookOpen,
  ArrowRight,
  Check,
  X,
  Volume2,
} from 'lucide-react'
import AudioButton from './AudioButton.jsx'

export default function PracticaSustantivo({ ejercicios, pronunciar }) {
  const [moduloActivo, setModuloActivo] = useState(0)
  const [respuestas, setRespuestas] = useState({}) // { [moduloId-preguntaId]: selectedOptionIndex }
  const [reveladas, setReveladas] = useState({}) // { [moduloId-preguntaId]: boolean }

  if (!ejercicios || ejercicios.length === 0) return null

  const modulo = ejercicios[moduloActivo] || ejercicios[0]

  // Calcul du score global
  let totalPreguntas = 0
  let totalAciertos = 0
  let totalRespondidas = 0

  ejercicios.forEach((mod) => {
    mod.preguntas.forEach((p) => {
      totalPreguntas++
      const key = `${mod.id}-${p.id}`
      if (respuestas[key] !== undefined) {
        totalRespondidas++
        if (respuestas[key] === p.correcta) {
          totalAciertos++
        }
      }
    })
  })

  // Calcul du score pour le module actif
  let aciertosModulo = 0
  let respondidasModulo = 0
  modulo.preguntas.forEach((p) => {
    const key = `${modulo.id}-${p.id}`
    if (respuestas[key] !== undefined) {
      respondidasModulo++
      if (respuestas[key] === p.correcta) {
        aciertosModulo++
      }
    }
  })

  const seleccionarOpcion = (preguntaId, idx, correcta) => {
    const key = `${modulo.id}-${preguntaId}`
    if (respuestas[key] !== undefined) return // Ne pas changer une fois répondu
    setRespuestas((prev) => ({ ...prev, [key]: idx }))
  }

  const reiniciarModulo = () => {
    const nuevasResp = { ...respuestas }
    modulo.preguntas.forEach((p) => {
      delete nuevasResp[`${modulo.id}-${p.id}`]
    })
    setRespuestas(nuevasResp)
  }

  const porcentajeGlobal = totalPreguntas > 0 ? Math.round((totalAciertos / totalPreguntas) * 100) : 0

  return (
    <div className="rounded-3xl border border-charbon/10 bg-white p-6 shadow-editorial sm:p-8">
      {/* En-tête de la section d'entraînement */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-charbon/10 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-crema px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-terracotta ring-1 ring-charbon/10">
            <Award size={14} />
            <span>Taller Didáctico · Nueve tipos de actividades</span>
          </div>
          <h3 className="mt-2 font-display text-2xl font-extrabold text-charbon sm:text-3xl">
            Practica y evalúa tus conocimientos
          </h3>
          <p className="mt-1 text-sm text-charbon/75 sm:text-base">
            Ejercicios interactivos con autocorrección explicativa para dominar todas las partes del sustantivo.
          </p>
        </div>

        {/* Jauge globale d'apprentissage */}
        <div className="rounded-2xl border border-charbon/10 bg-crema/40 p-4 min-w-[220px]">
          <div className="flex items-center justify-between text-xs font-bold">
            <span className="text-charbon/70 uppercase">Puntuación total</span>
            <span className="text-rojo font-display text-sm">{totalAciertos} / {totalPreguntas} ({porcentajeGlobal}%)</span>
          </div>
          <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-white border border-charbon/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-amarillo to-oliva transition-all duration-300"
              style={{ width: `${porcentajeGlobal}%` }}
            />
          </div>
          <span className="mt-1.5 block text-[11px] text-charbon/60">
            {totalRespondidas} de {totalPreguntas} preguntas contestadas
          </span>
        </div>
      </div>

      {/* Sommaire des 9 activités interactives */}
      <div className="mt-6">
        <span className="block text-xs font-bold uppercase tracking-wider text-charbon/60 mb-2">
          Selecciona una actividad pedagógica :
        </span>
        <div className="flex flex-wrap gap-2">
          {ejercicios.map((mod, idx) => {
            const estaActivo = moduloActivo === idx
            let aciertos = 0
            mod.preguntas.forEach((p) => {
              if (respuestas[`${mod.id}-${p.id}`] === p.correcta) aciertos++
            })
            const completo = mod.preguntas.every((p) => respuestas[`${mod.id}-${p.id}`] !== undefined)

            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => setModuloActivo(idx)}
                className={`flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold transition-all ${
                  estaActivo
                    ? 'bg-rojo text-white shadow-calida'
                    : 'bg-crema/60 text-charbon/80 hover:bg-crema border border-charbon/10'
                }`}
              >
                <span>{mod.tipoNombre}</span>
                {completo && (
                  <span className={`grid h-4 w-4 place-items-center rounded-full text-[10px] ${estaActivo ? 'bg-white text-rojo' : 'bg-oliva text-white'}`}>
                    ✓
                  </span>
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* Zone active d'exercice */}
      <div className="mt-8 rounded-2xl border border-charbon/15 bg-gradient-to-b from-crema/20 to-white p-6 shadow-sm">
        {/* Consigne claire */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-charbon/10 pb-4">
          <div>
            <h4 className="font-display text-lg font-bold text-charbon">
              {modulo.tipoNombre}
            </h4>
            <p className="mt-1 text-sm text-charbon/75">
              {modulo.instruccion}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-bold text-charbon/70 bg-white px-3 py-1.5 rounded-lg border border-charbon/10 shadow-sm">
              Aciertos: <strong className="text-rojo">{aciertosModulo}</strong> de {modulo.preguntas.length}
            </span>
            {respondidasModulo > 0 && (
              <button
                type="button"
                onClick={reiniciarModulo}
                className="inline-flex items-center gap-1 text-xs font-bold text-charbon/60 hover:text-rojo transition-colors"
                title="Reiniciar este módulo de preguntas"
              >
                <RotateCcw size={13} />
                <span>Reiniciar</span>
              </button>
            )}
          </div>
        </div>

        {/* Liste des questions du module */}
        <div className="mt-6 space-y-6">
          {modulo.preguntas.map((p, pIdx) => {
            const key = `${modulo.id}-${p.id}`
            const elegida = respuestas[key]
            const respondida = elegida !== undefined
            const esCorrecta = elegida === p.correcta

            return (
              <div
                key={p.id}
                className="rounded-xl border border-charbon/10 bg-white p-5 shadow-sm"
              >
                <div className="flex items-start justify-between gap-3">
                  <h5 className="font-display text-base font-bold text-charbon">
                    <span className="mr-2 text-rojo font-bold">#{pIdx + 1}.</span>
                    {p.pregunta}
                  </h5>
                  {respondida && (
                    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold ${
                      esCorrecta ? 'bg-oliva/15 text-oliva' : 'bg-rojo/10 text-rojo'
                    }`}>
                      {esCorrecta ? <Check size={13} /> : <X size={13} />}
                      <span>{esCorrecta ? '¡Correcto!' : 'Incorrecto'}</span>
                    </span>
                  )}
                </div>

                {/* Options de réponse */}
                <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  {p.opciones.map((opcion, oIdx) => {
                    const fueSeleccionada = elegida === oIdx
                    const esLaCorrecta = oIdx === p.correcta

                    let estiloBoton = 'border-charbon/15 bg-white text-charbon hover:border-rojo/50 hover:bg-crema/30'
                    if (respondida) {
                      if (esLaCorrecta) {
                        estiloBoton = 'border-oliva bg-oliva/10 text-oliva font-bold ring-2 ring-oliva/30'
                      } else if (fueSeleccionada) {
                        estiloBoton = 'border-rojo bg-rojo/10 text-rojo line-through ring-2 ring-rojo/30'
                      } else {
                        estiloBoton = 'border-charbon/10 bg-white/60 text-charbon/40'
                      }
                    }

                    return (
                      <button
                        key={oIdx}
                        type="button"
                        disabled={respondida}
                        onClick={() => seleccionarOpcion(p.id, oIdx, p.correcta)}
                        className={`flex items-start gap-2.5 rounded-xl border p-3.5 text-left text-sm transition-all ${estiloBoton}`}
                      >
                        <span className="grid h-6 w-6 shrink-0 place-items-center rounded-lg bg-charbon/5 text-xs font-bold text-charbon">
                          {String.fromCharCode(65 + oIdx)}
                        </span>
                        <span className="leading-snug pt-0.5">{opcion}</span>
                      </button>
                    )
                  })}
                </div>

                {/* Explication pédagogique détaillée avec règle de la RAE */}
                {respondida && (
                  <div className={`mt-4 rounded-xl p-4 text-xs sm:text-sm leading-relaxed ${
                    esCorrecta ? 'bg-oliva/10 text-charbon border border-oliva/20' : 'bg-rojo/5 text-charbon border border-rojo/20'
                  }`}>
                    <div className="flex items-center gap-1.5 font-bold mb-1 text-charbon">
                      <HelpCircle size={15} className={esCorrecta ? 'text-oliva' : 'text-rojo'} />
                      <span>Explicación pedagógica (Norma RAE) :</span>
                    </div>
                    <p>{p.explicacion}</p>
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {/* Bouton pour passer à l'activité suivante */}
        <div className="mt-6 flex items-center justify-between border-t border-charbon/10 pt-4">
          <span className="text-xs text-charbon/60">
            Actividad {moduloActivo + 1} de {ejercicios.length}
          </span>
          {moduloActivo + 1 < ejercicios.length && (
            <button
              type="button"
              onClick={() => setModuloActivo(moduloActivo + 1)}
              className="inline-flex items-center gap-2 rounded-xl bg-charbon px-5 py-2.5 text-xs font-bold text-white shadow-sm transition-all hover:bg-rojo active:scale-95"
            >
              <span>Próxima actividad</span>
              <ArrowRight size={14} />
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
