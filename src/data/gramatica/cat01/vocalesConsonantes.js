// Cours 3 complet (Catégorie 01 — Fundamentos) : Las vocales y las consonantes.

export const CURSO_VOCALES_CONSONANTES = {
  id: 'fund-03-vocales-consonantes',
  categoria: 'fundamentos',
  titulo: 'Las vocales y las consonantes',
  nivel: 'A1',
  duracion: '25 min',
  descripcion:
    'Estudio completo de las 5 vocales (abiertas y cerradas) y de las 22 consonantes españolas, con atención especial a los sonidos difíciles para francófonos.',
  objetivos: [
    'Clasificar las vocales en abiertas (fuertes) y cerradas (débiles) para comprender las sílabas.',
    'Articular todas las vocales sin nasalización ni cierres impropios.',
    'Reconocer las consonantes conflictivas para hablantes de francés (J, G, C, Z, Ñ, R, RR, H, CH, LL, Y).',
  ],
  introduccion: [
    'Las letras del alfabeto se dividen en dos grandes familias: las vocales, que dejan salir el aire libremente y forman el corazón de cada sílaba, y las consonantes, que modifican o interrumpen el paso del aire con los labios, los dientes o la lengua.',
    'Mientras el francés cuenta con más de una decena de sonidos vocálicos (incluyendo vocales nasales y redondeadas como «u, eu, an, on»), el español funciona con un sistema muy económico de cinco vocales claras.',
  ],
  definicionEs:
    'Las vocales son los cinco sonidos independientes (a, e, i, o, u) que constituyen el núcleo de las sílabas; las consonantes son los sonidos que se articulan con algún obstáculo bucal y se apoyan en las vocales.',
  definicionFr:
    'Les voyelles (a, e, i, o, u) forment le cœur sonore des syllabes ; les consonnes s’articulent en créant un obstacle dans la bouche et s’appuient sur les voyelles.',
  explicacionFr: [
    'La distinction entre voyelles ouvertes (a, e, o) et voyelles fermées (i, u) est fondamentale en espagnol : c’est elle qui explique comment on sépare les mots en syllabes (diptongues et hiatus) et où placer les accents écrits.',
    'Côté consonnes, retenez qu’il n’y a pratiquement pas de consonnes doubles inutiles en espagnol : seuls C, R, L et N peuvent se doubler (acción, perro, calle, innato — le plus simple à retenir : CaRoLiNa).',
  ],
  reglas: [
    'Vocales abiertas o fuertes: a, e, o (la boca se abre más al pronunciarlas).',
    'Vocales cerradas o débiles: i, u (la lengua sube hacia el paladar).',
    'Nunca existen vocales mudas ni nasalizadas: en «pan, bien, canción», la vocal suena limpia antes de la «n».',
    'Solo cuatro consonantes pueden escribirse dobles en español (regla CaRoLiNa): cc, rr, ll, nn (nunca ss, tt, pp, ff o mm).',
  ],
  tablas: [
    {
      titulo: 'Clasificación articulatoria de las 5 vocales',
      conAudio: true,
      columnaAudio: 3,
      cabeceras: ['Vocal', 'Tipo (apertura)', 'Posición lengua', 'Ejemplo ES', 'Traducción FR'],
      filas: [
        ['A (/a/)', 'Abierta (fuerte)', 'Central baja', 'amarillo', 'jaune'],
        ['E (/e/)', 'Abierta media (fuerte)', 'Anterior media', 'estrella', 'étoile'],
        ['O (/o/)', 'Abierta media (fuerte)', 'Posterior media', 'otoño', 'automne'],
        ['I (/i/)', 'Cerrada (débil)', 'Anterior alta', 'invierno', 'hiver'],
        ['U (/u/)', 'Cerrada (débil)', 'Posterior alta', 'universo', 'univers'],
      ],
    },
    {
      titulo: 'Consonantes y dígrafos que exigen atención especial al francófono',
      conAudio: true,
      columnaAudio: 3,
      cabeceras: ['Consonante / Dígrafo', 'Sonido AFI', 'Clave práctica FR', 'Ejemplo ES', 'Traducción FR'],
      filas: [
        ['CH', '/tʃ/', 'Como «tch» en «match», nunca «ch» de «chat»', 'chocolate', 'chocolat'],
        ['H', '∅', 'Siempre muda', 'hermano', 'frère'],
        ['J / G (+e,i)', '/x/', 'Fricción suave en la garganta', 'jefe / gente', 'chef / gens'],
        ['LL / Y (inicio)', '/ʝ/', 'Como «y» fuerte de «yaourt» (o /ʃ/ en Argentina)', 'lluvia / mayo', 'pluie / mai'],
        ['Ñ', '/ɲ/', 'Como «gn» en «montagne»', 'mañana', 'demain'],
        ['R / RR', '/ɾ/ vs. /r/', 'Punta de la lengua tras los dientes', 'pero / perro', 'mais / chien'],
        ['Z / C (+e,i)', '/θ/ o /s/', 'Interdental (España) o /s/ (América Latina)', 'zapato / cielo', 'chaussure / ciel'],
      ],
    },
  ],
  comparacion: {
    titulo: 'Diptongo «ch» y dobles consonantes: francés vs. español',
    texto: 'Dos trampas habituales al leer ortografía española viniendo del français:',
    puntos: [
      'En francés «ch» suena /ʃ/ («chocolat»). En español «ch» suena SIEMPRE /tʃ/ («tch» de «tchèque»): chocolate = [tʃokoˈlate].',
      'En español no existen «ss», «tt», «pp», «mm» ni «ff»: profesor (una f, una s), literatura (una t), apartamento (una p).',
    ],
  },
  ejemplos: [
    { es: 'Chocolate caliente con churros.', fr: 'Chocolat chaud avec des churros.' },
    { es: 'Un profesor inteligente lee un diccionario.', fr: 'Un professeur intelligent lit un dictionnaire.' },
    { es: 'La lluvia cae sobre las montañas.', fr: 'La pluie tombe sur les montagnes.' },
    { es: 'Llevo una chaqueta amarilla en otoño.', fr: 'Je porte une veste jaune en automne.' },
  ],
  errores: [
    { mal: 'professores / litteratura / intelligente', bien: 'profesores / literatura / inteligente', porque: 'El español solo admite dobles consonantes en c, r, l y n (CaRoLiNa).' },
    { mal: 'Leer «chico» como *«shico»', bien: 'Leer [ˈtʃiko] («tchiko»)', porque: 'El dígrafo «ch» en español es siempre africado /tʃ/.' },
  ],
  ejerciciosFaciles: [
    { pregunta: '¿Cuáles son las tres vocales abiertas (o fuertes)?', opciones: ['a, e, o', 'i, u, a', 'e, i, o'], correcta: 0, explicacion: 'Las vocales abiertas son a, e, o; las cerradas son i, u.' },
    { pregunta: '¿Cómo se pronuncia «ch» en «mucho»?', opciones: ['Como «tch» (/tʃ/)', 'Como «ch» francesa (/ʃ/)', 'Como «k»'], correcta: 0, explicacion: 'El dígrafo «ch» suena siempre /tʃ/ en español.' },
  ],
  ejerciciosIntermedios: [
    { pregunta: 'Según la regla CaRoLiNa, ¿qué consonantes pueden duplicarse en español?', opciones: ['c, r, l, n', 's, t, p, f', 'm, b, d, g'], correcta: 0, explicacion: 'Solo c (acción), r (perro), l (calle) y n (innato) pueden escribirse dobles.' },
    { pregunta: '¿Qué palabra está escrita correctamente en español?', opciones: ['diferente', 'differente', 'différente'], correcta: 0, explicacion: 'En español no existe la «ff» ni la tilde en ese término: diferente.' },
  ],
  ejerciciosAvanzados: [
    { pregunta: 'En «acción», ¿cómo se pronuncia el grupo «cc» en español?', opciones: ['Primera c = /k/, segunda c = /θ/ o /s/', 'Las dos juntas como /k/', 'Las dos juntas como /s/'], correcta: 0, explicacion: 'La primera c cierra la sílaba (/ak/) y la segunda ante i suena /θ/ o /s/: [akˈθjon / akˈsjon].' },
  ],
  ejercicios: [
    { pregunta: '¿Cuáles son las vocales cerradas del español?', opciones: ['i, u', 'a, o', 'e, a'], correcta: 0, explicacion: 'Las vocales cerradas son «i» y «u».' },
    { pregunta: '¿Cuál de estas palabras respeta la ortografía española?', opciones: ['profesor', 'professor', 'proffesor'], correcta: 0, explicacion: 'En español no existe la doble s («ss») ni la doble f («ff»).' },
  ],
  testFinal: [
    { pregunta: '¿Por qué «pan» no suena como en francés?', opciones: ['Porque no existen vocales nasales en español: se pronuncia [pan]', 'Porque la p es muda', 'Porque la a suena o'], correcta: 0, explicacion: 'La vocal «a» permanece abierta y limpia antes de pronunciar la «n».' },
    { pregunta: '¿Qué consonante doble aparece en «innovación»?', opciones: ['nn (regla CaRoLiNa)', 'ss', 'ff'], correcta: 0, explicacion: '«n» forma parte de las cuatro consonantes duplicables (c, r, l, n).' },
  ],
  actividadOral: {
    instruccion: 'Practica leyendo palabras con «ch», «cc», «ñ» y vocales seguidas de «n/m» sin nasalizar.',
    palabras: [
      { es: 'chocolate', fr: 'chocolat' },
      { es: 'acción', fr: 'action' },
      { es: 'pan', fr: 'pain' },
      { es: 'jardín', fr: 'jardin' },
      { es: 'lluvia', fr: 'pluie' },
    ],
    frases: ['Comemos pan con queso y chocolate caliente.'],
  },
  resumen:
    'Cinco vocales (3 abiertas: a, e, o; 2 cerradas: i, u) siempre limpias; consonantes simples salvo c, r, l, n (CaRoLiNa); «ch» suena /tʃ/.',
  disponible: true,
}
