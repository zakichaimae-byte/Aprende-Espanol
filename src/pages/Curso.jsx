import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  BookOpen,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Search,
  X,
  Filter,
  RotateCcw,
} from 'lucide-react'
import { NOTA_ARTICULOS } from '../data/clases.js'
import {
  CATEGORIAS_GRAMATICA,
  CURSOS_GRAMATICA_COMPLETO,
  NIVELES_GRAMATICA,
  getCategoriaGramatica,
  getCursosPorCategoria,
  cursoCoincideNivel,
} from '../data/gramatica/index.js'
import { normalizar } from '../utils/texto.js'
import { getIcono } from '../utils/iconos.js'
import { getIlustracion } from '../components/illustrations/GrammarIllustrations.jsx'
import { useProgreso } from '../hooks/useProgreso.js'

const ESTADOS = [
  { id: 'todos', label: 'Todos' },
  { id: 'no-comenzados', label: 'No comenzados' },
  { id: 'en-progreso', label: 'En progreso' },
  { id: 'completados', label: 'Completados' },
]

export default function Curso() {
  const { catId } = useParams()
  const navigate = useNavigate()
  const { estado } = useProgreso()

  const [categoriaFiltro, setCategoriaFiltro] = useState(catId || 'todas')
  const [nivelFiltro, setNivelFiltro] = useState('todos')
  const [estadoFiltro, setEstadoFiltro] = useState('todos')
  const [busqueda, setBusqueda] = useState('')

  const categoriaActiva = catId
    ? getCategoriaGramatica(catId)
    : categoriaFiltro !== 'todas'
    ? getCategoriaGramatica(categoriaFiltro)
    : null

  const getEstadoCurso = (cursoId) => {
    const e = estado(cursoId)
    if (e.terminada) return 'completados'
    if (e.mejor !== null) return 'en-progreso'
    return 'no-comenzados'
  }

  const hayFiltrosActivos =
    Boolean(catId) ||
    categoriaFiltro !== 'todas' ||
    nivelFiltro !== 'todos' ||
    estadoFiltro !== 'todos' ||
    busqueda.trim() !== ''

  const cursosFiltrados = useMemo(() => {
    const q = normalizar(busqueda.trim())
    const catObjetivo = catId || categoriaFiltro
    return CURSOS_GRAMATICA_COMPLETO.filter((c) => {
      if (catObjetivo !== 'todas' && c.categoria !== catObjetivo) return false
      if (!cursoCoincideNivel(c, nivelFiltro)) return false
      if (estadoFiltro !== 'todos' && getEstadoCurso(c.id) !== estadoFiltro) return false
      if (q) {
        const texto = normalizar(`${c.titulo} ${c.descripcion}`)
        if (!texto.includes(q)) return false
      }
      return true
    })
  }, [catId, categoriaFiltro, nivelFiltro, estadoFiltro, busqueda, estado])

  const totalCursos = CURSOS_GRAMATICA_COMPLETO.length
  const totalCompletados = CURSOS_GRAMATICA_COMPLETO.filter((c) => estado(c.id).terminada).length
  const porcentajeGlobal = Math.round((totalCompletados / totalCursos) * 100)

  const limpiarFiltros = () => {
    setCategoriaFiltro('todas')
    setNivelFiltro('todos')
    setEstadoFiltro('todos')
    setBusqueda('')
    if (catId) navigate('/gramatica')
  }

  const seleccionarCategoria = (id) => {
    setCategoriaFiltro(id)
    if (catId) navigate(`/gramatica/categoria/${id}`)
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      {/* En-tête éditorial */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 border-b border-charbon/10 pb-8">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-crema px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-terracotta ring-1 ring-charbon/10">
            <BookOpen size={14} aria-hidden="true" />
            <span>Itinerario gramatical · A1 a C1</span>
          </div>
          <h1 className="mt-3 font-display text-4xl font-extrabold text-charbon sm:text-5xl">
            Gramática Española
          </h1>
          <p className="mt-3 max-w-2xl text-base text-charbon/75 sm:text-lg">
            Descubre la gramática española paso a paso, desde los fundamentos hasta las estructuras más avanzadas.
          </p>
        </div>

        {/* Progrès réel global */}
        <div className="rounded-2xl border border-charbon/10 bg-white p-4 shadow-sm min-w-[250px]">
          <div className="flex items-center justify-between text-xs font-bold">
            <span className="text-charbon/70 uppercase tracking-wider">Tu avance</span>
            <span className="text-rojo font-display text-sm">
              {totalCompletados} / {totalCursos} ({porcentajeGlobal}%)
            </span>
          </div>
          <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-crema">
            <div
              className="h-full rounded-full bg-gradient-to-r from-amarillo to-rojo transition-all duration-500"
              style={{ width: `${porcentajeGlobal}%` }}
              role="progressbar"
              aria-valuenow={porcentajeGlobal}
              aria-valuemin="0"
              aria-valuemax="100"
            />
          </div>
          <p className="mt-2 text-xs text-charbon/60">
            10 categorías · {totalCursos} lecciones disponibles
          </p>
        </div>
      </div>

      {/* Barre de filtres pédagogiques combinables */}
      <section aria-label="Filtros de gramática" className="mt-8 rounded-3xl border border-charbon/10 bg-white p-5 shadow-sm">
        <div className="grid gap-4 lg:grid-cols-12 lg:items-center">
          {/* Recherche par titre */}
          <div className="relative lg:col-span-4">
            <label htmlFor="buscar-gramatica" className="sr-only">Buscar un curso por título</label>
            <Search size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-charbon/40" aria-hidden="true" />
            <input
              id="buscar-gramatica"
              type="search"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              placeholder="Buscar un curso por título…"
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

          {/* Filtre par catégorie */}
          <div className="lg:col-span-4">
            <label htmlFor="filtro-cat-gramatica" className="sr-only">Categoría</label>
            <select
              id="filtro-cat-gramatica"
              value={catId || categoriaFiltro}
              onChange={(e) => {
                const val = e.target.value
                setCategoriaFiltro(val)
                if (catId) {
                  navigate(val === 'todas' ? '/gramatica' : `/gramatica/categoria/${val}`)
                }
              }}
              className="w-full rounded-xl border border-charbon/15 bg-white px-3 py-2.5 text-sm font-semibold text-charbon focus:border-rojo focus:outline-none"
            >
              <option value="todas">Todas las categorías (10)</option>
              {CATEGORIAS_GRAMATICA.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.numero}. {cat.filtroLabel}
                </option>
              ))}
            </select>
          </div>

          {/* Filtre par niveau */}
          <div className="lg:col-span-2">
            <label htmlFor="filtro-nivel-gramatica" className="sr-only">Nivel CECRL</label>
            <select
              id="filtro-nivel-gramatica"
              value={nivelFiltro}
              onChange={(e) => setNivelFiltro(e.target.value)}
              className="w-full rounded-xl border border-charbon/15 bg-white px-3 py-2.5 text-sm font-semibold text-charbon focus:border-rojo focus:outline-none"
            >
              <option value="todos">Todos los niveles</option>
              {NIVELES_GRAMATICA.map((n) => (
                <option key={n} value={n}>Nivel {n}</option>
              ))}
            </select>
          </div>

          {/* Filtre par état */}
          <div className="lg:col-span-2">
            <label htmlFor="filtro-estado-gramatica" className="sr-only">Estado</label>
            <select
              id="filtro-estado-gramatica"
              value={estadoFiltro}
              onChange={(e) => setEstadoFiltro(e.target.value)}
              className="w-full rounded-xl border border-charbon/15 bg-white px-3 py-2.5 text-sm font-semibold text-charbon focus:border-rojo focus:outline-none"
            >
              {ESTADOS.map((e) => (
                <option key={e.id} value={e.id}>{e.label}</option>
              ))}
            </select>
          </div>
        </div>

        {hayFiltrosActivos && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-charbon/10 pt-3 text-xs">
            <span className="inline-flex items-center gap-1.5 font-bold text-charbon/70" role="status">
              <Filter size={13} className="text-terracotta" aria-hidden="true" />
              <span>
                {cursosFiltrados.length} {cursosFiltrados.length === 1 ? 'curso encontrado' : 'cursos encontrados'}
              </span>
            </span>
            <button
              type="button"
              onClick={limpiarFiltros}
              className="inline-flex items-center gap-1.5 font-bold text-rojo hover:underline"
            >
              <RotateCcw size={13} aria-hidden="true" />
              <span>Ver las 10 categorías</span>
            </button>
          </div>
        )}
      </section>

      {/* Vue principale : les 10 catégories sous forme de cartes (sans tout afficher en une seule liste) */}
      {!hayFiltrosActivos ? (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIAS_GRAMATICA.map((cat) => {
            const Icono = getIcono(cat.icono)
            const cursosCat = getCursosPorCategoria(cat.id)
            const completadosCat = cursosCat.filter((c) => estado(c.id).terminada).length
            const pctCat = cursosCat.length > 0 ? Math.round((completadosCat / cursosCat.length) * 100) : 0

            return (
              <article
                key={cat.id}
                className="group flex flex-col justify-between rounded-2xl border border-charbon/15 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-rojo/30 hover:shadow-editorial"
              >
                <div>
                  {cat.imagen && (
                    <div className="mb-4 aspect-[4/3] w-full flex items-center justify-center rounded-xl border border-charbon/15 bg-crema/75 p-2 shadow-suave">
                      <img
                        src={cat.imagen}
                        alt={cat.altImagen || cat.titulo}
                        className="h-full w-full rounded-lg object-contain"
                        loading="lazy"
                      />
                    </div>
                  )}
                  <div className="flex items-center justify-between gap-2">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-crema text-rojo transition-colors group-hover:bg-rojo group-hover:text-white">
                      <Icono size={19} aria-hidden="true" />
                    </span>
                    <div className="flex items-center gap-1.5">
                      <span className="rounded-full bg-rojo/10 px-2.5 py-0.5 text-[11px] font-bold text-rojo">
                        {cat.nivel}
                      </span>
                      <span className="rounded-full bg-charbon/5 px-2.5 py-0.5 font-display text-xs font-bold text-charbon">
                        #{cat.numero}
                      </span>
                    </div>
                  </div>

                  <h2 className="mt-4 font-display text-xl font-extrabold text-charbon group-hover:text-rojo">
                    {cat.titulo}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-charbon/75">
                    {cat.descripcion}
                  </p>
                </div>

                <div className="mt-6 border-t border-charbon/10 pt-4">
                  {/* Indicateur de progression réel si l'apprenant a commencé */}
                  <div className="flex items-center justify-between text-xs font-semibold text-charbon/70">
                    <span>{cursosCat.length} cursos disponibles</span>
                    {completadosCat > 0 && (
                      <span className="font-bold text-oliva">
                        {completadosCat}/{cursosCat.length} ({pctCat}%)
                      </span>
                    )}
                  </div>
                  {completadosCat > 0 && (
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-crema">
                      <div className="h-full rounded-full bg-oliva" style={{ width: `${pctCat}%` }} />
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => seleccionarCategoria(cat.id)}
                    className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-crema px-4 py-2.5 text-sm font-bold text-rojo transition-all hover:bg-rojo hover:text-white"
                  >
                    <span>Ver los cursos</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </button>
                </div>
              </article>
            )
          })}
        </div>
      ) : (
        /* Vue sous-cours filtrés ou d'une catégorie sélectionnée */
        <div className="mt-8">
          {categoriaActiva && (
            <div className="mb-8 rounded-3xl border border-charbon/10 bg-white p-6 shadow-sm sm:p-8">
              <button
                type="button"
                onClick={limpiarFiltros}
                className="group inline-flex items-center gap-1.5 text-xs font-bold text-charbon/70 hover:text-rojo"
              >
                <ArrowLeft size={14} aria-hidden="true" className="transition-transform group-hover:-translate-x-0.5" />
                <span>Todas las categorías</span>
              </button>

              <div className="mt-3 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-charbon px-3 py-0.5 font-display text-xs font-bold text-white">
                      Categoría {categoriaActiva.numero}
                    </span>
                    <span className="rounded-full bg-rojo/10 px-3 py-0.5 text-xs font-bold text-rojo">
                      Nivel {categoriaActiva.nivel}
                    </span>
                  </div>

                  <h2 className="mt-2 font-display text-2xl font-extrabold text-charbon sm:text-3xl">
                    {categoriaActiva.titulo}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-charbon/80 sm:text-base">
                    {categoriaActiva.introduccion}
                  </p>
                </div>

                {categoriaActiva.imagen && (
                  <div className="aspect-[4/3] w-full md:w-64 shrink-0 flex items-center justify-center rounded-2xl border border-charbon/15 bg-crema/75 p-2 shadow-suave">
                    <img
                      src={categoriaActiva.imagen}
                      alt={categoriaActiva.altImagen || categoriaActiva.titulo}
                      className="h-full w-full rounded-xl object-contain"
                    />
                  </div>
                )}
              </div>

              {categoriaActiva.id === 'clases-palabras' && (
                <div className="mt-4 rounded-2xl bg-crema/50 p-4 text-xs leading-relaxed text-charbon/80">
                  <strong className="text-terracotta">Nota gramatical:</strong> {NOTA_ARTICULOS}
                </div>
              )}
            </div>
          )}

          {cursosFiltrados.length === 0 ? (
            <div className="rounded-3xl border border-charbon/10 bg-white p-10 text-center shadow-sm">
              <p className="font-display text-2xl font-bold text-charbon">
                No hay cursos que coincidan con estos filtros.
              </p>
              <button
                type="button"
                onClick={limpiarFiltros}
                className="mt-4 rounded-xl bg-rojo px-5 py-2.5 text-sm font-bold text-white shadow-calida"
              >
                Restablecer filtros
              </button>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {cursosFiltrados.map((c, idx) => {
                const e = estado(c.id)
                const estId = getEstadoCurso(c.id)
                const catInfo = getCategoriaGramatica(c.categoria)
                const destino = c.esClaseExistente ? c.ruta : `/gramatica/leccion/${c.id}`

                if (c.esClaseExistente) {
                  const Icono = getIcono(c.icono)
                  const Ilustracion = getIlustracion(c.id)
                  return (
                    <Link
                      key={c.id}
                      to={destino}
                      className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-charbon/15 bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-rojo/30 hover:shadow-editorial"
                    >
                      <div className="relative aspect-square w-full flex items-center justify-center border-b border-charbon/15 bg-crema/75 p-2.5">
                        <Ilustracion className="h-full w-full rounded-lg object-contain" />
                        <span className="absolute right-3 top-3 rounded-full bg-white/95 px-2.5 py-0.5 font-display text-xs font-bold text-charbon shadow-sm">
                          {c.nivel}
                        </span>
                      </div>

                      <div className="flex flex-1 flex-col justify-between p-6">
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="grid h-10 w-10 place-items-center rounded-xl bg-crema text-rojo group-hover:bg-rojo group-hover:text-white">
                              <Icono size={20} aria-hidden="true" />
                            </span>
                            {estId === 'completados' ? (
                              <span className="inline-flex items-center gap-1 rounded-full bg-oliva/10 px-2.5 py-1 text-xs font-bold text-oliva">
                                <CheckCircle2 size={13} aria-hidden="true" />
                                <span>Completado</span>
                              </span>
                            ) : estId === 'en-progreso' ? (
                              <span className="rounded-full bg-amarillo/30 px-2.5 py-1 text-xs font-bold text-charbon">
                                En progreso
                              </span>
                            ) : (
                              <span className="rounded-full bg-charbon/5 px-2.5 py-1 text-xs font-bold text-charbon/60">
                                No comenzado
                              </span>
                            )}
                          </div>

                          <h3 className="mt-4 font-display text-xl font-bold text-charbon group-hover:text-rojo">
                            {c.titulo}
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-charbon/75">
                            {c.descripcion}
                          </p>
                        </div>

                        <div className="mt-5 flex items-center justify-between border-t border-charbon/10 pt-4 text-xs">
                          <span className="font-semibold text-charbon/70">
                            {e.mejor !== null ? `Quiz: ${e.mejor} / 3` : 'Lección completa'}
                          </span>
                          <span className="inline-flex items-center gap-1 font-bold text-rojo">
                            <span>Estudiar</span>
                            <ArrowRight size={13} />
                          </span>
                        </div>
                      </div>
                    </Link>
                  )
                }

                return (
                  <Link
                    key={c.id}
                    to={destino}
                    className="group flex flex-col justify-between rounded-2xl border border-charbon/15 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-rojo/30 hover:shadow-editorial"
                  >
                    <div>
                      {c.imagen && (
                        <div className="mb-4 aspect-[4/3] w-full flex items-center justify-center rounded-xl border border-charbon/15 bg-crema/75 p-2 shadow-suave">
                          <img
                            src={c.imagen}
                            alt={c.altImagen || c.titulo}
                            className="h-full w-full rounded-lg object-contain"
                            loading="lazy"
                          />
                        </div>
                      )}
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
                        <div className="flex items-center gap-1.5">
                          <span className="rounded-full bg-rojo/10 px-2.5 py-0.5 text-rojo">
                            {c.nivel}
                          </span>
                          {!categoriaActiva && catInfo && (
                            <span className="rounded-full bg-crema px-2.5 py-0.5 text-terracotta">
                              {catInfo.filtroLabel}
                            </span>
                          )}
                        </div>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] ${
                            estId === 'completados'
                              ? 'bg-oliva/15 text-oliva'
                              : estId === 'en-progreso'
                              ? 'bg-amarillo/30 text-charbon'
                              : 'bg-charbon/5 text-charbon/60'
                          }`}
                        >
                          {estId === 'completados'
                            ? 'Completado'
                            : estId === 'en-progreso'
                            ? 'En progreso'
                            : 'No comenzado'}
                        </span>
                      </div>

                      <h3 className="mt-3 font-display text-lg font-extrabold text-charbon group-hover:text-rojo">
                        {idx + 1}. {c.titulo}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-charbon/75">
                        {c.descripcion}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-charbon/10 pt-3 text-xs font-bold">
                      <span className="text-charbon/60">
                        {c.ejercicios?.length ?? 0} ejercicios
                      </span>
                      <span className="inline-flex items-center gap-1 text-rojo group-hover:translate-x-1 transition-transform">
                        <span>Abrir lección</span>
                        <ArrowRight size={13} aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                )
              })}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
