// Catégorie 01 — Fundamentos de la gramática (A1, 10 chapitres complets et progressifs)

import { CURSO_ALFABETO } from './cat01/alfabeto.js'
import { CURSO_PRONUNCIACION } from './cat01/pronunciacion.js'
import { CURSO_VOCALES_CONSONANTES } from './cat01/vocalesConsonantes.js'
import { CURSO_SILABAS } from './cat01/silabas.js'
import { CURSO_ACENTUACION } from './cat01/acentuacion.js'
import { CURSO_AGUDAS_LLANAS_ESDRUJULAS } from './cat01/agudasLlanasEsdrujulas.js'
import { CURSO_GENERO } from './cat01/genero.js'
import { CURSO_NUMERO } from './cat01/numero.js'
import { CURSO_CONCORDANCIA } from './cat01/concordancia.js'
import { CURSO_INTRODUCCION_LENGUA } from './cat01/introduccionLengua.js'

const BASE = import.meta.env.BASE_URL || '/'
const conImagen = (curso, archivoImagen, altImagen) => ({
  ...curso,
  archivoImagen,
  imagen: `${BASE}images/gramatica/${encodeURIComponent(archivoImagen)}`,
  altImagen,
})

export const CURSOS_CAT_01 = [
  conImagen(CURSO_ALFABETO, 'El alfabeto español.webp', 'Ilustración de las 27 letras del alfabeto español con su nombre (de la A a la Z, incluida la Ñ).'),
  conImagen(CURSO_PRONUNCIACION, 'La pronunciación española.png', 'Ilustración de pronunciación de la Z y C ante vocales: zapato, centro, cien, zoo, zumo.'),
  conImagen(CURSO_VOCALES_CONSONANTES, 'Las vocales y las consonantes.jpg', 'Ilustración de vocales y consonantes del español.'),
  conImagen(CURSO_SILABAS, 'Las sílabas.png', 'Ilustración de sílabas directas ma, me, mi, mo con ejemplos visuales.'),
  conImagen(CURSO_ACENTUACION, 'La acentuación.png', 'Infografía de reglas de acentuación: agudas, llanas, esdrújulas y sobresdrújulas.'),
  conImagen(CURSO_AGUDAS_LLANAS_ESDRUJULAS, 'Las palabras agudas, llanas y esdrújulas.webp', 'Esquema comparativo de palabras agudas, llanas y esdrújulas con ejemplos.'),
  conImagen(CURSO_GENERO, 'El género gramatical.webp', 'Ilustración del género gramatical en español: masculino y femenino.'),
  conImagen(CURSO_NUMERO, 'El número singular y plural.webp', 'Ilustración del número gramatical: singular (niño) y plural (niños).'),
  conImagen(CURSO_CONCORDANCIA, 'La concordancia gramatical.jfif', 'Ilustración de la concordancia gramatical representada por piezas de rompecabezas encajadas.'),
  conImagen(CURSO_INTRODUCCION_LENGUA, 'Introducción a la estructura de la lengua española.jpg', 'Esquema visual de la estructura de la lengua española.'),
]
