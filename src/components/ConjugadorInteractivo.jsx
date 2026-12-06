import { useState, useMemo } from 'react'
import {
  Search,
  Filter,
  Layers,
  Sparkles,
  Volume2,
  BookOpen,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Maximize2,
  CheckCircle2,
  HelpCircle,
  Columns,
  RefreshCw,
  X,
} from 'lucide-react'
import {
  resolverVerbo,
  buscarVerbos,
  obtenerConjugacionTiempo,
  VERBOS_DESTACADOS,
} from '../utils/conjugador/conjugadorEngine.js'
import {
  PERSONAS,
  TIEMPOS,
  MODOS,
} from '../utils/conjugador/verbosDB.js'
import AudioButton from './AudioButton.jsx'

export default function ConjugadorInteractivo({ pronunciar, estaReproduciendo }) {
  const [terminoBusqueda, setTerminoBusqueda] = useState('')
  const [verboSeleccionado, setVerboSeleccionado] = useState('hablar')
  const [modoFiltro, setModoFiltro] = useState('indicativo')
  const [tiempoFiltro, setTiempoFiltro] = useState('presente')
  const [personaFiltro, setPersonaFiltro] = useState('todas')
  const [vistaModalTodas, setVistaModalTodas] = useState(false)
  const [modoComparador, setModoComparador] = useState(false)
  const [tiemposComparados, setTiemposComparados] = useState(['presente', 'indefinido', 'imperfecto', 'futuro'])

  // Résolution du verbe actif
  const verboObj = useMemo(() => {
    return resolverVerbo(verboSeleccionado) || resolverVerbo('hablar')
  }, [verboSeleccionado])

  // Résultats d'autocomplétion pendant la saisie
  const sugerencias = useMemo(() => {
    if (!terminoBusqueda) return []
    return buscarVerbos(terminoBusqueda, 6)
  }, [terminoBusqueda])

  // Temps filtrés selon le mode choisi
  const tiemposDisponibles = useMemo(() => {
    if (modoFiltro === 'todos') return TIEMPOS
    return TIEMPOS.filter((t) => t.modo === modoFiltro)
  }, [modoFiltro])

  // Formes du temps sélectionné
  const formasTiempo = useMemo(() => {
    return obtenerConjugacionTiempo(verboObj, tiempoFiltro) || []
  }, [verboObj, tiempoFiltro])

  const seleccionarVerbo = (inf) => {
    setVerboSeleccionado(inf)
    setTerminoBusqueda('')
  }

  const alternarTiempoComparacion = (clave) => {
    setTiemposComparados((prev) => {
      if (prev.includes(clave)) {
        if (prev.length === 1) return prev // Au moins 1 temps
        return prev.filter((t) => t !== clave)
      } else {
        if (prev.length >= 4) return [...prev.slice(1), clave]
        return [...prev, clave]
      }
    })
  }

  return (
    <div id="conjugador" className="rounded-3xl border-2 border-rojo/20 bg-gradient-to-b from-white via-crema/20 to-white p-6 shadow-editorial sm:p-8">
      {/* En-tête du conjugueur */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-charbon/10 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-crema px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-rojo ring-1 ring-charbon/10">
            <Sparkles size={14} className="text-amarillo fill-amarillo" />
            <span>Herramienta Interactiva · Motor de Conjugación</span>
          </div>
          <h3 className="mt-2 font-display text-2xl font-extrabold text-charbon sm:text-3xl">
            Conjugador de Verbos en Español
          </h3>
          <p className="mt-1 text-sm text-charbon/75 sm:text-base">
            Consulta cualquier verbo en todos sus tiempos, modos y personas gramaticales con audio y análisis morfológico.
          </p>
        </div>

        {/* Boutons d'actions rapides */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setModoComparador(!modoComparador)}
            className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold transition-all ${
              modoComparador
                ? 'bg-rojo text-white shadow-calida'
                : 'bg-white text-charbon border border-charbon/15 hover:border-rojo shadow-sm'
            }`}
          >
            <Columns size={15} />
            <span>{modoComparador ? 'Vista normal' : 'Comparar tiempos'}</span>
          </button>

          <button
            type="button"
            onClick={() => setVistaModalTodas(true)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-charbon px-4 py-2.5 text-xs font-bold text-white shadow-sm transition-all hover:bg-rojo active:scale-95"
          >
            <Maximize2 size={15} />
            <span>Ver todas las conjugaciones</span>
          </button>
        </div>
      </div>

      {/* Barre de recherche avec autocomplétion intelligente */}
      <div className="mt-6 relative">
        <label htmlFor="buscador-verbo" className="block text-xs font-bold uppercase tracking-wider text-charbon/70 mb-2">
          Buscar un verbo en infinitivo :
        </label>
        <div className="relative">
          <input
            id="buscador-verbo"
            type="text"
            value={terminoBusqueda}
            onChange={(e) => setTerminoBusqueda(e.target.value)}
            placeholder="Escribe un infinitivo (ej. hablar, comer, vivir, tener, ser, hacer, levantarse...)"
            className="w-full rounded-2xl border-2 border-charbon/15 bg-white py-3.5 pl-12 pr-10 text-sm font-semibold text-charbon placeholder-charbon/40 shadow-sm transition-all focus:border-rojo focus:outline-none focus:ring-4 focus:ring-rojo/10"
          />
          <Search size={20} className="absolute left-4 top-3.5 text-charbon/40" />
          {terminoBusqueda && (
            <button
              type="button"
              onClick={() => setTerminoBusqueda('')}
              className="absolute right-4 top-3.5 text-charbon/40 hover:text-rojo"
            >
              <X size={18} />
            </button>
          )}
        </div>

        {/* Menu déroulant des suggestions de recherche */}
        {sugerencias.length > 0 && (
          <div className="absolute left-0 right-0 top-full z-20 mt-1 max-h-60 overflow-y-auto rounded-2xl border border-charbon/15 bg-white p-2 shadow-2xl">
            {sugerencias.map((sug) => (
              <button
                key={sug.infinitivo}
                type="button"
                onClick={() => seleccionarVerbo(sug.infinitivo)}
                className="flex w-full items-center justify-between rounded-xl px-4 py-2.5 text-left text-sm transition-colors hover:bg-crema"
              >
                <div>
                  <span className="font-display font-bold text-charbon capitalize">{sug.infinitivo}</span>
                  <span className="ml-2 text-xs text-charbon/60 italic">({sug.traduccionFr})</span>
                </div>
                <span className="rounded-lg bg-crema px-2 py-0.5 text-[11px] font-bold text-rojo">
                  {sug.tipo}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Raccourcis de verbes fréquents */}
      <div className="mt-4 flex flex-wrap items-center gap-1.5">
        <span className="text-xs font-bold text-charbon/60 mr-1">Verbos clave :</span>
        {VERBOS_DESTACADOS.map((v) => (
          <button
            key={v}
            type="button"
            onClick={() => seleccionarVerbo(v)}
            className={`rounded-xl px-2.5 py-1 text-xs font-bold transition-all ${
              verboSeleccionado === v
                ? 'bg-rojo text-white shadow-sm'
                : 'bg-white text-charbon/80 border border-charbon/10 hover:border-terracotta hover:bg-crema/40'
            }`}
          >
            {v}
          </button>
        ))}
      </div>

      {/* FILTRES INTERACTIFS (Mode, Temps, Personne) */}
      <div className="mt-6 rounded-2xl border border-charbon/10 bg-white p-5 shadow-sm">
        <div className="grid gap-4 sm:grid-cols-3">
          {/* 1. Filtre par Mode */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-charbon/60 mb-1.5">
              1. Seleccionar modo :
            </label>
            <select
              value={modoFiltro}
              onChange={(e) => {
                setModoFiltro(e.target.value)
                // Adapter le temps si le temps actuel n'appartient pas au mode
                if (e.target.value === 'subjuntivo') setTiempoFiltro('subj_presente')
                else if (e.target.value === 'imperativo') setTiempoFiltro('imperativo_afirmativo')
                else setTiempoFiltro('presente')
              }}
              className="w-full rounded-xl border border-charbon/15 bg-crema/20 p-2.5 text-xs font-bold text-charbon focus:border-rojo focus:outline-none"
            >
              {MODOS.map((m) => (
                <option key={m.clave} value={m.clave}>{m.etiqueta}</option>
              ))}
            </select>
          </div>

          {/* 2. Filtre par Temps verbal */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-charbon/60 mb-1.5">
              2. Seleccionar tiempo verbal :
            </label>
            <select
              value={tiempoFiltro}
              onChange={(e) => setTiempoFiltro(e.target.value)}
              className="w-full rounded-xl border border-charbon/15 bg-crema/20 p-2.5 text-xs font-bold text-charbon focus:border-rojo focus:outline-none"
            >
              {tiemposDisponibles.map((t) => (
                <option key={t.clave} value={t.clave}>{t.etiqueta}</option>
              ))}
            </select>
          </div>

          {/* 3. Filtre par Personne grammaticale */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-charbon/60 mb-1.5">
              3. Seleccionar persona :
            </label>
            <select
              value={personaFiltro}
              onChange={(e) => setPersonaFiltro(e.target.value)}
              className="w-full rounded-xl border border-charbon/15 bg-crema/20 p-2.5 text-xs font-bold text-charbon focus:border-rojo focus:outline-none"
            >
              <option value="todas">Todas las personas (tabla completa)</option>
              {PERSONAS.map((p) => (
                <option key={p.clave} value={p.clave}>{p.etiqueta}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* FICHE D'IDENTITÉ DU VERBE SÉLECTIONNÉ */}
      <div className="mt-6 rounded-2xl border border-charbon/10 bg-white p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-charbon/10 pb-4">
          <div className="flex items-center gap-3">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-rojo font-display text-xl font-extrabold text-white shadow-calida">
              {verboObj.infinitivo.slice(0, 2).toUpperCase()}
            </span>
            <div>
              <div className="flex items-center gap-2">
                <h4 className="font-display text-2xl font-extrabold text-charbon capitalize">
                  {verboObj.infinitivo}
                </h4>
                <AudioButton texto={verboObj.infinitivo} pronunciar={pronunciar} estaReproduciendo={estaReproduciendo} />
              </div>
              <p className="text-xs font-medium italic text-charbon/70 sm:text-sm">
                Français : <strong>{verboObj.traduccionFr}</strong>
              </p>
            </div>
          </div>

          {/* Badges de classification */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-rojo/10 px-3 py-1 text-xs font-bold text-rojo">
              {verboObj.grupo ? `${verboObj.grupo.toUpperCase()} (1ª, 2ª o 3ª)` : 'Conjugación'}
            </span>
            <span className="rounded-full bg-crema px-3 py-1 text-xs font-bold text-terracotta ring-1 ring-charbon/10">
              {verboObj.tipo}
            </span>
          </div>
        </div>

        {/* Formes non personnelles (Infinitif, Gérondif, Participe) */}
        <div className="mt-4 grid gap-3 sm:grid-cols-3 text-xs">
          <div className="rounded-xl bg-crema/40 p-3 border border-charbon/5">
            <span className="block font-bold text-charbon/60 uppercase text-[10px]">Infinitivo :</span>
            <span className="font-bold text-sm text-charbon">{verboObj.infinitivo}</span>
          </div>
          <div className="rounded-xl bg-crema/40 p-3 border border-charbon/5">
            <span className="block font-bold text-charbon/60 uppercase text-[10px]">Gerundio :</span>
            <span className="font-bold text-sm text-charbon">{verboObj.formas?.gerundio || '—'}</span>
          </div>
          <div className="rounded-xl bg-crema/40 p-3 border border-charbon/5">
            <span className="block font-bold text-charbon/60 uppercase text-[10px]">Participio :</span>
            <span className="font-bold text-sm text-charbon">{verboObj.formas?.participio || '—'}</span>
          </div>
        </div>

        {verboObj.ejemplo && (
          <div className="mt-4 rounded-xl bg-niebla p-3.5 text-xs sm:text-sm text-charbon/80 flex items-start gap-2">
            <BookOpen size={16} className="text-rojo shrink-0 mt-0.5" />
            <div>
              <strong>Ejemplo en contexto : </strong>
              <span>« {verboObj.ejemplo} »</span>
            </div>
          </div>
        )}
      </div>

      {/* CAS 1 : COMPARATEUR MULTI-TIEMPOS */}
      {modoComparador ? (
        <div className="mt-6 rounded-2xl border border-charbon/10 bg-white p-6 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-charbon/10 pb-4 mb-4">
            <div>
              <h4 className="font-display text-lg font-bold text-charbon">
                Comparador cronológico de tiempos verbales
              </h4>
              <p className="text-xs text-charbon/70">
                Selecciona hasta 4 tiempos para contrastar simultáneamente la evolución del verbo:
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {['presente', 'indefinido', 'imperfecto', 'futuro', 'condicional', 'perfecto_compuesto'].map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => alternarTiempoComparacion(t)}
                  className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition-all ${
                    tiemposComparados.includes(t)
                      ? 'bg-rojo text-white'
                      : 'bg-crema/60 text-charbon/70 hover:bg-crema'
                  }`}
                >
                  {TIEMPOS.find((item) => item.clave === t)?.etiqueta.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>

          {/* Grille comparative */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left text-xs sm:text-sm">
              <thead className="bg-charbon text-white">
                <tr>
                  <th className="px-4 py-3 font-bold">Pronombre</th>
                  {tiemposComparados.map((t) => (
                    <th key={t} className="px-4 py-3 font-bold capitalize">
                      {TIEMPOS.find((item) => item.clave === t)?.etiqueta}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-charbon/10">
                {PERSONAS.map((p, idx) => (
                  <tr key={p.clave} className={idx % 2 ? 'bg-crema/30' : 'bg-white'}>
                    <th className="px-4 py-3 font-bold text-charbon">{p.etiqueta}</th>
                    {tiemposComparados.map((t) => {
                      const formas = obtenerConjugacionTiempo(verboObj, t) || []
                      const forma = formas[idx] || '—'
                      return (
                        <td key={t} className="px-4 py-3 font-semibold text-rojo">
                          <span className="inline-flex items-center gap-1.5">
                            <span>{forma}</span>
                            {forma !== '—' && (
                              <button
                                type="button"
                                onClick={() => pronunciar(forma)}
                                title={`Escuchar ${forma}`}
                                className="text-charbon/30 hover:text-rojo text-xs"
                              >
                                🔊
                              </button>
                            )}
                          </span>
                        </td>
                      )
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* CAS 2 : VUE NORMALE (Temps actif sélectionné) */
        <div className="mt-6 rounded-2xl border border-charbon/10 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between border-b border-charbon/10 pb-3 mb-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-rojo">
                {MODOS.find((m) => m.clave === modoFiltro)?.etiqueta || 'Modo'}
              </span>
              <h4 className="font-display text-xl font-bold text-charbon">
                {TIEMPOS.find((t) => t.clave === tiempoFiltro)?.etiqueta || 'Tiempo verbal'}
              </h4>
            </div>
            <span className="rounded-full bg-crema px-3 py-1 font-display text-xs font-bold text-charbon">
              Verbo: {verboObj.infinitivo}
            </span>
          </div>

          {/* Tableau de conjugaison du temps */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-crema/80 text-charbon border-b border-charbon/10">
                <tr>
                  <th className="px-4 py-3 font-bold">Pronombre personal</th>
                  <th className="px-4 py-3 font-bold">Forma conjugada</th>
                  <th className="px-4 py-3 font-bold text-right">Pronunciación</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-charbon/10">
                {PERSONAS.map((p, idx) => {
                  const forma = formasTiempo[idx] || '—'
                  const estaFiltrada = personaFiltro !== 'todas' && personaFiltro !== p.clave

                  if (estaFiltrada) return null

                  return (
                    <tr
                      key={p.clave}
                      className={`transition-colors ${personaFiltro === p.clave ? 'bg-amarillo/20 font-bold' : idx % 2 ? 'bg-crema/20' : 'bg-white'}`}
                    >
                      <th className="px-4 py-3.5 font-bold text-charbon">
                        {p.etiqueta}
                      </th>
                      <td className="px-4 py-3.5 text-rojo font-bold text-base sm:text-lg">
                        {forma}
                      </td>
                      <td className="px-4 py-3.5 text-right">
                        {forma !== '—' && (
                          <AudioButton
                            texto={forma}
                            pronunciar={pronunciar}
                            estaReproduciendo={estaReproduciendo}
                            variant="chip"
                            label="Escuchar"
                          />
                        )}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* MODAL « VER TODAS LAS CONJUGACIONES » */}
      {vistaModalTodas && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-charbon/80 p-4 backdrop-blur-sm">
          <div className="relative my-8 max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-3xl border border-charbon/20 bg-white p-6 shadow-2xl sm:p-8">
            <div className="sticky top-0 z-10 -mt-6 -mx-6 mb-6 flex items-center justify-between border-b border-charbon/10 bg-white/95 px-6 py-4 backdrop-blur">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-rojo text-white font-bold text-lg">
                  {verboObj.infinitivo.slice(0, 2).toUpperCase()}
                </span>
                <div>
                  <h3 className="font-display text-xl font-extrabold text-charbon capitalize">
                    {verboObj.infinitivo} — Todas las conjugaciones
                  </h3>
                  <p className="text-xs text-charbon/60">
                    Cuadro completo de indicativo, subjuntivo, imperativo y formas no personales
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setVistaModalTodas(false)}
                className="rounded-xl border border-charbon/15 p-2 text-charbon/70 hover:bg-crema"
              >
                <X size={20} />
              </button>
            </div>

            {/* Grilles complètes organisées par mode */}
            <div className="space-y-8 text-xs sm:text-sm">
              {/* MODO INDICATIVO */}
              <div>
                <h4 className="font-display text-lg font-bold text-rojo border-b-2 border-rojo pb-2 mb-4">
                  1. Modo Indicativo (Tiempos Simples y Compuestos)
                </h4>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {[
                    'presente',
                    'indefinido',
                    'imperfecto',
                    'futuro',
                    'condicional',
                    'perfecto_compuesto',
                    'pluscuamperfecto',
                    'futuro_compuesto',
                    'condicional_compuesto',
                  ].map((tClave) => {
                    const tInfo = TIEMPOS.find((item) => item.clave === tClave)
                    const formas = obtenerConjugacionTiempo(verboObj, tClave) || []
                    return (
                      <div key={tClave} className="rounded-xl border border-charbon/10 bg-crema/20 p-3.5">
                        <span className="font-bold text-charbon block border-b border-charbon/10 pb-1 mb-2">
                          {tInfo?.etiqueta}
                        </span>
                        <ul className="space-y-1">
                          {PERSONAS.map((p, idx) => (
                            <li key={p.clave} className="flex justify-between items-center text-xs">
                              <span className="text-charbon/60">{p.etiqueta.split(' ')[0]}:</span>
                              <span className="font-bold text-rojo">{formas[idx] || '—'}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* MODO SUBJUNTIVO */}
              <div>
                <h4 className="font-display text-lg font-bold text-terracotta border-b-2 border-terracotta pb-2 mb-4">
                  2. Modo Subjuntivo
                </h4>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {[
                    'subj_presente',
                    'subj_imperfecto_ra',
                    'subj_imperfecto_se',
                    'subj_perfecto',
                    'subj_pluscuamperfecto_ra',
                  ].map((tClave) => {
                    const tInfo = TIEMPOS.find((item) => item.clave === tClave)
                    const formas = obtenerConjugacionTiempo(verboObj, tClave) || []
                    return (
                      <div key={tClave} className="rounded-xl border border-charbon/10 bg-crema/20 p-3.5">
                        <span className="font-bold text-charbon block border-b border-charbon/10 pb-1 mb-2">
                          {tInfo?.etiqueta}
                        </span>
                        <ul className="space-y-1">
                          {PERSONAS.map((p, idx) => (
                            <li key={p.clave} className="flex justify-between items-center text-xs">
                              <span className="text-charbon/60">{p.etiqueta.split(' ')[0]}:</span>
                              <span className="font-bold text-terracotta">{formas[idx] || '—'}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* IMPERATIVO & FORMAS NO PERSONALES */}
              <div>
                <h4 className="font-display text-lg font-bold text-oliva border-b-2 border-oliva pb-2 mb-4">
                  3. Modo Imperativo y Formas no personales
                </h4>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-charbon/10 bg-crema/20 p-3.5">
                    <span className="font-bold text-charbon block border-b border-charbon/10 pb-1 mb-2">
                      Imperativo Afirmativo
                    </span>
                    <ul className="space-y-1">
                      {PERSONAS.map((p, idx) => {
                        const formas = obtenerConjugacionTiempo(verboObj, 'imperativo_afirmativo') || []
                        return (
                          <li key={p.clave} className="flex justify-between items-center text-xs">
                            <span className="text-charbon/60">{p.etiqueta}:</span>
                            <span className="font-bold text-oliva">{formas[idx] || '—'}</span>
                          </li>
                        )
                      })}
                    </ul>
                  </div>

                  <div className="rounded-xl border border-charbon/10 bg-crema/20 p-3.5">
                    <span className="font-bold text-charbon block border-b border-charbon/10 pb-1 mb-2">
                      Formas no personales
                    </span>
                    <div className="space-y-2 mt-2">
                      <p>• <strong>Infinitivo simple:</strong> {verboObj.infinitivo}</p>
                      <p>• <strong>Gerundio simple:</strong> {verboObj.formas?.gerundio || '—'}</p>
                      <p>• <strong>Participio:</strong> {verboObj.formas?.participio || '—'}</p>
                      <p>• <strong>Infinitivo compuesto:</strong> haber {verboObj.formas?.participio}</p>
                      <p>• <strong>Gerundio compuesto:</strong> habiendo {verboObj.formas?.participio}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 border-t border-charbon/10 pt-4 flex justify-end">
              <button
                type="button"
                onClick={() => setVistaModalTodas(false)}
                className="rounded-xl bg-charbon px-5 py-2.5 text-xs font-bold text-white hover:bg-rojo"
              >
                Cerrar consulta
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
