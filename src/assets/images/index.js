import sustantivoSvg from './sustantivo.svg'
import adjetivoSvg from './adjetivo.svg'
import verboSvg from './verbo.svg'
import adverbioSvg from './adverbio.svg'
import pronombreSvg from './pronombre.svg'
import determinanteSvg from './determinante.svg'
import preposicionSvg from './preposicion.svg'
import conjuncionSvg from './conjuncion.svg'
import interjeccionSvg from './interjeccion.svg'

export const IMAGENES_CLASES = {
  sustantivo: {
    src: sustantivoSvg,
    alt: 'Ilustración pedagógica del sustantivo: personas, animales, objetos y lugares.',
    titulo: 'El Sustantivo',
  },
  adjetivo: {
    src: adjetivoSvg,
    alt: 'Ilustración pedagógica del adjetivo: características y cualidades como grande, pequeño y bonito.',
    titulo: 'El Adjetivo',
  },
  verbo: {
    src: verboSvg,
    alt: 'Ilustración pedagógica del verbo: acciones como correr, comer y escribir.',
    titulo: 'El Verbo',
  },
  adverbio: {
    src: adverbioSvg,
    alt: 'Ilustración pedagógica del adverbio: manera o modo, tiempo y lugar.',
    titulo: 'El Adverbio',
  },
  pronombre: {
    src: pronombreSvg,
    alt: 'Ilustración pedagógica del pronombre: personas y situaciones comunicativas que sustituyen al nombre.',
    titulo: 'El Pronombre',
  },
  determinante: {
    src: determinanteSvg,
    alt: 'Ilustración pedagógica del determinante: ejemplos visuales que acompañan y concretan al nombre.',
    titulo: 'El Determinante',
  },
  preposicion: {
    src: preposicionSvg,
    alt: 'Ilustración pedagógica de la preposición: relaciones espaciales y situaciones de posición.',
    titulo: 'La Preposición',
  },
  conjuncion: {
    src: conjuncionSvg,
    alt: 'Ilustración pedagógica de la conjunción: elementos enlazados entre sí para unir oraciones.',
    titulo: 'La Conjunción',
  },
  interjeccion: {
    src: interjeccionSvg,
    alt: 'Ilustración pedagógica de la interjección: emociones vivas y reacciones exclamativas.',
    titulo: 'La Interjección',
  },
}

export function getImagenClase(claseId) {
  return IMAGENES_CLASES[claseId] || IMAGENES_CLASES.sustantivo
}

export default IMAGENES_CLASES

