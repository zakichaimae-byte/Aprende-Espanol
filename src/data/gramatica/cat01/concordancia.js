// Cours 9 complet (Catégorie 01 — Fundamentos) : La concordancia gramatical.

export const CURSO_CONCORDANCIA = {
  id: 'fund-09-concordancia',
  categoria: 'fundamentos',
  titulo: 'La concordancia gramatical',
  nivel: 'A1',
  duracion: '25 min',
  descripcion:
    'Domina los acuerdos obligatorios en el grupo nominal (artículo + nombre + adjetivo) y entre el sujeto y el verbo, incluidos grupos mixtos y casos especiales.',
  objetivos: [
    'Aplicar la concordancia exacta de género y número dentro del grupo nominal.',
    'Resolver la concordancia cuando un adjetivo califica a un nombre masculino y otro femenino.',
    'Concordar el verbo en persona y número con sujetos simples, múltiples y colectivos (la gente).',
  ],
  introduccion: [
    'La concordancia es el pegamento invisible que une las palabras dentro de una frase en español. Permite saber exactamente qué adjetivo describe a qué sustantivo y quién realiza la acción de cada verbo.',
    'Aunque en francés existe la misma lógica, en español todas las terminaciones de género y número se pronuncian con claridad, por lo que una falta de concordancia se nota de inmediato al hablar.',
  ],
  definicionEs:
    'La concordancia es la coincidencia obligatoria de rasgos gramaticales (género, número y persona) entre las palabras relacionadas de un sintagma o de una oración.',
  definicionFr:
    'L’accord grammatical est la correspondance obligatoire en genre, nombre et personne entre les mots liés d’un groupe nominal ou d’une phrase.',
  explicacionFr: [
    'Il y a deux grands types d’accords en espagnol : 1) L’accord nominal : déterminant + nom + adjectif partagent le même genre et le même nombre (« unas casas blancas »). 2) L’accord verbal : le verbe s’accorde en personne et en nombre avec le sujet (« Mis amigos llegan hoy »).',
    'Trois pièges classiques à connaître dès le début : « la gente » (les gens) et « todo el mundo » (tout le monde) demandent toujours un verbe au SINGULIER ; « tú y yo » équivaut à « nosotros » ; et un adjectif qui qualifie deux noms de genres différents prend le masculin pluriel (« un libro y una revista nuevos »).',
  ],
  reglas: [
    'Concordancia nominal: artículo / determinante + sustantivo + adjetivo comparten género y número (estas tres habitaciones tranquilas).',
    'Adjetivo tras dos sustantivos de distinto género: toma el masculino plural (el café y la leche calientes).',
    'Concordancia verbal: el verbo coincide en persona y número con el sujeto (Lucía y tú habláis / hablan bien).',
    'Sustantivos colectivos singulares («la gente, el grupo, la familia, todo el mundo») rigen verbo en 3.ª persona del SINGULAR.',
    '«Tú y yo» = nosotros (-mos); «tú y él» = vosotros (España) o ustedes (América Latina).',
  ],
  tablas: [
    {
      titulo: 'Patrones esenciales de concordancia en español',
      conAudio: true,
      columnaAudio: 2,
      cabeceras: ['Tipo de acuerdo', 'Regla', 'Ejemplo ES', 'Traducción FR'],
      filas: [
        ['Grupo nominal femenino plural', 'det. + sust. + adj. en fem. pl.', 'unas playas preciosas', 'de belles plages'],
        ['Dos sustantivos (masc. + fem.)', 'adjetivo en masculino plural', 'el hotel y la casa modernos', 'l’hôtel et la maison modernes'],
        ['Sujeto colectivo singular', 'verbo en 3.ª pers. singular', 'La gente es muy amable.', 'Les gens sont très aimables.'],
        ['Sujeto múltiple (yo + otro)', 'verbo en 1.ª pers. plural (nosotros)', 'Sofía y yo estudiamos juntos.', 'Sofía et moi étudions ensemble.'],
      ],
    },
  ],
  ejemplos: [
    { es: 'Las dos ciudades históricas son muy interesantes.', fr: 'Les deux villes historiques sont très intéressantes.' },
    { es: 'Mi hermano y mi madre están contentos con el viaje.', fr: 'Mon frère et ma mère sont contents du voyage.' },
    { es: 'En este barrio toda la gente habla con calma.', fr: 'Dans ce quartier, tout le monde parle calmement.' },
  ],
  errores: [
    { mal: '*La gente son simpáticos', bien: 'La gente es simpática', porque: '«La gente» es un sustantivo singular colectivo en español.' },
    { mal: '*Un vestido y una camisa blancas', bien: 'Un vestido y una camisa blancos', porque: 'Cuando hay un sustantivo masculino y otro femenino, el adjetivo va en masculino plural.' },
  ],
  ejerciciosFaciles: [
    { pregunta: 'Completa: «Las flores ___ están en el jardín.»', opciones: ['amarillas', 'amarilla', 'amarillos'], correcta: 0, explicacion: '«Flores» es femenino plural, así que el adjetivo es «amarillas».' },
    { pregunta: 'Completa: «Mis primos ___ en Valencia.»', opciones: ['viven', 'vive', 'vivimos'], correcta: 0, explicacion: '«Mis primos» equivale a «ellos» (3.ª persona plural): viven.' },
  ],
  ejerciciosIntermedios: [
    { pregunta: 'Completa: «La gente de este pueblo ___ muy hospitalaria.»', opciones: ['es', 'son', 'están'], correcta: 0, explicacion: '«La gente» es gramaticalmente singular y exige verbo en singular («es»).' },
    { pregunta: 'Completa: «Mi amiga Clara y yo ___ español todos los días.»', opciones: ['practicamos', 'practican', 'practico'], correcta: 0, explicacion: '«Clara y yo» equivale a «nosotros/-as»: practicamos.' },
  ],
  ejerciciosAvanzados: [
    { pregunta: 'Completa: «Compré un abrigo y una bufanda ___.»', opciones: ['nuevos', 'nuevas', 'nuevo'], correcta: 0, explicacion: 'Al combinar masculino («abrigo») y femenino («bufanda»), el adjetivo común va en masculino plural.' },
  ],
  ejercicios: [
    { pregunta: '¿Qué frase presenta una concordancia correcta?', opciones: ['Todo el mundo quiere aprender.', 'Todo el mundo quieren aprender.'], correcta: 0, explicacion: '«Todo el mundo» siempre concuerda en singular.' },
    { pregunta: 'Completa: «Esos libros ___ muy útiles.»', opciones: ['son', 'es', 'está'], correcta: 0, explicacion: '«Esos libros» es plural: son.' },
  ],
  testFinal: [
    { pregunta: 'Elige la opción totalmente correcta:', opciones: ['La familia vive junta y la gente del barrio está muy contenta.', 'La familia viven juntas y la gente del barrio están muy contentos.'], correcta: 0, explicacion: 'Tanto «la familia» como «la gente» son sustantivos colectivos en singular.' },
  ],
  actividadOral: {
    instruccion: 'Lee en voz alta cuidando que todas las terminaciones (-o/-a, -os/-as, -mos/-n) coincidan.',
    palabras: [
      { es: 'casas blancas', fr: 'maisons blanches' },
      { es: 'la gente es amable', fr: 'les gens sont aimables' },
      { es: 'tú y yo somos amigos', fr: 'toi et moi sommes amis' },
    ],
    frases: ['Las habitaciones luminosas y el salón moderno están preparados.'],
  },
  resumen:
    'Determinante, nombre y adjetivo concuerdan en género y número; un grupo mixto usa masculino plural; «la gente» y «todo el mundo» van siempre en singular.',
  disponible: true,
}
