import { useState } from 'react'
import { ArrowLeft, RotateCcw, PencilLine, Award } from 'lucide-react'
import { TIPOS_EJERCICIO, NIVELES, EJERCICIOS } from '../data/ejercicios.js'
import { RENDER } from '../components/ItemEjercicio.jsx'
import { getIcono } from '../utils/iconos.js'
import { useProgreso } from '../hooks/useProgreso.js'
import { useAudio } from '../hooks/useAudio.js'
import AudioButton from '../components/AudioButton.jsx'

const COMPETENCIAS = ['Todas', 'Gramática', 'Conjugación', 'Vocabulario', 'Lectura y Escucha']

function Sesion({ tipo, nivel, onSalir }) {
  const items = EJERCICIOS[tipo.id][nivel.id]
  const Item = RENDER[tipo.id]
  const { registrarEjercicio } = useProgreso()
  const { pronunciar, detener, estaReproduciendo } = useAudio()
  const [i, setI] = useState(0)
  const [res, setRes] = useState(null) // null | boolean
  const [aciertos, setAciertos] = useState(0)
  const [fin, setFin] = useState(false)
  const [ronda, setRonda] = useState(0)

  const item = items[i]
  const responder = (ok) => {
    setRes(ok)
    if (ok) setAciertos((a) => a + 1)
  }
  const siguiente = () => {
    if (i + 1 < items.length) {
      setI(i + 1)
      setRes(null)
    } else {
      registrarEjercicio(`${tipo.id}:${nivel.id}`, aciertos, items.length, `${tipo.titulo} (${nivel.label})`)
      setFin(true)
    }
  }
  const reiniciar = () => {
    setI(0)
    setRes(null)
    setAciertos(0)
    setFin(false)
    setRonda((r) => r + 1)
  }

  return (
    <div>
      <button
        type="button"
        onClick={onSalir}
        className="group inline-flex items-center gap-2 text-sm font-bold text-charbon/75 transition-colors hover:text-rojo"
      >
        <ArrowLeft size={16} aria-hidden="true" className="transition-transform group-hover:-translate-x-1" />
        <span>Todos los ejercicios</span>
      </button>

      <div className="mt-4 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 border-b border-charbon/10 pb-4">
        <h1 className="font-display text-3xl font-extrabold text-charbon sm:text-4xl">
          {tipo.titulo}
        </h1>
        <p className="font-sans text-sm font-bold text-terracotta">
          {tipo.competencia} · {nivel.label}
        </p>
      </div>

      {fin ? (
        <div className="mt-8 rounded-3xl border border-charbon/10 bg-white p-8 text-center shadow-editorial sm:p-12" role="status">
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-amarillo text-charbon shadow-dorada">
            <Award size={32} />
          </span>
          <p className="mt-4 text-xs font-bold uppercase tracking-widest text-terracotta">Tu puntuación</p>
          <p className="mt-1 font-display text-5xl font-extrabold text-charbon">
            {aciertos} / {items.length}
          </p>
          <p className="mt-3 text-base text-charbon/75 max-w-md mx-auto">
            {aciertos === items.length
              ? '¡Excelente! Has dominado todas las preguntas de esta serie.'
              : aciertos >= items.length / 2
              ? '¡Buen resultado! Repasa los errores y vuelve a intentarlo.'
              : 'Repasa las lecciones correspondientes e inténtalo otra vez.'}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <button
              type="button"
              onClick={reiniciar}
              className="inline-flex items-center gap-2 rounded-xl bg-charbon px-6 py-3 font-bold text-white shadow-sm transition-all hover:bg-rojo active:scale-95"
            >
              <RotateCcw size={16} aria-hidden="true" />
              <span>Volver a empezar</span>
            </button>
            <button
              type="button"
              onClick={onSalir}
              className="rounded-xl bg-amarillo px-6 py-3 font-bold text-charbon shadow-dorada transition-all hover:bg-[#E8B835] active:scale-95"
            >
              Elegir otro ejercicio
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-8 rounded-3xl border border-charbon/10 bg-white p-6 shadow-editorial sm:p-8">
          <div className="flex items-center justify-between border-b border-charbon/10 pb-3 text-xs font-semibold text-charbon/70">
            <span>Pregunta {i + 1} de {items.length} · Aciertos: {aciertos}</span>
            <span className="rounded-full bg-crema px-2.5 py-0.5 font-bold text-terracotta">
              {tipo.competencia}
            </span>
          </div>

          <div className="mt-4 flex items-start justify-between gap-3">
            <p className="font-display text-xl font-bold text-charbon sm:text-2xl">
              {item.pregunta}
            </p>
            <AudioButton
              texto={item.pregunta}
              pronunciar={pronunciar}
              detener={detener}
              estaReproduciendo={estaReproduciendo}
              label="Escuchar"
            />
          </div>

          <Item key={`${ronda}-${i}`} item={item} onResponder={responder} bloqueado={res !== null} />

          {res !== null && (
            <div className="mt-6 rounded-2xl border border-charbon/10 bg-niebla p-5 shadow-sm" role="status">
              <p className={`font-display text-lg font-bold ${res ? 'text-oliva' : 'text-rojo'}`}>
                {res ? '¡Correcto!' : 'Incorrecto.'}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-charbon/80">
                {item.explicacion}
              </p>
              <button
                type="button"
                onClick={siguiente}
                className="mt-4 inline-flex items-center gap-2 rounded-xl bg-rojo px-6 py-2.5 text-sm font-bold text-white shadow-calida transition-all hover:bg-[#72111A] active:scale-95"
              >
                {i + 1 < items.length ? 'Siguiente' : 'Ver resultado'}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default function Ejercicios() {
  const [nivel, setNivel] = useState(NIVELES[0])
  const [competencia, setCompetencia] = useState('Todas')
  const [tipo, setTipo] = useState(null)
  const { ejercicio } = useProgreso()

  const tiposFiltrados = competencia === 'Todas'
    ? TIPOS_EJERCICIO
    : TIPOS_EJERCICIO.filter((t) => t.competencia === competencia)

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      {tipo ? (
        <Sesion key={`${tipo.id}-${nivel.id}`} tipo={tipo} nivel={nivel} onSalir={() => setTipo(null)} />
      ) : (
        <>
          <div className="text-center max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 rounded-full bg-crema px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-terracotta ring-1 ring-charbon/10">
              <PencilLine size={14} />
              <span>Práctica guiada por competencias</span>
            </div>
            <h1 className="mt-3 font-display text-4xl font-extrabold text-charbon sm:text-5xl">
              Ejercicios
            </h1>
            <p className="mt-3 text-base text-charbon/75 sm:text-lg">
              Elige tu nivel y practica gramática, conjugación, vocabulario, asociación y comprensión con corrección y explicación inmediata.
            </p>
          </div>

          {/* Sélecteur de niveau Básico / Intermedio / Avanzado */}
          <div className="mt-8 flex justify-center">
            <div className="inline-flex flex-wrap justify-center rounded-2xl border border-charbon/10 bg-white p-1.5 shadow-sm" role="group" aria-label="Nivel">
              {NIVELES.map((n) => (
                <button
                  key={n.id}
                  type="button"
                  aria-pressed={n.id === nivel.id}
                  onClick={() => setNivel(n)}
                  className={`rounded-xl px-5 py-2.5 text-sm font-bold transition-all duration-150 ${
                    n.id === nivel.id
                      ? 'bg-rojo text-white shadow-calida'
                      : 'text-charbon/75 hover:bg-crema hover:text-charbon'
                  }`}
                >
                  {n.label}
                </button>
              ))}
            </div>
          </div>

          {/* Filtres par compétence */}
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            {COMPETENCIAS.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCompetencia(c)}
                className={`rounded-full px-4 py-1.5 text-xs font-bold transition-all ${
                  competencia === c
                    ? 'bg-charbon text-white'
                    : 'border border-charbon/15 bg-white text-charbon/80 hover:border-terracotta'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          {/* Grille des types d'exercices */}
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {tiposFiltrados.map((t) => {
              const Icono = getIcono(t.icono)
              const r = ejercicio(`${t.id}:${nivel.id}`)
              const total = EJERCICIOS[t.id][nivel.id].length
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTipo(t)}
                  className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-charbon/15 bg-white p-5 text-left shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-rojo/30 hover:shadow-editorial"
                >
                  <div>
                    {t.imagen && (
                      <div className="mb-4 aspect-[4/3] w-full flex items-center justify-center rounded-xl border border-charbon/15 bg-crema/75 p-2 shadow-suave">
                        <img
                          src={t.imagen}
                          alt={t.titulo}
                          className="h-full w-full rounded-lg object-contain"
                          loading="lazy"
                        />
                      </div>
                    )}
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="grid h-10 w-10 place-items-center rounded-xl bg-crema text-rojo transition-all duration-200 group-hover:bg-rojo group-hover:text-white group-hover:shadow-calida">
                          <Icono size={20} aria-hidden="true" />
                        </span>
                        <span className="rounded-full bg-crema px-2.5 py-0.5 text-[10px] font-bold text-terracotta">
                          {t.competencia}
                        </span>
                      </div>
                      <h2 className="mt-4 font-display text-xl font-bold text-charbon transition-colors group-hover:text-rojo">
                        {t.titulo}
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-charbon/75">
                        {t.descripcion}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 border-t border-charbon/10 pt-4 flex items-center justify-between text-xs">
                    <span className="font-bold text-charbon/70">
                      {r ? `Mejor resultado: ${r.mejor} / ${total}` : `${total} preguntas`}
                    </span>
                    <span className="font-bold text-rojo group-hover:translate-x-1 transition-transform">
                      Iniciar →
                    </span>
                  </div>
                </button>
              )
            })}
          </div>
        </>
      )}
    </div>
  )
}
