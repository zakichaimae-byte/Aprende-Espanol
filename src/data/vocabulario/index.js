// Repositorio central de vocabulario general y especializado.
import { CATEGORIAS_GENERAL, VOCABULARIO_GENERAL } from './general.js'
import { CATEGORIAS_TURISMO, VOCABULARIO_TURISMO } from './turismo.js'
import { CATEGORIAS_TECNOLOGIA, VOCABULARIO_TECNOLOGIA } from './tecnologia.js'
import { CATEGORIAS_DATA_TURISMO, VOCABULARIO_DATA_TURISMO } from './dataTurismo.js'

const BASE = import.meta.env.BASE_URL || '/'
const imgVocabulario = (archivo) => (archivo ? `${BASE}images/Vocabulario/${encodeURIComponent(archivo)}` : null)

export const DOMINIOS_VOCABULARIO = [
  {
    id: 'general',
    titulo: 'Vocabulario General',
    subtitulo: '18 temas cotidianos: saludos, familia, comida, viajes, salud, ciudad y cultura',
    icono: 'BookOpen',
    acento: 'rojo',
    archivoImagen: 'vocabularo general.png',
    imagen: imgVocabulario('vocabularo general.png'),
    categorias: CATEGORIAS_GENERAL,
    palabras: VOCABULARIO_GENERAL,
  },
  {
    id: 'turismo',
    titulo: 'Español para el Turismo',
    subtitulo: 'Hotelería, agencias, transporte, sostenibilidad y atención al visitante',
    icono: 'Globe',
    acento: 'rojo',
    archivoImagen: 'turismo.jpg',
    imagen: imgVocabulario('turismo.jpg'),
    categorias: CATEGORIAS_TURISMO,
    palabras: VOCABULARIO_TURISMO,
  },
  {
    id: 'tecnologia',
    titulo: 'Español para la Tecnología y los Datos',
    subtitulo: 'Programación, bases de datos, IA, Machine Learning, Cloud y Big Data',
    icono: 'Zap',
    acento: 'terracotta',
    archivoImagen: 'los datos.jpg',
    imagen: imgVocabulario('los datos.jpg'),
    categorias: CATEGORIAS_TECNOLOGIA,
    palabras: VOCABULARIO_TECNOLOGIA,
  },
  {
    id: 'data-turismo',
    titulo: 'Data aplicada al Turismo',
    subtitulo: 'Ocupación, RevPAR, previsión de demanda, reputación online y segmentación',
    icono: 'Gauge',
    acento: 'oliva',
    archivoImagen: 'data applicada et turismo.jpg',
    imagen: imgVocabulario('data applicada et turismo.jpg'),
    categorias: CATEGORIAS_DATA_TURISMO,
    palabras: VOCABULARIO_DATA_TURISMO,
  },
]

export const VOCABULARIO_COMPLETO = [
  ...VOCABULARIO_GENERAL,
  ...VOCABULARIO_TURISMO,
  ...VOCABULARIO_TECNOLOGIA,
  ...VOCABULARIO_DATA_TURISMO,
]

export const NIVELES_VOCABULARIO = ['A1', 'A2', 'B1', 'B2', 'C1']

export function getDominioVocabulario(id) {
  return DOMINIOS_VOCABULARIO.find((d) => d.id === id) || null
}
