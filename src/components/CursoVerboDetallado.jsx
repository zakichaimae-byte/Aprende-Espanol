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
  Table as TableIcon,
  Lightbulb,
  Clock,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Bookmark,
  Zap,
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

export default function CursoVerboDetallado({
  curso,
  mostrarFr,
  pronunciar,
  estaReproduciendo,
  detener,
}) {
  const [tabIrregulares, setTabIrregulares] = useState(0)
  const [tabTiemposReg, setTabTiemposReg] = useState('presente')
  const [tabPasados, setTabPasados] = useState(0)

  const p1 = curso.parte1
  const p2 = curso.parte2
  const p3 = curso.parte3
  const p4 = curso.parte4
  const p5 = curso.parte5
  const p6 = curso.parte6
  const p7 = curso.parte7
  const p8 = curso.parte8
  const p9 = curso.parte9
  const p10 = curso.parte10
  const p11 = curso.parte11
  const p12 = curso.parte12
  const p13 = curso.parte13
  const p14 = curso.parte14

  return (
    <div className="space-y-8">
      {/* =====================================================================
          PARTE 1 — ¿QUÉ ES EL VERBO?
          ===================================================================== */}
      {p1 && (
        <SeccionCard id="parte1" numero="1" titulo="¿Qué es el verbo?" badge="Fundamentos">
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
                  Explicación pedagógica para estudiantes :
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

          {/* Ce qu'il exprime : Actions, états, changements, processus */}
          <div className="mt-6">
            <h3 className="font-display text-lg font-bold text-charbon">
              ¿Qué puede expresar un verbo en español?
            </h3>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {p1.roles.map((r, i) => (
                <div key={i} className="rounded-xl border border-charbon/10 bg-crema/40 p-4">
                  <span className="font-bold text-rojo">{r.tipo}</span>
                  <p className="mt-1 text-xs text-charbon/75">{r.descripcion}</p>
                  <p className="mt-2 text-xs font-mono font-semibold text-charbon">{r.ejemplos}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Comment reconnaître un verbe */}
          <div className="rounded-2xl border border-charbon/10 bg-crema/30 p-5">
            <h4 className="font-display text-base font-bold text-charbon flex items-center gap-2">
              <CheckCircle2 size={18} className="text-oliva" />
              <span>Cómo reconocer un verbo en la oración</span>
            </h4>
            <ul className="mt-3 space-y-2 text-xs sm:text-sm text-charbon/80">
              {p1.comoReconocerlo.map((cr, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-rojo font-bold">✦</span>
                  <span>{cr}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Phrases modèles avec analyse */}
          <div className="space-y-3">
            <h4 className="font-display text-base font-bold text-charbon">
              Ejemplos comentados con traducción y análisis morfosintáctico :
            </h4>
            <div className="grid gap-3 sm:grid-cols-2">
              {p1.ejemplosAnalizados.map((ej, i) => (
                <div key={i} className="rounded-2xl border border-charbon/10 bg-white p-4 shadow-sm">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-display text-base font-bold text-charbon">{ej.oracion}</p>
                      {(mostrarFr || ej.traduccionFr) && (
                        <p className="text-xs italic text-charbon/60">FR : {ej.traduccionFr}</p>
                      )}
                    </div>
                    <AudioButton
                      texto={ej.oracion}
                      pronunciar={pronunciar}
                      detener={detener}
                      estaReproduciendo={estaReproduciendo}
                      variant="chip"
                    />
                  </div>
                  <div className="mt-3 rounded-xl bg-crema/60 p-2.5 text-xs text-charbon/80">
                    <p>
                      <strong className="text-rojo">Verbo : </strong>
                      <span className="font-mono font-bold text-charbon">{ej.verbo}</span> ({ej.infinitivo})
                    </p>
                    <p className="mt-1 text-charbon/70">{ej.analisis}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </SeccionCard>
      )}

      {/* =====================================================================
          PARTE 2 — PRONOMBRES PERSONALES Y PERSONAS GRAMATICALES
          ===================================================================== */}
      {p2 && (
        <SeccionCard id="parte2" numero="2" titulo="Los pronombres personales y personas gramaticales" badge="Sujeto y flexión">
          <div className="rounded-2xl border border-charbon/10 bg-white p-5 shadow-sm">
            <p className="text-sm text-charbon/80 leading-relaxed">{p2.introduccion}</p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-charbon/10 bg-white shadow-sm">
            <div className="border-b border-charbon/10 bg-crema/60 px-5 py-3">
              <h3 className="font-display text-base font-bold text-charbon">
                Cuadro completo de los pronombres personales sujeto en español
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[550px] text-left text-sm">
                <thead className="bg-charbon text-white text-xs uppercase tracking-wider">
                  <tr>
                    <th className="px-4 py-3">Persona gramatical</th>
                    <th className="px-4 py-3">Pronombre</th>
                    <th className="px-4 py-3">Traduction FR</th>
                    <th className="px-4 py-3">Uso y particularidad cultural</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-charbon/10">
                  {p2.tablaPronombres.map((pr, i) => (
                    <tr key={i} className={i % 2 ? 'bg-crema/20' : 'bg-white'}>
                      <td className="px-4 py-3 font-semibold text-charbon text-xs">{pr.persona}</td>
                      <td className="px-4 py-3 font-mono font-bold text-rojo">
                        <span className="inline-flex items-center gap-1.5">
                          <span>{pr.pronombre}</span>
                          <button
                            type="button"
                            onClick={() => pronunciar(pr.pronombre)}
                            title={`Escuchar ${pr.pronombre}`}
                            className="text-charbon/30 hover:text-rojo"
                          >
                            🔊
                          </button>
                        </span>
                      </td>
                      <td className="px-4 py-3 text-xs italic text-charbon/75">{pr.traduccionFr}</td>
                      <td className="px-4 py-3 text-xs text-charbon/80">{pr.uso}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* El fenómeno "pro-drop" */}
          <div className="space-y-3">
            <h4 className="font-display text-base font-bold text-charbon">
              ¿Cuándo se omite y cuándo se usa el pronombre en español?
            </h4>
            <div className="grid gap-3 sm:grid-cols-3">
              {p2.reglasProDrop.map((rg, i) => (
                <div key={i} className="rounded-2xl border border-charbon/10 bg-crema/40 p-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-terracotta">{rg.regla}</span>
                  <p className="mt-2 font-mono font-bold text-charbon text-sm">{rg.ejemplo}</p>
                  <p className="mt-1 text-xs text-charbon/75">{rg.motivo}</p>
                </div>
              ))}
            </div>
          </div>
        </SeccionCard>
      )}

      {/* =====================================================================
          PARTE 3 — EL INFINITIVO Y LAS 3 CONJUGACIONES
          ===================================================================== */}
      {p3 && (
        <SeccionCard id="parte3" numero="3" titulo="El infinitivo y las tres conjugaciones (-AR, -ER, -IR)" badge="Clasificación">
          <p className="text-sm text-charbon/80 leading-relaxed">{p3.introduccion}</p>

          <div className="grid gap-5 md:grid-cols-3">
            {p3.grupos.map((g, i) => (
              <div
                key={i}
                className="flex flex-col justify-between rounded-2xl border border-charbon/10 bg-white p-5 shadow-sm transition-all hover:shadow-editorial hover:-translate-y-0.5"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-charbon/10 pb-3">
                    <h3 className="font-display text-lg font-bold text-charbon">{g.grupo}</h3>
                    <span className="rounded-full bg-crema px-2.5 py-1 font-mono text-xs font-bold text-rojo">
                      VT: {g.vocalTematica}
                    </span>
                  </div>
                  <p className="mt-3 text-xs sm:text-sm text-charbon/80 leading-relaxed">
                    {g.caracteristicas}
                  </p>

                  <div className="mt-4">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-charbon/50">
                      Verbos frecuentes :
                    </span>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {g.verbosFrecuentes.map((v) => (
                        <span
                          key={v}
                          onClick={() => pronunciar(v)}
                          title={`Toca para escuchar ${v}`}
                          className="cursor-pointer rounded-lg bg-crema px-2 py-0.5 text-xs font-medium text-charbon hover:bg-amarillo transition-colors"
                        >
                          {v}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-5 rounded-xl border border-charbon/10 bg-crema/40 p-3 text-xs">
                  <p className="font-semibold text-charbon">{g.ejemploOracion}</p>
                  {(mostrarFr || g.ejemploFr) && (
                    <p className="mt-0.5 italic text-charbon/60">FR : {g.ejemploFr}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </SeccionCard>
      )}

      {/* =====================================================================
          PARTE 4 — LA ESTRUCTURA DEL VERBO
          ===================================================================== */}
      {p4 && (
        <SeccionCard id="parte4" numero="4" titulo="La estructura del verbo: raíz y desinencias" badge="Morfología">
          <p className="text-sm text-charbon/80 leading-relaxed">{p4.introduccion}</p>

          <div className="grid gap-4 sm:grid-cols-3">
            {p4.componentes.map((c, i) => (
              <div key={i} className="rounded-2xl border border-charbon/10 bg-white p-5 shadow-sm">
                <span className="rounded-md bg-crema px-2 py-1 font-display text-xs font-bold text-rojo">
                  {c.termino}
                </span>
                <p className="mt-2 text-xs sm:text-sm font-medium text-charbon">{c.funcion}</p>
                <div className="mt-3 rounded-xl bg-crema/40 p-2.5 text-xs">
                  <p className="font-bold text-terracotta">¿Cómo encontrarla?</p>
                  <p className="mt-0.5 text-charbon/75">{c.comoEncontrarla}</p>
                  <p className="mt-1.5 font-mono text-[11px] font-semibold text-charbon">{c.ejemplos}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Desglose gráfico de cantábamos */}
          <div className="rounded-3xl border-2 border-rojo/20 bg-gradient-to-r from-crema/40 via-white to-crema/40 p-6 shadow-sm">
            <h4 className="font-display text-base font-bold text-charbon text-center">
              Desglose morfológico ejemplar : <span className="text-rojo font-mono font-extrabold text-xl">cant-á-ba-mos</span>
            </h4>
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {p4.desgloseEjemplo.segmentos.map((seg, i) => (
                <div key={i} className="flex flex-col items-center rounded-2xl border border-charbon/10 bg-white p-4 text-center shadow-sm">
                  <span className="font-mono text-2xl font-extrabold text-rojo">{seg.parte}</span>
                  <span className="mt-1 rounded-full bg-crema px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-charbon">
                    {seg.tipo}
                  </span>
                  <p className="mt-2 text-xs text-charbon/75 leading-tight">{seg.significado}</p>
                </div>
              ))}
            </div>
          </div>
        </SeccionCard>
      )}

      {/* =====================================================================
          PARTE 5 — LOS MODOS VERBALES
          ===================================================================== */}
      {p5 && (
        <SeccionCard id="parte5" numero="5" titulo="Los modos verbales y formas no personales" badge="Semántica verbal">
          <p className="text-sm text-charbon/80 leading-relaxed">{p5.introduccion}</p>

          <div className="grid gap-4 md:grid-cols-3">
            {p5.modos.map((m, i) => (
              <div key={i} className="rounded-2xl border border-charbon/10 bg-white p-5 shadow-sm">
                <div className="border-b border-charbon/10 pb-3">
                  <h3 className="font-display text-lg font-bold text-charbon">{m.nombre}</h3>
                  <span className="text-xs font-semibold text-terracotta">{m.caracter}</span>
                </div>
                <p className="mt-3 text-xs sm:text-sm text-charbon/80 leading-relaxed">{m.explicacion}</p>
                <div className="mt-4 space-y-1.5 rounded-xl bg-crema/40 p-3 text-xs">
                  {m.ejemplos.map((ej, j) => (
                    <p key={j} className="text-charbon/85">
                      <span className="text-rojo font-bold">▪ </span>
                      <span>{ej}</span>
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Formas no personales */}
          <div className="mt-6 rounded-2xl border border-charbon/10 bg-crema/30 p-5">
            <h4 className="font-display text-base font-bold text-charbon">
              Las 3 formas no personales (Infinitivo, Gerundio, Participio)
            </h4>
            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              {p5.formasNoPersonales.map((fn, i) => (
                <div key={i} className="rounded-xl border border-charbon/10 bg-white p-4">
                  <h5 className="font-bold text-rojo text-sm">{fn.nombre}</h5>
                  <p className="mt-1 text-xs text-charbon/75">{fn.funciones}</p>
                  <p className="mt-2 text-xs font-mono font-medium text-charbon">{fn.ejemplo}</p>
                </div>
              ))}
            </div>
          </div>
        </SeccionCard>
      )}

      {/* =====================================================================
          PARTE 6 — EL SISTEMA DE TIEMPOS VERBALES
          ===================================================================== */}
      {p6 && (
        <SeccionCard id="parte6" numero="6" titulo="El sistema de los tiempos verbales (Simples y compuestos)" badge="Arquitectura temporal">
          <p className="text-sm text-charbon/80 leading-relaxed">{p6.introduccion}</p>

          <div className="rounded-2xl border-2 border-amarillo/40 bg-amarillo/15 p-5">
            <div className="flex items-start gap-3">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-amarillo text-charbon">
                <AlertTriangle size={18} />
              </span>
              <div>
                <h4 className="font-display text-sm font-bold text-charbon uppercase tracking-wider">
                  ¡Regla fundamental de la RAE para los tiempos compuestos!
                </h4>
                <p className="mt-1 text-xs sm:text-sm text-charbon/85 leading-relaxed">
                  {p6.reglaInvariabilidadParticipio}
                </p>
              </div>
            </div>
          </div>

          {/* Tableaux des temps de l'indicatif */}
          <div className="overflow-hidden rounded-2xl border border-charbon/10 bg-white shadow-sm">
            <div className="border-b border-charbon/10 bg-crema/60 px-5 py-3">
              <h3 className="font-display text-base font-bold text-charbon">
                Tiempos del Modo Indicativo (Simples y Compuestos)
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[500px] text-left text-sm">
                <thead className="bg-charbon text-white text-xs uppercase tracking-wider">
                  <tr>
                    <th className="px-4 py-3">Tiempo verbal</th>
                    <th className="px-4 py-3">Tipo</th>
                    <th className="px-4 py-3">Ejemplo (cantar / comer / vivir)</th>
                    <th className="px-4 py-3">Traducción FR de referencia</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-charbon/10">
                  {p6.tiemposIndicativo.map((t, i) => (
                    <tr key={i} className={i % 2 ? 'bg-crema/20' : 'bg-white'}>
                      <td className="px-4 py-3 font-bold text-charbon text-xs sm:text-sm">{t.tiempo}</td>
                      <td className="px-4 py-3">
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                            t.tipo === 'Simple' ? 'bg-crema text-terracotta' : 'bg-rojo/10 text-rojo'
                          }`}
                        >
                          {t.tipo}
                        </span>
                      </td>
                      <td className="px-4 py-3 font-mono font-medium text-xs sm:text-sm text-charbon">
                        {t.ejemplo}
                      </td>
                      <td className="px-4 py-3 text-xs italic text-charbon/70">{t.traduccionFr}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </SeccionCard>
      )}

      {/* =====================================================================
          PARTE 7 — MODELOS COMPLETOS DE VERBOS REGULARES
          ===================================================================== */}
      {p7 && (
        <SeccionCard id="parte7" numero="7" titulo="Modelos completos de verbos regulares" badge="Paradigmas canónicos">
          <p className="text-sm text-charbon/80 leading-relaxed">{p7.introduccion}</p>

          {/* Onglets de sélection du temps */}
          <div className="flex flex-wrap items-center gap-2 border-b border-charbon/10 pb-3" role="tablist">
            <span className="text-xs font-bold uppercase tracking-wider text-charbon/60 mr-2">
              Seleccionar tiempo :
            </span>
            {[
              { id: 'presente', label: 'Presente' },
              { id: 'indefinido', label: 'Pret. Indefinido' },
              { id: 'imperfecto', label: 'Pret. Imperfecto' },
              { id: 'futuro', label: 'Futuro Simple' },
              { id: 'condicional', label: 'Condicional Simple' },
              { id: 'presenteSubj', label: 'Presente Subjuntivo' },
            ].map((tb) => (
              <button
                key={tb.id}
                type="button"
                onClick={() => setTabTiemposReg(tb.id)}
                className={`rounded-xl px-3 py-1.5 text-xs font-bold transition-all ${
                  tabTiemposReg === tb.id
                    ? 'bg-rojo text-white shadow-calida'
                    : 'bg-white border border-charbon/15 text-charbon/80 hover:bg-crema'
                }`}
              >
                {tb.label}
              </button>
            ))}
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {p7.modelos.map((m, i) => (
              <div key={i} className="overflow-hidden rounded-2xl border border-charbon/10 bg-white shadow-sm">
                <div className="border-b border-charbon/10 bg-crema/60 px-4 py-3">
                  <h4 className="font-display text-sm font-bold text-charbon">{m.verbo}</h4>
                  <span className="text-[11px] font-mono text-terracotta">Raíz: {m.raiz}</span>
                </div>
                <div className="p-4 space-y-2">
                  {['yo', 'tú', 'él / ella', 'nosotros', 'vosotros', 'ellos'].map((persona, j) => {
                    const forma = m[tabTiemposReg]?.[j] || '—'
                    return (
                      <div key={j} className="flex items-center justify-between text-xs py-1 border-b border-charbon/5 last:border-0">
                        <span className="text-charbon/60 font-medium">{persona}</span>
                        <div className="flex items-center gap-1.5">
                          <span className="font-mono font-bold text-charbon">{forma}</span>
                          <button
                            type="button"
                            onClick={() => pronunciar(`${persona} ${forma}`)}
                            title={`Escuchar ${persona} ${forma}`}
                            className="text-charbon/30 hover:text-rojo"
                          >
                            🔊
                          </button>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        </SeccionCard>
      )}

      {/* =====================================================================
          PARTE 8 — VERBOS IRREGULARES Y SUS FAMILIAS
          ===================================================================== */}
      {p8 && (
        <SeccionCard id="parte8" numero="8" titulo="Los verbos irregulares y sus familias lingüísticas" badge="Irregularidades organizadas">
          <p className="text-sm text-charbon/80 leading-relaxed">{p8.introduccion}</p>

          <div className="flex flex-wrap gap-2 border-b border-charbon/10 pb-3" role="tablist">
            {p8.familias.map((f, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setTabIrregulares(i)}
                className={`rounded-xl px-3 py-1.5 text-xs font-bold transition-all ${
                  tabIrregulares === i
                    ? 'bg-charbon text-white shadow-sm'
                    : 'bg-white border border-charbon/15 text-charbon/80 hover:bg-crema'
                }`}
              >
                {f.tipo.split(' ')[0]} {f.tipo.split(' ')[1]}
              </button>
            ))}
          </div>

          <div className="rounded-2xl border border-charbon/10 bg-white p-6 shadow-sm">
            <h3 className="font-display text-xl font-bold text-charbon">
              {p8.familias[tabIrregulares].tipo}
            </h3>
            <p className="mt-2 text-sm text-charbon/80 leading-relaxed">
              {p8.familias[tabIrregulares].explicacion}
            </p>

            <div className="mt-5 space-y-3">
              {p8.familias[tabIrregulares].subtipos.map((st, i) => (
                <div key={i} className="rounded-xl border border-charbon/10 bg-crema/30 p-4">
                  <span className="font-display text-xs font-bold uppercase tracking-wider text-rojo">
                    {st.cambio}
                  </span>
                  <p className="mt-1 font-mono text-sm font-semibold text-charbon">
                    {st.verbos}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </SeccionCard>
      )}

      {/* =====================================================================
          PARTE 9 — VERBOS REFLEXIVOS Y PRONOMINALES
          ===================================================================== */}
      {p9 && (
        <SeccionCard id="parte9" numero="9" titulo="Verbos reflexivos, recíprocos y pronominales" badge="Pronombres reflexivos">
          <p className="text-sm text-charbon/80 leading-relaxed">{p9.introduccion}</p>

          <div className="grid gap-4 sm:grid-cols-3">
            {p9.tiposDeUso.map((tu, i) => (
              <div key={i} className="rounded-2xl border border-charbon/10 bg-white p-5 shadow-sm">
                <span className="font-display text-base font-bold text-rojo">{tu.tipo}</span>
                <p className="mt-2 text-xs sm:text-sm text-charbon/80">{tu.significado}</p>
                <p className="mt-3 text-xs font-mono font-medium text-terracotta">{tu.ejemplos}</p>
                <div className="mt-3 rounded-lg bg-crema/50 p-2 text-xs italic text-charbon">
                  «{tu.frase}»
                </div>
              </div>
            ))}
          </div>

          {/* Posición del pronombre: Proclisis vs Enclisis */}
          <div className="rounded-2xl border border-charbon/10 bg-crema/40 p-5">
            <h4 className="font-display text-base font-bold text-charbon">
              Regla de oro: ¿Dónde se coloca el pronombre en español?
            </h4>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {p9.reglasPosicionPronombre.map((rp, i) => (
                <div key={i} className="rounded-xl border border-charbon/10 bg-white p-4">
                  <span className="font-bold text-rojo text-xs uppercase tracking-wider">{rp.posicion}</span>
                  <p className="mt-1 text-xs text-charbon/75">{rp.regla}</p>
                  <p className="mt-2 text-xs font-mono font-bold text-charbon">{rp.ejemplo}</p>
                </div>
              ))}
            </div>
          </div>
        </SeccionCard>
      )}

      {/* =====================================================================
          PARTE 10 — SER, ESTAR Y HABER
          ===================================================================== */}
      {p10 && (
        <SeccionCard id="parte10" numero="10" titulo="SER, ESTAR y HABER: La trilogía fundamental" badge="La gran distinción">
          <p className="text-sm text-charbon/80 leading-relaxed">{p10.introduccion}</p>

          <div className="grid gap-5 md:grid-cols-2">
            {/* SER */}
            <div className="rounded-2xl border-2 border-rojo/20 bg-white p-5 shadow-sm">
              <div className="border-b border-rojo/20 pb-3">
                <h3 className="font-display text-xl font-bold text-rojo">SER</h3>
                <p className="text-xs text-charbon/70">{p10.analisisSer.titulo}</p>
              </div>
              <ul className="mt-4 space-y-2.5 text-xs sm:text-sm">
                {p10.analisisSer.usos.map((u, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-rojo font-bold">✔</span>
                    <div>
                      <strong className="text-charbon">{u.uso} : </strong>
                      <span className="font-mono text-charbon/85">{u.ej}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* ESTAR */}
            <div className="rounded-2xl border-2 border-terracotta/20 bg-white p-5 shadow-sm">
              <div className="border-b border-terracotta/20 pb-3">
                <h3 className="font-display text-xl font-bold text-terracotta">ESTAR</h3>
                <p className="text-xs text-charbon/70">{p10.analisisEstar.titulo}</p>
              </div>
              <ul className="mt-4 space-y-2.5 text-xs sm:text-sm">
                {p10.analisisEstar.usos.map((u, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-terracotta font-bold">✔</span>
                    <div>
                      <strong className="text-charbon">{u.uso} : </strong>
                      <span className="font-mono text-charbon/85">{u.ej}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Adjetivos que cambian de significado con SER vs ESTAR */}
          <div className="overflow-hidden rounded-2xl border border-charbon/10 bg-white shadow-sm">
            <div className="border-b border-charbon/10 bg-crema/60 px-5 py-3">
              <h3 className="font-display text-base font-bold text-charbon">
                Adjetivos con cambio radical de significado con SER y con ESTAR
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[500px] text-left text-xs sm:text-sm">
                <thead className="bg-charbon text-white uppercase tracking-wider text-[11px]">
                  <tr>
                    <th className="px-4 py-3">Adjetivo</th>
                    <th className="px-4 py-3 text-rojo bg-charbon/90">Con SER (Esencia / Definición)</th>
                    <th className="px-4 py-3 text-terracotta bg-charbon/90">Con ESTAR (Estado / Circunstancia)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-charbon/10">
                  {p10.cambioDeSignificado.map((cs, i) => (
                    <tr key={i} className={i % 2 ? 'bg-crema/20' : 'bg-white'}>
                      <td className="px-4 py-3 font-bold text-charbon font-mono">{cs.adjetivo}</td>
                      <td className="px-4 py-3 text-charbon/90 font-medium">{cs.ser}</td>
                      <td className="px-4 py-3 text-charbon/90 font-medium">{cs.estar}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Distinción HAY vs ESTÁ */}
          <div className="rounded-2xl border border-charbon/10 bg-crema/40 p-5">
            <h4 className="font-display text-base font-bold text-charbon">
              {p10.distincionHaberEstar.titulo}
            </h4>
            <p className="mt-2 text-xs sm:text-sm text-charbon/80 leading-relaxed">
              {p10.distincionHaberEstar.explicacion}
            </p>
            <div className="mt-3 space-y-1.5 text-xs font-mono font-semibold text-charbon">
              {p10.distincionHaberEstar.ejemplos.map((ej, i) => (
                <p key={i} className="text-terracotta">▪ {ej}</p>
              ))}
            </div>
          </div>
        </SeccionCard>
      )}

      {/* =====================================================================
          PARTE 11 — PERÍFRASIS VERBALES
          ===================================================================== */}
      {p11 && (
        <SeccionCard id="parte11" numero="11" titulo="Las perífrasis verbales indispensables" badge="Estructuras complejas">
          <p className="text-sm text-charbon/80 leading-relaxed">{p11.introduccion}</p>

          <div className="grid gap-3.5 sm:grid-cols-2">
            {p11.categorias.map((pf, i) => (
              <div key={i} className="rounded-2xl border border-charbon/10 bg-white p-4 shadow-sm">
                <span className="text-[11px] font-bold uppercase tracking-wider text-charbon/50">
                  {pf.nombre}
                </span>
                <p className="mt-1 font-mono text-sm font-bold text-rojo">{pf.formula}</p>
                <p className="mt-1 text-xs text-charbon/75">{pf.uso}</p>
                <p className="mt-2 rounded-lg bg-crema/40 p-2 text-xs font-medium text-charbon">
                  {pf.ejemplo}
                </p>
              </div>
            ))}
          </div>
        </SeccionCard>
      )}

      {/* =====================================================================
          PARTE 12 — LA VOZ PASIVA Y CONSTRUCCIONES CON SE
          ===================================================================== */}
      {p12 && (
        <SeccionCard id="parte12" numero="12" titulo="La voz pasiva y las construcciones con «SE»" badge="Sintaxis">
          <p className="text-sm text-charbon/80 leading-relaxed">{p12.introduccion}</p>

          <div className="grid gap-4 sm:grid-cols-3">
            {p12.tipos.map((tp, i) => (
              <div key={i} className="rounded-2xl border border-charbon/10 bg-white p-5 shadow-sm">
                <h4 className="font-display text-sm font-bold text-rojo">{tp.nombre}</h4>
                <p className="mt-2 text-xs font-mono font-medium text-charbon/80 bg-crema/40 p-2 rounded-lg">
                  {tp.formula}
                </p>
                <p className="mt-2 text-xs text-charbon/75">{tp.uso}</p>
                <p className="mt-3 text-xs italic font-semibold text-charbon">{tp.ejemplo}</p>
              </div>
            ))}
          </div>
        </SeccionCard>
      )}

      {/* =====================================================================
          PARTE 13 — ERRORES FRECUENTES Y FALSOS AMIGOS
          ===================================================================== */}
      {p13 && (
        <SeccionCard id="parte13" numero="13" titulo="Errores frecuentes y trampas a evitar" badge="¡Alerta gramatical!">
          <p className="text-sm text-charbon/80 leading-relaxed">{p13.introduccion}</p>

          <div className="grid gap-3.5 sm:grid-cols-2">
            {p13.lista.map((err, i) => (
              <div key={i} className="rounded-2xl border border-charbon/10 bg-white p-4 shadow-sm">
                <div className="flex items-center justify-between border-b border-charbon/10 pb-2">
                  <span className="flex items-center gap-1.5 text-rojo font-bold text-xs line-through">
                    <X size={15} />
                    <span>{err.mal}</span>
                  </span>
                  <span className="flex items-center gap-1.5 text-oliva font-bold text-xs">
                    <Check size={15} />
                    <span>{err.bien}</span>
                  </span>
                </div>
                <p className="mt-2.5 text-xs text-charbon/80 leading-relaxed">{err.explicacion}</p>
                {(mostrarFr || err.fr) && (
                  <p className="mt-1 text-[11px] italic text-charbon/60">FR : {err.fr}</p>
                )}
              </div>
            ))}
          </div>
        </SeccionCard>
      )}

      {/* =====================================================================
          PARTE 14 — GUÍA DEFINITIVA DE LOS TIEMPOS DEL PASADO
          ===================================================================== */}
      {p14 && (
        <SeccionCard id="parte14" numero="14" titulo="Guía maestra de los tiempos del pasado" badge="Contraste aspectual">
          <p className="text-sm text-charbon/80 leading-relaxed">{p14.introduccion}</p>

          <div className="grid gap-4 sm:grid-cols-2">
            {p14.tiempos.map((tp, i) => (
              <div key={i} className="rounded-2xl border border-charbon/10 bg-white p-5 shadow-sm">
                <div className="border-b border-charbon/10 pb-3">
                  <h3 className="font-display text-base font-bold text-charbon">{tp.nombre}</h3>
                  <span className="font-mono text-xs font-bold text-rojo">{tp.formas}</span>
                </div>
                <p className="mt-2 text-xs sm:text-sm text-charbon/80">{tp.valorAspectual}</p>

                <div className="mt-3">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-charbon/50">
                    Marcadores temporales típicos :
                  </span>
                  <div className="mt-1.5 flex flex-wrap gap-1">
                    {tp.marcadores.map((m) => (
                      <span key={m} className="rounded-md bg-crema px-2 py-0.5 text-[11px] font-mono text-charbon">
                        {m}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-4 rounded-xl bg-crema/40 p-2.5 text-xs">
                  <p className="font-semibold text-charbon">{tp.ejemplo}</p>
                  {(mostrarFr || tp.ejemploFr) && (
                    <p className="mt-0.5 italic text-charbon/60">FR : {tp.ejemploFr}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Exemple intégré de contraste */}
          <div className="rounded-2xl border-2 border-rojo/20 bg-gradient-to-r from-crema/50 via-white to-crema/50 p-5">
            <h4 className="font-display text-base font-bold text-charbon">
              Ejemplo integrador de contraste de los cuatro pasados en una sola narración :
            </h4>
            <p className="mt-2 font-display text-sm font-semibold text-charbon italic">
              «{p14.ejemploContrasteIntegrado.oracion}»
            </p>
            <div className="mt-3 grid gap-1.5 sm:grid-cols-2 text-xs text-charbon/80">
              {p14.ejemploContrasteIntegrado.analisis.map((an, i) => (
                <p key={i} className="bg-white/80 p-2 rounded-lg border border-charbon/5">
                  <span className="text-rojo font-bold">▪ </span>
                  <span>{an}</span>
                </p>
              ))}
            </div>
          </div>
        </SeccionCard>
      )}
    </div>
  )
}
