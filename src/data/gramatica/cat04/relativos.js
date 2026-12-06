export const PRON_08_RELATIVOS = {
  id: 'pron-08-relativos',
  categoria: 'pronombres',
  titulo: 'Los pronombres relativos',
  nivel: 'B1',
  duracion: '30 min',
  descripcion: 'Que, quien/quienes, el/la/los/las que, lo que y cuyo/-a/-os/-as para enlazar oraciones con fluidez y naturalidad.',
  objetivos: [
    'Utiliser le pronom relatif universel « que » pour traduire à la fois « qui » (sujet) et « que » (objet) — et oublier le gallicisme *« qui » sans accent.',
    'Savoir quand employer « quien / quienes » ou « el que / la que » (notamment après une préposition comme con, de, a, para).',
    'Maîtriser les formes neutres « lo que » et « lo cual » (= ce qui / ce que / ce dont).',
    'Employer correctement « cuyo / cuya / cuyos / cuyas » (= dont le / la / les) et l’accorder avec le nom qui SUIT.',
  ],
  introduccion: [
    'Les pronoms relatifs servent de ponts entre deux phrases pour éviter les répétitions : au lieu de dire « J’ai visité un musée. Ce musée est magnifique », vous dites « J’ai visité un musée QUI est magnifique ».',
    'Voici une règle en or qui simplifie tout par rapport au français : en espagnol, pour « qui » (sujet) ET pour « que » (complément), on utilise UN SEUL MOT : « QUE » ! Ainsi, « L’homme QUI parle » = « El hombre QUE habla », et « Le livre QUE je lis » = « El libro QUE leo » !',
    'Les autres relatifs (quien, el que, lo que, cuyo) servent dans des cas bien précis que nous allons clarifier pas à pas — en particulier avec les prépositions et pour traduire le « dont » français qui piège tant d’apprenants.',
  ],
  definicionEs:
    'Los pronombres relativos introducen una oración subordinada adjetiva (o sustantivada) que aporta información sobre un antecedente mencionado antes o implícito.',
  definicionFr:
    'Les pronoms relatifs introduisent une proposition subordonnée relative qui précise ou détermine un antécédent exprimé auparavant (ou sous-entendu).',
  explicacionFr: [
    'Passons en revue les 5 grands relatifs de l’espagnol :',
    '1. QUE (le couteau suisse universel) : s’utilise sans préposition pour les personnes ET les choses, sujet ou COD, singulier ou pluriel. Exemple : « La chica QUE canta » (qui), « Los hoteles QUE reservamos » (que). Jamais *« La chica qui canta » ! (en espagnol « qui » n’existe tout simplement pas !).',
    '2. QUIEN / QUIENES (uniquement pour des PERSONNES) : s’emploie surtout après une préposition (« La guía CON QUIEN hablé », « Los amigos PARA QUIENES cociné »), ou au début d’un proverbe / sans antécédent (« Quien mucho abarca, poco aprieta »). Attention : jamais de « quien » juste après un nom sans virgule ni préposition (*« El hombre quien habla » est incorrect → « El hombre QUE habla »).',
    '3. EL QUE / LA QUE / LOS QUE / LAS QUE (et el cual / la cual...) : servent pour les CHOSES ou les PERSONNES après une préposition (« La ciudad EN LA QUE vivo », « El tren CON EL QUE viajo ») ou avec prépositions longues (sobre, durante, sin, detrás de) ou quand l’antécédent est absent (« El que quiera venir, que venga » = celui qui veut venir). Remarque : avec a, de, en, con + chose au singulier/pluriel on peut parfois garder juste « que » si c’est simple (« El día en que llegué »), mais « en el que / con la que » est toujours sûr !',
    '4. LO QUE / LO CUAL (formes NEUTRES) : remplacent toute une idée ou phrase (= « ce qui / ce que / ce dont ») : « LO QUE más me gusta es viajar », « Llegó tarde, LO CUAL (= ce qui) me sorprendió ».',
    '5. CUYO / CUYA / CUYOS / CUYAS (= « dont le / la / les ») : c’est un adjectif relatif possessif ! Il ne s’accorde PAS avec le propriétaire avant lui, mais avec la chose possédée qui vient JUSTE APRÈS : « Un autor CUYA novela es famosa » (cuya s’accorde avec novela !), « Una ciudad CUYOS museos son gratuitos ».',
  ],
  reglas: [
    '«Que» (sin tilde) sirve tanto para «qui» sujeto como para «que» complemento directo, referido a personas o cosas.',
    '«Quien / quienes» solo se refiere a personas, principalmente después de preposición (a quien, con quien, de quienes) o en oraciones explicativas entre comas.',
    'Con preposición + cosa (en, con, sobre, para, por) se usa artículo + que: «La mesa sobre la que escribo», «Los problemas de los que hablamos».',
    '«Lo que» (al inicio o en medio) y «lo cual» (solo tras coma refiriéndose a toda la frase anterior) significan «ce qui / ce que».',
    '«Cuyo / cuya / cuyos / cuyas» concuerda en género y número con el sustantivo siguiente (no con el antecedente) y nunca va seguido de artículo (*cuyo el libro es incorrecto).',
  ],
  tablas: [
    {
      titulo: 'Les pronoms relatifs espagnols et leurs équivalents français',
      conAudio: true,
      columnaAudio: 2,
      cabeceras: ['Relativo', 'Référent', 'Ejemplo ES', 'Traducción FR'],
      filas: [
        ['que', 'Personas o cosas (sujeto / OD)', 'El tren que sale a las nueve.', 'Le train qui part à neuf heures.'],
        ['quien / quienes', 'Solo personas (tras prep. / sin antec.)', 'La guía con quien hablé ayer.', 'La guide avec qui j’ai parlé hier.'],
        ['el / la / los / las que', 'Cosas o personas tras preposición', 'La ciudad en la que vivimos.', 'La ville dans laquelle nous vivons.'],
        ['lo que / lo cual', 'Ideas o hechos completos (neutro)', 'Lo que necesito es descansar.', 'Ce dont j’ai besoin, c’est de me reposer.'],
        ['cuyo / -a / -os / -as', 'Posesión (= dont le/la/les)', 'Un país cuya cultura me fascina.', 'Un pays dont la culture me fascine.'],
        ['donde / cuando / como', 'Relativos adverbiales', 'El barrio donde nací es tranquilo.', 'Le quartier où je suis né est calme.'],
      ],
    },
  ],
  seccionesDetalladas: [
    {
      titulo: 'Comment traduire « dont » en espagnol selon le sens ?',
      items: [
        {
          clave: 'Le « dont » français a 3 traductions différentes en espagnol !',
          afi: '[de ke] / [ˈkuʝo]',
          ejemploAudio: 'La película de la que te hablé y cuyo director es argentino me encantó.',
          explicacion: '1) Après un verbe avec « de » (parler de, se souvenir de, avoir besoin de) → « del que / de la que / de quien / de lo que » (« La novela de la que te hablé » = le roman dont je t’ai parlé ; « Lo que necesito » = ce dont j’ai besoin). 2) Pour exprimer la possession (« dont le nom, dont la maison ») → « cuyo / cuya / cuyos / cuyas » (« El hotel cuya fachada es blanca »). 3) Pour un lieu dont on vient → « de donde » (« El pueblo de donde vengo »).',
          ejemplos: [
            { es: 'El amigo del que te hablé vive en Córdoba.', fr: 'L’ami dont je t’ai parlé vit à Cordoue.' },
            { es: 'Esa escritora, cuyas novelas leo siempre, ganó un premio.', fr: 'Cette écrivaine, dont je lis toujours les romans, a gagné un prix.' },
          ],
        },
      ],
    },
  ],
  comparacion: {
    titulo: 'Attention aux faux amis : « que » (relatif, SANS accent) vs « qué » (interrogatif, AVEC accent)',
    texto: 'N’écrivez jamais *« *El libro qué compré » : dans une proposition relative, le mot « que » n’est pas interrogatif, il ne porte donc JAMAIS d’accent écrit ! À l’inverse, dans une question directe ou indirecte (« No sé qué libro quieres »), « qué » garde toujours son accent.',
    puntos: [
      'Relatif (sans accent) : « No entiendo el libro QUE me prestaste. »',
      'Interrogatif indirect (avec accent) : « No entiendo QUÉ me quieres decir. »',
    ],
  },
  ejemplos: [
    { es: 'El hotel que reservamos el mes pasado tiene unas vistas preciosas al mar.', fr: 'L’hôtel que nous avons réservé le mois dernier a une vue magnifique sur la mer.' },
    { es: 'Las personas con quienes compartí el piso eran de México y Colombia.', fr: 'Les personnes avec qui j’ai partagé l’appartement étaient du Mexique et de Colombie.' },
    { es: 'Lo que más me sorprende de Madrid es la vitalidad de sus calles.', fr: 'Ce qui me surprend le plus à Madrid, c’est la vitalité de ses rues.' },
    { es: 'Visitamos una catedral cuyos vitrales datan del siglo XIV.', fr: 'Nous avons visité une cathédrale dont les vitraux datent du XIVe siècle.' },
    { es: 'El idioma del que te hablo tiene casi quinientos millones de hablantes.', fr: 'La langue dont je te parle compte presque cinq cents millions de locuteurs.' },
    { es: 'Se canceló el vuelo, lo cual nos obligó a cambiar nuestros planes.', fr: 'Le vol a été annulé, ce qui nous a obligés à changer nos plans.' },
  ],
  errores: [
    {
      mal: 'La mujer qui habla español es mi profesora.',
      bien: 'La mujer que habla español es mi profesora.',
      porque: 'La palabra «qui» no existe en español; el relativo sujeto para personas o cosas es «que».',
    },
    {
      mal: 'El chico que su coche es rojo trabaja aquí.',
      bien: 'El chico cuyo coche es rojo trabaja aquí.',
      porque: 'El calco *«que su» (quesuismo) es incorrecto; la posesión en una relativa se expresa con «cuyo/cuya/cuyos/cuyas».',
    },
    {
      mal: 'La empresa cuyo los empleados trabajan desde casa.',
      bien: 'La empresa cuyos empleados trabajan desde casa.',
      porque: '«Cuyo» concuerda con el sustantivo siguiente («empleados» → cuyos) y nunca admite artículo después.',
    },
  ],
  ejerciciosFaciles: [
    {
      pregunta: 'Completa: «___ necesito ahora es un mapa de la ciudad.»',
      opciones: ['Lo que', 'Que', 'Quien'],
      correcta: 0,
      explicacion: 'Al no haber un sustantivo anterior, «ce dont j’ai besoin» se expresa con el neutro «lo que».',
    },
    {
      pregunta: 'Completa: «El profesor ___ explica la gramática es de Salamanca.»',
      opciones: ['que', 'quien (sin coma ni preposición)', 'cuyo'],
      correcta: 0,
      explicacion: 'En una oración especificativa sin preposición ni comas, el sujeto se introduce con «que».',
    },
    {
      pregunta: 'Completa: «La amiga ___ quien viajo a Perú habla quechua.»',
      opciones: ['con', 'que', 'cuyo'],
      correcta: 0,
      explicacion: 'La preposición «con» se combina con «quien» para personas.',
    },
    {
      pregunta: 'Completa: «Este es el café ___ suelo estudiar los domingos.»',
      opciones: ['donde (o: en el que)', 'que', 'cuyo'],
      correcta: 0,
      explicacion: 'Para un lugar con sentido de ubicación («où») se emplea «donde» o «en el que».',
    },
  ],
  ejerciciosIntermedios: [
    {
      pregunta: 'Completa concordando correctamente «cuyo»: «Conocí a un pintor ___ obras están en el museo.»',
      opciones: ['cuyas', 'cuyo', 'cuyos'],
      correcta: 0,
      explicacion: '«Cuyo» concuerda con el sustantivo que viene detrás («obras», femenino plural) = «cuyas».',
    },
    {
      pregunta: 'Elige la opción correcta con preposición para cosas: «La silla en ___ estás sentado es antigua.»',
      opciones: ['la que', 'quien', 'lo que'],
      correcta: 0,
      explicacion: '«La silla» es una cosa femenina singular → «en la que».',
    },
    {
      pregunta: 'Completa: «Llovió todo el fin de semana, ___ nos impidió hacer la excursión.»',
      opciones: ['lo cual (o: lo que)', 'el cual', 'cuyo'],
      correcta: 0,
      explicacion: 'Para retomar toda la proposición anterior tras coma se usa el neutro «lo cual» (o «lo que»).',
    },
    {
      pregunta: '¿Cómo se traduce «La película de la que te hablé» al francés?',
      opciones: ['Le film dont je t’ai parlé', 'Le film qui m’a parlé', 'Le film lequel te parle'],
      correcta: 0,
      explicacion: '«Hablar de algo» exige «de la que / del que» en español.',
    },
  ],
  ejerciciosAvanzados: [
    {
      pregunta: 'Señala la frase que contiene un error grave llamado «quesuismo»:',
      opciones: [
        'Ese es el escritor que su novela ganó el premio.',
        'Ese es el escritor cuya novela ganó el premio.',
        'Ese es el escritor del que te presté una novela.',
      ],
      correcta: 0,
      explicacion: 'Debe evitarse *«que su» y sustituirse por «cuya novela».',
    },
    {
      pregunta: 'Elige la frase correcta sin artículo superfluo después de «cuyo»:',
      opciones: [
        'Un pueblo cuyas calles son estrechas y blancas.',
        'Un pueblo cuyas las calles son estrechas y blancas.',
        'Un pueblo cuyo calles son estrechas y blancas.',
      ],
      correcta: 0,
      explicacion: '«Cuyas» concuerda con «calles» y jamás va acompañado de un artículo.',
    },
    {
      pregunta: 'Completa: «___ estudia con constancia termina hablando con seguridad.»',
      opciones: ['Quien (o: El que)', 'Cuyo', 'Lo cual'],
      correcta: 0,
      explicacion: 'Sin antecedente expreso para personas en sentido general («celui qui»), se usa «quien» o «el que».',
    },
  ],
  ejercicios: [
    {
      pregunta: 'Completa: «___ necesito ahora es un mapa de la ciudad.»',
      opciones: ['Lo que', 'Que', 'Quien'],
      correcta: 0,
      explicacion: 'Al no haber un sustantivo anterior, «ce dont j’ai besoin» se expresa con «lo que».',
    },
    {
      pregunta: 'Completa: «Es una ciudad ___ monumentos atraen a millones de turistas.»',
      opciones: ['cuyos', 'cuya', 'cuyas'],
      correcta: 0,
      explicacion: 'Concuerda con «monumentos» (masculino plural) → «cuyos».',
    },
  ],
  testFinal: [
    {
      pregunta: '1. ¿Qué relativo traduce tanto «qui» como «que» para cosas o personas sin preposición?',
      opciones: ['que', 'quien', 'lo cual'],
      correcta: 0,
      explicacion: '«Que» es el relativo universal en español.',
    },
    {
      pregunta: '2. Completa: «Esta es la casa en ___ vivió Lorca.»',
      opciones: ['la que', 'quien', 'cuya'],
      correcta: 0,
      explicacion: 'Cosa femenina singular tras preposición = «la que».',
    },
    {
      pregunta: '3. Completa: «Visitamos un barrio ___ historia se remonta al siglo XI.»',
      opciones: ['cuya', 'cuyo', 'que su'],
      correcta: 0,
      explicacion: 'Concuerda en femenino singular con «historia» (no con «barrio»).',
    },
  ],
  actividadOral: {
    instruccion: 'Écoutez et répétez ces phrases complexes en faisant la liaison fluide avec « que », « con quien », « lo que » et « cuyo ».',
    palabras: [
      { es: 'el libro que leo', fr: 'le livre que je lis' },
      { es: 'la amiga con quien viajo', fr: 'l’amie avec qui je voyage' },
      { es: 'la ciudad en la que vivo', fr: 'la ville dans laquelle je vis' },
      { es: 'lo que más me gusta', fr: 'ce que j’aime le plus' },
      { es: 'cuya casa es blanca', fr: 'dont la maison est blanche' },
    ],
    frases: [
      'La profesora que nos enseña español tiene mucha paciencia.',
      'Lo que necesito hoy es practicar en voz alta.',
      'Conocí a una escritora cuyas novelas están traducidas al francés.',
    ],
  },
  resumen:
    '«Que» (sin tilde) vale para personas y cosas (sujeto y OD). «Quien» solo para personas (sobre todo tras preposición). «El/la/los/las que» acompaña a preposiciones. «Lo que / lo cual» son neutros para ideas. «Cuyo/-a/-os/-as» expresa posesión concordando con el sustantivo siguiente.',
  disponible: true,
}
