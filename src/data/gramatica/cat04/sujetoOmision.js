export const PRON_02_SUJETO_OMISION = {
  id: 'pron-02-sujeto-omision',
  categoria: 'pronombres',
  titulo: 'Los pronombres sujeto y su omisión',
  nivel: 'A1',
  duracion: '20 min',
  descripcion: 'Cuándo se omite de forma natural el pronombre sujeto en español y en qué casos concretos conviene o es obligatorio incluirlo.',
  objetivos: [
    'Comprendre le principe de « sujeto tácito / elíptico » (sujet sous-entendu par la terminaison verbale).',
    'Rendre son espagnol fluide en évitant de répéter « yo, tú, nosotros » à chaque verbe.',
    'Identifier les 4 situations exactes où l’on DOIT ou où il vaut mieux mettre le pronom sujet (contraste, emphase, ambiguïté de forme, politesse).',
    'Savoir qu’en espagnol les verbes impersonnels et météorologiques n’ont AUCUN pronom sujet équivalent à « il » ou « it ».',
  ],
  introduccion: [
    'L’un des réflexes les plus difficiles à perdre quand on parle français ou anglais, c’est de mettre un pronom devant chaque verbe : *« Yo me levanto, yo tomo café, yo voy al trabajo... ».',
    'En espagnol, ce style paraît tout de suite mécanique ou un peu égocentrique (« moi, moi, moi ! ») parce que la terminaison du verbe fait déjà tout le travail ! Dire simplement « Me levanto, tomo café y voy al trabajo » est non seulement plus court, mais 100 % naturel.',
    'Pourtant, il existe des moments précis où un hispanophone VA prononcer le pronom sujet : pour opposer deux personnes, pour insister, pour éviter une confusion quand deux personnes ont la même forme verbale (comme à l’imparfait ou au subjonctif), ou avec « usted / ustedes » par politesse.',
  ],
  definicionEs:
    'En español, el pronombre personal sujeto suele omitirse (sujeto elíptico o tácito) porque la desinencia del verbo aporta la información de persona y número.',
  definicionFr:
    'En espagnol, le pronom personnel sujet est normalement omis (sujet tacite ou elliptique) car la terminaison verbale indique déjà la personne et le nombre.',
  explicacionFr: [
    'Quand omettre et quand garder le pronom sujet ?',
    '1. La règle par défaut : ON OMET le pronom dès que la conjugaison ne prête pas à confusion. Ex. : « Hablamos español », « ¿Tienes hora? », « Vivimos en Lyon ».',
    '2. Cas n° 1 d’ajout : LE CONTRASTE ou la mise en relief (« énfasis »). Ex. : « Tú preparas la ensalada y YO hago la tortilla » (opposition claire). Ou pour répondre : « ¿Quién llamó? — Fui YO ».',
    '3. Cas n° 2 d’ajout : LEVER UNE AMBIGUÏTÉ. À certains temps (imparfait : « hablaba » ; conditionnel : « tendría » ; subjonctif présent : « hable » ; plus-que-parfait : « había visto »), la 1re personne (yo) et la 3e personne (él/ella/usted) sont IDENTIQUES ! Si le contexte ne le dit pas, on précise : « Cuando yo vivía allí, ella estudiaba medicina ».',
    '4. Cas n° 3 d’ajout : LA POLITESSE avec « usted / ustedes », surtout au début de l’échange (« ¿Cómo está usted? »), avant de pouvoir l’omettre dans les phrases suivantes.',
    '5. Cas d’IMPOSSIBILITÉ TOTALE : les verbes impersonnels (« Il pleut » = « Llueve », « Il y a » = « Hay », « Il est important » = « Es importante ») et les phrases où le sujet est une chose neutre (« C’est facile » = « Es fácil », jamais *« Ello es fácil » ou *« Lo es fácil »).',
  ],
  reglas: [
    'Por defecto, omite yo, tú, nosotros, vosotros siempre que el verbo identifique claramente al sujeto: «Salimos a las ocho».',
    'Incluye el pronombre cuando contrastes o enfatices a dos personas: «Él estudia física, pero yo estudio historia».',
    'Inclúyelo también cuando la forma verbal sea idéntica para yo y él/ella/usted (imperfecto, condicional, subjuntivo) si el contexto no lo aclara.',
    'En frases con «usted», mencionarlo al principio aporta un tono más cortés y claro.',
    'NUNCA traduzcas el «il» impersonal francés («Il pleut, il fait chaud, il est tard») ni el «it» inglés por «él» o «ello»: «Llueve», «Hace calor», «Es tarde».',
  ],
  tablas: [
    {
      titulo: 'Omettre ou garder le pronom sujet ? Guide pratique',
      conAudio: true,
      columnaAudio: 1,
      cabeceras: ['Situation', 'Frase natural en español', 'Por qué'],
      filas: [
        ['Frase cotidiana neutra', 'Vivo en Madrid y trabajo en un banco.', 'La -o ya indica «yo».'],
        ['Contraste entre personas', 'Yo prefiero ir al cine, pero tú prefieres el teatro.', 'Se oponen «yo» y «tú».'],
        ['Énfasis exclusivo', 'No te preocupes, ya lo limpio yo.', 'Destaca quién asume la acción.'],
        ['Tiempo ambiguo (imperfecto)', 'Cuando yo llegaba, ella salía de casa.', '«Llegaba/salía» sirven para yo y él/ella.'],
        ['Impersonal / Clima / Objeto', 'Llueve mucho y es muy tarde.', 'Jamás se pone «él» o «ello» como sujeto.'],
      ],
    },
  ],
  seccionesDetalladas: [
    {
      titulo: 'Piège francophone : ne jamais traduire « il / c’est » impersonnel par « él / es »',
      items: [
        {
          clave: '¿Cómo decir «Il neige», «Il est tard», «C’est bon»?',
          afi: '[ˈes ˈfasiθ] / [ˈʝweβe]',
          ejemploAudio: 'Hoy hace frío, llueve un poco y es importante llevar abrigo.',
          explicacion: 'En français « il » et « c’ » servent de béquille grammaticale obligatoire devant pleuvoir, falloir, être. En espagnol, ces phrases n’ont PAS de pronom sujet : le verbe commence directement la phrase !',
          ejemplos: [
            { es: 'Es necesario estudiar todos los días.', fr: 'Il est nécessaire d’étudier tous les jours.' },
            { es: 'Está lloviendo desde las tres.', fr: 'Il pleut depuis trois heures.' },
          ],
        },
      ],
    },
  ],
  comparacion: {
    titulo: 'Attention aux temps ambigus : « hablaba » = yo OU él/ella/usted ?',
    texto: 'Si quelqu’un vous dit hors contexte « Ayer estaba muy cansado », on suppose que c’est « yo » ou une personne déjà connue dans la conversation. Mais si deux personnes sont en jeu, précisez le pronom sujet !',
    puntos: [
      'Ambigu : « Cuando llegaba al trabajo, veía a mi jefe. »',
      'Clair : « Cuando yo llegaba al trabajo, él ya estaba allí. »',
    ],
  },
  ejemplos: [
    { es: 'Llegamos ayer por la noche y hoy visitamos el centro histórico.', fr: 'Nous sommes arrivés hier soir et aujourd’hui nous visitons le centre historique.' },
    { es: 'Él prefiere bañarse en el mar, pero yo prefiero la piscina.', fr: 'Lui préfère se baigner dans la mer, mais moi je préfère la piscine.' },
    { es: '¿Usted desea tomar algo mientras espera?', fr: 'Souhaitez-vous prendre quelque chose pendant que vous attendez ?' },
    { es: '¿Quién ha traído estos pasteles tan ricos? — Los he traído yo.', fr: 'Qui a apporté ces gâteaux si bons ? — C’est moi qui les ai apportés.' },
    { es: 'Cuando yo tenía diez años, mi hermana vivía en Salamanca.', fr: 'Quand j’avais dix ans, ma sœur vivait à Salamanque.' },
    { es: 'Es imposible salir ahora: está nevando muchísimo.', fr: 'Il est impossible de sortir maintenant : il neige énormément.' },
  ],
  errores: [
    {
      mal: 'Yo me llamo Ana, yo vivo en Quito y yo tengo dos gatos.',
      bien: 'Me llamo Ana, vivo en Quito y tengo dos gatos.',
      porque: 'La repetición constante de «yo» cuando no hay contraste resulta pesada y poco natural en español.',
    },
    {
      mal: 'Él es importante aprender vocabulario. / Ello llueve mucho.',
      bien: 'Es importante aprender vocabulario. / Llueve mucho.',
      porque: 'En construcciones impersonales o meteorológicas no existe ningún pronombre sujeto equivalente al «il» impersonal francés.',
    },
    {
      mal: 'Mientras hablaba por teléfono, limpiaba la cocina (sin saber quién hacía cada cosa).',
      bien: 'Mientras yo hablaba por teléfono, ella limpiaba la cocina.',
      porque: 'En tiempos como el imperfecto, si hay dos sujetos posibles conviene explicitar los pronombres para evitar ambigüedad.',
    },
  ],
  ejerciciosFaciles: [
    {
      pregunta: '¿Cuándo conviene incluir explícitamente el pronombre sujeto?',
      opciones: ['Para contrastar dos personas o evitar ambigüedad', 'En absolutamente todas las frases', 'Solo delante de infinitivos'],
      correcta: 0,
      explicacion: 'Se usa para dar énfasis, establecer un contraste o aclarar a quién se refiere el verbo.',
    },
    {
      pregunta: '¿Qué frase suena más natural en español cotidiano?',
      opciones: ['Estudio medicina y vivo cerca del hospital.', 'Yo estudio medicina y yo vivo cerca del hospital.', 'Yo estudiar medicina y yo vivir cerca del hospital.'],
      correcta: 0,
      explicacion: 'Las desinencias en -o ya dejan claro que el sujeto es «yo».',
    },
    {
      pregunta: '¿Cómo se traduce «Il fait froid aujourd’hui»?',
      opciones: ['Hoy hace frío.', 'Él hace frío hoy.', 'Ello hace frío hoy.'],
      correcta: 0,
      explicacion: 'Los verbos meteorológicos impersonales no llevan ningún pronombre sujeto en español.',
    },
    {
      pregunta: 'En «Tú lavas los platos y ___ seco las copas», ¿conviene poner «yo»?',
      opciones: ['Sí, porque hay un contraste entre dos personas', 'No, está prohibido poner «yo» en presente', 'Solo si el verbo está en futuro'],
      correcta: 0,
      explicacion: 'Cuando repartimos acciones o contrastamos dos sujetos, explicitar «tú» y «yo» es muy natural.',
    },
  ],
  ejerciciosIntermedios: [
    {
      pregunta: '¿Por qué es útil incluir «yo» o «ella» en «Cuando ___ estudiaba en Madrid, ___ trabajaba en un museo»?',
      opciones: [
        'Porque el imperfecto «estudiaba / trabajaba» tiene la misma forma para 1.ª y 3.ª persona del singular',
        'Porque «estudiaba» está en plural',
        'Porque después de «cuando» siempre es obligatorio poner un pronombre',
      ],
      correcta: 0,
      explicacion: 'En tiempos donde la 1.ª y la 3.ª persona singular coinciden (imperfecto, condicional, subjuntivo), el pronombre evita confusiones.',
    },
    {
      pregunta: 'Elige la traducción correcta de «C’est moi qui ai préparé le dîner»:',
      opciones: ['La cena la he preparado yo.', 'Ello es yo que he preparado la cena.', 'Es mí quien ha preparado la cena.'],
      correcta: 0,
      explicacion: 'Para focalizar al autor de la acción, el español suele colocar el pronombre sujeto «yo» al final tras el verbo.',
    },
    {
      pregunta: '¿Cómo traduces «Il est tard, il faut partir»?',
      opciones: ['Es tarde, hay que irse.', 'Él es tarde, él hay que irse.', 'Ello es tarde, hay que irse.'],
      correcta: 0,
      explicacion: 'Ni «ser» impersonal ni «hay que» admiten pronombre sujeto.',
    },
  ],
  ejerciciosAvanzados: [
    {
      pregunta: 'En un diálogo cortés en un restaurante: «¿Qué desea tomar ___?» — ¿por qué suele incluirse «usted»?',
      opciones: [
        'Porque distingue claramente la 2.ª persona formal de él/ella y aporta respeto',
        'Porque «desea» no puede ir nunca sin sujeto',
        'Porque equivale a «vosotros» en América Latina',
      ],
      correcta: 0,
      explicacion: 'Como «desea» sirve para él, ella y usted, explicitar «usted» aclara que hablamos directamente al cliente con cortesía.',
    },
    {
      pregunta: 'Señala la única frase con error de pronombre sujeto:',
      opciones: [
        'Ello es muy fácil entender esta regla.',
        'Ya lo termino yo antes de las cinco.',
        '¿Vienen ellos también o solo venís vosotros?',
      ],
      correcta: 0,
      explicacion: 'El pronombre «ello» nunca actúa como equivalente del sujeto neutro «it / c’» delante de «es fácil».',
    },
  ],
  ejercicios: [
    {
      pregunta: '¿Cuándo conviene incluir explícitamente el pronombre sujeto?',
      opciones: ['Para contrastar dos personas o evitar ambigüedad', 'En absolutamente todas las frases', 'Solo delante de infinitivos'],
      correcta: 0,
      explicacion: 'Se usa para dar énfasis, establecer un contraste o aclarar a quién se refiere el verbo.',
    },
    {
      pregunta: '¿Cómo se dice «Il pleut beaucoup»?',
      opciones: ['Llueve mucho.', 'Él llueve mucho.', 'Ello llueve mucho.'],
      correcta: 0,
      explicacion: 'Los fenómenos atmosféricos no llevan sujeto pronominal.',
    },
  ],
  testFinal: [
    {
      pregunta: '1. Mejora esta frase repetitiva: «Yo vivo en Sevilla, yo trabajo en un colegio y yo leo mucho.»',
      opciones: ['Vivo en Sevilla, trabajo en un colegio y leo mucho.', 'Mí vivo en Sevilla, trabajo en un colegio y leo mucho.', 'Vivir en Sevilla, trabajar en un colegio y leer mucho.'],
      correcta: 0,
      explicacion: 'La omisión del «yo» repetido hace la frase totalmente natural.',
    },
    {
      pregunta: '2. ¿En qué tiempo verbal suele añadirse el pronombre para evitar ambigüedad entre «yo» y «él/ella»?',
      opciones: ['Pretérito imperfecto (ej.: hablaba)', 'Presente regular de -ar (hablo / habla)', 'Futuro simple (hablaré / hablará)'],
      correcta: 0,
      explicacion: 'En presente y futuro las desinencias son distintas, mientras que en imperfecto coinciden.',
    },
    {
      pregunta: '3. Traduce «Il est important de pratiquer»:',
      opciones: ['Es importante practicar.', 'Él es importante practicar.', 'Ello es importante de practicar.'],
      correcta: 0,
      explicacion: 'Sin pronombre sujeto y sin «de» delante del infinitivo sujeto.',
    },
  ],
  actividadOral: {
    instruccion: 'Écoutez la différence entre les phrases naturelles sans pronom et les phrases où le pronom marque un contraste.',
    palabras: [
      { es: 'Hablo español', fr: 'Je parle espagnol (neutre)' },
      { es: 'Yo hablo inglés, pero tú hablas francés', fr: 'Moi je parle anglais, mais toi tu parles français (contraste)' },
      { es: 'Llueve hoy', fr: 'Il pleut aujourd’hui (impersonnel)' },
    ],
    frases: [
      'Me levanto a las siete, desayuno y salgo hacia el trabajo.',
      'Mientras yo cocinaba, ella ponía la mesa.',
      'Es muy importante practicar un poco cada día.',
    ],
  },
  resumen:
    'Omite el pronombre sujeto por defecto porque la terminación verbal ya indica quién actúa. Añádelo solo para enfatizar, contrastar (tú / yo), tratar con cortesía (usted) o aclarar tiempos ambiguos (yo hablaba / él hablaba). Nunca uses «él» o «ello» en frases impersonales.',
  disponible: true,
}
