// Cours 7 complet (Catégorie 01 — Fundamentos) : El género gramatical.

export const CURSO_GENERO = {
  id: 'fund-07-genero',
  categoria: 'fundamentos',
  titulo: 'El género gramatical',
  nivel: 'A1',
  duracion: '25 min',
  descripcion:
    'Aprende a identificar el género masculino o femenino de los sustantivos y adjetivos, las excepciones frecuentes y los falsos amigos respecto al francés.',
  objetivos: [
    'Reconocer las terminaciones habituales del masculino y del femenino en español.',
    'Dominar las excepciones clave (el día, el mapa, la mano, palabras griegas en -ma).',
    'Evitar los errores de género más frecuentes causados por transferencia del francés.',
  ],
  introduccion: [
    'En español, todos los sustantivos —tanto personas y animales como objetos concretos o ideas abstractas— pertenecen a uno de dos géneros: masculino o femenino. A diferencia de lenguas como el alemán o el latín, no existen sustantivos de género neutro (solo existe el artículo neutro «lo» para adjetivos).',
    'Aunque el francés también tiene masculino y femenino, ¡muchas palabras cambian de género entre ambos idiomas! Por eso es fundamental aprender las pistas reales del español.',
  ],
  definicionEs:
    'El género gramatical es una propiedad de los sustantivos que los clasifica en masculinos o femeninos y exige concordancia en artículos y adjetivos.',
  definicionFr:
    'Le genre grammatical classe tous les noms espagnols en masculins ou féminins et détermine l’accord des articles et des adjectifs.',
  explicacionFr: [
    'La règle la plus connue fonctionne environ dans 95 % des cas : les noms terminés en « -o » sont masculins (« el libro ») et ceux terminés en « -a » sont féminins (« la mesa »).',
    'Mais attention aux mots grecs très courants en « -ma / -ta / -pa » (el problema, el tema, el sistema, el clima, el mapa, el planeta) : ils sont MASCULINS ! Et méfiez-vous des mots qui changent de genre par rapport au français : « el coche » (la voiture), « el color » (la couleur), « la leche » (le lait), « la nariz » (le nez).',
  ],
  reglas: [
    'Terminaciones habitualmente masculinas: -o (el vaso), -aje (el viaje), -or (el dolor), -ma griego (el problema, el idioma, el programa).',
    'Terminaciones habitualmente femeninas: -a (la casa), -ción / -sión (la canción, la televisión), -dad / -tad (la ciudad, la amistad), -tud (la actitud).',
    'Los días de la semana, los meses, los números y los idiomas son siempre masculinos (el lunes, el español).',
    'Sustantivos femeninos que empiezan por /a/ tónica («agua, águila, aula, hambre»): usan «el / un» en singular por sonoridad («el agua fría»), pero siguen siendo femeninos («las aguas frías»).',
  ],
  tablas: [
    {
      titulo: 'Falsos amigos de género entre francés y español',
      conAudio: true,
      columnaAudio: 0,
      cabeceras: ['Español', 'Género ES', 'Francés', 'Género FR'],
      filas: [
        ['el coche / el viaje / el mar', 'Masculino', 'la voiture / le voyage / la mer', 'Fem. / Masc. / Fem.'],
        ['el color / el dolor / el calor', 'Masculino', 'la couleur / la douleur / la chaleur', 'Femenino'],
        ['el problema / el tema / el planeta', 'Masculino', 'le problème / le thème / la planète', 'Masc. / Fem.'],
        ['la leche / la sal / la miel', 'Femenino', 'le lait / le sel / le miel', 'Masculino'],
        ['la nariz / la sangre / la flor', 'Femenino', 'le nez / le sang / la fleur', 'Masc. / Masc. / Fem.'],
      ],
    },
    {
      titulo: 'Excepciones principales a -o (masc.) y -a (fem.)',
      cabeceras: ['Masculinos acabados en -a', 'Femeninos acabados en -o', 'Comunes invariables (-e / -ista)'],
      filas: [
        ['el día, el mapa, el sofá', 'la mano, la radio', 'el/la estudiante'],
        ['el problema, el idioma, el clima', 'la foto (fotografía), la moto (motocicleta)', 'el/la turista, el/la periodista'],
      ],
    },
  ],
  comparacion: {
    titulo: '¿Por qué se dice «el agua» si «agua» es femenino?',
    texto: 'Es la regla de eufonía (para evitar decir dos «a» tónicas seguidas «la agua»):',
    puntos: [
      'Singular con el/un: «el agua limpia», «el águila blanca», «el aula vacía» (el adjetivo sigue siendo femenino).',
      'Plural siempre con las/unas: «las aguas limpias», «las águilas blancas».',
    ],
  },
  ejemplos: [
    { es: 'El idioma español tiene una música preciosa.', fr: 'La langue espagnole a une musique magnifique.' },
    { es: 'Me duele la mano derecha y hace mucho calor.', fr: 'J’ai mal à la main droite et il fait très chaud.' },
    { es: 'El agua fría de la montaña es muy pura.', fr: 'L’eau fraîche de la montagne est très pure.' },
  ],
  errores: [
    { mal: 'La problema / la idioma / la día', bien: 'El problema / el idioma / el día', porque: 'Las palabras griegas en -ma y «día» son masculinas.' },
    { mal: 'El foto / el mano / el leche', bien: 'La foto / la mano / la leche', porque: 'Son sustantivos femeninos aunque «foto» y «mano» terminen en -o.' },
  ],
  ejerciciosFaciles: [
    { pregunta: 'Elige el artículo correcto para «canción»:', opciones: ['la canción', 'el canción', 'los canción'], correcta: 0, explicacion: 'Las palabras terminadas en -ción son siempre femeninas.' },
    { pregunta: 'Elige la opción correcta para «viaje»:', opciones: ['el viaje largo', 'la viaje larga', 'la viaje largo'], correcta: 0, explicacion: 'Las palabras acabadas en -aje son masculinas: el viaje largo.' },
  ],
  ejerciciosIntermedios: [
    { pregunta: 'Elige la frase correcta:', opciones: ['Este problema es muy complejo.', 'Esta problema es muy compleja.', 'La problema es compleja.'], correcta: 0, explicacion: '«Problema» es masculino: este problema complejo.' },
    { pregunta: '¿Qué palabra es FEMENINA en español?', opciones: ['la sal', 'el color', 'el planeta'], correcta: 0, explicacion: '«La sal», «la leche» y «la miel» son femeninos.' },
  ],
  ejerciciosAvanzados: [
    { pregunta: 'Completa: «___ agua mineral está ___.»', opciones: ['El / fría', 'La / fría', 'El / frío'], correcta: 0, explicacion: '«Agua» es femenino (exige «fría»), pero en singular toma el artículo «el» por empezar con /a/ tónica.' },
  ],
  ejercicios: [
    { pregunta: '¿Qué género tiene «el mapa»?', opciones: ['Masculino', 'Femenino', 'Neutro'], correcta: 0, explicacion: '«Mapa» es una excepción masculina acabada en -a.' },
    { pregunta: '¿Qué artículo acompaña a «mano»?', opciones: ['la', 'el', 'lo'], correcta: 0, explicacion: '«La mano» es femenino pese a terminar en -o.' },
  ],
  testFinal: [
    { pregunta: 'Selecciona la única combinación 100% correcta:', opciones: ['el clima tropical, la foto antigua, las aguas claras', 'la clima tropical, el foto antiguo, las aguas claros'], correcta: 0, explicacion: 'Clima es masculino, foto es femenino y aguas es femenino plural.' },
  ],
  actividadOral: {
    instruccion: 'Lee en voz alta asociando cada sustantivo a su artículo correcto para memorizar el género de oído.',
    palabras: [
      { es: 'el problema', fr: 'le problème' },
      { es: 'la mano', fr: 'la main' },
      { es: 'el agua fría', fr: 'l’eau fraîche' },
      { es: 'la leche', fr: 'le lait' },
      { es: 'el coche', fr: 'la voiture' },
    ],
    frases: ['El día está soleado y el agua del mar está tranquila.'],
  },
  resumen:
    'Masculinos típicos: -o, -aje, -or, -ma griego, el día, el mapa. Femeninos típicos: -a, -ción, -dad, la mano, la foto, la leche. Ante /a/ tónica singular: «el agua limpia».',
  disponible: true,
}
