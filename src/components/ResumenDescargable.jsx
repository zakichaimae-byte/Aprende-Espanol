import { Printer, Download, FileText, CheckCircle2, AlertTriangle, BookOpen, Sparkles } from 'lucide-react'

export default function ResumenDescargable({
  curso,
  soporte,
}) {
  if (!curso || !curso.resumenDescargable) return null

  const r = curso.resumenDescargable

  const imprimirA4 = () => {
    window.print()
  }

  return (
    <div className="rounded-3xl border border-charbon/10 bg-white p-6 shadow-editorial sm:p-8">
      {/* En-tête de la section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-charbon/10 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-crema px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-terracotta ring-1 ring-charbon/10">
            <FileText size={14} />
            <span>Ficha de repaso para imprimir · Formato A4</span>
          </div>
          <h3 className="mt-2 font-display text-2xl font-extrabold text-charbon sm:text-3xl">
            {r.titulo}
          </h3>
          <p className="mt-1 text-sm text-charbon/75 sm:text-base">
            Síntesis visual completa optimizada para estudio personal y consulta rápida.
          </p>
        </div>

        {/* Boutons d'action pour l'étudiant */}
        <div className="flex flex-wrap items-center gap-2.5 self-start sm:self-auto print:hidden">
          <button
            type="button"
            onClick={imprimirA4}
            className="inline-flex items-center gap-2 rounded-xl bg-charbon px-5 py-3 text-sm font-bold text-white shadow-sm transition-all hover:bg-rojo active:scale-95"
            title="Imprimir o guardar como PDF en tu navegador"
          >
            <Printer size={16} />
            <span>Imprimir / Guardar en PDF (A4)</span>
          </button>

          {soporte?.urlResumenPdf && soporte?.resumenPdf?.disponible && (
            <a
              href={soporte.urlResumenPdf}
              download={soporte.resumenPdf?.archivo}
              className="inline-flex items-center gap-2 rounded-xl border border-charbon/15 bg-crema/40 px-4 py-3 text-sm font-bold text-charbon transition-all hover:border-terracotta hover:bg-crema active:scale-95"
              title="Descargar archivo PDF individual de la lección"
            >
              <Download size={16} />
              <span>PDF dedicado</span>
            </a>
          )}
        </div>
      </div>

      {/* FICHE DE RÉVISION A4 (Visible à l'écran et imprimable) */}
      <div
        id="resumen-imprimible"
        className="mt-6 rounded-2xl border-2 border-charbon/20 bg-gradient-to-b from-white via-crema/20 to-white p-6 shadow-sm print:m-0 print:border-charbon/40 print:p-4 print:shadow-none"
      >
        {/* En-tête éditorial imprimé */}
        <div className="flex items-center justify-between border-b-2 border-charbon/15 pb-4">
          <div>
            <span className="font-display text-xs font-bold uppercase tracking-widest text-rojo">
              Aprende Español · Cuaderno de Gramática
            </span>
            <h4 className="font-display text-xl sm:text-2xl font-extrabold text-charbon">
              {r.titulo}
            </h4>
          </div>
          <span className="rounded-full bg-amarillo/30 px-3 py-1 font-display text-xs font-bold text-charbon ring-1 ring-charbon/10">
            {r.nivel || 'Niveles A1–B2'}
          </span>
        </div>

        {/* 1. Définition clé */}
        <div className="mt-4 rounded-xl border border-rojo/20 bg-rojo/5 p-4 print:bg-white print:border-charbon/20">
          <p className="text-xs font-bold uppercase tracking-wider text-rojo">
            Definición esencial :
          </p>
          <p className="mt-1 text-sm font-medium leading-relaxed text-charbon">
            {r.definicionClave}
          </p>
        </div>

        {/* 2. Grille synthétique : Points clés & Règles d'or */}
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {/* Puntos clave */}
          <div className="rounded-xl border border-charbon/10 bg-white p-4 shadow-sm print:border-charbon/20">
            <h5 className="flex items-center gap-1.5 font-display text-sm font-bold text-charbon border-b border-charbon/10 pb-2">
              <CheckCircle2 size={16} className="text-oliva" />
              <span>Puntos clave y funcionamiento</span>
            </h5>
            <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-charbon/80">
              {r.puntosClave.map((punto, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-oliva font-bold">•</span>
                  <span>{punto}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Reglas de oro */}
          <div className="rounded-xl border border-charbon/10 bg-white p-4 shadow-sm print:border-charbon/20">
            <h5 className="flex items-center gap-1.5 font-display text-sm font-bold text-charbon border-b border-charbon/10 pb-2">
              <Sparkles size={16} className="text-amarillo fill-amarillo" />
              <span>Reglas de oro y particularidades</span>
            </h5>
            <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-charbon/80">
              {r.reglasDeOro.map((regla, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-amarillo font-bold">★</span>
                  <span>{regla}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 3. Exemples mémorables pour réviser */}
        {r.ejemplosMemoria && r.ejemplosMemoria.length > 0 && (
          <div className="mt-4 rounded-xl border border-charbon/10 bg-white p-4 shadow-sm print:border-charbon/20">
            <h5 className="flex items-center gap-1.5 font-display text-sm font-bold text-charbon border-b border-charbon/10 pb-2">
              <BookOpen size={16} className="text-terracotta" />
              <span>Ejemplos modelo para memorizar</span>
            </h5>
            <div className="mt-2.5 grid gap-2 sm:grid-cols-2 text-xs">
              {r.ejemplosMemoria.map((ej, idx) => (
                <div key={idx} className="flex items-baseline justify-between rounded-lg bg-crema/40 px-3 py-1.5 print:bg-white print:border print:border-charbon/10">
                  <span className="font-bold text-charbon">{ej.esp}</span>
                  <span className="text-charbon/60 italic">{ej.fr}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Pied de page imprimé */}
        <div className="mt-4 flex items-center justify-between border-t border-charbon/15 pt-3 text-[10px] text-charbon/50">
          <span>Aprende Español · Plataforma didáctica universitaria</span>
          <span>© Material libre para fines educativos</span>
        </div>
      </div>
    </div>
  )
}

