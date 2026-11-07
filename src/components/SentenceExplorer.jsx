import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Volume2, Sparkles, BookOpen, ArrowRight } from 'lucide-react'
import { FRASE_EJEMPLO, getClase } from '../data/clases.js'
import { getIcono } from '../utils/iconos.js'
import { useAudio } from '../hooks/useAudio.js'
import AudioButton from './AudioButton.jsx'

// Mots phares supplémentaires demandés pour la découverte rapide
const PALABRAS_EDITORIALES = [
  { texto: '¡Hola!', clase: 'interjeccion', rol: 'Saludo / Emoción' },
  { texto: 'Amiga', clase: 'sustantivo', rol: 'Persona / Nombre' },
  { texto: 'Bonito', clase: 'adjetivo', rol: 'Cualidad' },
  { texto: 'Cantar', clase: 'verbo', rol: 'Acción' },
  { texto: 'Rápidamente', clase: 'adverbio', rol: 'Modo' },
  { texto: 'Nosotros', clase: 'pronombre', rol: 'Sujeto plural' },
]

export default function SentenceExplorer() {
  const [indiceFrase, setIndiceFrase] = useState(null)
  const [palabraRapida, setPalabraRapida] = useState(null)
  const { pronunciar, estaReproduciendo, velocidad, cambiarVelocidad, VELOCIDADES } = useAudio()

  // Classe active soit issue de la phrase, soit de la sélection rapide
  const itemActivo = palabraRapida
    ? { texto: palabraRapida.texto, clase: palabraRapida.clase }
    : indiceFrase !== null
    ? FRASE_EJEMPLO[indiceFrase]
    : null

  const clase = itemActivo ? getClase(itemActivo.clase) : null
  const Icono = clase ? getIcono(clase.icono) : null

  const seleccionarDeFrase = (idx) => {
    setPalabraRapida(null)
    setIndiceFrase(indiceFrase === idx ? null : idx)
  }

  const seleccionarRapida = (item) => {
    setIndiceFrase(null)
    setPalabraRapida(palabraRapida?.texto === item.texto ? null : item)
  }

  return (
    <div className="relative rounded-3xl border border-charbon/10 bg-white p-6 shadow-editorial transition-all sm:p-8">
      {/* Motif décoratif d'inspiration ibérique subtil */}
      <div className="absolute right-6 top-6 flex items-center gap-1.5 rounded-full bg-crema px-3 py-1 text-xs font-semibold text-terracotta ring-1 ring-charbon/10">
        <Sparkles size={13} className="text-amarillo fill-amarillo" />
        <span>Taller interactivo</span>
      </div>

      <div className="pr-28">
        <span className="text-xs font-bold uppercase tracking-wider text-terracotta">
          Anatomía de la oración
        </span>
        <h3 className="mt-1 font-display text-xl font-bold text-charbon sm:text-2xl">
          Toca una palabra para descubrir su clase
        </h3>
      </div>

      {/* Phrase interactive à analyser */}
      <div className="mt-5 rounded-2xl border border-charbon/10 bg-crema/50 p-4">
        <p className="text-xs font-medium text-charbon/60 uppercase tracking-wider mb-2.5">
          Oración en contexto :
        </p>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Frase de ejemplo">
          {FRASE_EJEMPLO.map((p, idx) => {
            const activo = indiceFrase === idx && !palabraRapida
            return (
              <button
                key={idx}
                type="button"
                aria-pressed={activo}
                onClick={() => seleccionarDeFrase(idx)}
                className={`relative rounded-xl px-3 py-2 font-display text-lg font-bold transition-all duration-150 sm:text-xl ${
                  activo
                    ? 'scale-105 bg-rojo text-white shadow-calida ring-2 ring-rojo'
                    : 'bg-white text-charbon shadow-sm hover:-translate-y-0.5 hover:bg-white hover:text-rojo hover:shadow'
                }`}
              >
                {p.texto}
              </button>
            )
          })}
        </div>
      </div>

      {/* Mots emblématiques en accès rapide */}
      <div className="mt-4">
        <p className="text-xs font-semibold text-charbon/60 uppercase tracking-wider mb-2">
          O explora estas palabras clave :
        </p>
        <div className="flex flex-wrap gap-2">
          {PALABRAS_EDITORIALES.map((item) => {
            const activo = palabraRapida?.texto === item.texto
            return (
              <button
                key={item.texto}
                type="button"
                onClick={() => seleccionarRapida(item)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition-all ${
                  activo
                    ? 'bg-charbon text-white ring-2 ring-amarillo'
                    : 'bg-crema text-charbon hover:bg-terracotta/15 hover:text-terracotta'
                }`}
              >
                <span className="font-bold">{item.texto}</span>
                <span className="text-[10px] opacity-70">({item.rol})</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Carte pédagogique résultat */}
      <div className="mt-6 rounded-2xl border border-charbon/10 bg-gradient-to-br from-niebla to-white p-5 shadow-sm" aria-live="polite">
        {clase && itemActivo ? (
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3.5">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-rojo text-amarillo shadow-calida">
                <Icono size={22} aria-hidden="true" />
              </span>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-display text-2xl font-bold text-charbon">
                    «{itemActivo.texto.replace(/[.¡!]/g, '')}»
                  </span>
                  <AudioButton
                    texto={itemActivo.texto}
                    pronunciar={pronunciar}
                    estaReproduciendo={estaReproduciendo}
                    velocidad={velocidad}
                    cambiarVelocidad={cambiarVelocidad}
                    VELOCIDADES={VELOCIDADES}
                    mostrarSelector
                  />
                </div>
                <p className="mt-0.5 font-display text-base font-bold text-rojo">
                  {clase.titulo}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-charbon/80">
                  {clase.definicion}
                </p>
              </div>
            </div>

            <Link
              to={`/curso/${clase.id}`}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-charbon px-4 py-2.5 text-xs font-bold text-white transition-all hover:bg-rojo active:scale-95"
            >
              <span>Ver la lección</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        ) : (
          <div className="flex items-center gap-3 text-sm text-charbon/70">
            <BookOpen size={20} className="text-terracotta shrink-0" />
            <p>
              Cada palabra cumple una función en la lengua. Toca cualquier palabra arriba para revelar su análisis gramatical.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
