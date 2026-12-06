import { useState } from 'react'
import {
  FileText,
  Download,
  Presentation,
  Maximize2,
  Users,
  Clock,
  Sparkles,
  ExternalLink,
  Info,
  CheckCircle2,
} from 'lucide-react'

export default function SoportePresentacion({ soporte }) {
  const [visorPantallaCompleta, setVisorPantallaCompleta] = useState(false)

  if (!soporte) return null

  const esDisponible = soporte.disponible === true
  const esPdf = soporte.tipo === 'pdf'
  const esPptx = soporte.tipo === 'pptx'
  const esCanva = soporte.tipo === 'canva' || Boolean(soporte.urlCanva)

  return (
    <div className="rounded-3xl border border-charbon/10 bg-white p-6 shadow-editorial sm:p-8">
      {/* En-tête de la section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-charbon/10 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-crema px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-terracotta ring-1 ring-charbon/10">
            <Presentation size={14} />
            <span>Recurso universitario · Diapositivas</span>
          </div>
          <h3 className="mt-2 font-display text-2xl font-extrabold text-charbon sm:text-3xl">
            {soporte.titulo}
          </h3>
          <p className="mt-1 text-sm text-charbon/75 sm:text-base">
            {soporte.subtitulo}
          </p>
        </div>

        {/* Badge d'état */}
        <div className="flex items-center gap-2 self-start sm:self-auto">
          {esDisponible ? (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-oliva/10 px-3 py-1.5 text-xs font-bold text-oliva ring-1 ring-oliva/20">
              <CheckCircle2 size={14} />
              <span>Material disponible</span>
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amarillo/20 px-3 py-1.5 text-xs font-bold text-charbon ring-1 ring-amarillo/40">
              <Clock size={14} />
              <span>En fase de edición</span>
            </span>
          )}
        </div>
      </div>

      {/* Métadonnées : Auteurs et description */}
      <div className="mt-6 flex flex-wrap items-center gap-4 text-xs sm:text-sm text-charbon/70">
        <div className="inline-flex items-center gap-1.5 font-medium">
          <Users size={16} className="text-terracotta" />
          <span>Elaborado por: <strong>{soporte.autores}</strong></span>
        </div>
        <span className="text-charbon/20">•</span>
        <div>
          <span>Formato: <strong>{soporte.tipo ? soporte.tipo.toUpperCase() : 'PPTX'}</strong></span>
        </div>
        {esDisponible && soporte.tamano && (
          <>
            <span className="text-charbon/20">•</span>
            <div>
              <span>Tamaño: <strong>{soporte.tamano}</strong></span>
            </div>
          </>
        )}
      </div>

      <p className="mt-3 text-sm leading-relaxed text-charbon/80">
        {soporte.descripcion}
      </p>

      {/* CAS 1 : Présentation disponible */}
      {esDisponible ? (
        <div className="mt-8 space-y-6">
          {/* CAS CANVA : Présentation Canva officielle (58 diapositives) */}
          {esCanva && (
            <div className="space-y-4">
              <div className="overflow-hidden rounded-2xl border border-charbon/15 bg-gradient-to-br from-charbon/5 via-white to-crema/30 shadow-inner">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-charbon/10 bg-crema/70 px-4 py-2.5">
                  <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-charbon/80">
                    <Sparkles size={14} className="text-terracotta" />
                    <span>Presentación interactiva Canva · {soporte.diapositivas || 58} diapositivas</span>
                  </span>
                  <a
                    href={soporte.urlCanva}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-rojo hover:underline"
                  >
                    <span>Abrir en pantalla completa</span>
                    <ExternalLink size={13} />
                  </a>
                </div>

                {/* Iframe Canva interactif / Visionneuse responsive */}
                <div className="relative h-[480px] w-full bg-charbon/5 sm:h-[560px]">
                  <iframe
                    src={soporte.urlCanva}
                    title={soporte.titulo}
                    className="h-full w-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                  <div className="pointer-events-none absolute bottom-3 right-3 rounded-lg bg-black/60 px-3 py-1 text-[11px] font-medium text-white backdrop-blur">
                    Canva Presentation Viewer
                  </div>
                </div>
              </div>

              {/* Panneau récapitulatif du contenu de la présentation */}
              <div className="rounded-2xl border border-charbon/10 bg-white p-5 shadow-sm">
                <div className="flex items-start gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-crema text-rojo">
                    <Presentation size={20} />
                  </span>
                  <div className="flex-1 text-xs sm:text-sm text-charbon/80">
                    <p className="font-bold text-charbon">
                      Contenido oficial incluido en las 58 diapositivas :
                    </p>
                    <p className="mt-1 leading-relaxed">
                      Definición del verbo, pronombres personales, conjugaciones en -AR, -ER e -IR, presente de indicativo, verbos regulares y con alternancia vocálica (diptongos), verbos reflexivos, la distinción SER vs. ESTAR, verbos irregulares clave (TENER, IR, HACER, VENIR), pretérito indefinido, futuro simple y perifrástico (IR A + inf.), y actividades prácticas con solución.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Visionneuse intégrée si PDF */}
          {esPdf && (
            <div className="overflow-hidden rounded-2xl border border-charbon/15 bg-charbon/5 shadow-inner">
              <div className="flex items-center justify-between border-b border-charbon/10 bg-crema/60 px-4 py-2.5">
                <span className="text-xs font-bold uppercase tracking-wider text-charbon/70">
                  Visor de diapositivas integrado
                </span>
                <button
                  type="button"
                  onClick={() => setVisorPantallaCompleta(!visorPantallaCompleta)}
                  className="inline-flex items-center gap-1 text-xs font-bold text-rojo hover:underline"
                >
                  <Maximize2 size={13} />
                  <span>{visorPantallaCompleta ? 'Reducir' : 'Pantalla completa'}</span>
                </button>
              </div>

              <div className={`${visorPantallaCompleta ? 'h-[85vh]' : 'h-[500px]'} w-full transition-all duration-300`}>
                <iframe
                  src={soporte.urlDescarga}
                  title={soporte.titulo}
                  className="h-full w-full border-0"
                />
              </div>
            </div>
          )}

          {/* Consultation PPTX via visionneuse web ou carte de consultation */}
          {esPptx && (
            <div className="rounded-2xl border border-charbon/10 bg-gradient-to-br from-white to-crema/40 p-6 shadow-sm">
              <div className="flex items-start gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-rojo text-white shadow-calida">
                  <Presentation size={24} />
                </span>
                <div>
                  <h4 className="font-display text-lg font-bold text-charbon">
                    Presentación PowerPoint original (.pptx)
                  </h4>
                  <p className="mt-1 text-xs text-charbon/70 sm:text-sm">
                    Puedes consultar las diapositivas en tu lector de presentaciones habitual (Microsoft PowerPoint, LibreOffice Impress, Keynote o Google Slides) conservando todas las animaciones y diseño original.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Boutons d'action : Canva / Téléchargement */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            {esCanva && soporte.urlCanva && (
              <a
                href={soporte.urlCanva}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-xl bg-rojo px-6 py-3.5 font-display text-sm font-bold text-white shadow-calida transition-all hover:bg-[#72111A] active:scale-95"
              >
                <ExternalLink size={18} />
                <span>Abrir presentación en Canva ({soporte.diapositivas || 58} diapositivas)</span>
              </a>
            )}

            {!esCanva && soporte.archivo && (
              <a
                href={soporte.urlDescarga}
                download={soporte.archivo}
                className="inline-flex items-center gap-2.5 rounded-xl bg-rojo px-6 py-3.5 font-display text-sm font-bold text-white shadow-calida transition-all hover:bg-[#72111A] active:scale-95"
              >
                <Download size={18} />
                <span>Descargar archivo original ({soporte.tipo.toUpperCase()})</span>
              </a>
            )}

            {!esCanva && (
              <a
                href={soporte.urlDescarga}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-charbon/15 bg-white px-5 py-3.5 text-sm font-bold text-charbon shadow-sm transition-all hover:border-rojo hover:text-rojo active:scale-95"
              >
                <ExternalLink size={16} />
                <span>Abrir en nueva pestaña</span>
              </a>
            )}
          </div>
        </div>
      ) : (
        /* CAS 2 : Présentation en cours de préparation par l'équipe */
        <div className="mt-6 rounded-2xl border border-amarillo/40 bg-gradient-to-r from-amarillo/15 via-crema to-amarillo/10 p-6">
          <div className="flex items-start gap-3.5">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-amarillo text-charbon shadow-sm">
              <Info size={20} />
            </span>
            <div className="flex-1">
              <h4 className="font-display text-base font-bold text-charbon">
                Soporte en preparación por el equipo estudiantil
              </h4>
              <p className="mt-1 text-xs sm:text-sm leading-relaxed text-charbon/75">
                Los estudiantes de filología y lingüística están finalizando las diapositivas de este tema. En cuanto esté lista la presentación, podrás visualizarla y descargarla directamente aquí en formato original.
              </p>

              {/* Guide drop-in pour les étudiants */}
              <div className="mt-4 rounded-xl border border-charbon/10 bg-white/80 p-3.5 text-xs text-charbon/80">
                <p className="font-bold text-charbon">
                  💡 Instrucciones para el equipo universitario :
                </p>
                <p className="mt-1 text-charbon/70">
                  Coloca el archivo <code className="rounded bg-crema px-1.5 py-0.5 font-mono text-rojo">{soporte.archivo}</code> en la carpeta <code className="rounded bg-crema px-1.5 py-0.5 font-mono text-charbon">public/documentos/presentaciones/</code> y cambia <code className="rounded bg-crema px-1.5 py-0.5 font-mono text-oliva">disponible: true</code> en <code className="rounded bg-crema px-1.5 py-0.5 font-mono text-charbon">src/data/soportesCursos.js</code>.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

