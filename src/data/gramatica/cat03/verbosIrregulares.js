export const VERB_06_VERBOS_IRREGULARES = {
  id: 'verb-06-verbos-irregulares',
  categoria: 'verbos-conjugacion',
  titulo: 'Los verbos irregulares',
  nivel: 'A2',
  duracion: '30 min',
  descripcion: 'Las cuatro grandes familias de verbos irregulares en presente: diptongación (e→ie, o→ue), cierre (e→i), 1.ª persona (-go, -zco) e irregulares propios.',
  objetivos: [
    'Comprendre la logique du « verbe à chaussure » (el verbo bota) qui épargne toujours nosotros et vosotros.',
    'Conjuguer sans hésitation les verbes à diphtongue e→ie (querer, pensar), o→ue (poder, dormir) et u→ue (jugar).',
    'Maîtriser les verbes à alternance e→i (pedir, repetir) et les verbes en -go / -zco à la 1re personne (salgo, conozco).',
    'Mémoriser les grands verbes très irréguliers indispensables (ir, ser, estar, oír, decir).',
  ],
  introduccion: [
    'Quand on voit la mention « verbes irréguliers », on redoute souvent une liste interminable sans aucune logique. Rassurez-vous : en espagnol, l’écrasante majorité des verbes irréguliers au présent obéissent à des règles géométriques d’une régularité fascinante !',
    'Presque toutes ces irrégularités proviennent de la prononciation historique du latin : là où la voix appuie fort (les formes yo, tú, él, ellos), la voyelle du radical se dédouble (e → ie, o → ue) ou se ferme (e → i). En revanche, dès que la voix appuie sur la terminaison — c’est-à-dire à NOSOTROS et VOSOTROS — le radical redevient 100 % normal !',
    'Dans les manuels hispaniques, on appelle cela la règle de la « bota » (la botte / chaussure) : si vous entourez yo, tú, él et ellos dans un tableau, la forme dessinée ressemble à une botte, tandis que nosotros et vosotros restent au-dessus, complètement intacts.',
  ],
  definicionEs:
    'Los verbos irregulares presentan alteraciones sistemáticas en la raíz, en la desinencia o en ambas al conjugarse.',
  definicionFr:
    'Les verbes irréguliers présentent des modifications systématiques du radical, de la terminaison ou des deux lors de la conjugaison.',
  explicacionFr: [
    'Classons les irréguliers du présent en 4 grandes familles faciles à retenir :',
    '1. Les verbes à DIPHTONGUE (verbes « à botte ») : la voyelle du radical se coupe en deux aux personnes yo, tú, él, ellos, MAIS jamais à nosotros et vosotros !',
    '   • e → ie : querer → quiero, quieres, quiere, QUEREMOS, QUERÉIS, quieren (même chose pour pensar, empezar, entender, perder, preferir, cerrar).',
    '   • o → ue : poder → puedo, puedes, puede, PODEMOS, PODÉIS, pueden (même chose pour volver, dormir, encontrar, recordar, costar, almorzar, llover).',
    '   • u → ue : un seul verbe très courant, jugar → juego, juegas, juega, JUGAMOS, JUGÁIS, juegan.',
    '2. Les verbes à AFFAIBLISSEMENT / ALTERNANCE e → i (uniquement dans le groupe -ir !) : pedir → pido, pides, pide, PEDIMOS, PEDÍS, piden (même chose pour servir, repetir, seguir, vestir, reír). Là encore, nosotros et vosotros gardent le « e » !',
    '3. Les verbes irréguliers UNIQUEMENT à « yo » (1re personne en -go, -zco, -oy, -jo) : le verbe est totalement régulier partout sauf à yo !',
    '   • En -go : hacer (hago), poner (pongo), salir (salgo), traer (traigo), caer (caigo), valer (valgo).',
    '   • En -zco (verbes en -acer, -ecer, -ocer, -ucir) : conocer (conozco), parecer (parezco), ofrecer (ofrezco), traducir (traduzco), conducir (conduzco).',
    '   • En -oy / autres : dar (doy), saber (sé), ver (veo), caber (quepo).',
    '4. Les mixtes (radical à diphtongue + yo en -go) : tener (tengo / tienes, tiene / tenemos / tienen) et venir (vengo / vienes / viene / venimos / vienen), plus decir (digo / dices / dice / decimos / dicen) et oír (oigo / oyes / oye / oímos / oyen).',
  ],
  reglas: [
    'Regla de la «bota»: en los verbos de cambio vocálico (e→ie, o→ue, u→ue, e→i), NOSOTROS y VOSOTROS nunca cambian la vocal de la raíz (queremos, podemos, pedimos, jugamos).',
    'En los verbos en -ecer / -ocer / -ucir (conocer, parecer, traducir), solo la 1.ª persona «yo» añade una -z- delante de -co (conozco, traduzo→traduzco; luego conoces, conoce...).',
    'En verbos como «tener» y «venir», la 1.ª persona es en -go (tengo, vengo) y luego las formas de tú, él, ellos diptongan (tienes, viene...).',
    'Los verbos en -uir (construir, incluir, destruir) añaden una «y» delante de las terminaciones sin «i» (yo, tú, él, ellos): construyo, construyes, construye, construimos, construís, construyen.',
    'Aunque la raíz cambie, las desinencias finales siguen siendo las regulares de -ar, -er o -ir (salvo ser, ir, estar, haber, dar).',
  ],
  tablas: [
    {
      titulo: 'Les quatre grands modèles réguliers d’irrégularité au présent',
      conAudio: true,
      columnaAudio: 1,
      cabeceras: ['Famille', 'Modèle', 'yo / tú / él / ellos (la botte)', 'nosotros / vosotros (intacts)', 'Autres verbes identiques'],
      filas: [
        ['Diptongo e → ie', 'querer', 'quiero, quieres, quiere, quieren', 'queremos, queréis', 'pensar, empezar, preferir, cerrar'],
        ['Diptongo o → ue', 'poder', 'puedo, puedes, puede, pueden', 'podemos, podéis', 'volver, dormir, costar, encontrar'],
        ['Diptongo u → ue', 'jugar', 'juego, juegas, juega, juegan', 'jugamos, jugáis', '(único verbo común en u→ue)'],
        ['Alternancia e → i', 'pedir', 'pido, pides, pide, piden', 'pedimos, pedís', 'repetir, servir, seguir, vestirse'],
      ],
    },
    {
      titulo: 'Irréguliers uniquement à la 1re personne (yo)',
      conAudio: true,
      columnaAudio: 1,
      cabeceras: ['Terminación yo', 'Infinitivo', 'yo (irrégulier)', 'tú / él / nosotros / ellos (réguliers)'],
      filas: [
        ['-go', 'salir (sortir)', 'salgo', 'sales, sale, salimos, salen'],
        ['-go', 'poner (mettre)', 'pongo', 'pones, pone, ponemos, ponen'],
        ['-igo', 'traer (apporter)', 'traigo', 'traes, trae, traemos, traen'],
        ['-zco', 'conocer (connaître)', 'conozco', 'conoces, conoce, conocemos, conocen'],
        ['-zco', 'conducir (conduire)', 'conduzco', 'conduces, conduce, conducimos, conducen'],
        ['-oy / -é', 'dar / saber', 'doy / sé', 'das, da... / sabes, sabe...'],
      ],
    },
  ],
  seccionesDetalladas: [
    {
      titulo: 'Comment savoir quelle voyelle diphtongue quand un verbe a deux « e » ou deux « o » ?',
      items: [
        {
          clave: 'Règle : c’est toujours la dernière voyelle du radical !',
          afi: '[pɾefeˈɾiɾ] → [pɾeˈfjeɾo]',
          ejemploAudio: 'Prefiero el café, pero mis amigos prefieren el té.',
          explicacion: 'Dans « preferir », le radical est « prefer- ». Il y a deux « e », mais c’est toujours le DERNIER avant la terminaison qui se transforme : pre-FIERO (et jamais *priefero !). Même logique pour empezar → empiezo, entender → entiendo, recordar → recuerdo.',
          ejemplos: [
            { es: 'Empezamos la clase a las nueve, pero tú empiezas a las diez.', fr: 'Nous commençons le cours à neuf heures, mais toi tu commences à dix heures.' },
          ],
        },
        {
          clave: 'Les deux-en-un : tener, venir, decir, oír',
          afi: '[ˈteŋɡo] / [ˈtjenes]',
          ejemploAudio: 'Tengo prisa, pero ya vengo contigo.',
          explicacion: '« Tener » et « venir » cumulent « yo en -go » (tengo, vengo) + diphtongue sur tú/él/ellos (tienes, viene). « Decir » cumule « digo » + e→i (dices, dice, decimos, dicen). « Oír » ajoute y : oigo, oyes, oye, oímos, oís, oyen.',
          ejemplos: [
            { es: 'Siempre digo la verdad y oigo la radio por la mañana.', fr: 'Je dis toujours la vérité et j’écoute la radio le matin.' },
          ],
        },
      ],
    },
  ],
  comparacion: {
    titulo: 'Attention aux faux-amis orthographiques : conocer vs saber',
    texto: 'Tous deux signifient « savoir / connaître », et tous deux sont irréguliers uniquement à la 1re personne (yo) !',
    puntos: [
      'Saber → « yo sé » (puis sabes, sabe, sabemos, sabéis, saben) : connaissances apprises, savoir-faire (+ infinitif : « Sé nadar »).',
      'Conocer → « yo conozco » (puis conoces, conoce, conocemos, conocéis, conocen) : personnes, lieux, œuvres (« Conozco bien Madrid »).',
    ],
  },
  ejemplos: [
    { es: '¿Podemos pedir la carta, por favor?', fr: 'Pouvons-nous demander la carte, s’il vous plaît ?' },
    { es: 'No conozco todavía el norte de España, pero quiero viajar allí.', fr: 'Je ne connais pas encore le nord de l’Espagne, mais je veux y voyager.' },
    { es: 'Los sábados jugamos al fútbol y después almorzamos juntos.', fr: 'Le samedi nous jouons au football et ensuite nous déjeunons ensemble.' },
    { es: '¿A qué hora vuelves a casa? Yo vuelvo a las siete.', fr: 'À quelle heure rentres-tu à la maison ? Moi je rentre à sept heures.' },
    { es: 'El profesor repite la frase y nosotros la escribimos.', fr: 'Le professeur répète la phrase et nous l’écrivons.' },
    { es: 'Siempre pongo las llaves encima de la mesa cuando salgo.', fr: 'Je mets toujours les clés sur la table quand je sors.' },
  ],
  errores: [
    {
      mal: 'Nosotros quieremos ir al concierto.',
      bien: 'Nosotros queremos ir al concierto.',
      porque: 'La regla de la bota prohíbe la diptongación en nosotros y vosotros.',
    },
    {
      mal: 'Yo conocio a tu hermana / Yo sabo la respuesta.',
      bien: 'Yo conozco a tu hermana / Yo sé la respuesta.',
      porque: '«Conocer» hace «conozco» (-zco) y «saber» hace «sé» en la 1.ª persona del singular.',
    },
    {
      mal: '¿Tú podas ayudarme?',
      bien: '¿Tú puedes ayudarme?',
      porque: '«Poder» diptonga o→ue (puedo, puedes, puede, pueden).',
    },
  ],
  ejerciciosFaciles: [
    {
      pregunta: 'Conjuga «poder» con el sujeto «nosotros»:',
      opciones: ['podemos', 'puedemos', 'podamos'],
      correcta: 0,
      explicacion: 'En nosotros, el radical conserva la «o» sin diptongar: podemos.',
    },
    {
      pregunta: '¿Cuál es la 1.ª persona del singular (yo) de «salir»?',
      opciones: ['salgo', 'salo', 'salio'],
      correcta: 0,
      explicacion: '«Salir» pertenece al grupo de verbos en -go en la 1.ª persona: salgo.',
    },
    {
      pregunta: 'Completa: «Yo ___ (preferir) viajar en primavera.»',
      opciones: ['prefiero', 'prefero', 'priefero'],
      correcta: 0,
      explicacion: 'Diptonga la última «e» de la raíz: prefiero.',
    },
    {
      pregunta: '¿Cómo se conjuga «jugar» con «ellos»?',
      opciones: ['juegan', 'jugan', 'juiegan'],
      correcta: 0,
      explicacion: '«Jugar» cambia u→ue en la bota: juego, juegas, juega, juegan.',
    },
  ],
  ejerciciosIntermedios: [
    {
      pregunta: 'Completa: «Yo no ___ (conocer) esta ciudad, ¿tú la ___?»',
      opciones: ['conozco / conoces', 'conoco / conoces', 'conozco / conozces'],
      correcta: 0,
      explicacion: 'La terminación -zco solo aparece en «yo» (conozco); las demás personas son regulares (conoces).',
    },
    {
      pregunta: 'Elige la opción correcta para «pedir» (e→i):',
      opciones: ['Yo pido, nosotros pedimos.', 'Yo pedo, nosotros pidimos.', 'Yo pido, nosotros pidimos.'],
      correcta: 0,
      explicacion: '«Pedir» cierra e→i dentro de la bota (pido, pides, pide, piden) y conserva «e» en nosotros/vosotros (pedimos, pedís).',
    },
    {
      pregunta: 'Completa: «Mis vecinos siempre ___ (traer) flores y ___ (poner) música.»',
      opciones: ['traen / ponen', 'traigen / pongen', 'traen / pongen'],
      correcta: 0,
      explicacion: '«Traigo» y «pongo» solo son irregulares en «yo»; en «ellos» vuelven a la raíz normal: traen, ponen.',
    },
    {
      pregunta: '¿Cuál es la 2.ª persona del plural (vosotros) de «dormir»?',
      opciones: ['dormís', 'duermís', 'durmís'],
      correcta: 0,
      explicacion: '«Vosotros» queda fuera de la bota, por lo que conserva la «o» original: dormís.',
    },
  ],
  ejerciciosAvanzados: [
    {
      pregunta: 'Señala la pareja correcta de «construir» (yo / nosotros):',
      opciones: ['construyo / construimos', 'construo / construyimos', 'construyo / construyemos'],
      correcta: 0,
      explicacion: 'Los verbos en -uir añaden «y» antes de -o, -es, -e, -en (construyo), pero no en nosotros (construimos).',
    },
    {
      pregunta: '¿Qué tres verbos siguen el patrón «-go en yo + diptongación o cierre en tú/él/ellos»?',
      opciones: ['tener, venir, decir', 'comer, beber, leer', 'hablar, cantar, bailar'],
      correcta: 0,
      explicacion: 'Tengo/tienes, vengo/vienes, digo/dices combinan -go en 1.ª persona y cambio vocálico en la raíz.',
    },
    {
      pregunta: 'Completa: «No ___ (oír) bien lo que dices; ¿___ (poder) repetirlo?»',
      opciones: ['oigo / puedes', 'oyo / podas', 'oío / puedes'],
      correcta: 0,
      explicacion: '«Oír» hace «oigo» en yo y «poder» hace «puedes» en tú.',
    },
  ],
  ejercicios: [
    {
      pregunta: 'Conjuga «poder» con el sujeto «nosotros»:',
      opciones: ['podemos', 'puedemos', 'podamos'],
      correcta: 0,
      explicacion: 'En nosotros, el radical conserva la «o» sin diptongar: podemos.',
    },
    {
      pregunta: '¿Cuál es la 1.ª persona del singular (yo) de «conocer»?',
      opciones: ['conozco', 'conoco', 'conocio'],
      correcta: 0,
      explicacion: 'Los verbos en -ocer hacen -zco en «yo»: conozco.',
    },
  ],
  testFinal: [
    {
      pregunta: '1. ¿Qué personas quedan SIEMPRE libres de la diptongación en presente?',
      opciones: ['nosotros y vosotros', 'yo y tú', 'él y ellos'],
      correcta: 0,
      explicacion: 'La regla de la bota respeta siempre la raíz original en nosotros y vosotros.',
    },
    {
      pregunta: '2. Conjuga «decir» en «yo» y en «tú»:',
      opciones: ['digo / dices', 'dezo / deces', 'digo / deces'],
      correcta: 0,
      explicacion: '«Decir» hace «digo» (1.ª) y cambia e→i en tú, él, ellos (dices, dice, dicen).',
    },
    {
      pregunta: '3. ¿Cuál de estos verbos solo es irregular en la persona «yo»?',
      opciones: ['poner (pongo)', 'querer (quiero)', 'dormir (duermo)'],
      correcta: 0,
      explicacion: '«Poner» solo cambia en yo (pongo); luego es pones, pone, ponemos, ponéis, ponen.',
    },
  ],
  actividadOral: {
    instruccion: 'Écoutez la différence entre les formes à diphtongue (yo/tú/ellos) et les formes sans diphtongue (nosotros) !',
    palabras: [
      { es: 'quiero / queremos', fr: 'je veux / nous voulons' },
      { es: 'puedo / podemos', fr: 'je peux / nous pouvons' },
      { es: 'pido / pedimos', fr: 'je demande / nous demandons' },
      { es: 'conozco / conocemos', fr: 'je connais / nous connaissons' },
      { es: 'salgo / salimos', fr: 'je sors / nous sortons' },
    ],
    frases: [
      'Prefiero el zumo de naranja, pero todos queremos agua fría.',
      'Salgo de casa a las ocho y vuelvo a las seis.',
      'No conozco ese restaurante, pero sé dónde está.',
    ],
  },
  resumen:
    'Recuerda la «bota» del presente: en e→ie, o→ue, u→ue y e→i, nosotros y vosotros nunca cambian la raíz (queremos, podemos, pedimos). Además, muchos verbos solo cambian en «yo» con -go (salgo, pongo) o -zco (conozco, traduzco).',
  disponible: true,
}
