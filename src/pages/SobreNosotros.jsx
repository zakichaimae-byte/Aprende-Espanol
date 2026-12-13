import { ExternalLink, BookOpen, GraduationCap, ShieldCheck, Sparkles, UserCheck } from 'lucide-react'
import { CREADORA, MOSTRAR_CREADORA, REFERENCIAS } from '../data/equipo.js'

export default function SobreNosotros() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      {/* En-tête éditorial */}
      <div>
        <div className="inline-flex items-center gap-2 rounded-full bg-crema px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-terracotta ring-1 ring-charbon/10">
          <GraduationCap size={14} />
          <span>Proyecto Universitario de Innovación Docente</span>
        </div>
        <h1 className="mt-3 font-display text-4xl font-extrabold text-charbon sm:text-5xl">
          Sobre nosotros
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-charbon/80 sm:text-lg">
          <strong>Aprende Español</strong> nació como una iniciativa académica de tres estudiantes universitarios para transformar una exposición teórica de 60 minutos sobre «Las clases de palabras» en una plataforma web viva, intuitiva y accesible para cualquier estudiante de español como lengua extranjera.
        </p>
      </div>

      {/* Cartes de valeurs / Engagement */}
      <div className="mt-10 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-charbon/10 bg-white p-5 shadow-sm">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-rojo/10 text-rojo">
            <BookOpen size={20} />
          </span>
          <h3 className="mt-3 font-display text-base font-bold text-charbon">Rigor Académico</h3>
          <p className="mt-1 text-xs leading-relaxed text-charbon/75">
            Contenidos y clasificaciones adaptados a la <em>Nueva gramática</em> de la RAE y al Instituto Cervantes.
          </p>
        </div>

        <div className="rounded-2xl border border-charbon/10 bg-white p-5 shadow-sm">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-amarillo/30 text-charbon">
            <Sparkles size={20} />
          </span>
          <h3 className="mt-3 font-display text-base font-bold text-charbon">Didáctica Activa</h3>
          <p className="mt-1 text-xs leading-relaxed text-charbon/75">
            Flashcards mnemotécnicas, audio nativo integrado, auto-evaluación y juegos para afianzar reflejos.
          </p>
        </div>

        <div className="rounded-2xl border border-charbon/10 bg-white p-5 shadow-sm">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-oliva/10 text-oliva">
            <ShieldCheck size={20} />
          </span>
          <h3 className="mt-3 font-display text-base font-bold text-charbon">100% Libre y Privado</h3>
          <p className="mt-1 text-xs leading-relaxed text-charbon/75">
            Sin cuentas, sin anuncios y sin rastreo: todo tu progreso se conserva en tu propio navegador.
          </p>
        </div>
      </div>

      {/* La creadora del proyecto (controlada por MOSTRAR_CREADORA para conservar los datos y poder reactivarla fácilmente) */}
      {MOSTRAR_CREADORA && (
        <section className="mt-14 border-t border-charbon/10 pt-8" aria-labelledby="titulo-creadora">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-terracotta">
          <UserCheck size={14} aria-hidden="true" />
          <span>La creadora del proyecto</span>
        </div>
        <h2 id="titulo-creadora" className="mt-2 font-display text-2xl font-bold text-charbon sm:text-3xl">
          La creadora del proyecto
        </h2>

        <div className="mt-6 grid gap-8 rounded-2xl border border-charbon/10 bg-white p-6 shadow-sm sm:p-8 md:grid-cols-[240px_1fr] md:items-start">
          {CREADORA.foto && (
            <figure className="mx-auto w-full max-w-[240px] overflow-hidden rounded-2xl border border-charbon/15 bg-crema/75 p-2 shadow-sm">
              <div className="aspect-[747/844] w-full overflow-hidden rounded-xl bg-crema/50">
                <img
                  src={CREADORA.foto}
                  alt={CREADORA.altFoto}
                  className="h-full w-full object-contain"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </figure>
          )}

          <div>
            <h3 className="font-display text-2xl font-extrabold text-charbon sm:text-3xl">
              {CREADORA.nombre}
            </h3>
            <p className="mt-1 text-xs font-bold uppercase tracking-wider text-rojo sm:text-sm">
              {CREADORA.rol}
            </p>

            <div className="mt-3 flex flex-wrap gap-2">
              {CREADORA.formacion.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-charbon/10 bg-crema px-3 py-1 text-xs font-semibold text-terracotta"
                >
                  {item}
                </span>
              ))}
            </div>

            <div className="mt-5 space-y-3 text-sm leading-relaxed text-charbon/85 sm:text-base">
              {CREADORA.parrafos.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </div>
        </section>
      )}

      {/* Sources et références académiques */}
      <div className="mt-14 border-t border-charbon/10 pt-8">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-terracotta">
          <BookOpen size={14} />
          <span>Bases teóricas y lingüísticas</span>
        </div>
        <h2 className="mt-2 font-display text-2xl font-bold text-charbon sm:text-3xl">
          Fuentes y referencias
        </h2>

        <ul className="mt-6 grid gap-4">
          {REFERENCIAS.map((r) => (
            <li
              key={r.url}
              className="rounded-2xl border border-charbon/10 bg-white p-5 shadow-sm transition-all hover:border-rojo/30"
            >
              <a
                href={r.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-display text-lg font-bold text-rojo hover:underline underline-offset-4"
              >
                <span>{r.nombre}</span>
                <ExternalLink size={15} aria-hidden="true" className="opacity-70" />
              </a>
              <p className="mt-1.5 text-sm leading-relaxed text-charbon/80">{r.nota}</p>
            </li>
          ))}
          <li className="rounded-2xl border border-charbon/10 bg-white p-5 text-sm leading-relaxed text-charbon/80 shadow-sm">
            Orientaciones pedagógicas y materiales formativos facilitados por el equipo docente del departamento universitario de español.
          </li>
        </ul>

        <div className="mt-6 rounded-2xl border border-charbon/10 bg-niebla p-5 text-xs leading-relaxed text-charbon/75">
          <p className="font-bold text-charbon mb-1">Aviso de autoría y transparencia :</p>
          <p>
            Este sitio web es un trabajo de innovación pedagógica estudiantil sin ánimo de lucro: no es una plataforma institucional oficial de la Real Academia Española ni del Instituto Cervantes. Todo el contenido ha sido elaborado de forma original respetando escrupulosamente la normativa gramatical hispánica.
          </p>
        </div>
      </div>
    </div>
  )
}
