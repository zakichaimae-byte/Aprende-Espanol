import { useState } from 'react'
import {
  BookOpen,
  Compass,
  Sparkles,
  Layers,
  HelpCircle,
  AlertTriangle,
  Check,
  X,
  Volume2,
  ListOrdered,
  ChevronRight,
  ExternalLink,
  Table as TableIcon,
  Lightbulb,
} from 'lucide-react'
import AudioButton from './AudioButton.jsx'

const SeccionCard = ({ id, numero, titulo, badge, children }) => (
  <section id={id} className="mt-14 scroll-mt-24 border-t border-charbon/10 pt-10">
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-charbon/10 pb-4 mb-6">
      <div className="flex items-center gap-3">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-crema font-display text-sm font-bold text-rojo ring-1 ring-charbon/10">
          {numero}
        </span>
        <h2 className="font-display text-2xl font-extrabold text-charbon sm:text-3xl">
          {titulo}
        </h2>
      </div>
      {badge && (
        <span className="self-start rounded-full bg-crema px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-terracotta ring-1 ring-charbon/10 sm:self-auto">
          {badge}
        </span>
      )}
    </div>
    <div className="space-y-6">{children}</div>
  </section>
)

export default function CursoSustantivoDetallado({
  curso,
  mostrarFr,
  pronunciar,
  estaReproduciendo,
  detener,
}) {
  const [tabClasificacion, setTabClasificacion] = useState('A')

  const p1 = curso.parte1
  const p2 = curso.parte2
  const p3 = curso.parte3
  const p4 = curso.parte4
  const p5 = curso.parte5
  const p6 = curso.parte6
  const p7 = curso.parte7
  const p8 = curso.parte8
  const p9 = curso.parte9

  return (
    <div className="space-y-8">
      {/* =====================================================================
          PARTE 1 — ¿QUÉ ES EL SUSTANTIVO?
          ===================================================================== */}
      <SeccionCard id="parte1" numero="1" titulo="¿Qué es el sustantivo?" badge="Fundamentos">
        {/* Définitions académique & accessible */}
        <div className="space-y-4">
          <div className="rounded-2xl border-2 border-rojo/20 bg-rojo/5 p-6">
            <span className="text-xs font-bold uppercase tracking-wider text-rojo">
              Definición académica (Real Academia Española - RAE) :
            </span>
            <p className="mt-2 font-display text-lg font-bold text-charbon leading-relaxed">
              {p1.definicionAcademica}
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-charbon/10 bg-white p-5 shadow-sm">
              <span className="text-xs font-bold uppercase tracking-wider text-charbon/60">
                Explicación simplificada para principiantes :
              </span>
              <p className="mt-2 text-sm leading-relaxed text-charbon/80">
                {p1.definicionSencilla}
              </p>
            </div>

            <div className="rounded-2xl border border-charbon/10 bg-white p-5 shadow-sm">
              <span className="text-xs font-bold uppercase tracking-wider text-terracotta">
                Explication et équivalence en français (FR) :
              </span>
              <p className="mt-2 text-sm leading-relaxed text-charbon/80 italic">
                {p1.explicacionFr}
              </p>
            </div>
          </div>
        </div>

        {/* Rol primordial en la lengua */}
        <div className="rounded-2xl border border-charbon/10 bg-crema/40 p-5">
          <div className="flex items-center gap-2">
            <Compass size={18} className="text-rojo" />
            <h3 className="font-display text-base font-bold text-charbon">
              El rol del sustantivo en la lengua española
            </h3>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-charbon/80">
            {p1.rolEnLaLengua}
          </p>
        </div>

        {/* Ce qu'il désigne : Grille des catégories */}
        <div>
          <h3 className="font-display text-lg font-bold text-charbon mb-3">
            ¿Qué realidades designa el sustantivo?
          </h3>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {p1.queDesigna.map((cat, idx) => (
              <div key={idx} className="rounded-xl border border-charbon/10 bg-white p-4 shadow-sm">
                <span className="font-display text-sm font-bold text-rojo">
                  ✦ {cat.tipo}
                </span>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {cat.ejemplos.map((ej) => (
                    <span
                      key={ej}
                      onClick={() => pronunciar(ej)}
                      title={`Toca para escuchar «${ej}»`}
                      className="cursor-pointer rounded-lg bg-crema px-2 py-0.5 text-xs font-semibold text-charbon hover:bg-amarillo transition-colors"
                    >
                      {ej}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Comment reconnaître un sustantivo : 3 tests */}
        <div className="rounded-2xl border border-charbon/10 bg-white p-5 shadow-sm">
          <h3 className="flex items-center gap-2 font-display text-base font-bold text-charbon border-b border-charbon/10 pb-2">
            <Lightbulb size={18} className="text-amarillo fill-amarillo" />
            <span>Cómo reconocer un sustantivo en una oración (3 pruebas prácticas)</span>
          </h3>
          <div className="mt-4 grid gap-3 sm:grid-cols-3 text-xs">
            {p1.comoReconocerlo.map((item, idx) => (
              <div key={idx} className="rounded-xl bg-crema/30 p-3.5 border border-charbon/5">
                <p className="font-bold text-charbon">{item.nombre}</p>
                <p className="mt-1 text-charbon/75 leading-relaxed">{item.descripcion}</p>
                <p className="mt-2 font-medium text-rojo italic">{item.ejemplo}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Phrases complètes avec analyse pédagogique */}
        <div>
          <h3 className="font-display text-lg font-bold text-charbon mb-3">
            Frases modelo con análisis explicativo
          </h3>
          <div className="space-y-3">
            {p1.frasesModelo.map((f, idx) => (
              <div key={idx} className="rounded-2xl border border-charbon/10 bg-white p-5 shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <div>
                    <p className="font-display text-lg font-bold text-charbon">
                      « {f.oracion} »
                    </p>
                    <p className="text-xs italic text-charbon/60 mt-0.5">
                      FR : {f.traduccionFr}
                    </p>
                  </div>
                  <AudioButton
                    texto={f.oracion}
                    pronunciar={pronunciar}
                    estaReproduciendo={estaReproduciendo}
                    variant="chip"
                    label="Escuchar"
                  />
                </div>
                <div className="mt-3 rounded-xl bg-crema/40 p-3 text-xs sm:text-sm text-charbon/80 leading-relaxed border-l-4 border-rojo">
                  <span className="font-bold text-rojo">¿Por qué son sustantivos? : </span>
                  <span>{f.analisis}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </SeccionCard>

      {/* =====================================================================
          PARTE 2 — CLASIFICACIÓN DE LOS SUSTANTIVOS
          ===================================================================== */}
      <SeccionCard id="parte2" numero="2" titulo="Clasificación de los sustantivos" badge="Taxonomía">
        <p className="text-sm leading-relaxed text-charbon/80">
          {p2.introduccion}
        </p>

        {/* Navigation entre les 6 classifications */}
        <div className="flex flex-wrap gap-2">
          {p2.grupos.map((g) => (
            <button
              key={g.letra}
              type="button"
              onClick={() => setTabClasificacion(g.letra)}
              className={`rounded-xl px-4 py-2 text-xs font-bold transition-all ${
                tabClasificacion === g.letra
                  ? 'bg-rojo text-white shadow-calida'
                  : 'bg-crema/60 text-charbon/80 hover:bg-crema border border-charbon/10'
              }`}
            >
              <span>{g.letra}. {g.titulo.split(' y ')[0]}</span>
            </button>
          ))}
        </div>

        {/* Détail du groupe sélectionné */}
        {(() => {
          const g = p2.grupos.find((item) => item.letra === tabClasificacion) || p2.grupos[0]
          return (
            <div className="rounded-2xl border-2 border-charbon/10 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between border-b border-charbon/10 pb-3">
                <h3 className="font-display text-xl font-bold text-charbon">
                  {g.letra}. {g.titulo}
                </h3>
                <span className="rounded-full bg-crema px-3 py-0.5 text-xs font-bold text-terracotta">
                  Categoría {g.letra} de 6
                </span>
              </div>

              <div className="mt-4 space-y-3 text-sm leading-relaxed text-charbon/85">
                <div className="rounded-xl bg-crema/30 p-4">
                  <strong className="text-rojo">Definición : </strong>
                  <span>{g.definicion}</span>
                </div>
                <div className="rounded-xl bg-niebla p-4">
                  <strong className="text-charbon">Diferencias y claves de uso : </strong>
                  <span>{g.diferencias}</span>
                </div>
              </div>

              {/* 5+ Exemples pertinents */}
              <div className="mt-5">
                <span className="text-xs font-bold uppercase tracking-wider text-charbon/60">
                  Cinco o más ejemplos contrastados :
                </span>
                <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
                  {g.ejemplos.map((ej, idx) => (
                    <div key={idx} className="rounded-xl border border-charbon/10 bg-crema/20 p-3 text-xs">
                      <div className="flex items-center justify-between font-bold text-charbon">
                        <span>{ej.com || ej.conc || ej.ind || ej.cont || ej.sim || ej.prim}</span>
                        <span className="text-rojo">vs.</span>
                        <span className="text-rojo">{ej.prop || ej.abs || ej.col || ej.incont || ej.comp || ej.der}</span>
                      </div>
                      <p className="mt-1 text-charbon/70 italic">{ej.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Phrases d'application */}
              <div className="mt-5 border-t border-charbon/10 pt-4">
                <span className="text-xs font-bold uppercase tracking-wider text-charbon/60">
                  Frases de aplicación en contexto :
                </span>
                <div className="mt-2 space-y-2">
                  {g.frases.map((frase, idx) => (
                    <div key={idx} className="flex items-center justify-between rounded-xl bg-crema/40 p-3 text-xs sm:text-sm">
                      <div>
                        <span className="font-bold text-charbon">« {frase.esp} »</span>
                        {mostrarFr && (
                          <p className="text-xs italic text-charbon/60 mt-0.5">FR : {frase.fr}</p>
                        )}
                      </div>
                      <AudioButton texto={frase.esp} pronunciar={pronunciar} estaReproduciendo={estaReproduciendo} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )
        })()}

        {/* Note pédagogique d'indépendance multi-catégorie */}
        <div className="rounded-2xl border border-oliva/30 bg-oliva/5 p-5">
          <div className="flex items-center gap-2">
            <Sparkles size={18} className="text-oliva" />
            <h3 className="font-display text-base font-bold text-oliva">
              Principio de independencia clasificatoria (Multi-pertenencia)
            </h3>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-charbon/80">
            Las clasificaciones son independientes entre sí: <strong>un mismo sustantivo pertenece simultáneamente a varias clases</strong>. Por ejemplo, analicemos el sustantivo «perro»:
          </p>
          <div className="mt-3 flex flex-wrap gap-2 text-xs font-bold">
            <span className="rounded-lg bg-white px-2.5 py-1 text-charbon border border-charbon/10">1. Común (no propio)</span>
            <span className="rounded-lg bg-white px-2.5 py-1 text-charbon border border-charbon/10">2. Concreto (no abstracto)</span>
            <span className="rounded-lg bg-white px-2.5 py-1 text-charbon border border-charbon/10">3. Individual (no colectivo)</span>
            <span className="rounded-lg bg-white px-2.5 py-1 text-charbon border border-charbon/10">4. Contable (no incontable)</span>
            <span className="rounded-lg bg-white px-2.5 py-1 text-charbon border border-charbon/10">5. Simple (no compuesto)</span>
            <span className="rounded-lg bg-white px-2.5 py-1 text-charbon border border-charbon/10">6. Primitivo (no derivado)</span>
          </div>
        </div>

        {/* Tableau comparatif intégral */}
        <div className="overflow-hidden rounded-2xl border border-charbon/10 bg-white shadow-sm">
          <div className="bg-crema/60 px-5 py-3 border-b border-charbon/10">
            <h3 className="font-display text-base font-bold text-charbon">
              {p2.cuadroResumenClasificacion.titulo}
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[500px] text-left text-xs sm:text-sm">
              <thead className="bg-charbon text-white">
                <tr>
                  {p2.cuadroResumenClasificacion.cabeceras.map((c, idx) => (
                    <th key={idx} className="px-4 py-3 font-bold">{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-charbon/10">
                {p2.cuadroResumenClasificacion.filas.map((fila, idx) => (
                  <tr key={idx} className={idx % 2 ? 'bg-crema/30' : 'bg-white'}>
                    <td className="px-4 py-3 font-bold text-rojo">{fila[0]}</td>
                    <td className="px-4 py-3 text-charbon">{fila[1]}</td>
                    <td className="px-4 py-3 text-charbon/80">{fila[2]}</td>
                    <td className="px-4 py-3 text-charbon/80">{fila[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </SeccionCard>

      {/* =====================================================================
          PARTE 3 — EL GÉNERO DE LOS SUSTANTIVOS
          ===================================================================== */}
      <SeccionCard id="parte3" numero="3" titulo="El género de los sustantivos" badge="Morfología">
        <p className="text-sm leading-relaxed text-charbon/80">
          {p3.definicion}
        </p>

        <div className="space-y-6">
          {p3.secciones.map((sec, idx) => (
            <div key={idx} className="rounded-2xl border border-charbon/10 bg-white p-5 shadow-sm">
              <h3 className="font-display text-base sm:text-lg font-bold text-charbon border-b border-charbon/10 pb-2">
                {sec.subtitulo}
              </h3>
              <div className="mt-3 text-sm leading-relaxed text-charbon/85 whitespace-pre-line">
                {sec.contenido}
              </div>
            </div>
          ))}
        </div>

        {/* Tableau récapitulatif des genres */}
        <div className="overflow-hidden rounded-2xl border border-charbon/10 bg-white shadow-sm">
          <div className="bg-crema/60 px-5 py-3 border-b border-charbon/10">
            <h3 className="font-display text-base font-bold text-charbon">
              {p3.tablaGeneros.titulo}
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[500px] text-left text-xs sm:text-sm">
              <thead className="bg-charbon text-white">
                <tr>
                  {p3.tablaGeneros.cabeceras.map((c, idx) => (
                    <th key={idx} className="px-4 py-3 font-bold">{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-charbon/10">
                {p3.tablaGeneros.filas.map((fila, idx) => (
                  <tr key={idx} className={idx % 2 ? 'bg-crema/30' : 'bg-white'}>
                    <td className="px-4 py-3 font-bold text-rojo">{fila[0]}</td>
                    <td className="px-4 py-3 font-semibold text-charbon">{fila[1]}</td>
                    <td className="px-4 py-3 text-charbon/80">{fila[2]}</td>
                    <td className="px-4 py-3 text-charbon/80 italic">{fila[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </SeccionCard>

      {/* =====================================================================
          PARTE 4 — EL NÚMERO DE LOS SUSTANTIVOS
          ===================================================================== */}
      <SeccionCard id="parte4" numero="4" titulo="El número de los sustantivos" badge="Singular / Plural">
        <p className="text-sm leading-relaxed text-charbon/80">
          {p4.definicion}
        </p>

        <div className="space-y-4">
          {p4.reglas.map((r, idx) => (
            <div key={idx} className="rounded-2xl border border-charbon/10 bg-white p-5 shadow-sm">
              <h3 className="font-display text-base font-bold text-charbon">
                {r.caso}
              </h3>
              <p className="mt-1 text-sm font-semibold text-rojo">
                Regla: {r.regla}
              </p>
              <div className="mt-3 flex flex-wrap gap-2 text-xs">
                {r.ejemplos.map((ej, m) => (
                  <span key={m} className="rounded-lg bg-crema px-2.5 py-1 text-charbon border border-charbon/10">
                    {ej}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Tableau du pluriel : Singulier | Pluriel | Règle appliquée */}
        <div className="overflow-hidden rounded-2xl border border-charbon/10 bg-white shadow-sm">
          <div className="bg-crema/60 px-5 py-3 border-b border-charbon/10">
            <h3 className="font-display text-base font-bold text-charbon">
              {p4.tablaPlurales.titulo}
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[500px] text-left text-xs sm:text-sm">
              <thead className="bg-charbon text-white">
                <tr>
                  {p4.tablaPlurales.cabeceras.map((c, idx) => (
                    <th key={idx} className="px-4 py-3 font-bold">{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-charbon/10">
                {p4.tablaPlurales.filas.map((fila, idx) => (
                  <tr key={idx} className={idx % 2 ? 'bg-crema/30' : 'bg-white'}>
                    <td className="px-4 py-3 font-bold text-charbon">{fila[0]}</td>
                    <td className="px-4 py-3 font-bold text-rojo">{fila[1]}</td>
                    <td className="px-4 py-3 text-charbon/80">{fila[2]}</td>
                    <td className="px-4 py-3 text-charbon/60 italic">{fila[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </SeccionCard>

      {/* =====================================================================
          PARTE 5 — SUSTANTIVOS SEGÚN SU FORMACIÓN
          ===================================================================== */}
      <SeccionCard id="parte5" numero="5" titulo="Sustantivos según su formación" badge="Morfología léxica">
        <p className="text-sm leading-relaxed text-charbon/80">
          {p5.definicion}
        </p>

        <div className="grid gap-4 sm:grid-cols-2">
          {p5.apartados.map((ap, idx) => (
            <div key={idx} className="rounded-2xl border border-charbon/10 bg-white p-5 shadow-sm">
              <h3 className="font-display text-base font-bold text-charbon border-b border-charbon/10 pb-2">
                {ap.nombre}
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-charbon/75 leading-relaxed">
                {ap.descripcion}
              </p>
              <ul className="mt-3 space-y-1.5 text-xs text-charbon/80">
                {ap.ejemplos.map((ej, m) => (
                  <li key={m} className="flex items-start gap-1.5">
                    <span className="text-rojo font-bold">•</span>
                    <span>{ej}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </SeccionCard>

      {/* =====================================================================
          PARTE 6 — LA FUNCIÓN DEL SUSTANTIVO EN LA ORACIÓN
          ===================================================================== */}
      <SeccionCard id="parte6" numero="6" titulo="La función del sustantivo en la oración" badge="Sintaxis">
        {/* Alerte fondamentale : classe vs fonction */}
        <div className="rounded-2xl border-2 border-amarillo/60 bg-amarillo/10 p-5">
          <div className="flex items-start gap-3">
            <AlertTriangle size={20} className="text-amarillo shrink-0 mt-0.5 fill-amarillo" />
            <div>
              <h3 className="font-display text-base font-bold text-charbon">
                ¡Advertencia lingüística cardinal!
              </h3>
              <p className="mt-1 text-sm text-charbon/80 leading-relaxed">
                {p6.advertenciaFundamental}
              </p>
            </div>
          </div>
        </div>

        {/* Les 6 fonctions syntaxiques */}
        <div className="space-y-4">
          {p6.funciones.map((f, idx) => (
            <div key={idx} className="rounded-2xl border border-charbon/10 bg-white p-5 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-charbon/10 pb-2">
                <h3 className="font-display text-base sm:text-lg font-bold text-rojo">
                  {f.nombre}
                </h3>
                <span className="text-xs font-semibold text-charbon/60 italic">
                  Pregunta guía: {f.preguntaGuia}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-charbon/85">
                {f.definicion}
              </p>

              {/* Exemple complet analysé */}
              <div className="mt-3 rounded-xl bg-crema/40 p-3.5 text-xs sm:text-sm">
                <div className="flex items-center justify-between">
                  <p className="font-bold text-charbon">
                    « {f.ejemploEsp} »
                  </p>
                  <AudioButton texto={f.ejemploEsp} pronunciar={pronunciar} estaReproduciendo={estaReproduciendo} />
                </div>
                {mostrarFr && (
                  <p className="text-xs italic text-charbon/60 mt-0.5">
                    FR : {f.traduccionFr}
                  </p>
                )}
                <p className="mt-2 text-xs text-charbon/75 border-t border-charbon/10 pt-2">
                  <strong className="text-rojo">Análisis morfosintáctico:</strong> {f.explicacion}
                </p>
              </div>
            </div>
          ))}
        </div>
      </SeccionCard>

      {/* =====================================================================
          PARTE 7 — EL SUSTANTIVO Y SUS ACOMPAÑANTES
          ===================================================================== */}
      <SeccionCard id="parte7" numero="7" titulo="El sustantivo y sus acompañantes" badge="Sintagma Nominal">
        <div className="rounded-2xl border border-charbon/10 bg-white p-5 shadow-sm">
          <h3 className="font-display text-base font-bold text-charbon">
            Estructura canónica del Sintagma Nominal (SN)
          </h3>
          <p className="mt-2 text-sm font-mono text-rojo font-bold bg-crema/60 p-3 rounded-xl">
            {p7.estructura}
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          {p7.elementos.map((elem, idx) => (
            <div key={idx} className="rounded-2xl border border-charbon/10 bg-white p-5 shadow-sm">
              <h4 className="font-display text-sm font-bold text-charbon">
                {elem.tipo}
              </h4>
              <p className="mt-1 text-xs text-charbon/70 leading-relaxed">
                {elem.descripcion}
              </p>
              <div className="mt-3 space-y-1 text-xs font-semibold text-rojo">
                {elem.ejemplos.map((ej, m) => (
                  <p key={m}>• {ej}</p>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-3">
          {p7.reglasConcordancia.map((r, idx) => (
            <div key={idx} className="rounded-2xl border border-charbon/10 bg-crema/30 p-5">
              <h4 className="font-display text-base font-bold text-charbon">
                ✦ {r.titulo}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-charbon/80 whitespace-pre-line">
                {r.contenido}
              </p>
            </div>
          ))}
        </div>
      </SeccionCard>

      {/* =====================================================================
          PARTE 8 — PARTICULARIDADES Y ERRORES FRECUENTES
          ===================================================================== */}
      <SeccionCard id="parte8" numero="8" titulo="Particularidades y errores frecuentes" badge="¡Cuidado!">
        {/* Tableau comparatif des erreurs */}
        <div className="overflow-hidden rounded-2xl border border-charbon/10 bg-white shadow-sm">
          <div className="bg-crema/60 px-5 py-3 border-b border-charbon/10">
            <h3 className="font-display text-base font-bold text-charbon">
              Tabla de incorrecciones típicas: Error | Forma correcta | Explicación
            </h3>
          </div>
          <div className="divide-y divide-charbon/10">
            {p8.errores.map((e, idx) => (
              <div key={idx} className="p-4 sm:p-5 hover:bg-crema/10 transition-colors">
                <div className="grid gap-2 sm:grid-cols-2">
                  <p className="flex items-start gap-2 text-rojo font-medium text-sm">
                    <X size={16} className="mt-0.5 shrink-0" />
                    <span className="line-through decoration-rojo/50">{e.mal}</span>
                  </p>
                  <div className="flex items-center justify-between">
                    <p className="flex items-start gap-2 text-oliva font-bold text-sm">
                      <Check size={16} className="mt-0.5 shrink-0" />
                      <span>{e.bien}</span>
                    </p>
                    <AudioButton texto={e.bien} pronunciar={pronunciar} estaReproduciendo={estaReproduciendo} />
                  </div>
                </div>
                <p className="mt-2 rounded-xl bg-niebla p-3 text-xs text-charbon/80">
                  {e.explicacion}
                </p>
                {mostrarFr && e.explicacionFr && (
                  <p className="mt-1 px-3 text-xs italic text-charbon/60">
                    FR : {e.explicacionFr}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Confusions fréquentes éclaircies */}
        <div className="space-y-3">
          <h3 className="font-display text-lg font-bold text-charbon">
            Las cinco confusiones más recurrentes entre estudiantes
          </h3>
          <div className="grid gap-3 sm:grid-cols-2">
            {p8.confusionesFrecuentes.map((c, idx) => (
              <div key={idx} className="rounded-2xl border border-charbon/10 bg-white p-5 shadow-sm">
                <h4 className="font-display text-sm font-bold text-rojo">
                  {c.confusion}
                </h4>
                <p className="mt-2 text-xs sm:text-sm text-charbon/80 leading-relaxed">
                  {c.aclaracion}
                </p>
              </div>
            ))}
          </div>
        </div>
      </SeccionCard>

      {/* =====================================================================
          PARTE 9 — EJEMPLOS DE ANÁLISIS GRAMATICAL (10 PHRASES)
          ===================================================================== */}
      <SeccionCard id="parte9" numero="9" titulo="Ejemplos de análisis gramatical" badge="10 Oraciones completas">
        <p className="text-sm leading-relaxed text-charbon/80">
          A continuación se presenta el análisis morfosintáctico riguroso de diez oraciones reales. En cada una se identifican los sustantivos, su género, su número, su categorización semántica y su función oracional.
        </p>

        <div className="space-y-4">
          {p9.oraciones.map((item) => (
            <div key={item.numero} className="rounded-2xl border border-charbon/10 bg-white p-5 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-charbon/10 pb-3">
                <div>
                  <span className="font-display text-xs font-bold uppercase tracking-wider text-rojo">
                    Oración modelo #{item.numero}
                  </span>
                  <p className="font-display text-lg font-bold text-charbon mt-0.5">
                    « {item.oracion} »
                  </p>
                  <p className="text-xs italic text-charbon/60">
                    FR : {item.traduccionFr}
                  </p>
                </div>
                <AudioButton texto={item.oracion} pronunciar={pronunciar} estaReproduciendo={estaReproduciendo} />
              </div>

              {/* Sustantivos identificados y analizados */}
              <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {item.analisis.map((sust, idx) => (
                  <div key={idx} className="rounded-xl border border-charbon/10 bg-crema/30 p-3.5 text-xs">
                    <div className="flex items-center justify-between font-bold">
                      <span className="font-display text-sm text-rojo">
                        « {sust.palabra} »
                      </span>
                      <span className="text-[11px] text-charbon/70 font-semibold">
                        {sust.generoNumero}
                      </span>
                    </div>
                    <p className="mt-1.5 text-charbon/80">
                      <strong>Categoría:</strong> {sust.categoria}
                    </p>
                    <p className="mt-1 text-charbon/80">
                      <strong>Función sintáctica:</strong> {sust.funcion}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </SeccionCard>
    </div>
  )
}
