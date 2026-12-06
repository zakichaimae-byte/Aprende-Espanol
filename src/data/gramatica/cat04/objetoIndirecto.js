export const PRON_06_OBJETO_INDIRECTO = {
  id: 'pron-06-objeto-indirecto',
  categoria: 'pronombres',
  titulo: 'Los pronombres de objeto indirecto',
  nivel: 'A2–B1',
  duracion: '25 min',
  descripcion: 'Uso de me, te, le, nos, os, les para indicar el destinatario o beneficiario de la acción y regla de duplicación.',
  objetivos: [
    'Identifier l’objet indirect (COI = ¿a quién? / ¿para quién?) dans une phrase (donner à, écrire à, expliquer à, acheter pour).',
    'Retenir que « le » (singulier) et « les » (pluriel) sont IDENTIQUES pour le masculin et le féminin : jamais *la pour un COI féminin !',
    'Appliquer la règle de redoublement (« le / les » obligatoire même quand la personne est écrite après le verbe : « Le di el libro a Ana »).',
    'Maîtriser les verbes affectifs qui fonctionnent obligatoirement avec COI (gustar, encantar, doler, interesar, faltar, quedar).',
  ],
  introduccion: [
    'Quand vous donnez quelque chose À quelqu’un, écrivez À un ami, ou expliquez une règle À des étudiants, la personne qui reçoit l’action est appelée l’objet indirect (« el objeto indirecto », ou OI).',
    'Bonne nouvelle : « le » et « les » (équivalents de « lui » et « leur » en français) ne changent JAMAIS entre masculin et féminin ! On dit « Le escribo a Juan » ET « Le escribo a María ». Pas de genre à vérifier !',
    'En revanche, il y a deux pièges très célèbres à connaître : le premier est l’accord en nombre (« a mis padres » = pluriel → LES, pas *le !), et le second est que l’espagnol adore DOUBLER le pronom « le / les » même quand le nom de la personne est écrit en toutes lettres (« LE pregunté AL profesor »).',
  ],
  definicionEs:
    'Los pronombres de objeto indirecto (OI) designan al destinatario, receptor o experimentador de la acción verbal (respondiendo a «¿a quién?» o «¿para quién?»).',
  definicionFr:
    'Les pronoms d’objet indirect (COI) désignent le destinataire, le bénéficiaire ou la personne qui ressent l’action du verbe (répondant à « à qui ? » ou « pour qui ? »).',
  explicacionFr: [
    'Maîtrisons l’objet indirect en 4 étapes claires :',
    '1. Les 6 formes : me (à moi), te (à toi), le (à lui / à elle / à vous poli sing.), nos (à nous), os (à vous pl. Espagne), les (à eux / à elles / à vous pl.).',
    '2. Pas de féminin ni de masculin pour « le / les » ! Si le français dit « Je LUI parle » (à Pierre ou à Marie), l’espagnol dit « LE hablo » dans les deux cas. Ne dites surtout pas *« La di un regalo a mi madre » : offrir un cadeau À quelqu’un = destinataire = LE (« Le di un regalo a mi madre ») !',
    '3. Le redoublement (« la duplicación del OI ») : dès que le destinataire est un être animé nommé dans la phrase, l’espagnol moderne met PRESQUE TOUJOURS « le » ou « les » en plus ! Ex. : « LE compré flores a mi abuela » ; « LES expliqué el ejercicio a los alumnos ». Avec des pronoms toniques (« a mí, a ti, a usted... ») et des verbes comme gustar, le redoublement est 100 % OBLIGATOIRE (« A mí ME duele la cabeza »).',
    '4. Le cas du pluriel « LES » : vérifiez bien si « a... » désigne une ou plusieurs personnes ! Même si « le » est parfois oublié à l’oral familier devant un pluriel, à l’écrit et en bon espagnol c’est toujours LES : « Les escribí a mis abuelos ».',
  ],
  reglas: [
    'Formas de OI: me, te, le, nos, os, les. No cambian entre masculino y femenino.',
    '«Le» = singular (a él, a ella, a usted); «les» = plural (a ellos, a ellas, a ustedes).',
    '¡Ojo con el «laísmo»! Es incorrecto decir *«A Laura la di un libro»; como recibe el libro (OI), lo correcto es «A Laura le di un libro».',
    'La duplicación con «le/les» es obligatoria con «a mí, a ti, a él...» y muy recomendable con cualquier destinatario: «Le envié un mensaje a Pablo».',
    'Verbos tipo «gustar» (encantar, interesar, parecer, doler, quedar bien, faltar) usan siempre pronombres de OI.',
  ],
  tablas: [
    {
      titulo: 'Les pronoms d’objet indirect (OI) avec exemples traduits',
      conAudio: true,
      columnaAudio: 2,
      cabeceras: ['Destinatario', 'Pronombre OI', 'Ejemplo ES (con duplicación)', 'Traducción FR'],
      filas: [
        ['a mí', 'me', '(A mí) me regalaron un reloj.', 'On m’a offert une montre.'],
        ['a ti', 'te', '(A ti) te envié la dirección ayer.', 'Je t’ai envoyé l’adresse hier.'],
        ['a él / a ella / a usted', 'le', 'Le expliqué la regla a Sofía.', 'J’ai expliqué la règle à Sofía.'],
        ['a nosotros / -as', 'nos', 'El camarero nos trajo la carta.', 'Le serveur nous a apporté la carte.'],
        ['a vosotros / -as', 'os', '¿Os pido un café también?', 'Est-ce que je vous commande un café aussi ?'],
        ['a ellos / a ellas / a ustedes', 'les', 'Les recomiendo este restaurante a todos.', 'Je recommande ce restaurant à tous.'],
      ],
    },
  ],
  seccionesDetalladas: [
    {
      titulo: 'Verbes très fréquents qui se construisent avec un COI (attention à l’accord du verbe !)',
      items: [
        {
          clave: 'Gustar, encantar, doler, importar, quedar, faltar',
          afi: '[me ˈðwele]',
          ejemploAudio: 'A mis hijos les encantan las películas de aventuras.',
          explicacion: 'Avec ces verbes, la personne (me, te, le, nos, os, les) est le COI, tandis que la chose aimée ou qui fait mal est le SUJET ! Voilà pourquoi on accorde le verbe avec la chose : « Me duele la cabeza » (singulier) mais « Me duelen los pies » (pluriel) ; « A ellos les gusta el fútbol » mais « les gustan los deportes ».',
          ejemplos: [
            { es: '¿A usted le falta una página en el folleto?', fr: 'Vous manque-t-il une page dans la brochure ?' },
            { es: 'A Marta le quedan genial esas gafas nuevas.', fr: 'Ces nouvelles lunettes vont super bien à Marta.' },
          ],
        },
      ],
    },
  ],
  comparacion: {
    titulo: 'Le piège n° 1 : *« Le escribo a mis padres » vs « Les escribo a mis padres »',
    texto: 'Quand vous écrivez une longue phrase en commençant par le verbe (« Le escribo... »), si vous pensez ensuite à plusieurs destinataires (« a mis padres », « a mis amigos », « a los clientes »), mettez bien « LES » au pluriel !',
    puntos: [
      '1 destinataire (a mi madre / al jefe / a usted) → LE (« Le di las gracias al conductor »).',
      'Plusieurs destinataires (a mis padres / a ustedes / a los niños) → LES (« Les di las gracias a los vecinos »).',
    ],
  },
  ejemplos: [
    { es: 'Le pregunté al recepcionista a qué hora servían el desayuno.', fr: 'J’ai demandé au réceptionniste à quelle heure on servait le petit-déjeuner.' },
    { es: 'A mi hermana le regalé una novela histórica y le encantó.', fr: 'À ma sœur, j’ai offert un roman historique et elle l’a adoré.' },
    { es: '¿Les puedes explicar a los invitados cómo llegar desde la estación?', fr: 'Peux-tu expliquer aux invités comment arriver depuis la gare ?' },
    { es: 'Me duele un poco la garganta porque ayer hacía mucho viento.', fr: 'J’ai un peu mal à la gorge parce qu’hier il y avait beaucoup de vent.' },
    { es: 'Señora, ¿le importa si abro un momento la ventana?', fr: 'Madame, cela vous dérange-t-il si j’ouvre un instant la fenêtre ?' },
    { es: 'Nos faltan solo diez minutos para terminar toda la actividad.', fr: 'Il ne nous manque que dix minutes pour terminer toute l’activité.' },
  ],
  errores: [
    {
      mal: 'Le escribo una postal a mis padres cada verano.',
      bien: 'Les escribo una postal a mis padres cada verano.',
      porque: 'Cuando el destinatario es plural («mis padres»), el pronombre de OI debe ir obligatoriamente en plural («les»).',
    },
    {
      mal: 'A Laura la di las llaves de mi casa.',
      bien: 'A Laura le di las llaves de mi casa.',
      porque: '«Las llaves» es lo que se da (OD) y «a Laura» es quien las recibe (OI), por lo que corresponde «le» (y no «la»).',
    },
    {
      mal: 'A mí gusta mucho la música flamenca.',
      bien: 'A mí me gusta mucho la música flamenca.',
      porque: 'Con «a mí» y «gustar» nunca puede faltar el pronombre átono «me».',
    },
  ],
  ejerciciosFaciles: [
    {
      pregunta: 'Completa: «Mañana ___ daré el mapa a tu hermana.»',
      opciones: ['le', 'la', 'lo'],
      correcta: 0,
      explicacion: '«A tu hermana» es objeto indirecto (destinataria), por lo que corresponde «le».',
    },
    {
      pregunta: 'Completa: «Siempre ___ envío fotos a mis abuelos cuando viajo.»',
      opciones: ['les', 'le', 'los'],
      correcta: 0,
      explicacion: '«A mis abuelos» es plural y destinatario (OI), así que exige «les».',
    },
    {
      pregunta: 'Elige la frase correcta:',
      opciones: ['A ti te interesa mucho la cocina.', 'A ti interesa mucho la cocina.', 'Ti te interesa mucho la cocina.'],
      correcta: 0,
      explicacion: 'Con verbos como «interesar» se duplica «a ti» con «te».',
    },
    {
      pregunta: 'Completa: «¿___ puedo ayudar, señorita?» (usted femenino, ayudar = OD; atención: «dar información» = OI → «¿___ doy un folleto?»):',
      opciones: ['Le doy un folleto', 'La doy un folleto', 'Lo doy un folleto'],
      correcta: 0,
      explicacion: '«Dar algo a alguien»: la persona es objeto indirecto, por lo tanto «le» sin distinción de género.',
    },
  ],
  ejerciciosIntermedios: [
    {
      pregunta: 'Completa: «A los estudiantes ___ ___ (encantar) los juegos de vocabulario.»',
      opciones: ['les encantan', 'le encantan', 'les encanta'],
      correcta: 0,
      explicacion: '«A los estudiantes» (plural) → «les»; sujeto «los juegos» (plural) → «encantan».',
    },
    {
      pregunta: 'Señala la frase correcta en español estándar:',
      opciones: ['A mi madre le compré un pañuelo de seda.', 'A mi madre la compré un pañuelo de seda.', 'A mi madre compré un pañuelo de seda.'],
      correcta: 0,
      explicacion: '«Mi madre» es destinataria (OI → «le»); usar «la» es laísmo incorrecto.',
    },
    {
      pregunta: 'Completa con duplicación correcta: «___ dije la verdad ___ director del hotel.»',
      opciones: ['Le / al', 'Les / al', 'Lo / al'],
      correcta: 0,
      explicacion: 'Un solo destinatario («al director») → «Le dije la verdad al director».',
    },
    {
      pregunta: 'Elige la opción correcta para «Nos ___ (doler) las piernas después de caminar tanto»:',
      opciones: ['duelen', 'duele', 'dolimos'],
      correcta: 0,
      explicacion: 'El sujeto de «doler» es «las piernas» (plural), por eso el verbo va en 3.ª persona del plural («duelen»).',
    },
  ],
  ejerciciosAvanzados: [
    {
      pregunta: '¿Por qué es un error «*Le presté mi coche a mis primos»?',
      opciones: [
        'Porque «mis primos» es plural y exige concordar el pronombre como «les»',
        'Porque «prestar» exige «los»',
        'Porque «le» solo se usa en futuro',
      ],
      correcta: 0,
      explicacion: 'Aunque coloquialmente a veces se oye, la norma culta exige concordancia de número: «Les presté... a mis primos».',
    },
    {
      pregunta: 'Distingue OD y OI en «Vi a Elena en la plaza y le devolví su paraguas»:',
      opciones: [
        '«Elena» recibe la acción directa de «ver» (sin cosa intermedia) y es destinataria de «devolver su paraguas» (OI = le).',
        'Ambos verbos llevan objeto indirecto en todas las frases.',
        'Habría que usar «la devolví».',
      ],
      correcta: 0,
      explicacion: '«Devolver algo (OD) a alguien (OI)»: por eso es «le devolví».',
    },
  ],
  ejercicios: [
    {
      pregunta: 'Completa: «Mañana ___ daré el mapa a tu hermana.»',
      opciones: ['le', 'la', 'lo'],
      correcta: 0,
      explicacion: '«A tu hermana» es objeto indirecto (destinataria), por lo que corresponde «le».',
    },
    {
      pregunta: 'Completa: «Siempre ___ digo la verdad a mis amigos.»',
      opciones: ['les', 'le', 'los'],
      correcta: 0,
      explicacion: 'Con varios destinatarios («a mis amigos») se usa «les».',
    },
  ],
  testFinal: [
    {
      pregunta: '1. ¿Varía el pronombre de OI «le» entre masculino y femenino?',
      opciones: ['No, «le» sirve para él, ella y usted', 'Sí, «la» es el OI femenino', 'Sí, «lo» es el OI masculino'],
      correcta: 0,
      explicacion: 'El OI no distingue género: «le» en singular, «les» en plural.',
    },
    {
      pregunta: '2. Completa: «A mis padres ___ gusta viajar en primavera.»',
      opciones: ['les', 'le', 'los'],
      correcta: 0,
      explicacion: 'Destinatario plural («mis padres») → «les» + sujeto singular («viajar») → «gusta».',
    },
    {
      pregunta: '3. Corrige: «*La conté un secreto a mi mejor amiga.»',
      opciones: ['Le conté un secreto a mi mejor amiga.', 'Lo conté un secreto a mi mejor amiga.', 'Les conté un secreto a mi mejor amiga.'],
      correcta: 0,
      explicacion: 'Contar algo (OD) a alguien (OI) requiere siempre «le».',
    },
  ],
  actividadOral: {
    instruccion: 'Écoutez ces phrases avec « le » et « les » en remarquant la duplication naturelle du destinataire.',
    palabras: [
      { es: 'le digo a Ana', fr: 'je dis à Ana' },
      { es: 'le pregunto al guía', fr: 'je demande au guide' },
      { es: 'les escribo a mis padres', fr: 'j’écris à mes parents' },
      { es: 'me duele la cabeza', fr: 'j’ai mal à la tête' },
    ],
    frases: [
      'Le traje un recuerdo de México a mi profesora.',
      'A los niños les encantan los helados de chocolate.',
      '¿A usted le falta algún documento para el registro?',
    ],
  },
  resumen:
    'El OI (me, te, le, nos, os, les) designa al destinatario (¿a quién? / ¿para quién?). «Le» y «les» no cambian entre masculino y femenino, se duplican normalmente delante del verbo cuando nombramos a la persona («Les di el libro a mis alumnos») y se usan siempre con gustar, encantar y doler.',
  disponible: true,
}
