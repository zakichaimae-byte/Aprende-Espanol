import { useEffect, useMemo, useState } from 'react'
import {
  ChevronLeft,
  ChevronRight,
  Shuffle,
  ListOrdered,
  RotateCw,
  Layers,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Sparkles,
  Volume2,
} from 'lucide-react'
import { CLASES, nombreCorto } from '../data/clases.js'
import { crearTarjetas, mezclar } from '../utils/flashcards.js'
import { getIlustracion } from '../components/illustrations/GrammarIllustrations.jsx'
import { useAudio } from '../hooks/useAudio.js'
import AudioButton from '../components/AudioButton.jsx'

const TODAS = crearTarjetas()
const STORAGE_DOMINADAS = 'aprende-espanol:flashcards-dominadas'

export default function Flashcards() {
  const [cat, setCat] = useState('todas')
  const [filtroEstado, setFiltroEstado] = useState('todas') // 'todas' | 'pendientes' | 'dominadas'
  const [mezcla, setMezcla] = useState(0)
  const [i, setI] = useState(0)
  const [volteada, setVolteada] = useState(false)
  const [vistas, setVistas] = useState(() => new Set())

  // Système « Je connais / Je ne connais pas »
  const [dominadas, setDominadas] = useState(() => {
    try {
      const g = localStorage.getItem(STORAGE_DOMINADAS)
      return g ? new Set(JSON.parse(g)) : new Set()
    } catch {
      return new Set()
    }
  })

  const { pronunciar, estaReproduciendo, velocidad, cambiarVelocidad, VELOCIDADES } = useAudio()

  const guardarDominadas = (nuevoSet) => {
    setDominadas(nuevoSet)
    try {
      localStorage.setItem(STORAGE_DOMINADAS, JSON.stringify([...nuevoSet]))
    } catch {
      // Ignorer si localStorage inaccessible
    }
  }

  const marcarDominada = (id) => {
    const s = new Set(dominadas)
    s.add(id)
    guardarDominadas(s)
    if (i < mazo.length - 1) ir(1)
  }

  const marcarPorRepasar = (id) => {
    const s = new Set(dominadas)
    s.delete(id)
    guardarDominadas(s)
    if (i < mazo.length - 1) ir(1)
  }

  // Filtrage par catégorie
  const baseCategoria = useMemo(
    () => (cat === 'todas' ? TODAS : TODAS.filter((t) => t.clase === cat)),
    [cat]
  )

  // Filtrage par statut de maîtrise (Toutes / À revoir / Maîtrisées)
  const base = useMemo(() => {
    if (filtroEstado === 'dominadas') {
      return baseCategoria.filter((t) => dominadas.has(t.id))
    }
    if (filtroEstado === 'pendientes') {
      return baseCategoria.filter((t) => !dominadas.has(t.id))
    }
    return baseCategoria
  }, [baseCategoria, filtroEstado, dominadas])

  const mazo = useMemo(() => (mezcla ? mezclar(base) : base), [base, mezcla])
  const t = mazo[i] || mazo[0]

  useEffect(() => {
    if (t) setVistas((v) => (v.has(t.id) ? v : new Set(v).add(t.id)))
  }, [t])

  const ir = (n) => {
    setI((x) => Math.min(Math.max(x + n, 0), mazo.length - 1))
    setVolteada(false)
  }

  const reiniciar = (nuevaCat, nuevaMezcla) => {
    setCat(nuevaCat)
    setMezcla(nuevaMezcla)
    setI(0)
    setVolteada(false)
    setVistas(new Set())
  }

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight') ir(1)
      if (e.key === 'ArrowLeft') ir(-1)
      if (e.key === ' ' || e.key === 'Enter') setVolteada((v) => !v)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [mazo.length])

  const chip = (activo) =>
    `rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all duration-150 ${
      activo
        ? 'bg-rojo text-white shadow-calida ring-2 ring-rojo'
        : 'bg-white text-charbon/80 border border-charbon/10 hover:border-terracotta hover:text-rojo shadow-sm'
    }`

  const Ilustracion = t ? getIlustracion(t.clase) : null
  const esDominada = t ? dominadas.has(t.id) : false

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      {/* En-tête */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-charbon/10 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-crema px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-terracotta ring-1 ring-charbon/10">
            <Layers size={14} />
            <span>Mémorisation active & Répétition espacée</span>
          </div>
          <h1 className="mt-2 font-display text-4xl font-extrabold text-charbon sm:text-5xl">
            Flashcards
          </h1>
          <p className="mt-1 text-base text-charbon/75">
            Lee el anverso, piensa la respuesta y voltea la tarjeta para comprobarla.
          </p>
        </div>

        {/* Contrôleur de vitesse audio */}
        <div className="flex items-center gap-2 rounded-2xl border border-charbon/10 bg-white p-2 shadow-sm self-start sm:self-auto">
          <AudioButton
            texto={t ? (volteada ? t.dorso : t.frente) : 'Flashcard'}
            pronunciar={pronunciar}
            estaReproduciendo={estaReproduciendo}
            velocidad={velocidad}
            cambiarVelocidad={cambiarVelocidad}
            VELOCIDADES={VELOCIDADES}
            mostrarSelector
            label="Audio"
          />
        </div>
      </div>

      {/* Filtres par classe de mots */}
      <div className="mt-6 flex flex-wrap justify-center gap-2" role="group" aria-label="Elegir categoría">
        <button
          type="button"
          className={chip(cat === 'todas')}
          aria-pressed={cat === 'todas'}
          onClick={() => reiniciar('todas', mezcla)}
        >
          Todas
        </button>
        {CLASES.map((c) => (
          <button
            key={c.id}
            type="button"
            className={chip(cat === c.id)}
            aria-pressed={cat === c.id}
            onClick={() => reiniciar(c.id, mezcla)}
          >
            {nombreCorto(c.id)}
          </button>
        ))}
      </div>

      {/* Onglets d'état de révision : Toutes / Por repasar / Dominadas */}
      <div className="mt-4 flex justify-center gap-2">
        <button
          type="button"
          onClick={() => {
            setFiltroEstado('todas')
            setI(0)
            setVolteada(false)
          }}
          className={`rounded-xl px-3 py-1.5 text-xs font-bold transition-all ${
            filtroEstado === 'todas'
              ? 'bg-charbon text-white shadow-sm'
              : 'bg-white text-charbon/70 hover:bg-crema border border-charbon/10'
          }`}
        >
          Todas las tarjetas ({baseCategoria.length})
        </button>
        <button
          type="button"
          onClick={() => {
            setFiltroEstado('pendientes')
            setI(0)
            setVolteada(false)
          }}
          className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition-all ${
            filtroEstado === 'pendientes'
              ? 'bg-terracotta text-white shadow-sm'
              : 'bg-white text-charbon/70 hover:bg-crema border border-charbon/10'
          }`}
        >
          <HelpCircle size={13} />
          <span>Por repasar ({baseCategoria.filter((k) => !dominadas.has(k.id)).length})</span>
        </button>
        <button
          type="button"
          onClick={() => {
            setFiltroEstado('dominadas')
            setI(0)
            setVolteada(false)
          }}
          className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition-all ${
            filtroEstado === 'dominadas'
              ? 'bg-oliva text-white shadow-sm'
              : 'bg-white text-charbon/70 hover:bg-crema border border-charbon/10'
          }`}
        >
          <CheckCircle2 size={13} />
          <span>Dominadas ({baseCategoria.filter((k) => dominadas.has(k.id)).length})</span>
        </button>
      </div>

      {/* CARTE ROTATIVE ILLUSTRÉE */}
      {t ? (
        <div className="mt-6 flip">
          <div className={`flip-inner h-96 ${volteada ? 'volteada' : ''}`}>
            {/* ANVERSO (RECTO) */}
            <div
              role="button"
              onClick={() => setVolteada(true)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  setVolteada(true)
                }
              }}
              aria-hidden={volteada}
              tabIndex={volteada ? -1 : 0}
              className="flip-face flex cursor-pointer flex-col justify-between overflow-hidden rounded-3xl border border-charbon/10 bg-white p-6 text-center shadow-editorial transition-all hover:border-rojo/30 sm:p-8"
            >
              <div className="flex items-center justify-between w-full">
                <span className="rounded-full bg-crema px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-terracotta ring-1 ring-charbon/10">
                  {t.pista}
                </span>

                <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                  {esDominada && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-oliva/10 px-2 py-0.5 text-xs font-bold text-oliva">
                      <CheckCircle2 size={12} /> Dominada
                    </span>
                  )}
                  <AudioButton
                    texto={t.frente}
                    pronunciar={pronunciar}
                    estaReproduciendo={estaReproduciendo}
                  />
                </div>
              </div>

              {/* Contenu central illustré */}
              <div className="my-auto py-2 flex flex-col items-center">
                {Ilustracion && (
                  <div className="mb-3 h-28 w-28 sm:h-32 sm:w-32 flex items-center justify-center rounded-2xl border border-charbon/15 bg-crema/75 p-1.5 shadow-sm">
                    <Ilustracion className="h-full w-full rounded-xl object-contain" />
                  </div>
                )}
                <span className="font-display text-3xl font-extrabold text-charbon sm:text-4xl max-w-md">
                  {t.frente}
                </span>
              </div>

              <div className="flex items-center justify-center gap-2 text-xs font-bold text-rojo">
                <RotateCw size={14} aria-hidden="true" />
                <span>Toca o pulsa espacio para voltear</span>
              </div>
            </div>

            {/* DORSO (VERSO) AVEC SYSTÈME AUTO-ÉVALUATION */}
            <div
              aria-hidden={!volteada}
              tabIndex={volteada ? 0 : -1}
              className="flip-face flip-back flex flex-col justify-between overflow-hidden rounded-3xl bg-charbon p-6 text-center text-white shadow-elevada ring-1 ring-white/10 sm:p-8"
            >
              <div className="flex items-center justify-between w-full">
                <span className="text-xs font-bold uppercase tracking-wider text-amarillo">
                  Respuesta y explicación
                </span>
                <AudioButton
                  texto={t.dorso}
                  pronunciar={pronunciar}
                  estaReproduciendo={estaReproduciendo}
                  variant="chip"
                  label="Escuchar"
                />
              </div>

              <div className="my-auto py-3">
                <p className="font-display text-xl font-bold leading-relaxed text-crema sm:text-2xl max-w-lg mx-auto">
                  {t.dorso}
                </p>

                {t.ejemplos && t.ejemplos.length > 0 && (
                  <div className="mt-4 flex flex-wrap justify-center gap-2">
                    {t.ejemplos.map((e) => (
                      <span
                        key={e}
                        onClick={(ev) => {
                          ev.stopPropagation()
                          pronunciar(e)
                        }}
                        role="button"
                        tabIndex={0}
                        title={`Escuchar ${e}`}
                        className="cursor-pointer rounded-lg bg-amarillo px-3 py-1 font-display text-xs font-bold text-charbon shadow-sm hover:scale-105 transition-transform"
                      >
                        {e}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Boutons d'auto-évaluation « Je connais / Je ne connais pas » */}
              <div className="border-t border-white/10 pt-4">
                <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-wider text-crema/60">
                  ¿Te la sabías?
                </p>
                <div className="flex items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => marcarPorRepasar(t.id)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold text-crema hover:bg-rojo hover:text-white transition-all active:scale-95"
                  >
                    <XCircle size={14} />
                    <span>Aún no lo sé</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => marcarDominada(t.id)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-amarillo px-4 py-2 text-xs font-bold text-charbon hover:bg-[#E8B835] transition-all shadow-dorada active:scale-95"
                  >
                    <CheckCircle2 size={14} />
                    <span>¡Me la sé!</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-8 rounded-3xl border border-charbon/10 bg-white p-12 text-center shadow-editorial">
          <p className="font-display text-2xl font-bold text-charbon">
            No hay tarjetas en esta sección.
          </p>
          <button
            type="button"
            onClick={() => setFiltroEstado('todas')}
            className="mt-4 rounded-xl bg-rojo px-6 py-2.5 text-sm font-bold text-white shadow-calida"
          >
            Ver todas las tarjetas
          </button>
        </div>
      )}

      {/* Indicateur de cartes vues (Requis pour compatibilité exacte avec les tests vitest) */}
      <p className="mt-6 text-center text-sm font-semibold text-charbon/75" role="status">
        Tarjeta {mazo.length > 0 ? i + 1 : 0} de {mazo.length} · Vistas: {[...vistas].filter((id) => baseCategoria.some((b) => b.id === id)).length} de {baseCategoria.length}
      </p>

      {/* Barre de navigation des cartes */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-charbon/10 pt-5">
        <button
          type="button"
          onClick={() => ir(-1)}
          disabled={i === 0 || mazo.length === 0}
          className="inline-flex items-center gap-1.5 rounded-xl bg-charbon px-5 py-3 text-sm font-bold text-white shadow-sm transition-all hover:bg-rojo disabled:opacity-30 disabled:hover:bg-charbon"
        >
          <ChevronLeft size={18} aria-hidden="true" />
          <span>Anterior</span>
        </button>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => reiniciar(cat, mezcla + 1)}
            className="inline-flex items-center gap-2 rounded-xl bg-amarillo px-4 py-3 text-sm font-bold text-charbon shadow-dorada transition-all hover:bg-[#E8B835] active:scale-95"
          >
            <Shuffle size={16} aria-hidden="true" />
            <span>Mezclar</span>
          </button>
          {mezcla > 0 && (
            <button
              type="button"
              onClick={() => reiniciar(cat, 0)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-charbon/15 bg-white px-4 py-3 text-sm font-bold text-charbon shadow-sm hover:bg-crema"
            >
              <ListOrdered size={16} aria-hidden="true" />
              <span>Orden original</span>
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={() => ir(1)}
          disabled={i >= mazo.length - 1 || mazo.length === 0}
          className="inline-flex items-center gap-1.5 rounded-xl bg-charbon px-5 py-3 text-sm font-bold text-white shadow-sm transition-all hover:bg-rojo disabled:opacity-30 disabled:hover:bg-charbon"
        >
          <span>Siguiente</span>
          <ChevronRight size={18} aria-hidden="true" />
        </button>
      </div>

      <p className="mt-4 text-center text-xs text-charbon/50">
        Atajos : flechas ← → para navegar, Espacio o Intro para voltear la tarjeta.
      </p>
    </div>
  )
}
