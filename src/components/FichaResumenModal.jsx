import { useState } from 'react'
import { X, Printer, Download, BookOpen, CheckCircle2, Sparkles, AlertTriangle, FileText } from 'lucide-react'

export default function FichaResumenModal({ isOpen, onClose, curso, soporte }) {
  if (!isOpen || !curso) return null

  const handlePrint = () => {
    window.print()
  }

  const urlPdf = soporte?.urlResumenPdf || `${import.meta.env.BASE_URL || '/'}documentos/resumenes/Resumen_El_Sustantivo.pdf`

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-charbon/80 p-4 backdrop-blur-sm">
      <div className="relative my-8 max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-charbon/20 bg-white p-6 shadow-2xl sm:p-8">
        {/* Barre d'action supérieure */}
        <div className="sticky top-0 z-10 -mt-6 -mx-6 mb-6 flex items-center justify-between border-b border-charbon/10 bg-white/95 px-6 py-4 backdrop-blur">
          <div className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-xl bg-rojo text-white">
              <FileText size={16} />
            </span>
            <div>
              <h3 className="font-display text-lg font-extrabold text-charbon">
                EL SUSTANTIVO — FICHA DE RESUMEN
              </h3>
              <p className="text-xs text-charbon/60">
                Síntesis oficial universitaria · Niveles A1–B2
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 rounded-xl border border-charbon/15 bg-white px-3.5 py-2 text-xs font-bold text-charbon hover:border-terracotta hover:bg-crema"
            >
              <Printer size={14} />
              <span className="hidden sm:inline">Imprimir (A4)</span>
            </button>

            <a
              href={urlPdf}
              download="Resumen_El_Sustantivo.pdf"
              className="inline-flex items-center gap-1.5 rounded-xl bg-rojo px-3.5 py-2 text-xs font-bold text-white shadow-calida hover:bg-[#72111A]"
            >
              <Download size={14} />
              <span>Descargar PDF</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-charbon/10 p-2 text-charbon/70 hover:bg-crema hover:text-charbon"
              aria-label="Cerrar resumen"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* CONTENU SYNTHÉTIQUE DE LA FICHE */}
        <div className="space-y-6 text-sm text-charbon/85">
          {/* 1. Définition essentielle */}
          <div className="rounded-2xl border-2 border-rojo/20 bg-rojo/5 p-5">
            <h4 className="flex items-center gap-2 font-display text-base font-bold text-rojo">
              <BookOpen size={18} />
              <span>1. Definición esencial y rol en la lengua</span>
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-charbon">
              El sustantivo es la clase de palabras con género propio (masculino o femenino) y número (singular o plural) que nombra seres, objetos, lugares, ideas, sentimientos y fenómenos. Funciona primordialmente como <strong>núcleo del Sintagma Nominal (SN)</strong> y sujeto de la oración.
            </p>
          </div>

          {/* 2. Grille de classification */}
          <div className="rounded-2xl border border-charbon/10 bg-crema/30 p-5">
            <h4 className="flex items-center gap-2 font-display text-base font-bold text-charbon">
              <Sparkles size={18} className="text-amarillo fill-amarillo" />
              <span>2. Clasificación de los sustantivos (Resumen)</span>
            </h4>
            <div className="mt-3 grid gap-3 sm:grid-cols-2 text-xs">
              <div className="rounded-xl bg-white p-3 border border-charbon/10">
                <p className="font-bold text-rojo">Comunes vs. Propios</p>
                <p className="mt-1 text-charbon/80">ciudad, país, escritor / Madrid, Marruecos, Cervantes (mayúscula).</p>
              </div>
              <div className="rounded-xl bg-white p-3 border border-charbon/10">
                <p className="font-bold text-rojo">Concretos vs. Abstractos</p>
                <p className="mt-1 text-charbon/80">mesa, pan, árbol (sentidos) / libertad, justicia, amor (ideas).</p>
              </div>
              <div className="rounded-xl bg-white p-3 border border-charbon/10">
                <p className="font-bold text-rojo">Individuales vs. Colectivos</p>
                <p className="mt-1 text-charbon/80">oveja, abeja, árbol / rebaño, enjambre, bosque (conjunto en singular).</p>
              </div>
              <div className="rounded-xl bg-white p-3 border border-charbon/10">
                <p className="font-bold text-rojo">Contables vs. Incontables</p>
                <p className="mt-1 text-charbon/80">dos manzanas, tres libros / agua, leche, arroz, dinero (materia).</p>
              </div>
              <div className="rounded-xl bg-white p-3 border border-charbon/10">
                <p className="font-bold text-rojo">Simples vs. Compuestos</p>
                <p className="mt-1 text-charbon/80">pan, sol, coche / paraguas, sacapuntas, abrelatas, lavavajillas.</p>
              </div>
              <div className="rounded-xl bg-white p-3 border border-charbon/10">
                <p className="font-bold text-rojo">Primitivos vs. Derivados</p>
                <p className="mt-1 text-charbon/80">flor, libro, pan / floristería, librería, panadero, panecillo.</p>
              </div>
            </div>
          </div>

          {/* 3. Règles du genre & exceptions */}
          <div className="rounded-2xl border border-charbon/10 bg-white p-5 shadow-sm">
            <h4 className="flex items-center gap-2 font-display text-base font-bold text-charbon">
              <CheckCircle2 size={18} className="text-oliva" />
              <span>3. El género y excepciones indispensables</span>
            </h4>
            <div className="mt-3 space-y-2 text-xs">
              <p>• <strong>Masculino:</strong> mayoritariamente en -o (el libro, el vaso). Días y números.</p>
              <p>• <strong>Femenino:</strong> en -a (la mesa), y siempre en -ción, -sión, -dad, -tad, -tud, -umbre.</p>
              <p>• <strong>Falsos amigos en -a (Griegos):</strong> <em>el problema, el tema, el sistema, el idioma, el mapa, el día, el planeta</em> (¡NUNCA *la problema!).</p>
              <p>• <strong>Falsos amigos en -o:</strong> <em>la mano, la foto, la moto, la radio</em>.</p>
              <p>• <strong>Sustantivos con a- tónica:</strong> <em>el agua fría, el águila real, el hacha</em>. Siguen siendo femeninos (plural: <em>las aguas</em>, demostrativo: <em>esta agua</em>).</p>
              <p>• <strong>Género común:</strong> <em>el / la estudiante, el / la periodista, el / la artista</em>.</p>
              <p>• <strong>Epicenos:</strong> <em>la persona, la víctima, el personaje, la jirafa (macho/hembra)</em>.</p>
            </div>
          </div>

          {/* 4. Formation du pluriel */}
          <div className="rounded-2xl border border-charbon/10 bg-white p-5 shadow-sm">
            <h4 className="flex items-center gap-2 font-display text-base font-bold text-charbon">
              <CheckCircle2 size={18} className="text-oliva" />
              <span>4. Formación del plural</span>
            </h4>
            <div className="mt-3 grid gap-2 sm:grid-cols-2 text-xs">
              <div className="rounded-lg bg-crema/40 p-2.5">
                <span className="font-bold text-charbon">Vocal átona +s :</span>
                <p className="text-charbon/75">casa → casas ; coche → coches ; libro → libros</p>
              </div>
              <div className="rounded-lg bg-crema/40 p-2.5">
                <span className="font-bold text-charbon">Consonante +es :</span>
                <p className="text-charbon/75">pared → paredes ; león → leones ; flor → flores</p>
              </div>
              <div className="rounded-lg bg-crema/40 p-2.5">
                <span className="font-bold text-charbon">Consonante -z → -ces :</span>
                <p className="text-charbon/75">luz → luces ; pez → peces ; lápiz → lápices</p>
              </div>
              <div className="rounded-lg bg-crema/40 p-2.5">
                <span className="font-bold text-charbon">Llanas en -s (invariables) :</span>
                <p className="text-charbon/75">el lunes → los lunes ; el paraguas → los paraguas</p>
              </div>
            </div>
          </div>

          {/* 5. Fonctions syntaxiques & erreurs */}
          <div className="rounded-2xl border border-charbon/10 bg-crema/30 p-5">
            <h4 className="flex items-center gap-2 font-display text-base font-bold text-charbon">
              <AlertTriangle size={18} className="text-amarillo fill-amarillo" />
              <span>5. Funciones sintácticas & Errores frecuentes</span>
            </h4>
            <div className="mt-3 grid gap-3 sm:grid-cols-2 text-xs">
              <div>
                <p className="font-bold text-charbon mb-1">Funciones principales :</p>
                <ul className="space-y-1 text-charbon/80">
                  <li>• <strong>Sujeto:</strong> <em>Los estudiantes</em> leen.</li>
                  <li>• <strong>CD:</strong> Leyó <em>un libro</em> / Felicitó <em>a María</em>.</li>
                  <li>• <strong>CI:</strong> Regaló flores <em>a su madre</em>.</li>
                  <li>• <strong>Atributo:</strong> Elena es <em>profesora</em>.</li>
                  <li>• <strong>CC:</strong> Viajó a <em>Madrid</em> en <em>tren</em>.</li>
                  <li>• <strong>CN:</strong> La mesa <em>de madera</em>.</li>
                </ul>
              </div>
              <div>
                <p className="font-bold text-rojo mb-1">Errores a desterrar :</p>
                <ul className="space-y-1 text-charbon/80">
                  <li>• ❌ *La problema → ✔ <strong>El problema</strong></li>
                  <li>• ❌ *El mano → ✔ <strong>La mano</strong></li>
                  <li>• ❌ *El agua está limpio → ✔ <strong>El agua está limpia</strong></li>
                  <li>• ❌ *Los lápizes → ✔ <strong>Los lápices</strong></li>
                  <li>• ❌ *Los luneses → ✔ <strong>Los lunes</strong></li>
                  <li>• ❌ *Las estudiante → ✔ <strong>Las estudiantes</strong></li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Pied de page modal */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-charbon/10 pt-4">
          <span className="text-xs text-charbon/60">
            Aprende Español · Documento listo para descargar en PDF oficial A4
          </span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-charbon/15 bg-white px-4 py-2.5 text-xs font-bold text-charbon hover:bg-crema"
            >
              Cerrar
            </button>
            <a
              href={urlPdf}
              download="Resumen_El_Sustantivo.pdf"
              className="inline-flex items-center gap-2 rounded-xl bg-rojo px-5 py-2.5 text-xs font-bold text-white shadow-calida hover:bg-[#72111A]"
            >
              <Download size={14} />
              <span>Descargar PDF</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
