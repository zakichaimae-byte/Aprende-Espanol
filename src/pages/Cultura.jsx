import { useState, useEffect, useMemo } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import {
  Globe,
  MapPin,
  Music,
  Utensils,
  Calendar,
  MessageCircle,
  Volume2,
  Sparkles,
  ArrowLeft,
  ArrowRight,
  Landmark,
  Search,
  CheckCircle2,
  XCircle,
  HelpCircle,
} from 'lucide-react'
import { PAISES_CULTURA, REGIONES_CULTURA, getPaisCultura } from '../data/cultura.js'
import { normalizar } from '../utils/texto.js'
import { useAudio } from '../hooks/useAudio.js'
import { useProgreso } from '../hooks/useProgreso.js'

// Visuel éditorial propre et respectueux lorsqu'aucune photographie n'existe encore pour un pays
function PortadaEditorialPais({ pais, altura = 'h-48' }) {
  return (
    <div
      className={`relative flex ${altura} w-full flex-col justify-between overflow-hidden bg-gradient-to-br ${pais.colorPortada || 'from-rojo to-terracotta'} p-5 text-white`}
    >
      <div className="flex items-center justify-between">
        <span className="rounded-full bg-white/20 px-3 py-1 text-[11px] font-bold backdrop-blur">
          {pais.region}
        </span>
        <span className="text-3xl leading-none" aria-hidden="true">
          {pais.bandera}
        </span>
      </div>
      <div>
        <p className="text-[11px] font-bold uppercase tracking-widest text-white/80">
          Capital · {pais.capital}
        </p>
        <p className="font-display text-2xl font-extrabold leading-tight">
          {pais.pais}
        </p>
      </div>
    </div>
  )
}

function DetallePais({ pais, alVolver }) {
  const { pronunciar } = useAudio()
  const { registrarActividad, registrarQuizCultura, culturaQuiz } = useProgreso()
  const [respuestasQuiz, setRespuestasQuiz] = useState({})

  useEffect(() => {
    setRespuestasQuiz({})
    registrarActividad({
      ruta: `/cultura/${pais.id}`,
      titulo: `Cultura: ${pais.pais}`,
      subtitulo: 'Cultura y países hispanohablantes',
    })
  }, [pais.id, pais.pais, registrarActividad])

  const responderQuiz = (qIdx, opIdx) => {
    if (respuestasQuiz[qIdx] !== undefined) return
    const siguiente = { ...respuestasQuiz, [qIdx]: opIdx }
    setRespuestasQuiz(siguiente)
    if (pais.quiz && Object.keys(siguiente).length === pais.quiz.length) {
      const aciertos = pais.quiz.filter((q, idx) => siguiente[idx] === q.correcta).length
      registrarQuizCultura(pais.id, aciertos, pais.quiz.length, pais.pais)
    }
  }

  const mejorQuiz = culturaQuiz?.[pais.id]

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={alVolver}
          className="group inline-flex items-center gap-2 text-sm font-bold text-charbon/75 transition-colors hover:text-rojo"
        >
          <ArrowLeft size={16} aria-hidden="true" className="transition-transform group-hover:-translate-x-1" />
          <span>Todos los países hispanohablantes ({PAISES_CULTURA.length})</span>
        </button>

        {mejorQuiz && (
          <span className="rounded-full bg-oliva/15 px-3 py-1 text-xs font-bold text-oliva">
            Quiz completado: {mejorQuiz.mejor} / {mejorQuiz.total}
          </span>
        )}
      </div>

      {/* Fiche détaillée complète */}
      <article className="mt-6 overflow-hidden rounded-3xl border border-charbon/10 bg-white shadow-editorial">
        <div className="grid lg:grid-cols-12">
          <div className="relative lg:col-span-5 bg-crema/75 p-3 flex items-center justify-center border-b lg:border-b-0 lg:border-r border-charbon/15">
            {pais.imagen ? (
              <div className="aspect-[16/10] w-full flex items-center justify-center rounded-2xl border border-charbon/15 bg-white/70 p-1.5">
                <img
                  src={pais.imagen}
                  alt={pais.alt}
                  className="h-full w-full rounded-xl object-contain"
                />
              </div>
            ) : (
              <PortadaEditorialPais pais={pais} altura="h-full min-h-[240px]" />
            )}
            <span className="absolute left-5 top-5 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-charbon shadow-sm backdrop-blur">
              {pais.bandera} {pais.region}
            </span>
          </div>

          <div className="p-6 sm:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider text-terracotta">
              <span>Capital: {pais.capital}</span>
              <span>·</span>
              <span>Idioma: {pais.idiomaOficial}</span>
            </div>
            <h1 className="mt-2 font-display text-3xl font-extrabold text-charbon sm:text-4xl">
              {pais.pais}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-charbon/80">
              {pais.resumen}
            </p>

            {/* Patrimonio histórico */}
            <div className="mt-5 rounded-2xl bg-crema/45 p-4 text-sm text-charbon/85">
              <p className="flex items-center gap-1.5 font-bold text-rojo">
                <Landmark size={15} aria-hidden="true" />
                <span>Patrimonio histórico</span>
              </p>
              <p className="mt-1">{pais.historia}</p>
            </div>

            {/* Destinos turísticos */}
            <div className="mt-5">
              <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-charbon/60">
                <MapPin size={13} className="text-rojo" aria-hidden="true" />
                <span>Destinos turísticos clave</span>
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {pais.destinos.map((d) => (
                  <span key={d} className="rounded-lg bg-niebla px-3 py-1 text-xs font-bold text-charbon">
                    {d}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Grille thématique avec photos culturelles réelles lorsque disponibles */}
        <div className="grid gap-6 border-t border-charbon/10 bg-crema/20 p-6 sm:grid-cols-2 sm:p-8 lg:grid-cols-3">
          <div className="overflow-hidden rounded-2xl border border-charbon/15 bg-white flex flex-col">
            {pais.imagenGastronomia && (
              <div className="aspect-[16/10] w-full flex items-center justify-center border-b border-charbon/10 bg-crema/75 p-2">
                <img
                  src={pais.imagenGastronomia}
                  alt={`Gastronomía típica de ${pais.pais}`}
                  className="h-full w-full rounded-xl object-contain"
                  loading="lazy"
                />
              </div>
            )}
            <div className="p-5">
              <h2 className="flex items-center gap-2 font-display text-lg font-bold text-charbon">
                <Utensils size={18} className="text-rojo" aria-hidden="true" />
                <span>Gastronomía</span>
              </h2>
              <ul className="mt-3 space-y-1.5 text-sm text-charbon/80">
                {pais.gastronomia.map((g) => <li key={g}>• {g}</li>)}
              </ul>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-charbon/15 bg-white flex flex-col">
            {pais.imagenTradiciones && (
              <div className="aspect-[16/10] w-full flex items-center justify-center border-b border-charbon/10 bg-crema/75 p-2">
                <img
                  src={pais.imagenTradiciones}
                  alt={`Tradiciones y festivales de ${pais.pais}`}
                  className="h-full w-full rounded-xl object-contain"
                  loading="lazy"
                />
              </div>
            )}
            <div className="p-5">
              <h2 className="flex items-center gap-2 font-display text-lg font-bold text-charbon">
                <Calendar size={18} className="text-terracotta" aria-hidden="true" />
                <span>Tradiciones y fiestas</span>
              </h2>
              <ul className="mt-3 space-y-1.5 text-sm text-charbon/80">
                {pais.tradiciones.map((t) => <li key={t}>• {t}</li>)}
                {pais.festivales.map((f) => <li key={f} className="font-semibold text-rojo">★ {f}</li>)}
              </ul>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-charbon/15 bg-white flex flex-col sm:col-span-2 lg:col-span-1">
            {pais.imagenMusica && (
              <div className="aspect-[16/10] w-full flex items-center justify-center border-b border-charbon/10 bg-crema/75 p-2">
                <img
                  src={pais.imagenMusica}
                  alt={`Música y danzas tradicionales de ${pais.pais}`}
                  className="h-full w-full rounded-xl object-contain"
                  loading="lazy"
                />
              </div>
            )}
            <div className="p-5">
              <h2 className="flex items-center gap-2 font-display text-lg font-bold text-charbon">
                <Music size={18} className="text-oliva" aria-hidden="true" />
                <span>Música y danzas</span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-charbon/80">{pais.musica}</p>
            </div>
          </div>
        </div>

        {/* Expresiones y regionalismos con audio */}
        <div className="grid gap-6 border-t border-charbon/10 p-6 sm:grid-cols-2 sm:p-8">
          <div>
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-charbon">
              <MessageCircle size={18} className="text-rojo" aria-hidden="true" />
              <span>Expresiones locales</span>
            </h2>
            <div className="mt-3 space-y-3">
              {pais.expresiones.map((ex) => (
                <div key={ex.es} className="flex items-start justify-between gap-3 rounded-xl border border-charbon/10 bg-niebla p-3.5">
                  <div>
                    <p className="font-display font-bold text-charbon">{ex.es}</p>
                    <p className="text-xs font-semibold text-rojo">FR : {ex.fr}</p>
                    <p className="mt-1 text-xs text-charbon/75">{ex.uso}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => pronunciar(ex.es)}
                    aria-label={`Escuchar ${ex.es}`}
                    className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-white text-charbon hover:text-rojo"
                  >
                    <Volume2 size={14} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-charbon">
              <Sparkles size={18} className="text-amarillo" aria-hidden="true" />
              <span>Regionalismos y léxico</span>
            </h2>
            <div className="mt-3 space-y-3">
              {pais.regionalismos.map((reg) => (
                <div key={reg.palabra} className="rounded-xl border border-charbon/10 bg-white p-3.5 shadow-sm">
                  <p className="font-display font-bold text-charbon">{reg.palabra}</p>
                  <p className="mt-0.5 text-xs text-charbon/75">Equivalente: {reg.equivalente}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quiz cultural interactivo */}
        {pais.quiz && pais.quiz.length > 0 && (
          <div className="border-t border-charbon/10 bg-crema/30 p-6 sm:p-8">
            <h2 className="flex items-center gap-2 font-display text-xl font-bold text-charbon">
              <HelpCircle size={20} className="text-rojo" aria-hidden="true" />
              <span>Quiz cultural sobre {pais.pais}</span>
            </h2>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {pais.quiz.map((q, qIdx) => {
                const elegida = respuestasQuiz[qIdx]
                return (
                  <div key={q.pregunta} className="rounded-2xl border border-charbon/10 bg-white p-5 shadow-sm">
                    <p className="font-bold text-charbon text-sm">{qIdx + 1}. {q.pregunta}</p>
                    <div className="mt-3 grid gap-2">
                      {q.opciones.map((op, opIdx) => {
                        const esCorrecta = opIdx === q.correcta
                        const seleccionada = elegida === opIdx
                        let cls = 'border-charbon/15 bg-crema/20 text-charbon hover:border-terracotta'
                        if (elegida !== undefined) {
                          if (esCorrecta) cls = 'border-oliva bg-oliva/10 text-oliva font-bold'
                          else if (seleccionada) cls = 'border-rojo bg-rojo/10 text-rojo'
                          else cls = 'border-charbon/10 bg-white/60 text-charbon/50'
                        }
                        return (
                          <button
                            key={op}
                            type="button"
                            disabled={elegida !== undefined}
                            onClick={() => responderQuiz(qIdx, opIdx)}
                            className={`flex items-center justify-between rounded-xl border px-3.5 py-2 text-left text-xs font-semibold transition-all ${cls}`}
                          >
                            <span>{op}</span>
                            {elegida !== undefined && esCorrecta && <CheckCircle2 size={15} />}
                            {elegida !== undefined && seleccionada && !esCorrecta && <XCircle size={15} />}
                          </button>
                        )
                      })}
                    </div>
                    {elegida !== undefined && (
                      <p className="mt-3 rounded-xl bg-niebla p-3 text-xs text-charbon/80" role="status">
                        {q.explicacion}
                      </p>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </article>
    </div>
  )
}

export default function Cultura() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [regionFiltro, setRegionFiltro] = useState('todas')
  const [busqueda, setBusqueda] = useState('')
  const { registrarActividad, culturaQuiz } = useProgreso()

  const paisDesdeRuta = id ? getPaisCultura(id) : null

  useEffect(() => {
    if (!paisDesdeRuta) {
      registrarActividad({
        ruta: '/cultura',
        titulo: 'Cultura y países hispanohablantes',
        subtitulo: '20 países hispanohablantes',
      })
    }
  }, [paisDesdeRuta, registrarActividad])

  const lista = useMemo(() => {
    const q = normalizar(busqueda.trim())
    return PAISES_CULTURA.filter((p) => {
      if (regionFiltro !== 'todas' && p.region !== regionFiltro) return false
      if (q) {
        const texto = normalizar(`${p.pais} ${p.capital} ${p.region} ${p.resumen} ${p.gastronomia.join(' ')}`)
        if (!texto.includes(q)) return false
      }
      return true
    })
  }, [regionFiltro, busqueda])

  if (paisDesdeRuta) {
    return <DetallePais pais={paisDesdeRuta} alVolver={() => navigate('/cultura')} />
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="flex flex-col gap-4 border-b border-charbon/10 pb-8 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-crema px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-terracotta ring-1 ring-charbon/10">
            <Globe size={14} aria-hidden="true" />
            <span>Cultura y países hispanohablantes</span>
          </div>
          <h1 className="mt-3 font-display text-4xl font-extrabold text-charbon sm:text-5xl">
            Cultura y mundo hispano
          </h1>
          <p className="mt-3 max-w-2xl text-base text-charbon/75 sm:text-lg">
            Explora los 20 países donde se habla español: patrimonio, gastronomía, música, tradiciones, expresiones locales y un quiz cultural en cada ficha.
          </p>
        </div>

        <div className="rounded-2xl border border-charbon/10 bg-white px-4 py-2.5 text-xs shadow-sm self-start">
          <span className="block font-bold uppercase tracking-wider text-charbon/60">Países incluidos</span>
          <span className="font-display text-lg font-extrabold text-rojo">
            {PAISES_CULTURA.length} países hispanos
          </span>
        </div>
      </div>

      {/* Recherche + Filtre par région */}
      <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-charbon/10 bg-white p-4 shadow-sm lg:flex-row lg:items-center lg:justify-between">
        <div className="relative flex-1 max-w-md">
          <label htmlFor="buscar-pais" className="sr-only">Buscar un país hispanohablante</label>
          <Search size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-charbon/40" aria-hidden="true" />
          <input
            id="buscar-pais"
            type="search"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            placeholder="Buscar país, capital o plato típico…"
            className="w-full rounded-xl border border-charbon/15 bg-crema/30 py-2.5 pl-10 pr-4 text-sm text-charbon focus:border-rojo focus:bg-white focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setRegionFiltro('todas')}
            className={`rounded-xl px-3 py-1.5 text-xs font-bold transition-all ${
              regionFiltro === 'todas' ? 'bg-rojo text-white shadow-calida' : 'bg-crema/60 text-charbon hover:bg-crema'
            }`}
          >
            Todas ({PAISES_CULTURA.length})
          </button>
          {REGIONES_CULTURA.map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRegionFiltro(r)}
              className={`rounded-xl px-3 py-1.5 text-xs font-bold transition-all ${
                regionFiltro === r ? 'bg-rojo text-white shadow-calida' : 'bg-crema/60 text-charbon hover:bg-crema'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* Grille des 20 países hispanohablantes */}
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {lista.map((p) => {
          const quizHecho = Boolean(culturaQuiz?.[p.id])
          return (
            <Link
              key={p.id}
              to={`/cultura/${p.id}`}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-charbon/10 bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-rojo/40 hover:shadow-editorial"
            >
              <div>
                <div className="relative aspect-[16/10] w-full flex items-center justify-center border-b border-charbon/15 bg-crema/75 p-2">
                  {p.imagen ? (
                    <>
                      <img
                        src={p.imagen}
                        alt={p.alt}
                        className="h-full w-full rounded-xl object-contain"
                        loading="lazy"
                      />
                      <span className="absolute left-3.5 top-3.5 rounded-full bg-white/95 px-2.5 py-0.5 text-[11px] font-bold text-charbon shadow-sm">
                        {p.bandera} {p.region}
                      </span>
                    </>
                  ) : (
                    <PortadaEditorialPais pais={p} />
                  )}
                  {quizHecho && (
                    <span className="absolute right-3.5 top-3.5 rounded-full bg-oliva px-2.5 py-0.5 text-[10px] font-bold text-white shadow-sm">
                      Quiz completado
                    </span>
                  )}
                </div>

                <div className="p-5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-terracotta">
                    Capital: {p.capital}
                  </p>
                  <h2 className="mt-1 font-display text-xl font-extrabold text-charbon group-hover:text-rojo">
                    {p.pais}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-charbon/75 line-clamp-3">
                    {p.resumen}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-charbon/10 px-5 py-3.5 text-xs font-bold">
                <span className="text-charbon/60">{p.destinos.slice(0, 2).join(' · ')}</span>
                <span className="inline-flex items-center gap-1 text-rojo group-hover:translate-x-1 transition-transform">
                  <span>Descubrir</span>
                  <ArrowRight size={13} aria-hidden="true" />
                </span>
              </div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
