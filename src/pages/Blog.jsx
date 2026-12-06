import { useMemo, useState, useEffect } from 'react'
import { Newspaper, Search, X, Clock, Calendar, Heart, ArrowLeft } from 'lucide-react'
import { ARTICULOS_BLOG, CATEGORIAS_BLOG } from '../data/blog/articulos.js'
import { normalizar } from '../utils/texto.js'
import { useProgreso } from '../hooks/useProgreso.js'
import MarkdownSimple from '../components/MarkdownSimple.jsx'

export default function Blog() {
  const [categoria, setCategoria] = useState('todas')
  const [busqueda, setBusqueda] = useState('')
  const [soloFavoritos, setSoloFavoritos] = useState(false)
  const [articuloActivo, setArticuloActivo] = useState(null)

  const { esFavorito, alternarFavorito, favoris, registrarActividad } = useProgreso()

  useEffect(() => {
    registrarActividad({
      ruta: '/blog',
      titulo: articuloActivo ? articuloActivo.titulo : 'Blog educativo',
      subtitulo: 'Artículos estáticos de español',
    })
  }, [articuloActivo, registrarActividad])

  const lista = useMemo(() => {
    const q = normalizar(busqueda.trim())
    return ARTICULOS_BLOG.filter((a) => {
      if (categoria !== 'todas' && a.categoria !== categoria) return false
      if (soloFavoritos && !esFavorito('articulos', a.slug)) return false
      if (q) {
        const txt = normalizar(`${a.titulo} ${a.descripcion} ${a.categoria} ${(a.tags || []).join(' ')}`)
        if (!txt.includes(q)) return false
      }
      return true
    })
  }, [categoria, busqueda, soloFavoritos, favoris])

  if (articuloActivo) {
    const fav = esFavorito('articulos', articuloActivo.slug)
    const similares = ARTICULOS_BLOG.filter(
      (a) => a.slug !== articuloActivo.slug && a.categoria === articuloActivo.categoria
    ).slice(0, 2)

    return (
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <div className="flex items-center justify-between border-b border-charbon/10 pb-4">
          <button
            type="button"
            onClick={() => setArticuloActivo(null)}
            className="group inline-flex items-center gap-2 text-sm font-bold text-charbon/75 hover:text-rojo"
          >
            <ArrowLeft size={16} aria-hidden="true" className="transition-transform group-hover:-translate-x-1" />
            <span>Todos los artículos</span>
          </button>

          <button
            type="button"
            onClick={() => alternarFavorito('articulos', articuloActivo.slug)}
            aria-pressed={fav}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition-all ${
              fav ? 'bg-rojo text-white' : 'border border-charbon/15 bg-white text-charbon hover:border-rojo'
            }`}
          >
            <Heart size={13} className={fav ? 'fill-current' : ''} />
            <span>{fav ? 'En favoritos' : 'Guardar artículo'}</span>
          </button>
        </div>

        <article className="mt-8 overflow-hidden rounded-3xl border border-charbon/15 bg-white shadow-editorial">
          <div className="flex items-center justify-center border-b border-charbon/15 bg-crema/75 p-4">
            <img
              src={articuloActivo.imagen}
              alt={articuloActivo.titulo}
              className="max-h-96 w-full rounded-2xl object-contain"
            />
          </div>

          <div className="p-6 sm:p-10">
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
              <span className="rounded-full bg-rojo/10 px-3 py-1 text-rojo">{articuloActivo.categoria}</span>
              <span className="rounded-full bg-crema px-3 py-1 text-terracotta">Nivel {articuloActivo.nivel}</span>
              <span className="inline-flex items-center gap-1 text-charbon/60">
                <Calendar size={12} /> {articuloActivo.fecha}
              </span>
              <span className="inline-flex items-center gap-1 text-charbon/60">
                <Clock size={12} /> {articuloActivo.tiempoLectura}
              </span>
            </div>

            <h1 className="mt-4 font-display text-3xl font-extrabold text-charbon sm:text-4xl">
              {articuloActivo.titulo}
            </h1>
            <p className="mt-3 text-base font-medium text-charbon/75">
              {articuloActivo.descripcion}
            </p>

            <div className="mt-8 border-t border-charbon/10 pt-6">
              <MarkdownSimple contenido={articuloActivo.contenido} />
            </div>

            <div className="mt-8 flex flex-wrap gap-2 border-t border-charbon/10 pt-4">
              {(articuloActivo.tags || []).map((tag) => (
                <span key={tag} className="rounded-lg bg-crema px-2.5 py-1 text-xs font-semibold text-charbon/75">
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </article>

        {similares.length > 0 && (
          <div className="mt-10">
            <h2 className="font-display text-xl font-bold text-charbon">Artículos similares</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {similares.map((s) => (
                <button
                  key={s.slug}
                  type="button"
                  onClick={() => setArticuloActivo(s)}
                  className="rounded-2xl border border-charbon/10 bg-white p-4 text-left shadow-sm hover:border-rojo"
                >
                  <p className="text-xs font-bold text-terracotta">{s.categoria} · {s.tiempoLectura}</p>
                  <p className="mt-1 font-display text-base font-bold text-charbon">{s.titulo}</p>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="border-b border-charbon/10 pb-8">
        <div className="inline-flex items-center gap-2 rounded-full bg-crema px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-terracotta ring-1 ring-charbon/10">
          <Newspaper size={14} aria-hidden="true" />
          <span>Blog estático · Consejos y artículos</span>
        </div>
        <h1 className="mt-3 font-display text-4xl font-extrabold text-charbon sm:text-5xl">
          Blog de Aprende Español
        </h1>
        <p className="mt-3 max-w-2xl text-base text-charbon/75 sm:text-lg">
          Artículos sobre gramática, vocabulario, turismo, tecnología, datos, cultura y métodos de aprendizaje.
        </p>
      </div>

      {/* Búsqueda y filtros */}
      <div className="mt-8 space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <label htmlFor="buscar-blog" className="sr-only">Buscar artículo</label>
            <Search size={17} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-charbon/40" />
            <input
              id="buscar-blog"
              type="search"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              placeholder="Buscar artículos por título, tema o etiqueta…"
              className="w-full rounded-xl border border-charbon/15 bg-white py-2.5 pl-10 pr-9 text-sm text-charbon focus:border-rojo focus:outline-none"
            />
            {busqueda && (
              <button
                type="button"
                onClick={() => setBusqueda('')}
                aria-label="Borrar búsqueda"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-charbon/50"
              >
                <X size={15} />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setSoloFavoritos((v) => !v)}
            className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-4 py-2.5 text-sm font-bold ${
              soloFavoritos ? 'border-rojo bg-rojo text-white' : 'border-charbon/15 bg-white text-charbon'
            }`}
          >
            <Heart size={15} className={soloFavoritos ? 'fill-current' : ''} />
            <span>Favoritos</span>
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setCategoria('todas')}
            className={`rounded-xl px-3 py-1.5 text-xs font-bold ${
              categoria === 'todas' ? 'bg-charbon text-white' : 'bg-white border border-charbon/15 text-charbon'
            }`}
          >
            Todas
          </button>
          {CATEGORIAS_BLOG.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategoria(c)}
              className={`rounded-xl px-3 py-1.5 text-xs font-bold ${
                categoria === c ? 'bg-charbon text-white' : 'bg-white border border-charbon/15 text-charbon'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Grille des articles */}
      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {lista.map((a) => {
          const fav = esFavorito('articulos', a.slug)
          return (
            <article
              key={a.slug}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-charbon/10 bg-white shadow-sm transition-all hover:-translate-y-1 hover:border-rojo/40 hover:shadow-editorial"
            >
              <div>
                <div className="relative aspect-[4/3] w-full flex items-center justify-center border-b border-charbon/15 bg-crema/75 p-2.5">
                  <img
                    src={a.imagen}
                    alt={a.titulo}
                    className="h-full w-full rounded-xl object-contain"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-white/95 px-2.5 py-0.5 text-[11px] font-bold text-rojo shadow-sm">
                    {a.categoria}
                  </span>
                  <button
                    type="button"
                    onClick={() => alternarFavorito('articulos', a.slug)}
                    aria-label={fav ? `Quitar ${a.titulo} de favoritos` : `Guardar ${a.titulo} en favoritos`}
                    className={`absolute right-4 top-4 grid h-8 w-8 place-items-center rounded-full bg-white/95 shadow-sm ${
                      fav ? 'text-rojo' : 'text-charbon/60 hover:text-rojo'
                    }`}
                  >
                    <Heart size={14} className={fav ? 'fill-current' : ''} />
                  </button>
                </div>

                <div className="p-5">
                  <div className="flex items-center gap-3 text-[11px] font-bold text-charbon/55">
                    <span>{a.fecha}</span>
                    <span>·</span>
                    <span>{a.tiempoLectura}</span>
                    <span>·</span>
                    <span>{a.nivel}</span>
                  </div>
                  <h2 className="mt-2 font-display text-xl font-bold text-charbon group-hover:text-rojo">
                    {a.titulo}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-charbon/75 line-clamp-3">
                    {a.descripcion}
                  </p>
                </div>
              </div>

              <div className="border-t border-charbon/10 px-5 py-3">
                <button
                  type="button"
                  onClick={() => setArticuloActivo(a)}
                  className="text-xs font-bold text-rojo hover:underline"
                >
                  Leer artículo completo →
                </button>
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}
