// Cours 2 complet (Catégorie 01 — Fundamentos) : La pronunciación española.

export const CURSO_PRONUNCIACION = {
  id: 'fund-02-pronunciacion',
  categoria: 'fundamentos',
  titulo: 'La pronunciación española',
  nivel: 'A1',
  duracion: '30 min',
  descripcion:
    'Guía completa para dominar la fonética del español desde cero: articulación, enlaces entre palabras, letras clave y diferencias entre regiones.',
  objetivos: [
    'Comprender la relación directa entre escritura y sonido en español.',
    'Articular correctamente los sonidos propios del español (/x/, /r/, /ɾ/, /ɲ/, /θ/) con referencia AFI.',
    'Aplicar la sinalefa (enlace natural entre palabras) y evitar calcos fonéticos del français.',
  ],
  introduccion: [
    'Cuando empezamos un idioma nuevo, el mayor temor suele ser no saber cómo leer en voz alta una palabra desconocida. En español, ese problema casi desaparece: si conoces un pequeño conjunto de reglas, podrás pronunciar con precisión prácticamente cualquier texto español.',
    'Este curso profundiza en la mecánica real de la pronunciación española: cómo colocar la lengua y los labios, cómo suavizar ciertas consonantes entre vocales (como b, d, g) y cómo enlazar las palabras de una frase para sonar fluido y natural.',
  ],
  definicionEs:
    'La pronunciación española es el conjunto de realizaciones orales de los fonemas del español, caracterizada por un sistema de cinco vocales estables y una correspondencia muy regular entre grafía y sonido.',
  definicionFr:
    'La prononciation espagnole repose sur cinq voyelles stables et une correspondance très régulière entre l’orthographe et les sons.',
  explicacionFr: [
    'En français, une même lettre peut se prononcer de plusieurs façons ou rester muette (ex. « ils mangent » où « -ent » ne se lit pas). En espagnol, chaque lettre écrite — sauf « h » et le « u » de que/qui/gue/gui — se prononce toujours.',
    'Un secret pour avoir un bel accent dès le niveau A1 : prononcez les consonnes « b, d, g » plus doucement lorsqu’elles sont placées entre deux voyelles (ex. « todo », « agua », « saber »), et ne prononcez jamais un « s » entre deux voyelles comme un « z » !',
  ],
  reglas: [
    'Todas las vocales escritas se pronuncian con claridad de principio a fin de la palabra.',
    'La «s» española es siempre sorda (/s/), incluso entre vocales (casa = [ˈkasa], nunca *[ˈkaza]).',
    'Las consonantes «b/v», «d» y «g» se suavizan (aproximantes [β], [ð], [ɣ]) entre vocales (todo = [ˈtoðo]).',
    'La «d» final de palabra (Madrid, ciudad) se pronuncia muy suave, casi inaudible en el habla coloquial, nunca como una «t» fuerte.',
    'Al hablar con fluidez se enlaza la consonante final con la vocal siguiente o dos vocales seguidas (sinalefa): «los amigos» = [lo-sa-ˈmi-ɣos].',
  ],
  tablas: [
    {
      titulo: 'Sonidos que cambian según la posición o vocal siguiente',
      conAudio: true,
      columnaAudio: 2,
      cabeceras: ['Grafía', 'Sonido fuerte / oclusivo', 'Ejemplo 1', 'Sonido suave / fricativo', 'Ejemplo 2'],
      filas: [
        ['b / v', '/b/ tras pausa o m/n', 'bueno, invierno', '[β] entre vocales', 'saber, lavar'],
        ['d', '/d/ tras pausa o n/l', 'día, andar', '[ð] entre vocales', 'todo, Madrid'],
        ['g (+a,o,u)', '/g/ tras pausa o n', 'gato, tengo', '[ɣ] entre vocales', 'lago, agua'],
        ['r / rr', '/r/ inicio o doble «rr»', 'rosa, perro', '/ɾ/ simple entre vocales', 'pero, caro'],
      ],
    },
    {
      titulo: 'Pares mínimos esenciales para entrenar el oído',
      conAudio: true,
      columnaAudio: 0,
      cabeceras: ['Palabra A (significado)', 'Palabra B (significado)', 'Sonido que las distingue'],
      filas: [
        ['pero (mais)', 'perro (chien)', '/ɾ/ suave vs. /r/ vibrante múltiple'],
        ['caro (cher)', 'carro (chariot / voiture)', '/ɾ/ suave vs. /r/ vibrante múltiple'],
        ['ano (anus)', 'año (année)', '/n/ alveolar vs. /ɲ/ palatal («gn»)'],
        ['casa (maison)', 'caza (chasse)', '/s/ frente a /θ/ (distinción en España centro/norte)'],
      ],
    },
  ],
  seccionesDetalladas: [
    {
      titulo: 'Claves articulatorias para hablantes de francés',
      items: [
        {
          clave: 'La R y la RR',
          afi: '/ɾ/ vs. /r/',
          ejemploAudio: 'pero, perro, rápido',
          explicacion:
            'Coloca la punta de la lengua justo detrás de los dientes superiores (no en la garganta como la «r» uvular francesa). Un toque breve = /ɾ/ («pero»); dejar vibrar la punta con el aire = /r/ («perro, rápido»).',
          ejemplos: 'pero [ˈpeɾo] · perro [ˈpero] · rápido [ˈrapiðo]',
        },
        {
          clave: 'La J y G (+e, i)',
          afi: '/x/',
          ejemploAudio: 'joven, gente, reloj',
          explicacion:
            'Exhala suavemente desde la parte posterior del paladar como si empañaras un cristal con fuerza. Nunca uses /ʒ/ de «journal».',
          ejemplos: 'joven [ˈxoβen] · gente [ˈxente] · reloj [reˈlox]',
        },
        {
          clave: 'La D intervocálica y final',
          afi: '[ð]',
          ejemploAudio: 'todo, nada, universidad',
          explicacion:
            'Entre vocales, la punta de la lengua roza suavemente los incisivos superiores sin cerrar el aire del todo, parecido al «th» sonoro inglés de «this».',
          ejemplos: 'todo [ˈtoðo] · nada [ˈnaða] · ciudad [θjuˈðað / sjuˈðað]',
        },
        {
          clave: 'Sinalefa y ritmo natural',
          afi: 'Enlace vocálico',
          ejemploAudio: 'mi amiga está en casa',
          explicacion:
            'En español no se corta el aire antes de cada vocal inicial: «mi amiga» suena unido en tres sílabas ([mia-ˈmi-ɣa]) y «está en casa» une las dos vocales centrales ([es-ˈtaen-ˈkasa]).',
          ejemplos: 'de oro [deˈoɾo] · va a hablar [baːˈβlaɾ]',
        },
      ],
    },
  ],
  comparacion: {
    titulo: 'Diferencia entre /s/, /θ/ y /z/ en español y francés',
    texto: 'En francés la letra «s» entre vocales suena sonora /z/ («maison»). En español eso NO ocurre nunca:',
    puntos: [
      'En español, la «s» de «casa», «mesa» o «rosa» es SIEMPRE sorda /s/, igual que «ss» en «poisson».',
      'El sonido sonoro /z/ solo aparece ocasionalmente antes de consonante sonora (mismo → [ˈmizmo]), nunca por llevar S entre vocales.',
    ],
  },
  ejemplos: [
    { es: 'Todo el mundo sabe hablar un poco.', fr: 'Tout le monde sait parler un peu.' },
    { es: 'El perro corre por la carretera hacia Zaragoza.', fr: 'Le chien court sur la route vers Saragosse.' },
    { es: 'Mi hermano Jorge trabaja en un hotel tranquilo.', fr: 'Mon frère Jorge travaille dans un hôtel calme.' },
    { es: 'La ciudad de Toledo tiene mucha historia.', fr: 'La ville de Tolède a beaucoup d’histoire.' },
  ],
  errores: [
    { mal: 'Pronunciar la «r» desde la garganta como en francés', bien: 'Punta de la lengua en los alvéolos superiores', porque: 'En español la «r» es anterior (punta de la lengua), mientras que la garganta se reserva para la «j».' },
    { mal: 'Pronunciar «mesa» como *[meza]', bien: 'Pronunciar [ˈmesa] con /s/ sorda', porque: 'Entre vocales la S española jamás se sonoriza como en francés.' },
  ],
  ejerciciosFaciles: [
    { pregunta: '¿Cómo se pronuncia la «s» en «casa»?', opciones: ['Sorda (/s/), como «ss» francesa', 'Sonora (/z/), como «maison»', 'Muda'], correcta: 0, explicacion: 'La «s» española entre vocales es siempre sorda.' },
    { pregunta: '¿Dónde se articula la «r» española?', opciones: ['Con la punta de la lengua tras los dientes superiores', 'En la úvula (garganta)', 'Con ambos labios'], correcta: 0, explicacion: 'Es un sonido alveolar vibrante realizado con la punta de la lengua.' },
    { pregunta: '¿Cuál de estas consonantes es muda en «ahora»?', opciones: ['La h', 'La r', 'Ninguna'], correcta: 0, explicacion: 'La «h» intervocálica en «ahora» también es muda: [aˈoɾa].' },
  ],
  ejerciciosIntermedios: [
    { pregunta: '¿Qué sonido tiene la «u» en «guerra»?', opciones: ['Ninguno (es muda)', 'Suena «ou» (/u/)', 'Suena /y/'], correcta: 0, explicacion: 'En «gue / gui» sin diéresis la «u» no se pronuncia.' },
    { pregunta: '¿Cuál de estas palabras requiere vibración múltiple fuerte /r/?', opciones: ['rosa', 'pero', 'cara'], correcta: 0, explicacion: 'La «r» al principio de palabra («rosa») siempre es vibrante múltiple.' },
    { pregunta: '¿Cómo suena la «d» en «todo» respecto a «día»?', opciones: ['Más suave (aproximante [ð]) entre vocales', 'Más fuerte que al inicio', 'Igual que «t»'], correcta: 0, explicacion: 'Entre vocales b, d y g se pronuncian con menos cierre, más suaves.' },
  ],
  ejerciciosAvanzados: [
    { pregunta: 'En «los amigos», ¿cómo se enlazan las palabras al hablar con naturalidad?', opciones: ['Se unen la s y la a: [lo-sa-ˈmi-ɣos]', 'La s final es muda: [lo-a-mi-go]', 'Se hace una pausa larga entre ambas'], correcta: 0, explicacion: 'Las consonantes finales pronunciadas se enlazan suavemente con la vocal inicial siguiente.' },
    { pregunta: '¿Qué pareja solo se distingue por la R simple frente a la RR doble?', opciones: ['coro / corro', 'bota / vota', 'haya / halla (en zona yeísta)'], correcta: 0, explicacion: '«Coro» (chœur) lleva /ɾ/ y «corro» (je cours) lleva /r/.' },
  ],
  ejercicios: [
    { pregunta: '¿Cómo se pronuncia la «r» inicial de «reloj»?', opciones: ['Vibrante múltiple (/r/)', 'Suave (/ɾ/)', 'Muda'], correcta: 0, explicacion: 'Toda «r» al comienzo de palabra vibra fuerte (/r/).' },
    { pregunta: '¿Qué pasa con la «b» y la «v» en «beber» y «vivir»?', opciones: ['Comparten el mismo sonido bilabial', 'La v se muerde el labio como en francés', 'La b es muda'], correcta: 0, explicacion: 'En español «b» y «v» se articulan juntando ambos labios.' },
  ],
  testFinal: [
    { pregunta: '¿Por qué en «vergüenza» la «u» SÍ suena?', opciones: ['Porque lleva diéresis (ü)', 'Porque va después de v', 'Porque es final de sílaba'], correcta: 0, explicacion: 'La diéresis indica que la u debe pronunciarse ante e o i.' },
    { pregunta: '¿Qué sonido corresponde a la «j» de «jardín»?', opciones: ['/x/ velar desde la garganta', '/ʒ/ suave francesa', '/dʒ/ inglesa'], correcta: 0, explicacion: 'La J suena siempre /x/ en español.' },
  ],
  actividadOral: {
    instruccion: 'Lee en voz alta suavizando las consonantes b, d, g entre vocales y marcando la diferencia entre R y RR.',
    palabras: [
      { es: 'todo', fr: 'tout' },
      { es: 'agua', fr: 'eau' },
      { es: 'pero / perro', fr: 'mais / chien' },
      { es: 'rosa', fr: 'rose' },
      { es: 'ciudad', fr: 'ville' },
      { es: 'joven', fr: 'jeune' },
    ],
    frases: [
      'Todos los amigos hablan español en clase.',
      'El carro rojo corre rápido por la carretera.',
    ],
  },
  resumen:
    'Pronuncia las 5 vocales sin nasalizar, mantén la «s» siempre sorda, suaviza b/d/g entre vocales y distingue «r» suave de «rr» fuerte.',
  disponible: true,
}
