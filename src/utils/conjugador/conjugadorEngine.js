// =============================================================================
// MOTOR DE CONJUGACIÓN INTERACTIVA DEL ESPAÑOL
// Aprende Español · Motor Algorítmico y Catálogo Lexical
// =============================================================================

import {
  VERBOS_CATALOGO,
  DESINENCIAS_REGULARES,
  HABER_TIEMPOS,
  PERSONAS,
  TIEMPOS,
  MODOS,
} from './verbosDB.js'

// Normalización fonética y ortográfica (remueve acentos para búsqueda tolerante)
export function normalizarSinTildes(str) {
  if (!str) return ''
  return str
    .toLowerCase()
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
}

// Genera la conjugación regular para un verbo cualquiera dado su infinitivo
export function generarConjugacionRegular(infinitivo) {
  const norm = infinitivo.toLowerCase().trim()
  const esPronominal = norm.endsWith('se')
  const baseLimpia = esPronominal ? norm.slice(0, -2) : norm

  let grupo = null
  if (baseLimpia.endsWith('ar')) grupo = 'ar'
  else if (baseLimpia.endsWith('er')) grupo = 'er'
  else if (baseLimpia.endsWith('ir')) grupo = 'ir'

  if (!grupo) return null

  const raiz = baseLimpia.slice(0, -2)
  const des = DESINENCIAS_REGULARES[grupo]

  const pronombresReflexivos = ['me', 'te', 'se', 'nos', 'os', 'se']

  const aplicarDesinencias = (listaDes, esImperativo = false, esNegativo = false) => {
    return listaDes.map((d, idx) => {
      if (d === '—') return '—'
      let forma = ''
      if (esNegativo) {
        const parteDes = d.replace(/^no\s+/, '')
        forma = `no ${raiz}${parteDes}`
        if (esPronominal) forma = `no ${pronombresReflexivos[idx]} ${raiz}${parteDes}`
      } else {
        forma = `${raiz}${d}`
        if (esPronominal) {
          if (esImperativo) {
            // Enclítico para imperativo afirmativo
            const pronEncliticos = ['—', 'te', 'se', 'nos', 'os', 'se']
            // Ajustes ortográficos de imperativo pronominal
            let imperaRaiz = `${raiz}${d}`
            if (idx === 3 && imperaRaiz.endsWith('s')) imperaRaiz = imperaRaiz.slice(0, -1) // vámonos / levantémonos
            if (idx === 4 && imperaRaiz.endsWith('d')) imperaRaiz = imperaRaiz.slice(0, -1) // levantaos
            forma = `${imperaRaiz}${pronEncliticos[idx]}`
          } else {
            forma = `${pronombresReflexivos[idx]} ${forma}`
          }
        }
      }
      return forma
    })
  }

  const participio = esPronominal ? `${raiz}${des.participio}` : `${raiz}${des.participio}`
  const gerundio = esPronominal ? `${raiz}${des.gerundio}se` : `${raiz}${des.gerundio}`

  return {
    infinitivo: norm,
    traduccionFr: 'verbe régulier',
    grupo,
    tipo: esPronominal ? 'regular pronominal' : 'regular',
    descripcion: `Verbo regular de la ${grupo === 'ar' ? '1ª' : grupo === 'er' ? '2ª' : '3ª'} conjugación (-${grupo}).`,
    ejemplo: `Nosotros ${raiz}${des.indicativo.presente[3]} todos los días.`,
    esGeneradoRegular: true,
    formas: {
      indicativo: {
        presente: aplicarDesinencias(des.indicativo.presente),
        imperfecto: aplicarDesinencias(des.indicativo.imperfecto),
        indefinido: aplicarDesinencias(des.indicativo.indefinido),
        futuro: aplicarDesinencias(des.indicativo.futuro),
        condicional: aplicarDesinencias(des.indicativo.condicional),
      },
      subjuntivo: {
        presente: aplicarDesinencias(des.subjuntivo.presente),
        imperfecto_ra: aplicarDesinencias(des.subjuntivo.imperfecto_ra),
        imperfecto_se: aplicarDesinencias(des.subjuntivo.imperfecto_se),
        futuro: aplicarDesinencias(des.subjuntivo.futuro),
      },
      imperativo: {
        afirmativo: aplicarDesinencias(des.imperativo.afirmativo, true, false),
        negativo: aplicarDesinencias(des.imperativo.negativo, false, true),
      },
      gerundio,
      participio,
    },
  }
}

// Resuelve la estructura completa de un verbo (desde catálogo o generado)
export function resolverVerbo(infinitivo) {
  if (!infinitivo) return null
  const limpio = infinitivo.toLowerCase().trim()

  // 1. Buscar en catálogo exacto
  const encontrado = VERBOS_CATALOGO.find(
    (v) => v.infinitivo.toLowerCase() === limpio
  )

  if (encontrado) {
    if (encontrado.formas) return encontrado
    // Si está en catálogo como regular sin formas explícitas, generarlas
    const baseReg = generarConjugacionRegular(encontrado.infinitivo)
    return {
      ...encontrado,
      formas: {
        ...baseReg.formas,
        participio: encontrado.participioIrregular || baseReg.formas.participio,
      },
    }
  }

  // 2. Si no está en catálogo pero termina en -ar, -er, -ir o -se, generar regular
  const generado = generarConjugacionRegular(limpio)
  if (generado) return generado

  return null
}

// Búsqueda inteligente con sugerencias y tolerancia a errores
export function buscarVerbos(termino, limite = 10) {
  if (!termino || termino.trim().length === 0) {
    return VERBOS_CATALOGO.slice(0, limite)
  }

  const query = normalizarSinTildes(termino)

  // Coincidencias en catálogo
  const resultados = VERBOS_CATALOGO.filter((v) => {
    const infNorm = normalizarSinTildes(v.infinitivo)
    const frNorm = normalizarSinTildes(v.traduccionFr)
    return infNorm.includes(query) || frNorm.includes(query)
  })

  // Si no hay resultados pero es un infinitivo regular válido, ofrecer generarlo
  if (resultados.length === 0 && (query.endsWith('ar') || query.endsWith('er') || query.endsWith('ir') || query.endsWith('arse') || query.endsWith('erse') || query.endsWith('irse'))) {
    const reg = generarConjugacionRegular(termino)
    if (reg) return [reg]
  }

  return resultados.slice(0, limite)
}

// Extrae las seis formas conjugadas para un tiempo específico
export function obtenerConjugacionTiempo(verboObj, tiempoClave) {
  if (!verboObj || !verboObj.formas) return null

  const f = verboObj.formas
  const participio = f.participio || (verboObj.grupo === 'ar' ? `${verboObj.infinitivo.slice(0, -2)}ado` : `${verboObj.infinitivo.slice(0, -2)}ido`)

  // --- TIEMPOS SIMPLES INDICATIVO ---
  if (tiempoClave === 'presente') return f.indicativo?.presente
  if (tiempoClave === 'imperfecto') return f.indicativo?.imperfecto
  if (tiempoClave === 'indefinido') return f.indicativo?.indefinido
  if (tiempoClave === 'futuro') return f.indicativo?.futuro
  if (tiempoClave === 'condicional') return f.indicativo?.condicional

  // --- TIEMPOS COMPUESTOS INDICATIVO ---
  if (tiempoClave === 'perfecto_compuesto') {
    return HABER_TIEMPOS.presente.map((hab) => `${hab} ${participio}`)
  }
  if (tiempoClave === 'pluscuamperfecto') {
    return HABER_TIEMPOS.imperfecto.map((hab) => `${hab} ${participio}`)
  }
  if (tiempoClave === 'anterior') {
    return HABER_TIEMPOS.indefinido.map((hab) => `${hab} ${participio}`)
  }
  if (tiempoClave === 'futuro_compuesto') {
    return HABER_TIEMPOS.futuro.map((hab) => `${hab} ${participio}`)
  }
  if (tiempoClave === 'condicional_compuesto') {
    return HABER_TIEMPOS.condicional.map((hab) => `${hab} ${participio}`)
  }

  // --- TIEMPOS SUBJUNTIVO SIMPLES ---
  if (tiempoClave === 'subj_presente') return f.subjuntivo?.presente
  if (tiempoClave === 'subj_imperfecto_ra') return f.subjuntivo?.imperfecto_ra
  if (tiempoClave === 'subj_imperfecto_se') return f.subjuntivo?.imperfecto_se
  if (tiempoClave === 'subj_futuro') return f.subjuntivo?.futuro

  // --- TIEMPOS SUBJUNTIVO COMPUESTOS ---
  if (tiempoClave === 'subj_perfecto') {
    return HABER_TIEMPOS.subjuntivo_presente.map((hab) => `${hab} ${participio}`)
  }
  if (tiempoClave === 'subj_pluscuamperfecto_ra') {
    return HABER_TIEMPOS.subjuntivo_imperfecto_ra.map((hab) => `${hab} ${participio}`)
  }
  if (tiempoClave === 'subj_pluscuamperfecto_se') {
    return HABER_TIEMPOS.subjuntivo_imperfecto_se.map((hab) => `${hab} ${participio}`)
  }

  // --- IMPERATIVO ---
  if (tiempoClave === 'imperativo_afirmativo') return f.imperativo?.afirmativo
  if (tiempoClave === 'imperativo_negativo') return f.imperativo?.negativo

  return null
}

// Lista de verbos populares recomendados para el selector rápido
export const VERBOS_DESTACADOS = [
  'hablar',
  'comer',
  'vivir',
  'ser',
  'estar',
  'ir',
  'tener',
  'hacer',
  'poder',
  'querer',
  'decir',
  'venir',
  'ver',
  'saber',
  'dar',
  'levantarse',
]
