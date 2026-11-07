import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle2, Circle, Info, Trash2, Award, BookOpen, PencilLine, Gamepad2, ArrowRight } from 'lucide-react'
import { CLASES } from '../data/clases.js'
import { TIPOS_EJERCICIO, NIVELES, EJERCICIOS } from '../data/ejercicios.js'
import { JUEGOS } from '../data/juegos.js'
import { useProgreso } from '../hooks/useProgreso.js'
import Estrellas from '../components/juegos/Estrellas.jsx'

const Caja = ({ titulo, valor, icono: Icono, color }) => (
  <div className="flex items-center gap-4 rounded-2xl border border-charbon/10 bg-white p-5 shadow-sm">
    <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl ${color}`}>
      <Icono size={22} aria-hidden="true" />
    </span>
    <div>
      <p className="font-display text-3xl font-extrabold text-charbon">{valor}</p>
      <p className="text-xs font-bold uppercase tracking-wider text-charbon/60">{titulo}</p>
    </div>
  </div>
)

export default function Progreso() {
  const { estado, ejercicio, juego, reiniciar } = useProgreso()
  const [confirmar, setConfirmar] = useState(false)

  const lecciones = CLASES.map((c) => ({ ...c, ...estado(c.id) }))
  const terminadas = lecciones.filter((l) => l.terminada).length
  const ejercicios = TIPOS_EJERCICIO.flatMap((t) => NIVELES.map((n) => ({ t, n, r: ejercicio(`${t.id}:${n.id}`) })))
  const hechos = ejercicios.filter((e) => e.r).length
  const estrellas = JUEGOS.reduce((s, j) => s + (juego(j.id)?.estrellas ?? 0), 0)
  const revisar = lecciones.filter((l) => !l.terminada || (l.mejor !== null && l.mejor < 3))

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      {/* En-tête éditorial */}
      <div>
        <div className="inline-flex items-center gap-2 rounded-full bg-crema px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-terracotta ring-1 ring-charbon/10">
          <Award size={14} />
          <span>Panel del estudiante</span>
        </div>
        <h1 className="mt-3 font-display text-4xl font-extrabold text-charbon sm:text-5xl">
          Mi progreso
        </h1>
        <div className="mt-4 flex items-start gap-3 rounded-2xl border border-charbon/10 bg-white p-4 text-sm leading-relaxed text-charbon/80 shadow-sm">
          <Info size={18} className="mt-0.5 shrink-0 text-terracotta" aria-hidden="true" />
          <span>
            Tu progreso se guarda únicamente en este dispositivo y navegador. Sin cuentas ni cookies invasivas: si limpias los datos del navegador, se reiniciará.
          </span>
        </div>
      </div>

      {/* Cartes de synthèse de progression */}
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <Caja
          valor={`${terminadas} / ${CLASES.length}`}
          titulo="Lecciones terminadas"
          icono={BookOpen}
          color="bg-rojo/10 text-rojo"
        />
        <Caja
          valor={`${hechos} / ${ejercicios.length}`}
          titulo="Ejercicios realizados"
          icono={PencilLine}
          color="bg-terracotta/10 text-terracotta"
        />
        <Caja
          valor={`${estrellas} / ${JUEGOS.length * 3}`}
          titulo="Estrellas en los juegos"
          icono={Gamepad2}
          color="bg-amarillo/30 text-charbon"
        />
      </div>

      {/* Section Leçons */}
      <div className="mt-14 border-t border-charbon/10 pt-8">
        <h2 className="font-display text-2xl font-bold text-charbon sm:text-3xl">Lecciones</h2>
        <p className="mt-1 text-sm text-charbon/70">Estado de lectura y mejor puntuación en cada autoevaluación.</p>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {lecciones.map((l) => (
            <li key={l.id}>
              <Link
                to={`/curso/${l.id}`}
                className="group flex items-center justify-between gap-3 rounded-2xl border border-charbon/10 bg-white p-4 shadow-sm transition-all hover:border-rojo/40 hover:shadow-editorial"
              >
                <span className="flex items-center gap-3 font-semibold text-charbon group-hover:text-rojo">
                  {l.terminada ? (
                    <CheckCircle2 size={20} className="text-oliva shrink-0" aria-label="Terminada" />
                  ) : (
                    <Circle size={20} className="text-charbon/30 shrink-0" aria-label="Pendiente" />
                  )}
                  <span className="font-display text-base font-bold">{l.titulo}</span>
                </span>
                <span className="text-xs font-bold text-charbon/60">
                  {l.mejor !== null ? `Quiz: ${l.mejor} / 3` : 'Sin quiz'}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Section Exercices */}
      <div className="mt-14 border-t border-charbon/10 pt-8">
        <h2 className="font-display text-2xl font-bold text-charbon sm:text-3xl">
          Ejercicios y mejores puntuaciones
        </h2>
        <div className="mt-5 overflow-x-auto rounded-2xl border border-charbon/10 bg-white shadow-sm">
          <table className="w-full min-w-[500px] text-left text-sm">
            <thead className="bg-charbon text-white">
              <tr>
                <th scope="col" className="px-5 py-3.5 font-bold">Ejercicio</th>
                {NIVELES.map((n) => (
                  <th key={n.id} scope="col" className="px-5 py-3.5 font-bold">{n.label}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-charbon/10">
              {TIPOS_EJERCICIO.map((t, k) => (
                <tr key={t.id} className={k % 2 ? 'bg-crema/35' : 'bg-white'}>
                  <th scope="row" className="px-5 py-3.5 font-bold text-charbon">{t.titulo}</th>
                  {NIVELES.map((n) => {
                    const r = ejercicio(`${t.id}:${n.id}`)
                    return (
                      <td key={n.id} className="px-5 py-3.5 text-charbon/80">
                        {r ? `${r.mejor} / ${EJERCICIOS[t.id][n.id].length} · ${r.intentos} ${r.intentos === 1 ? 'intento' : 'intentos'}` : '—'}
                      </td>
                    )
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Section Jeux */}
      <div className="mt-14 border-t border-charbon/10 pt-8">
        <h2 className="font-display text-2xl font-bold text-charbon sm:text-3xl">Juegos</h2>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {JUEGOS.map((j) => {
            const r = juego(j.id)
            return (
              <li
                key={j.id}
                className="flex items-center justify-between gap-3 rounded-2xl border border-charbon/10 bg-white p-4 shadow-sm"
              >
                <span className="font-display text-base font-bold text-charbon">{j.titulo}</span>
                <span className="flex items-center gap-2 text-sm font-semibold text-charbon/80">
                  <Estrellas n={r?.estrellas ?? 0} size={16} />
                  <span>{r ? `${r.mejor} puntos` : '—'}</span>
                </span>
              </li>
            )
          })}
        </ul>
      </div>

      {/* Catégories à réviser */}
      <div className="mt-14 border-t border-charbon/10 pt-8">
        <h2 className="font-display text-2xl font-bold text-charbon sm:text-3xl">Categorías para repasar</h2>
        {revisar.length === 0 ? (
          <div className="mt-5 rounded-2xl border border-oliva/20 bg-oliva/10 p-5 font-semibold text-oliva">
            ¡Excelente! Has completado todas las lecciones y has acertado todos los cuestionarios con puntuación máxima.
          </div>
        ) : (
          <ul className="mt-5 grid gap-3">
            {revisar.map((l) => (
              <li
                key={l.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-charbon/10 bg-white p-4 shadow-sm"
              >
                <div>
                  <strong className="font-display text-base text-charbon">{l.titulo}</strong>
                  <span className="ml-2 text-xs font-bold text-terracotta">
                    · {!l.terminada ? 'lección sin terminar' : `quiz: ${l.mejor} / 3`}
                  </span>
                </div>
                <Link
                  to={`/curso/${l.id}`}
                  className="inline-flex items-center gap-1 text-sm font-bold text-rojo hover:underline underline-offset-4"
                >
                  <span>Repasar</span>
                  <ArrowRight size={14} />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Zone de danger / Réinitialisation */}
      <div className="mt-14 border-t border-charbon/10 pt-8">
        {confirmar ? (
          <div className="rounded-2xl border border-rojo/20 bg-rojo/10 p-6 shadow-sm" role="alert">
            <p className="font-display text-lg font-bold text-rojo">
              ¿Seguro que quieres borrar todo tu progreso?
            </p>
            <p className="mt-1 text-sm text-charbon/80">Esta acción no se puede deshacer y reiniciará tus estadísticas.</p>
            <div className="mt-5 flex gap-3">
              <button
                type="button"
                onClick={() => {
                  reiniciar()
                  setConfirmar(false)
                }}
                className="rounded-xl bg-rojo px-5 py-2.5 text-sm font-bold text-white shadow-calida transition-all hover:bg-[#72111A]"
              >
                Sí, borrar
              </button>
              <button
                type="button"
                onClick={() => setConfirmar(false)}
                className="rounded-xl border border-charbon/20 bg-white px-5 py-2.5 text-sm font-bold text-charbon hover:bg-crema"
              >
                Cancelar
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setConfirmar(true)}
            className="inline-flex items-center gap-2 rounded-xl border border-rojo/30 bg-white px-5 py-3 text-sm font-bold text-rojo shadow-sm transition-all hover:bg-rojo/10 active:scale-95"
          >
            <Trash2 size={16} aria-hidden="true" />
            <span>Borrar mi progreso</span>
          </button>
        )}
      </div>
    </div>
  )
}
