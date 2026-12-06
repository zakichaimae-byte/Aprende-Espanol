// Cours 5 complet (Catégorie 01 — Fundamentos) : La acentuación.

export const CURSO_ACENTUACION = {
  id: 'fund-05-acentuacion',
  categoria: 'fundamentos',
  titulo: 'La acentuación',
  nivel: 'A1',
  duracion: '25 min',
  descripcion:
    'Comprende la diferencia entre acento prosódico (fuerza de voz) y tilde (acento gráfico) y descubre cómo el acento cambia el significado de las palabras.',
  objetivos: [
    'Distinguir entre sílaba tónica (con fuerza) y sílabas átonas (sin fuerza).',
    'Comprender que en español solo existe la tilde aguda (´) y nunca cambia el sonido de la vocal.',
    'Apreciar cómo el desplazamiento del acento cambia el significado o el tiempo verbal.',
  ],
  introduccion: [
    'En francés estamos acostumbrados a poner la intensidad de la voz casi siempre al final de cada palabra o grupo rítmico, y a usar varios acentos gráficos (é, è, ê, à, ù) que modifican cómo suenan las vocales.',
    'En español el sistema es completamente distinto y muy lógico: el acento gráfico (llamado «tilde») NUNCA cambia el sonido de la vocal, sino que indica qué sílaba debe pronunciarse con mayor fuerza cuando una palabra se sale de la norma general.',
  ],
  definicionEs:
    'La acentuación es la mayor intensidad con la que se pronuncia una sílaba dentro de una palabra (acento prosódico o tónico), representada a veces por escrito mediante una tilde (´).',
  definicionFr:
    'L’accentuation désigne le fait de prononcer plus intensément une syllabe précise dans un mot (accent tonique), parfois signalée à l’écrit par un accent aigu unique appelé « tilde ».',
  explicacionFr: [
    'Tout mot espagnol de deux syllabes ou plus possède UNE seule syllabe tonique (plus forte) et une ou plusieurs syllabes atones (plus douces). C’est le rythme même de l’espagnol !',
    'Attention à ne pas confondre « acento » (la force de la voix, que tous les mots possèdent) et « tilde » (le trait écrit ´, que seuls certains mots portent selon des règles précises). Par exemple, « mesa » a un accent tonique sur « ME- » sans avoir besoin de tilde.',
  ],
  reglas: [
    'Toda palabra polisílaba tiene una única sílaba tónica; los adverbios en «-mente» tienen dos (la del adjetivo y «-men-»: RÁ-pi-da-MEN-te).',
    'En español existe únicamente la tilde aguda (´) sobre á, é, í, ó, ú.',
    'Nunca se usan en español acentos graves (`) ni circunflejos (^).',
    'La posición del acento tónico puede cambiar por completo el significado de una palabra (hablo = je parle vs. habló = il/elle a parlé).',
  ],
  tablas: [
    {
      titulo: 'Cómo el acento cambia el significado en español',
      conAudio: true,
      columnaAudio: 0,
      cabeceras: ['Palabra', 'Sílaba tónica', 'Significado FR'],
      filas: [
        ['hablo / habló', 'HA-blo / ha-BLÓ', 'je parle / il ou elle a parlé'],
        ['camino / caminó', 'ca-MI-no / ca-mi-NÓ', 'chemin (ou je marche) / il a marché'],
        ['público / publico / publicó', 'PÚ- / -BLI- / -CÓ', 'le public / je publie / il a publié'],
        ['médico / medico / medicó', 'MÉ- / -DI- / -CÓ', 'médecin / je soigne / il a soigné'],
      ],
    },
  ],
  comparacion: {
    titulo: 'Acento en francés vs. Acento en español',
    texto: 'Dos diferencias esenciales para no trasladar hábitos del francés al español:',
    puntos: [
      'En francés, la tilde distingue sonidos (e, é, è); en español «é» suena igual que «e», pero con más fuerza e intensidad.',
      'Las mayúsculas en español llevan tilde obligatoria cuando corresponde (Ángel, España? sin tilde, África sí, Éxito).',
    ],
  },
  ejemplos: [
    { es: 'Yo hablo español; ayer Sofía habló durante diez minutos.', fr: 'Je parle espagnol ; hier Sofía a parlé pendant dix minutes.' },
    { es: 'El público aplaudió cuando el médico subió al escenario.', fr: 'Le public a applaudi quand le médecin est monté sur scène.' },
  ],
  errores: [
    { mal: 'Escribir *cafè o *hotel con acento grave', bien: 'café / hotel', porque: 'El acento grave (`) no existe en español.' },
    { mal: 'Omitir la tilde en verbos en pasado (yo *hable ayer / él *canto)', bien: 'Ayer hablé / Él cantó', porque: 'Sin tilde cambia la persona y el tiempo verbal.' },
  ],
  ejerciciosFaciles: [
    { pregunta: '¿Qué vocal lleva la sílaba tónica en «café»?', opciones: ['La «e» final (-fé)', 'La «a» inicial (ca-)', 'Ninguna'], correcta: 0, explicacion: 'La tilde marca directamente la sílaba tónica al final: ca-FÉ.' },
    { pregunta: '¿Qué acentos existen en la ortografía española?', opciones: ['Únicamente la tilde aguda (´)', 'Agudo (´) y grave (`)', 'Agudo, grave y circunflejo'], correcta: 0, explicacion: 'El español solo usa la tilde aguda (´).' },
  ],
  ejerciciosIntermedios: [
    { pregunta: '¿Qué diferencia existe entre «practico» y «practicó»?', opciones: ['Presente (yo) frente a pasado (él/ella/usted)', 'Singular frente a plural', 'Masculino frente a femenino'], correcta: 0, explicacion: '«Practico» (llana) es 1.ª persona presente; «practicó» (aguda con tilde) es 3.ª persona indefinido.' },
    { pregunta: '¿Deben llevar tilde las palabras escritas en MAYÚSCULAS como «ÁFRICA»?', opciones: ['Sí, siempre que les corresponda por regla', 'No, en mayúsculas nunca se tildan', 'Solo en títulos'], correcta: 0, explicacion: 'La RAE exige tildar las mayúsculas igual que las minúsculas.' },
  ],
  ejerciciosAvanzados: [
    { pregunta: '¿Cuál es el orden de las formas «término / termino / terminó» según su significado?', opciones: ['Sustantivo («terme») / presente («je finis») / pasado («il a fini»)', 'Pasado / presente / futuro', 'Todas significan lo mismo'], correcta: 0, explicacion: 'Esdrújula (sustantivo), llana (1.ª pers. presente) y aguda (3.ª pers. indefinido).' },
  ],
  ejercicios: [
    { pregunta: '¿Para qué sirve la tilde en español?', opciones: ['Indica qué sílaba lleva el acento de intensidad', 'Cambia la vocal «e» abierta en «e» cerrada', 'Marca siempre el plural'], correcta: 0, explicacion: 'Señala la sílaba tónica según las reglas ortográficas.' },
    { pregunta: '¿Cuál de estas palabras está escrita correctamente?', opciones: ['Árbol', 'Àrbol', 'Ârbol'], correcta: 0, explicacion: 'Las mayúsculas llevan tilde aguda si corresponde.' },
  ],
  testFinal: [
    { pregunta: 'Completa con la forma verbal correcta: «Ayer mi amiga ___ (llegar) a Madrid.»', opciones: ['llegó', 'llego', 'llegò'], correcta: 0, explicacion: '3.ª persona del indefinido es aguda acabada en vocal: llegó.' },
  ],
  actividadOral: {
    instruccion: 'Lee estos pares cambiando claramente la sílaba sobre la que recae el golpe de voz.',
    palabras: [
      { es: 'hablo / habló', fr: 'je parle / il a parlé' },
      { es: 'canto / cantó', fr: 'je chante / il a chanté' },
      { es: 'público / publicó', fr: 'public / il a publié' },
    ],
    frases: ['Ayer tomé un café y hoy tomo un té.'],
  },
  resumen:
    'Toda palabra tiene sílaba tónica; solo existe la tilde aguda (´), obligatoria incluso en mayúsculas, y mover la sílaba tónica puede cambiar el significado.',
  disponible: true,
}
