import { useMemo, useState, useEffect } from 'react'
import {
  Briefcase,
  Search,
  X,
  Heart,
  CheckCircle2,
  Volume2,
  Layers,
  List,
  HelpCircle,
  Sparkles,
} from 'lucide-react'
import {
  DOMINIOS_VOCABULARIO,
  VOCABULARIO_COMPLETO,
  NIVELES_VOCABULARIO,
} from '../data/vocabulario/index.js'
import { normalizar } from '../utils/texto.js'
import { getIcono } from '../utils/iconos.js'
import { useAudio } from '../hooks/useAudio.js'
import { useProgreso } from '../hooks/useProgreso.js'
import AudioButton from '../components/AudioButton.jsx'
import VocabularioFlashcards from '../components/vocabulario/VocabularioFlashcards.jsx'
import VocabularioQuiz from '../components/vocabulario/VocabularioQuiz.jsx'
import VocabularioMemoria from '../components/vocabulario/VocabularioMemoria.jsx'

export default function Vocabulario() {
  const [dominioActivo, setDominioActivo] = useState('todos')
  const [categoriaActiva, setCategoriaActiva] = useState('todas')
  const [nivelActivo, setNivelActivo] = useState('todos')
  const [soloFavoritos, setSoloFavoritos] = useState(false)
  const [estadoFiltro, setEstadoFiltro] = useState('todas') // 'todas' | 'aprendidas' | 'repasar'
  const [busqueda, setBusqueda] = useState('')
  const [modo, setModo] = useState('lista') // 'lista' | 'flashcards' | 'quiz'

  const { pronunciar, detener, estaReproduciendo, velocidad, cambiarVelocidad, VELOCIDADES } = useAudio()
  const {
    esFavorito,
    alternarFavorito,
    palabrasAprendidas,
    esPalabraAprendida,
    alternarPalabraAprendida,
    favoris,
    registrarActividad,
  } = useProgreso()

  useEffect(() => {
    registrarActividad({
      ruta: '/vocabulario',
      titulo: 'Vocabulario especializado',
      subtitulo: 'Turismo, Tecnología y Data aplicada',
    })
  }, [registrarActividad])

  const categoriasDisponibles = useMemo(() => {
    if (dominioActivo === 'todos') {
      return Array.from(new Set(DOMINIOS_VOCABULARIO.flatMap((d) => d.categorias)))
    }
    const dom = DOMINIOS_VOCABULARIO.find((d) => d.id === dominioActivo)
    return dom ? dom.categorias : []
  }, [dominioActivo])

  const seleccionarDominio = (id) => {
    setDominioActivo(id)
    setCategoriaActiva('todas')
  }

  const palabrasFiltradas = useMemo(() => {
    const q = normalizar(busqueda.trim())
    return VOCABULARIO_COMPLETO.filter((p) => {
      if (dominioActivo !== 'todos' && p.dominio !== dominioActivo) return false
      if (categoriaActiva !== 'todas' && p.categoria !== categoriaActiva) return false
      if (nivelActivo !== 'todos' && p.nivel !== nivelActivo) return false
      if (soloFavoritos && !esFavorito('palabras', p.id)) return false
      if (estadoFiltro === 'aprendidas' && !esPalabraAprendida(p.id)) return false
      if (estadoFiltro === 'repasar' && esPalabraAprendida(p.id)) return false
      if (q) {
        const texto = normalizar(`${p.es} ${p.fr} ${p.categoria} ${p.ejemplo} ${(p.tags || []).join(' ')}`)
        if (!texto.includes(q)) return false
      }
      return true
    })
  }, [dominioActivo, categoriaActiva, nivelActivo, soloFavoritos, estadoFiltro, busqueda, favoris, palabrasAprendidas])

  const totalAprendidasEnCatalogo = VOCABULARIO_COMPLETO.filter((p) => esPalabraAprendida(p.id)).length
  const totalFavoritasEnCatalogo = VOCABULARIO_COMPLETO.filter((p) => esFavorito('palabras', p.id)).length

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      {/* En-tête éditorial */}
      <div className="flex flex-col gap-6 border-b border-charbon/10 pb-8 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-crema px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-terracotta ring-1 ring-charbon/10">
            <Briefcase size={14} aria-hidden="true" />
            <span>Biblioteca de vocabulario</span>
          </div>
          <h1 className="mt-3 font-display text-4xl font-extrabold text-charbon sm:text-5xl">
            Vocabulario español
          </h1>
          <p className="mt-3 max-w-2xl text-base text-charbon/75 sm:text-lg">
            Vocabulario general en 18 temas cotidianos y tres espacios profesionales (Turismo, Tecnología y Data) con pronunciación, ejemplos, flashcards, memorización y quiz.
          </p>
        </div>

        {/* Synthèse progression & vitesse audio */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="rounded-2xl border border-charbon/10 bg-white px-4 py-2.5 text-xs shadow-sm">
            <span className="block font-bold text-charbon/60 uppercase tracking-wider">Aprendidas</span>
            <span className="font-display text-lg font-extrabold text-oliva">
              {totalAprendidasEnCatalogo} / {VOCABULARIO_COMPLETO.length}
            </span>
          </div>
          <div className="rounded-2xl border border-charbon/10 bg-white px-4 py-2.5 text-xs shadow-sm">
            <span className="block font-bold text-charbon/60 uppercase tracking-wider">Favoritas</span>
            <span className="font-display text-lg font-extrabold text-rojo">
              {totalFavoritasEnCatalogo}
            </span>
          </div>
          <div className="rounded-2xl border border-charbon/10 bg-white p-2 shadow-sm">
            <AudioButton
              texto="Vocabulario especializado de español"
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
      </div>

      {/* Cartes des espaces de vocabulaire */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <button
          type="button"
          onClick={() => seleccionarDominio('todos')}
          className={`rounded-2xl border p-4 text-left transition-all ${dominioActivo === 'todos'
            ? 'border-rojo bg-rojo text-white shadow-calida'
            : 'border-charbon/10 bg-white text-charbon hover:border-terracotta'
            }`}
        >
          <p className="text-xs font-bold uppercase tracking-wider opacity-75">Catálogo completo</p>
          <p className="mt-1 font-display text-lg font-extrabold">Todos los espacios</p>
          <p className="mt-1 text-xs opacity-80">{VOCABULARIO_COMPLETO.length} términos disponibles</p>
        </button>

        {DOMINIOS_VOCABULARIO.map((d) => {
          const Icono = getIcono(d.icono)
          const activo = dominioActivo === d.id
          return (
            <button
              key={d.id}
              type="button"
              onClick={() => seleccionarDominio(d.id)}
              className={`overflow-hidden rounded-2xl border text-left transition-all flex flex-col justify-between ${activo
                ? 'border-rojo bg-charbon text-white shadow-editorial'
                : 'border-charbon/10 bg-white text-charbon hover:border-terracotta'
                }`}
            >
              {d.imagen && (
                <div className="aspect-[16/10] w-full flex items-center justify-center border-b border-charbon/15 bg-crema/75 p-2">
                  <img
                    src={d.imagen}
                    alt={d.titulo}
                    className="h-full w-full rounded-lg object-contain"
                    loading="lazy"
                  />
                </div>
              )}
              <div className="p-4">
                <div className="flex items-center justify-between">
                  <span className={`grid h-8 w-8 place-items-center rounded-xl ${activo ? 'bg-amarillo text-charbon' : 'bg-crema text-rojo'}`}>
                    <Icono size={16} aria-hidden="true" />
                  </span>
                  <span className="text-xs font-bold opacity-75">{d.palabras.length} términos</span>
                </div>
                <p className="mt-2.5 font-display text-base font-extrabold leading-snug">{d.titulo}</p>
                <p className="mt-1 text-xs opacity-75 line-clamp-2">{d.subtitulo}</p>
              </div>
            </button>
          )
        })}
      </div>

      {/* Barre de recherche, filtres et sélecteur de mode */}
      <div className="mt-8 rounded-3xl border border-charbon/10 bg-white p-5 shadow-sm">
        <div className="grid gap-4 lg:grid-cols-12 lg:items-center">
          {/* Recherche */}
          <div className="relative lg:col-span-5">
            <label htmlFor="buscar-vocabulario" className="sr-only">
              Buscar palabra en español o francés
            </label>
            <Search size={17} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-charbon/40" aria-hidden="true" />
            <input
              id="buscar-vocabulario"
              type="search"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              placeholder="Buscar en español, francés o etiqueta…"
              className="w-full rounded-xl border border-charbon/15 bg-crema/30 py-2.5 pl-10 pr-9 text-sm text-charbon focus:border-rojo focus:bg-white focus:outline-none"
            />
            {busqueda && (
              <button
                type="button"
                onClick={() => setBusqueda('')}
                aria-label="Borrar búsqueda"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-charbon/50 hover:text-charbon"
              >
                <X size={15} />
              </button>
            )}
          </div>

          {/* Filtre catégorie */}
          <div className="lg:col-span-3">
            <label htmlFor="filtro-categoria" className="sr-only">Categoría</label>
            <select
              id="filtro-categoria"
              value={categoriaActiva}
              onChange={(e) => setCategoriaActiva(e.target.value)}
              className="w-full rounded-xl border border-charbon/15 bg-white px-3 py-2.5 text-sm font-semibold text-charbon focus:border-rojo focus:outline-none"
            >
              <option value="todas">Todas las categorías</option>
              {categoriasDisponibles.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {/* Filtre niveau */}
          <div className="lg:col-span-2">
            <label htmlFor="filtro-nivel" className="sr-only">Nivel CECRL</label>
            <select
              id="filtro-nivel"
              value={nivelActivo}
              onChange={(e) => setNivelActivo(e.target.value)}
              className="w-full rounded-xl border border-charbon/15 bg-white px-3 py-2.5 text-sm font-semibold text-charbon focus:border-rojo focus:outline-none"
            >
              <option value="todos">Todos los niveles</option>
              {NIVELES_VOCABULARIO.map((n) => (
                <option key={n} value={n}>Nivel {n}</option>
              ))}
            </select>
          </div>

          {/* Favoris */}
          <div className="lg:col-span-2">
            <button
              type="button"
              aria-pressed={soloFavoritos}
              onClick={() => setSoloFavoritos((v) => !v)}
              className={`flex w-full items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-sm font-bold transition-all ${soloFavoritos
                ? 'border-rojo bg-rojo text-white'
                : 'border-charbon/15 bg-crema/40 text-charbon hover:border-rojo'
                }`}
            >
              <Heart size={15} className={soloFavoritos ? 'fill-current' : ''} />
              <span>Favoritas</span>
            </button>
          </div>
        </div>

        {/* Filtres d'état + Modes d'apprentissage */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-charbon/10 pt-4">
          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: 'todas', label: 'Todas' },
              { id: 'repasar', label: 'Por repasar' },
              { id: 'aprendidas', label: 'Aprendidas' },
            ].map((est) => (
              <button
                key={est.id}
                type="button"
                onClick={() => setEstadoFiltro(est.id)}
                className={`rounded-lg px-3 py-1 text-xs font-bold transition-all ${estadoFiltro === est.id
                  ? 'bg-charbon text-white'
                  : 'bg-crema/60 text-charbon/75 hover:bg-crema'
                  }`}
              >
                {est.label}
              </button>
            ))}
            <span className="ml-2 text-xs font-bold text-charbon/60" role="status">
              {palabrasFiltradas.length} {palabrasFiltradas.length === 1 ? 'término' : 'términos'}
            </span>
          </div>

          <div className="flex items-center gap-1.5 rounded-xl bg-crema/60 p-1">
            <button
              type="button"
              onClick={() => setModo('lista')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${modo === 'lista' ? 'bg-white text-rojo shadow-sm' : 'text-charbon/70 hover:text-charbon'
                }`}
            >
              <List size={14} aria-hidden="true" />
              <span>Lista</span>
            </button>
            <button
              type="button"
              onClick={() => setModo('flashcards')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${modo === 'flashcards' ? 'bg-white text-rojo shadow-sm' : 'text-charbon/70 hover:text-charbon'
                }`}
            >
              <Layers size={14} aria-hidden="true" />
              <span>Flashcards</span>
            </button>
            <button
              type="button"
              onClick={() => setModo('memoria')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${modo === 'memoria' ? 'bg-white text-rojo shadow-sm' : 'text-charbon/70 hover:text-charbon'
                }`}
            >
              <Sparkles size={14} aria-hidden="true" />
              <span>Memorización</span>
            </button>
            <button
              type="button"
              onClick={() => setModo('quiz')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${modo === 'quiz' ? 'bg-white text-rojo shadow-sm' : 'text-charbon/70 hover:text-charbon'
                }`}
            >
              <HelpCircle size={14} aria-hidden="true" />
              <span>Quiz</span>
            </button>
          </div>
        </div>
      </div>

      {/* Contenu selon le mode actif */}
      <div className="mt-8">
        {modo === 'flashcards' ? (
          <VocabularioFlashcards
            palabras={palabrasFiltradas}
            pronunciar={pronunciar}
            estaReproduciendo={estaReproduciendo}
            esPalabraAprendida={esPalabraAprendida}
            alternarPalabraAprendida={alternarPalabraAprendida}
            esFavorito={esFavorito}
            alternarFavorito={alternarFavorito}
          />
        ) : modo === 'memoria' ? (
          <VocabularioMemoria palabras={palabrasFiltradas} pronunciar={pronunciar} />
        ) : modo === 'quiz' ? (
          <VocabularioQuiz palabras={palabrasFiltradas} />
        ) : palabrasFiltradas.length === 0 ? (
          <div className="rounded-3xl border border-charbon/10 bg-white p-10 text-center shadow-sm">
            <p className="font-display text-2xl font-bold text-charbon">
              No se encontraron palabras con estos filtros.
            </p>
            <button
              type="button"
              onClick={() => {
                setDominioActivo('todos')
                setCategoriaActiva('todas')
                setNivelActivo('todos')
                setSoloFavoritos(false)
                setEstadoFiltro('todas')
                setBusqueda('')
              }}
              className="mt-4 rounded-xl bg-rojo px-5 py-2.5 text-sm font-bold text-white shadow-calida"
            >
              Restablecer filtros
            </button>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2">
            {palabrasFiltradas.map((p) => {
              const fav = esFavorito('palabras', p.id)
              const apr = esPalabraAprendida(p.id)
              return (
                <article
                  key={p.id}
                  className="flex flex-col justify-between rounded-2xl border border-charbon/10 bg-white p-5 shadow-sm transition-all hover:border-terracotta/40 hover:shadow-editorial"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="rounded-full bg-crema px-2.5 py-0.5 text-[11px] font-bold text-terracotta">
                          {p.categoria}
                        </span>
                        <span className="rounded-full bg-charbon/5 px-2 py-0.5 text-[11px] font-bold text-charbon">
                          {p.nivel}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => alternarFavorito('palabras', p.id)}
                          aria-label={fav ? `Quitar ${p.es} de favoritos` : `Guardar ${p.es} en favoritos`}
                          className={`grid h-8 w-8 place-items-center rounded-lg transition-colors ${fav ? 'bg-rojo/10 text-rojo' : 'bg-crema/60 text-charbon/50 hover:text-rojo'
                            }`}
                        >
                          <Heart size={15} className={fav ? 'fill-current' : ''} />
                        </button>
                        <AudioButton
                          texto={p.es}
                          pronunciar={pronunciar}
                          detener={detener}
                          estaReproduciendo={estaReproduciendo}
                        />
                      </div>
                    </div>

                    <h2 className="mt-3 font-display text-2xl font-extrabold text-charbon">
                      {p.es}
                    </h2>
                    <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                      <span className="font-bold text-rojo">FR : {p.fr}</span>
                      {p.pronunciacion && (
                        <span className="text-xs text-charbon/55">{p.pronunciacion}</span>
                      )}
                    </div>

                    <div className="mt-3 rounded-xl bg-niebla p-3 text-xs leading-relaxed text-charbon/85">
                      <div className="flex items-start justify-between gap-2">
                        <p className="font-medium text-charbon">«{p.ejemplo}»</p>
                        <button
                          type="button"
                          onClick={() => pronunciar(p.ejemplo)}
                          aria-label={`Escuchar ejemplo de ${p.es}`}
                          className="grid h-6 w-6 shrink-0 place-items-center rounded-md text-charbon/50 hover:bg-white hover:text-rojo"
                        >
                          <Volume2 size={13} />
                        </button>
                      </div>
                      <p className="mt-1 italic text-charbon/65">{p.ejemploFr}</p>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-charbon/10 pt-3">
                    <div className="flex flex-wrap gap-1">
                      {(p.tags || []).map((tag) => (
                        <span key={tag} className="rounded-md bg-crema/70 px-2 py-0.5 text-[10px] font-semibold text-charbon/70">
                          #{tag}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => alternarPalabraAprendida(p.id)}
                      className={`inline-flex shrink-0 items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-bold transition-all ${apr
                        ? 'bg-oliva text-white'
                        : 'bg-crema text-charbon/75 hover:bg-oliva/15 hover:text-oliva'
                        }`}
                    >
                      <CheckCircle2 size={13} aria-hidden="true" />
                      <span>{apr ? 'Aprendida' : 'Marcar aprendida'}</span>
                    </button>
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
