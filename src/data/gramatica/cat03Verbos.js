// Catégorie 03 — Los verbos y la conjugación (A1–B1, 15 leçons détaillées)
import { VERB_01_QUE_ES } from './cat03/queEsVerbo.js'
import { VERB_02_INFINITIVOS } from './cat03/infinitivos.js'
import { VERB_03_PRONOMBRES_SUJETO } from './cat03/pronombresSujeto.js'
import { VERB_04_PRESENTE_INDICATIVO } from './cat03/presenteIndicativo.js'
import { VERB_05_VERBOS_REGULARES } from './cat03/verbosRegulares.js'
import { VERB_06_VERBOS_IRREGULARES } from './cat03/verbosIrregulares.js'
import { VERB_07_REFLEXIVOS } from './cat03/reflexivos.js'
import { VERB_08_PRONOMINALES } from './cat03/pronominales.js'
import { VERB_09_SER_Y_ESTAR } from './cat03/serYEstar.js'
import { VERB_10_TENER_HACER_IR } from './cat03/tenerHacerIr.js'
import { VERB_11_FUTURO_PROXIMO } from './cat03/futuroProximo.js'
import { VERB_12_FUTURO_SIMPLE } from './cat03/futuroSimple.js'
import { VERB_13_CONDICIONAL_SIMPLE } from './cat03/condicionalSimple.js'
import { VERB_14_IMPERATIVO } from './cat03/imperativo.js'
import { VERB_15_PERIFRASIS_VERBALES } from './cat03/perifrasisVerbales.js'

const BASE = import.meta.env.BASE_URL || '/'
const conImagen = (curso, archivoImagen, altImagen) =>
  archivoImagen
    ? {
        ...curso,
        archivoImagen,
        imagen: `${BASE}images/gramatica/${encodeURIComponent(archivoImagen)}`,
        altImagen,
      }
    : curso

export const CURSOS_CAT_03 = [
  VERB_01_QUE_ES,
  conImagen(VERB_02_INFINITIVOS, 'Los infinitivos -AR, -ER e -IR.png', 'Infografía de los infinitivos en -AR, -ER e -IR con ejemplos visuales.'),
  conImagen(VERB_03_PRONOMBRES_SUJETO, 'Los pronombres sujeto.png', 'Infografía de los pronombres sujeto: yo, tú, él/ella, nosotros, vosotros, ellos/ellas.'),
  conImagen(VERB_04_PRESENTE_INDICATIVO, 'El presente de indicativo.png', 'Infografía del presente de indicativo con modelos -AR, -ER, -IR y ejemplos.'),
  conImagen(VERB_05_VERBOS_REGULARES, 'Los verbos regulares.png', 'Infografía completa de conjugación de los verbos regulares hablar, comer y vivir.'),
  VERB_06_VERBOS_IRREGULARES,
  conImagen(VERB_07_REFLEXIVOS, 'Los verbos reflexivos.png', 'Infografía de los verbos reflexivos: lavarse, vestirse, divertirse y pronombres reflexivos.'),
  conImagen(VERB_08_PRONOMINALES, 'Los verbos pronominales.png', 'Infografía de los verbos pronominales: arrepentirse, quejarse, alegrarse, vestirse.'),
  conImagen(VERB_09_SER_Y_ESTAR, 'Los verbos ser y estar.png', 'Infografía comparativa de ser y estar: identidad y origen frente a estado y ubicación.'),
  conImagen(VERB_10_TENER_HACER_IR, 'Los verbos tener, hacer e ir.png', 'Infografía completa de los verbos irregulares tener, hacer e ir en presente.'),
  conImagen(VERB_11_FUTURO_PROXIMO, 'El futuro próximo ir a + infinitivo.png', 'Infografía del futuro próximo ir a + infinitivo con conjugación de ir y ejemplos.'),
  VERB_12_FUTURO_SIMPLE,
  VERB_13_CONDICIONAL_SIMPLE,
  VERB_14_IMPERATIVO,
  VERB_15_PERIFRASIS_VERBALES,
]
