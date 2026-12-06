import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  CheckCircle2,
  Circle,
  Info,
  Trash2,
  Award,
  BookOpen,
  PencilLine,
  Gamepad2,
  ArrowRight,
  Flame,
  BookMarked,
  BookText,
  Headphones,
  Mic,
  PenTool,
  Compass,
  History,
} from 'lucide-react'
import { CLASES } from '../data/clases.js'
import { TIPOS_EJERCICIO, NIVELES, EJERCICIOS } from '../data/ejercicios.js'
import { JUEGOS } from '../data/juegos.js'
import { VOCABULARIO_COMPLETO } from '../data/vocabulario/index.js'
import { TEXTOS_LECTURA } from '../data/leer.js'
import { AUDIOS_ESCUCHAR } from '../data/escuchar.js'
import { EJERCICIOS_HABLAR, SIMULACIONES_HABLAR } from '../data/hablar.js'
import { TRADUCCIONES_ESCRIBIR, TALLERES_REDACCION } from '../data/escribir.js'
import { useProgreso } from '../hooks/useProgreso.js'
import Estrellas from '../components/juegos/Estrellas.jsx'

const Caja = ({ titulo, valor, icono: Icono, color, sub }) => (
  <div className="flex items-center gap-4 rounded-2xl border border-charbon/10 bg-white p-5 shadow-sm">
    <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl ${color}`}>
      <Icono size={22} aria-hidden="true" />
    </span>
    <div>
      <p className="font-display text-2xl font-extrabold text-charbon sm:text-3xl">{valor}</p>
      <p className="text-xs font-bold uppercase tracking-wider text-charbon/60">{titulo}</p>
      {sub && <p className="mt-0.5 text-xs text-charbon/55">{sub}</p>}
    </div>
  </div>
)

function BarraDestreza({ titulo, completado, total, ruta, icono: Icono, colorBarra = 'bg-rojo' }) {
  const porcentaje = total > 0 ? Math.min(100, Math.round((completado / total) * 100)) : 0
  return (
    <Link
      to={ruta}
      className="group rounded-2xl border border-charbon/10 bg-white p-5 shadow-sm transition-all hover:border-terracotta/40 hover:shadow-editorial"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-2 font-display text-base font-bold text-charbon group-hover:text-rojo">
          <Icono size={18} className="text-terracotta" aria-hidden="true" />
          <span>{titulo}</span>
        </span>
        <span className="text-xs font-bold text-charbon/70">
          {completado} / {total} ({porcentaje}%)
        </span>
      </div>
      <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-crema">
        <div
          className={`h-full rounded-full ${colorBarra} transition-all duration-500`}
          style={{ width: `${porcentaje}%` }}
        />
      </div>
      <div className="mt-2 flex items-center justify-between text-[11px] font-semibold text-charbon/60">
        <span>{completado === total && total > 0 ? 'Terminado' : completado > 0 ? 'En curso' : 'Disponible'}</span>
        <span className="text-rojo">Ir a {titulo} →</span>
      </div>
    </Link>
  )
}

export default function Progreso() {
  const {
    estado,
    ejercicio,
    juego,
    reiniciar,
    nivelActivo,
    racha,
    palabrasAprendidas,
    lecturasCompletadas,
    audiosCompletados,
    hablarCompletados,
    escribirCompletados,
    ultimosResultados,
    favoris,
  } = useProgreso()
  const [confirmar, setConfirmar] = useState(false)

  const lecciones = CLASES.map((c) => ({ ...c, ...estado(c.id) }))
  const terminadas = lecciones.filter((l) => l.terminada).length
  const ejerciciosLista = TIPOS_EJERCICIO.flatMap((t) => NIVELES.map((n) => ({ t, n, r: ejercicio(`${t.id}:${n.id}`) })))
  const hechos = ejerciciosLista.filter((e) => e.r).length
  const estrellas = JUEGOS.reduce((s, j) => s + (juego(j.id)?.estrellas ?? 0), 0)
  const revisar = lecciones.filter((l) => !l.terminada || (l.mejor !== null && l.mejor < 3))
  const totalFavoritos = (favoris?.palabras?.length ?? 0) + (favoris?.articulos?.length ?? 0) + (favoris?.lecciones?.length ?? 0)

  const totalHablar = EJERCICIOS_HABLAR.length + SIMULACIONES_HABLAR.length
  const totalEscribir = TRADUCCIONES_ESCRIBIR.length + TALLERES_REDACCION.length

  const badges = [
    { id: 'primer_paso', label: 'Primer paso', desc: '1 lección completada', ganada: terminadas >= 1, emoji: '🌱' },
    { id: 'gramatica_completa', label: 'Gramática al día', desc: '9 lecciones completadas', ganada: terminadas >= 9, emoji: '🏆' },
    { id: 'vocabulario', label: 'Lexicólogo', desc: '10 palabras aprendidas', ganada: palabrasAprendidas.length >= 10, emoji: '📖' },
    { id: 'lector', label: 'Lector activo', desc: '2 lecturas completadas', ganada: lecturasCompletadas.length >= 2, emoji: '📚' },
    { id: 'racha_3', label: 'Constancia', desc: 'Racha de 3 días', ganada: (racha?.dias ?? 0) >= 3, emoji: '🔥' },
    { id: 'favoritos', label: 'Coleccionista', desc: '5 elementos guardados', ganada: totalFavoritos >= 5, emoji: '⭐' },
  ]

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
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
            Todas tus estadísticas reflejan únicamente tu actividad real guardada en este navegador y dispositivo. Sin cuentas ni datos ficticios.
          </span>
        </div>
      </div>

      {/* Synthèse globale */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Caja
          valor={nivelActivo}
          titulo="Nivel actual (CECRL)"
          icono={Compass}
          color="bg-crema text-rojo"
          sub="Configurable en Inicio"
        />
        <Caja
          valor={`${terminadas} / ${CLASES.length}`}
          titulo="Lecciones terminadas"
          icono={BookOpen}
          color="bg-rojo/10 text-rojo"
        />
        <Caja
          valor={`${hechos} / ${ejerciciosLista.length}`}
          titulo="Ejercicios realizados"
          icono={PencilLine}
          color="bg-terracotta/10 text-terracotta"
        />
        <Caja
          valor={`${racha?.dias ?? 0} ${(racha?.dias ?? 0) === 1 ? 'día' : 'días'}`}
          titulo="Racha actual"
          icono={Flame}
          color="bg-amarillo/30 text-charbon"
          sub={`Estrellas: ${estrellas} / ${JUEGOS.length * 3}`}
        />
      </div>

      {/* Progreso por competencia */}
      <div className="mt-14 border-t border-charbon/10 pt-8">
        <h2 className="font-display text-2xl font-bold text-charbon sm:text-3xl">
          Progreso por competencia
        </h2>
        <p className="mt-1 text-sm text-charbon/70">
          Avance real en gramática, vocabulario, lectura, escucha, expresión oral y expresión escrita.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <BarraDestreza
            titulo="Gramática"
            completado={terminadas}
            total={CLASES.length}
            ruta="/gramatica"
            icono={BookOpen}
            colorBarra="bg-rojo"
          />
          <BarraDestreza
            titulo="Vocabulario"
            completado={palabrasAprendidas.length}
            total={VOCABULARIO_COMPLETO.length}
            ruta="/vocabulario"
            icono={BookMarked}
            colorBarra="bg-terracotta"
          />
          <BarraDestreza
            titulo="Lectura (Leer)"
            completado={lecturasCompletadas.length}
            total={TEXTOS_LECTURA.length}
            ruta="/leer"
            icono={BookText}
            colorBarra="bg-oliva"
          />
          <BarraDestreza
            titulo="Escucha (Escuchar)"
            completado={audiosCompletados.length}
            total={AUDIOS_ESCUCHAR.length}
            ruta="/escuchar"
            icono={Headphones}
            colorBarra="bg-rojo"
          />
          <BarraDestreza
            titulo="Expresión oral (Hablar)"
            completado={hablarCompletados.length}
            total={totalHablar}
            ruta="/hablar"
            icono={Mic}
            colorBarra="bg-terracotta"
          />
          <BarraDestreza
            titulo="Expresión escrita (Escribir)"
            completado={escribirCompletados.length}
            total={totalEscribir}
            ruta="/escribir"
            icono={PenTool}
            colorBarra="bg-oliva"
          />
        </div>
      </div>

      {/* Resultados de los últimos quiz y ejercicios */}
      <div className="mt-14 border-t border-charbon/10 pt-8">
        <h2 className="flex items-center gap-2 font-display text-2xl font-bold text-charbon sm:text-3xl">
          <History size={24} className="text-terracotta" aria-hidden="true" />
          <span>Resultados de los últimos quiz</span>
        </h2>
        {ultimosResultados.length === 0 ? (
          <div className="mt-4 rounded-2xl border border-charbon/10 bg-white p-5 text-sm text-charbon/70 shadow-sm">
            Todavía no has completado ningún cuestionario en esta sesión. Empieza un quiz en{' '}
            <Link to="/ejercicios" className="font-bold text-rojo hover:underline">Ejercicios</Link>{' '}
            o en{' '}
            <Link to="/cultura" className="font-bold text-rojo hover:underline">Cultura</Link>{' '}
            para ver tus puntuaciones aquí.
          </div>
        ) : (
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {ultimosResultados.map((res, idx) => (
              <li
                key={`${res.titulo}-${idx}`}
                className="flex items-center justify-between gap-3 rounded-2xl border border-charbon/10 bg-white p-4 shadow-sm"
              >
                <div>
                  <span className="rounded-full bg-crema px-2 py-0.5 text-[10px] font-bold text-terracotta">
                    {res.tipo}
                  </span>
                  <p className="mt-1 font-display text-sm font-bold text-charbon">{res.titulo}</p>
                  <p className="text-xs text-charbon/55">{res.fecha}</p>
                </div>
                <span className="font-display text-lg font-extrabold text-rojo">
                  {res.aciertos} / {res.total}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Insignias */}
      <div className="mt-14 border-t border-charbon/10 pt-8">
        <h2 className="font-display text-2xl font-bold text-charbon sm:text-3xl">Insignias de logro</h2>
        <div className="mt-5 grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {badges.map((b) => (
            <div
              key={b.id}
              className={`rounded-2xl border p-4 text-center transition-all ${
                b.ganada
                  ? 'border-amarillo bg-amarillo/15 shadow-sm'
                  : 'border-charbon/10 bg-white/50 opacity-50'
              }`}
            >
              <div className="text-2xl" aria-hidden="true">{b.emoji}</div>
              <p className="mt-1 font-display text-xs font-bold text-charbon">{b.label}</p>
              <p className="mt-0.5 text-[11px] text-charbon/65">{b.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Section Leçons de gramática */}
      <div className="mt-14 border-t border-charbon/10 pt-8">
        <h2 className="font-display text-2xl font-bold text-charbon sm:text-3xl">Lecciones de gramática</h2>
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
          <table className="w-full min-w-[560px] text-left text-sm">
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
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl font-bold text-charbon sm:text-3xl">Juegos</h2>
          <span className="inline-flex items-center gap-1.5 text-sm font-bold text-charbon/75">
            <Gamepad2 size={16} className="text-terracotta" aria-hidden="true" />
            <span>{estrellas} / {JUEGOS.length * 3} estrellas</span>
          </span>
        </div>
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
