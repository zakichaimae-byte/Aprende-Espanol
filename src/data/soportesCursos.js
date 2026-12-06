// Configuración centralizada de soportes pedagógicos de los estudiantes (PowerPoint / PDF)
// y fichas de resumen descargables para las nueve clases de palabras.
// 
// Para añadir una presentación real:
// 1. Coloca el archivo en public/documentos/presentaciones/ (ej. El_Sustantivo.pptx o El_Sustantivo.pdf)
// 2. En este archivo, cambia `disponible: true` y pon el nombre exacto en `archivo`.
// 3. El sitio mostrará automáticamente el visor (si es PDF) y el botón de descarga del archivo original intacto.

const BASE = import.meta.env.BASE_URL || '/'

export const SOPORTES_CURSOS = {
  sustantivo: {
    claseId: 'sustantivo',
    titulo: 'Presentación: El Sustantivo en Español',
    subtitulo: 'Diapositivas oficiales elaboradas por el equipo de estudiantes',
    disponible: false, // Cambiar a true cuando se coloque el archivo en public/documentos/presentaciones/
    archivo: 'Presentacion_El_Sustantivo.pptx', // Nombre del archivo en public/documentos/presentaciones/
    tipo: 'pptx', // 'pptx' | 'pdf'
    tamano: 'En preparación',
    autores: 'Lucía Morales, Mateo Benítez y Elena Ramos',
    descripcion: 'Diapositivas completas con esquemas visuales, formación del género y número, casos especiales y actividades guiadas.',
    resumenPdf: {
      archivo: 'Resumen_El_Sustantivo.pdf',
      titulo: 'Ficha de Síntesis A4: El Sustantivo',
      disponible: true,
    },
  },

  adjetivo: {
    claseId: 'adjetivo',
    titulo: 'Presentación: El Adjetivo y sus Grados',
    subtitulo: 'Diapositivas pedagógicas del curso universitario',
    disponible: false,
    archivo: 'Presentacion_El_Adjetivo.pptx',
    tipo: 'pptx',
    tamano: 'En preparación',
    autores: 'Lucía Morales, Mateo Benítez y Elena Ramos',
    descripcion: 'Presentación detallada sobre la concordancia, la posición antes y después del sustantivo, comparativos y superlativos.',
    resumenPdf: {
      archivo: 'Resumen_El_Adjetivo.pdf',
      titulo: 'Ficha de Síntesis A4: El Adjetivo',
    },
  },

  verbo: {
    claseId: 'verbo',
    titulo: 'LOS VERBOS EN ESPAÑOL',
    subtitulo: 'Presentación didáctica oficial del curso universitario · 58 diapositivas',
    disponible: true,
    urlCanva: 'https://canva.link/frdnnemsere4pfi',
    tipo: 'canva',
    diapositivas: 58,
    tamano: '58 diapositivas interactivas',
    autores: 'Equipo pedagógico de filología hispánica',
    descripcion: 'Presentación de referencia con 58 diapositivas: definición del verbo, pronombres personales, conjugaciones en -AR, -ER e -IR, presente de indicativo, verbos regulares y con alternancia vocálica, verbos reflexivos, la distinción SER vs. ESTAR, verbos de alta frecuencia (TENER, IR, HACER, VENIR), pretérito perfecto simple, futuro y ejercicios con soluciones.',
    archivo: 'Presentacion_El_Verbo.pptx',
    resumenPdf: {
      archivo: 'Resumen_El_Verbo.pdf',
      titulo: 'Ficha de Síntesis A4: El Verbo',
      disponible: true,
    },
  },

  adverbio: {
    claseId: 'adverbio',
    titulo: 'Presentación: El Adverbio y su Invariabilidad',
    subtitulo: 'Diapositivas didácticas sobre funciones y formación',
    disponible: false,
    archivo: 'Presentacion_El_Adverbio.pptx',
    tipo: 'pptx',
    tamano: 'En preparación',
    autores: 'Mateo Benítez, Lucía Morales y Elena Ramos',
    descripcion: 'Clasificación semántica (lugar, tiempo, modo, cantidad...), formación en -mente y grados adverbiales.',
    resumenPdf: {
      archivo: 'Resumen_El_Adverbio.pdf',
      titulo: 'Ficha de Síntesis A4: El Adverbio',
    },
  },

  pronombre: {
    claseId: 'pronombre',
    titulo: 'Presentación: Los Pronombres en Español',
    subtitulo: 'Sustitución nominal, pronombres personales y enclisis',
    disponible: false,
    archivo: 'Presentacion_El_Pronombre.pptx',
    tipo: 'pptx',
    tamano: 'En preparación',
    autores: 'Mateo Benítez, Lucía Morales y Elena Ramos',
    descripcion: 'Cuadro integral de pronombres sujeto, objeto directo (OD), indirecto (OI), reflexivos y reglas de colocación.',
    resumenPdf: {
      archivo: 'Resumen_El_Pronombre.pdf',
      titulo: 'Ficha de Síntesis A4: El Pronombre',
    },
  },

  determinante: {
    claseId: 'determinante',
    titulo: 'Presentación: Los Determinantes y Artículos',
    subtitulo: 'Actualización y cuantificación del sustantivo',
    disponible: false,
    archivo: 'Presentacion_El_Determinante.pptx',
    tipo: 'pptx',
    tamano: 'En preparación',
    autores: 'Lucía Morales, Mateo Benítez y Elena Ramos',
    descripcion: 'Artículos determinados e indeterminados, demostrativos, posesivos, cuantificadores e interrogativos.',
    resumenPdf: {
      archivo: 'Resumen_El_Determinante.pdf',
      titulo: 'Ficha de Síntesis A4: El Determinante',
    },
  },

  preposicion: {
    claseId: 'preposicion',
    titulo: 'Presentación: Las Preposiciones y el Nexo Espaciotemporal',
    subtitulo: 'Lista oficial completa de la RAE y contraste Por vs. Para',
    disponible: false,
    archivo: 'Presentacion_La_Preposicion.pptx',
    tipo: 'pptx',
    tamano: 'En preparación',
    autores: 'Elena Ramos, Lucía Morales y Mateo Benítez',
    descripcion: 'Las 23 preposiciones oficiales de la RAE, locuciones preposicionales y guía definitiva del contraste Por vs. Para.',
    resumenPdf: {
      archivo: 'Resumen_La_Preposicion.pdf',
      titulo: 'Ficha de Síntesis A4: La Preposición',
    },
  },

  conjuncion: {
    claseId: 'conjuncion',
    titulo: 'Presentación: Las Conjunciones: Coordinación y Subordinación',
    subtitulo: 'Nexos lógicos para conectar palabras y oraciones',
    disponible: false,
    archivo: 'Presentacion_La_Conjuncion.pptx',
    tipo: 'pptx',
    tamano: 'En preparación',
    autores: 'Elena Ramos, Lucía Morales y Mateo Benítez',
    descripcion: 'Conjunciones coordinantes (y/e, o/u, pero...) y subordinantes (porque, si, aunque...), locuciones y reglas eufónicas.',
    resumenPdf: {
      archivo: 'Resumen_La_Conjuncion.pdf',
      titulo: 'Ficha de Síntesis A4: La Conjunción',
    },
  },

  interjeccion: {
    claseId: 'interjeccion',
    titulo: 'Presentación: Las Interjecciones y la Expresividad Oral',
    subtitulo: 'Emociones, fórmulas apelativas y signos de exclamación',
    disponible: false,
    archivo: 'Presentacion_La_Interjeccion.pptx',
    tipo: 'pptx',
    tamano: 'En preparación',
    autores: 'Elena Ramos, Lucía Morales y Mateo Benítez',
    descripcion: 'Interjecciones propias e impropias, entonación, puntuación con ¡! y matices de cortesía o sorpresa en español.',
    resumenPdf: {
      archivo: 'Resumen_La_Interjeccion.pdf',
      titulo: 'Ficha de Síntesis A4: La Interjección',
    },
  },
}

export function getSoporteCurso(claseId) {
  const soporte = SOPORTES_CURSOS[claseId] || SOPORTES_CURSOS.sustantivo
  return {
    ...soporte,
    urlDescarga: `${BASE}documentos/presentaciones/${soporte.archivo}`,
    urlResumenPdf: `${BASE}documentos/resumenes/${soporte.resumenPdf.archivo}`,
  }
}

