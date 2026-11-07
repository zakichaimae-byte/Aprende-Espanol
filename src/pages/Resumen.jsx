import { Printer, Download, Sparkles, Volume2 } from 'lucide-react'
import { CLASES, NOTA_ARTICULOS } from '../data/clases.js'
import { getIcono } from '../utils/iconos.js'
import { getIlustracion } from '../components/illustrations/GrammarIllustrations.jsx'
import { useAudio } from '../hooks/useAudio.js'
import AudioButton from '../components/AudioButton.jsx'

// Métadonnées pédagogiques synthétiques pour l'infographie 3x3
const INFO_CLASES = {
  sustantivo: {
    colorAcento: '#8F1721',
    bordeTop: 'border-t-4 border-[#8F1721]',
    badgeBg: 'bg-[#8F1721] text-white',
    pregunta: '¿Quién o qué es?',
    definicionCorta: 'Nombra personas, animales, objetos o lugares.',
    ejemplos: ['casa', 'perro', 'Madrid'],
    tipo: 'Variable',
  },
  adjetivo: {
    colorAcento: '#D97952',
    bordeTop: 'border-t-4 border-[#D97952]',
    badgeBg: 'bg-[#D97952] text-white',
    pregunta: '¿Cómo es?',
    definicionCorta: 'Expresa cualidades o propiedades del nombre.',
    ejemplos: ['bonito', 'grande', 'alegre'],
    tipo: 'Variable',
  },
  verbo: {
    colorAcento: '#8F1721',
    bordeTop: 'border-t-4 border-[#8F1721]',
    badgeBg: 'bg-[#8F1721] text-white',
    pregunta: '¿Qué hace?',
    definicionCorta: 'Expresa acciones, procesos o estados.',
    ejemplos: ['correr', 'comer', 'escribir'],
    tipo: 'Variable',
  },
  adverbio: {
    colorAcento: '#2A6E53',
    bordeTop: 'border-t-4 border-[#2A6E53]',
    badgeBg: 'bg-[#2A6E53] text-white',
    pregunta: '¿Cómo, cuándo, dónde?',
    definicionCorta: 'Precisa modo, tiempo, lugar o cantidad.',
    ejemplos: ['bien', 'hoy', 'aquí'],
    tipo: 'Invariable',
  },
  pronombre: {
    colorAcento: '#292B2A',
    bordeTop: 'border-t-4 border-[#292B2A]',
    badgeBg: 'bg-[#292B2A] text-white',
    pregunta: '¿Quién sustituye?',
    definicionCorta: 'Reemplaza al sustantivo y sitúa a los interlocutores.',
    ejemplos: ['yo', 'tú', 'ella'],
    tipo: 'Variable',
  },
  determinante: {
    colorAcento: '#D97952',
    bordeTop: 'border-t-4 border-[#D97952]',
    badgeBg: 'bg-[#D97952] text-white',
    pregunta: '¿Cuál o cuántos?',
    definicionCorta: 'Acompaña y concreta al sustantivo en número y género.',
    ejemplos: ['el', 'esta', 'tres'],
    tipo: 'Variable',
  },
  preposicion: {
    colorAcento: '#8F1721',
    bordeTop: 'border-t-4 border-[#8F1721]',
    badgeBg: 'bg-[#8F1721] text-white',
    pregunta: '¿Hacia / con / en dónde?',
    definicionCorta: 'Relaciona palabras indicando posición o dirección.',
    ejemplos: ['a', 'de', 'en'],
    tipo: 'Invariable',
  },
  conjuncion: {
    colorAcento: '#F4C542',
    bordeTop: 'border-t-4 border-[#F4C542]',
    badgeBg: 'bg-[#F4C542] text-[#292B2A]',
    pregunta: '¿Qué ideas une?',
    definicionCorta: 'Enlaza palabras, sintagmas u oraciones completas.',
    ejemplos: ['y', 'o', 'pero'],
    tipo: 'Invariable',
  },
  interjeccion: {
    colorAcento: '#D97952',
    bordeTop: 'border-t-4 border-[#D97952]',
    badgeBg: 'bg-[#D97952] text-white',
    pregunta: '¿Qué emoción expresa?',
    definicionCorta: 'Expresa sentimientos vivos o reacciones súbitas entre ¡ !',
    ejemplos: ['¡hola!', '¡bravo!', '¡ay!'],
    tipo: 'Invariable',
  },
}

export default function Resumen() {
  const { pronunciar, detener, estaReproduciendo, velocidad, cambiarVelocidad, VELOCIDADES } = useAudio()

  const handlePrint = () => {
    window.print()
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 print:max-w-none print:p-0">
      {/* Contrôles d'impression (masqués sur la feuille imprimée) */}
      <div className="print:hidden">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 border-b border-charbon/10 pb-8">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-crema px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-terracotta ring-1 ring-charbon/10">
              <Download size={14} />
              <span>Infografía mural & Lámina de estudio</span>
            </div>
            <h1 className="mt-3 font-display text-4xl font-extrabold text-charbon sm:text-5xl">
              Resumen
            </h1>
            <p className="mt-3 max-w-2xl text-base text-charbon/75 sm:text-lg">
              Las nueve clases gramaticales organizadas en una infografía pedagógica 3 × 3. Lista para consultar en pantalla o imprimir en una sola lámina A4.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-2.5 rounded-xl bg-rojo px-6 py-3.5 text-sm font-bold text-white shadow-calida transition-all duration-200 hover:bg-[#72111A] active:scale-95"
            >
              <Printer size={18} aria-hidden="true" />
              <span>Imprimir ficha (A4)</span>
            </button>
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3.5 text-sm font-bold text-charbon border border-charbon/15 shadow-sm transition-all duration-200 hover:bg-crema active:scale-95"
            >
              <Download size={16} aria-hidden="true" />
              <span>Descargar PDF</span>
            </button>
          </div>
        </div>

        <p className="mt-4 rounded-xl border border-charbon/10 bg-white/70 p-3 text-xs text-charbon/70 shadow-sm">
          💡 <strong className="text-charbon">Consejo de impresión A4 :</strong> en el diálogo del navegador, selecciona formato <em>Vertical (Portrait)</em> y activa la opción <em>«Gráficos de fondo»</em> para conservar los colores y las ilustraciones completas.
        </p>
      </div>

      {/* AFFICHE INFOGRAPHIQUE 3 x 3 OPTIMISÉE A4 */}
      <div
        id="ficha"
        className="mt-8 rounded-3xl border border-charbon/15 bg-white p-6 shadow-editorial print:m-0 print:rounded-none print:border-0 print:p-2 print:shadow-none sm:p-8"
      >
        {/* En-tête de l'infographie */}
        <header className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-rojo pb-4 print:pb-2">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display text-xs font-bold uppercase tracking-[0.25em] text-terracotta print:text-[9px]">
                Cuadro Mural de Gramática Española
              </span>
              <Sparkles size={14} className="text-amarillo fill-amarillo" />
            </div>
            <h2 className="mt-1 font-display text-2xl font-extrabold text-charbon sm:text-3xl print:text-xl">
              Las nueve clases de palabras
            </h2>
          </div>
          <div className="text-right">
            <p className="font-display text-lg font-extrabold text-rojo print:text-base">
              Aprende Español
            </p>
            <p className="text-xs text-charbon/60 print:text-[8px]">
              Guía de referencia visual · Niveles A1–B2
            </p>
          </div>
        </header>

        {/* Grille Infographique 3 × 3 */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 print:grid-cols-3 print:gap-2.5">
          {CLASES.map((c, idx) => {
            const Icono = getIcono(c.icono)
            const Ilustracion = getIlustracion(c.id)
            const info = INFO_CLASES[c.id] || INFO_CLASES.sustantivo

            return (
              <div
                key={c.id}
                className={`group flex flex-col justify-between overflow-hidden rounded-2xl border border-charbon/15 bg-white p-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-editorial ${info.bordeTop} print:rounded-lg print:border-charbon/20 print:p-2.5 print:break-inside-avoid print:shadow-none`}
              >
                <div>
                  {/* Miniature illustrée */}
                  <div className="relative h-28 w-full overflow-hidden rounded-xl border border-charbon/10 bg-crema/40 p-2 print:h-20 print:p-1">
                    <Ilustracion className="h-full w-full object-contain" />
                    <span className="absolute right-2 top-2 rounded-full bg-white/95 px-2 py-0.5 font-display text-[10px] font-bold text-charbon shadow-sm print:text-[8px]">
                      #{String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>

                  {/* En-tête de la case */}
                  <div className="mt-3 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="grid h-7 w-7 place-items-center rounded-lg bg-crema text-rojo print:h-5 print:w-5">
                        <Icono size={15} />
                      </span>
                      <h3 className="font-display text-lg font-bold text-charbon print:text-sm">
                        {c.titulo}
                      </h3>
                    </div>
                    <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider print:text-[7px] ${info.badgeBg}`}>
                      {info.tipo}
                    </span>
                  </div>

                  {/* Question directrice */}
                  <p className="mt-2 text-xs font-bold text-terracotta print:text-[9px]">
                    ✦ {info.pregunta}
                  </p>

                  {/* Définition très courte */}
                  <p className="mt-1 text-xs leading-relaxed text-charbon/80 print:text-[8.5px] print:leading-tight">
                    {info.definicionCorta}
                  </p>
                </div>

                {/* 3 exemples avec écoute instantanée */}
                <div className="mt-3.5 border-t border-charbon/10 pt-2.5 print:mt-1.5 print:pt-1.5">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-charbon/50 print:text-[7.5px]">
                    Ejemplos clave :
                  </span>
                  <div className="mt-1.5 flex flex-wrap gap-1.5 print:gap-1">
                    {info.ejemplos.map((e) => (
                      <span
                        key={e}
                        onClick={() => pronunciar(e)}
                        title={`Toca para escuchar «${e}»`}
                        className="cursor-pointer rounded-lg bg-crema px-2 py-0.5 text-xs font-bold text-charbon transition-colors hover:bg-amarillo print:border print:border-charbon/10 print:bg-white print:text-[8px] print:px-1 print:py-0"
                      >
                        {e}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Pied de page de l'infographie mural */}
        <footer className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-t border-charbon/15 pt-4 text-xs text-charbon/70 print:mt-2 print:pt-2 print:text-[8px]">
          <p className="max-w-2xl leading-relaxed">
            <strong className="text-charbon">Norma académica :</strong> {NOTA_ARTICULOS}
          </p>
          <div className="shrink-0 font-semibold text-rojo">
            © Aprende Español · www.aprendeespanol.es · Gramática Española 3×3
          </div>
        </footer>
      </div>
    </div>
  )
}
