export const VERB_12_FUTURO_SIMPLE = {
  id: 'verb-12-futuro-simple',
  categoria: 'verbos-conjugacion',
  titulo: 'El futuro simple',
  nivel: 'A2–B1',
  duracion: '25 min',
  descripcion: 'Formación regular e irregular del futuro simple y su doble uso: predicciones futuras y suposición en el presente.',
  objetivos: [
    'Former le futur simple régulier en ajoutant UN SEUL jeu de terminaisons directement sur l’infinitif complet (-ar, -er, -ir).',
    'Mémoriser les 12 radicaux irréguliers essentiels du futur (tendré, podré, haré, diré, sabré, vendré, saldré, querré...).',
    'Ne jamais oublier les accents écrits obligatoires sur 5 des 6 personnes (-é, -ás, -á, -éis, -án), sauf nosotros (-emos).',
    'Découvrir l’usage très espagnol du futur pour exprimer une supposition au présent (« ¿Qué hora será? » = Quelle heure peut-il bien être ?).',
  ],
  introduccion: [
    'Si vous pensez que le futur espagnol est compliqué à conjuguer, préparez-vous à une excellente nouvelle : c’est sans doute le temps le plus facile à former de toute la conjugaison espagnole !',
    'Pourquoi ? D’abord, on ne coupe PAS la fin du verbe : on garde l’infinitif ENTIER (hablar, comer, vivir). Ensuite, les trois conjugaisons (-ar, -er, -ir) prennent EXACTEMENT les mêmes 6 terminaisons : -é, -ás, -á, -emos, -éis, -án !',
    'De plus, il existe une petite douzaine de radicaux irréguliers (comme tener → tendr-, hacer → har-, poder → podr-), mais leurs terminaisons restent 100 % identiques ! Et bonus culturel très utile : les hispanophones utilisent souvent le futur pour deviner ou supposer quelque chose au présent (« Estará en casa » = il doit sûrement être chez lui).',
  ],
  definicionEs:
    'El futuro simple (o futuro imperfecto de indicativo) sitúa hechos posteriores al momento del habla o expresa suposición y probabilidad referidas al presente.',
  definicionFr:
    'Le futur simple situe des événements postérieurs au moment de la parole ou exprime une supposition et une probabilité portant sur le présent.',
  explicacionFr: [
    'Comment former et employer le futuro simple en 3 étapes :',
    '1. Les verbes réguliers (95 % des verbes) : Infinitif complet + -é, -ás, -á, -emos, -éis, -án. Exemple avec viajar : viajaré, viajarás, viajará, viajaremos, viajaréis, viajarán. Même chose avec comeré, viviré ! Notez que toutes les formes portent un accent écrit SAUF nosotros (-emos).',
    '2. Les 12 verbes à radical irrégulier (rangés en 3 mini-familles très logiques) :',
    '   • Chute du « e » (groupe -er) : poder → podr-, saber → sabr-, querer → querr- (avec double R !), caber → cabr-, haber → habr- (habrá = il y aura).',
    '   • Remplacement de « e/i » par « d » : tener → tendr-, venir → vendr-, poner → pondr-, salir → saldr-, valer → valdr-.',
    '   • Radicaux raccourcis : hacer → har-, decir → dir-. (Et les composés suivent le même modèle : deshacer → desharé, proponer → propondré, mantener → mantendré).',
    '3. Les 3 emplois majeurs du futur simple :',
    '   • Prédictions, promesses et projets à moyen/long terme (« El año que viene viviré en Málaga », « Te llamaré mañana »).',
    '   • Conditionnelle de type 1 : Si + présent de l’indicatif → futur (« Si estudias cada día, hablarás muy bien » — attention : jamais de futur après « si » !).',
    '   • Futur de probabilité dans le présent (« Llama a la puerta, ¿quién será? » = Qui cela peut-il bien être ?).',
  ],
  reglas: [
    'Mismas seis terminaciones para las tres conjugaciones (-ar, -er, -ir): -é, -ás, -á, -emos, -éis, -án.',
    'Llevan tilde todas las personas EXCEPTO «nosotros» (-emos): hablaré, hablarás, hablará, hablaremos, hablaréis, hablarán.',
    'Ningún verbo tiene terminación irregular en futuro; los 12 irregulares solo modifican su raíz (tendr-, podr-, har-, dir-, saldr-, vendr-, querr-...).',
    '«Habrá» (de haber) significa «il y aura» (invariable en singular y plural: «Habrá mucha gente», «Habrá muchos invitados»).',
    'En oraciones condicionales con «si», tras «si» va el presente de indicativo y en la otra cláusula el futuro: «Si llueve, iremos al cine» (nunca *«Si lloverá...»).',
  ],
  tablas: [
    {
      titulo: 'Conjugaison régulière du futur simple (hablar, comer, vivir)',
      conAudio: true,
      columnaAudio: 1,
      cabeceras: ['Pronombre', 'Hablar (-ar)', 'Comer (-er)', 'Vivir (-ir)'],
      filas: [
        ['yo', 'hablaré', 'comeré', 'viviré'],
        ['tú', 'hablarás', 'comerás', 'vivirás'],
        ['él / ella / usted', 'hablará', 'comerá', 'vivirá'],
        ['nosotros / -as', 'hablaremos', 'comeremos', 'viviremos'],
        ['vosotros / -as', 'hablaréis', 'comeréis', 'viviréis'],
        ['ellos / ellas / ustedes', 'hablarán', 'comerán', 'vivirán'],
      ],
    },
    {
      titulo: 'Les 12 radicaux irréguliers du futur simple (les mêmes que pour le conditionnel !)',
      conAudio: true,
      columnaAudio: 2,
      cabeceras: ['Familia', 'Infinitivo', 'Raíz irregular', 'Ejemplo (yo / él)'],
      filas: [
        ['Pérdida de vocal', 'poder / saber / caber', 'podr- / sabr- / cabr-', 'podré, sabrá, cabremos'],
        ['Pérdida de vocal', 'querer / haber', 'querr- / habr-', 'querré, habrá (il y aura)'],
        ['Cambio a -dr-', 'tener / venir', 'tendr- / vendr-', 'tendré, vendrás'],
        ['Cambio a -dr-', 'poner / salir / valer', 'pondr- / saldr- / valdr-', 'pondrá, saldremos, valdrá'],
        ['Raíz corta', 'hacer / decir', 'har- / dir-', 'haré, dirás'],
      ],
    },
  ],
  seccionesDetalladas: [
    {
      titulo: 'Le futur de probabilité : traduire « doit être / peut-il bien être ? »',
      items: [
        {
          clave: 'Futur espagnol = hypothèse probable dans le présent',
          afi: '[ke ˈoɾa seˈɾa]',
          ejemploAudio: '¿Dónde estará Juan? Estará en el trabajo todavía.',
          explicacion: 'En français on dit « Quel âge peut-il avoir ? Il doit avoir trente ans ». En espagnol, on met tout simplement le verbe au futur simple ! C’est extrêmement naturel dans la conversation quotidienne.',
          ejemplos: [
            { es: '¿Qué hora será? — Serán las cinco más o menos.', fr: 'Quelle heure peut-il être ? — Il doit être environ cinq heures.' },
            { es: 'No contesta al teléfono; estará conduciendo.', fr: 'Il ne répond pas au téléphone ; il doit être en train de conduire.' },
          ],
        },
      ],
    },
  ],
  comparacion: {
    titulo: 'Attention : « Habrá » (il y aura) vs « Tendrá » (il aura)',
    texto: 'Comme pour « hay » vs « tiene », le français utilise « avoir » dans les deux cas (« il y aura » et « il aura »). En espagnol il faut bien distinguer :',
    puntos: [
      'Il y aura (existence) → habrá (toujours au singulier !) : « Mañana habrá sol y habrá muchos visitantes. »',
      'Il/Elle aura (possession, âge) → tendrá : « El año que viene Ana tendrá treinta años. »',
    ],
  },
  ejemplos: [
    { es: 'El año que viene aprenderé mucho vocabulario nuevo y viajaré a Perú.', fr: 'L’année prochaine j’apprendrai beaucoup de nouveau vocabulaire et je voyagerai au Pérou.' },
    { es: 'Si salimos pronto, llegaremos a tiempo al teatro.', fr: 'Si nous partons tôt, nous arriverons à temps au théâtre.' },
    { es: 'No te preocupes: mañana tendré la respuesta y te lo diré todo.', fr: 'Ne t’inquiète pas : demain j’aurai la réponse et je te dirai tout.' },
    { es: '¿Crees que vendrán todos los invitados a la fiesta?', fr: 'Penses-tu que tous les invités viendront à la fête ?' },
    { es: 'En el siglo XXII habrá trenes todavía más rápidos.', fr: 'Au XXIIe siècle, il y aura des trains encore plus rapides.' },
    { es: '¿Por qué no habrá llegado el paquete? Supongo que llegará esta tarde.', fr: 'Pourquoi le colis n’est-il pas encore arrivé ? Je suppose qu’il arrivera cet après-midi.' },
  ],
  errores: [
    {
      mal: 'Yo teneré mucho tiempo libre en agosto.',
      bien: 'Yo tendré mucho tiempo libre en agosto.',
      porque: '«Tener» tiene raíz irregular en futuro: tendr- (tendré, tendrás, tendrá...).',
    },
    {
      mal: 'Si hará buen tiempo mañana, iremos a la playa.',
      bien: 'Si hace buen tiempo mañana, iremos a la playa.',
      porque: 'Después de «si» condicional nunca se usa el futuro en español; se usa el presente de indicativo.',
    },
    {
      mal: 'Nosotros hablarémos con la directora.',
      bien: 'Nosotros hablaremos con la directora.',
      porque: '«Nosotros» en futuro es una palabra llana terminada en -s y NO lleva tilde gráfica.',
    },
  ],
  ejerciciosFaciles: [
    {
      pregunta: '¿Cuál es la forma correcta de «hacer» en futuro para «nosotros»?',
      opciones: ['haremos', 'haceremos', 'hacemos'],
      correcta: 0,
      explicacion: '«Hacer» acorta su raíz a har- en futuro y condicional: haremos.',
    },
    {
      pregunta: 'Conjuga «vivir» en 1.ª persona del singular (yo) en futuro simple:',
      opciones: ['viviré', 'viviréa', 'vivire'],
      correcta: 0,
      explicacion: 'Al infinitivo «vivir» se añade «-é» con tilde: viviré.',
    },
    {
      pregunta: '¿Cómo se dice «Il y aura une fête samedi»?',
      opciones: ['El sábado habrá una fiesta.', 'El sábado tendrá una fiesta.', 'El sábado hayrá una fiesta.'],
      correcta: 0,
      explicacion: 'El futuro de «hay» (haber impersonal) es «habrá».',
    },
    {
      pregunta: '¿Qué persona del futuro simple NO lleva tilde escrita?',
      opciones: ['nosotros (-emos)', 'yo (-é)', 'ellos (-án)'],
      correcta: 0,
      explicacion: 'Solo «nosotros» (-emos) va sin tilde; las demás cinco personas llevan tilde obligatoria.',
    },
  ],
  ejerciciosIntermedios: [
    {
      pregunta: 'Completa con los dos verbos en la forma correcta: «Si tú ___ (estudiar), ___ (aprobar) sin problema.»',
      opciones: ['estudias / aprobarás', 'estudiarás / aprobarás', 'estudies / apruebas'],
      correcta: 0,
      explicacion: 'Tras «si» va el presente («estudias»), y en la consecuencia va el futuro («aprobarás»).',
    },
    {
      pregunta: 'Conjuga «poder» para «ustedes» y «querer» para «tú» en futuro:',
      opciones: ['podrán / querrás', 'poderán / quererás', 'podrán / querás'],
      correcta: 0,
      explicacion: '«Poder» → podr- (podrán); «querer» → querr- con doble erre (querrás).',
    },
    {
      pregunta: 'Completa: «¿Quién ___ (ser) la persona que llama tan tarde?»',
      opciones: ['será', 'esá', 'fuerá'],
      correcta: 0,
      explicacion: 'Futuro de suposición/probabilidad referido al presente («Qui peut-ce bien être ?»).',
    },
    {
      pregunta: 'Elige la serie donde los tres futuros irregulares son correctos:',
      opciones: ['saldré, vendremos, dirán', 'saliré, veniremos, decirán', 'saldré, venremos, dirán'],
      correcta: 0,
      explicacion: 'Salir → saldr-, venir → vendr-, decir → dir-.',
    },
  ],
  ejerciciosAvanzados: [
    {
      pregunta: '¿Cuál es el futuro correcto del verbo compuesto «mantener» (como «tener») en 3.ª persona?',
      opciones: ['mantendrá', 'mantenerá', 'mantendría'],
      correcta: 0,
      explicacion: 'Los verbos compuestos heredan la irregularidad del verbo simple: tener → tendrá, mantener → mantendrá.',
    },
    {
      pregunta: 'Elige la traducción correcta de «Ils doivent être fatigés après un si long voyage» (probabilité au présent):',
      opciones: [
        'Estarán cansados después de un viaje tan largo.',
        'Estuvieron cansados después de un viaje tan largo.',
        'Fueron cansados después de un viaje tan largo.',
      ],
      correcta: 0,
      explicacion: 'El futuro simple expresa probabilidad presente de forma idiomática.',
    },
    {
      pregunta: 'Completa: «No creo que quepamos todos, aunque quizá ___ (caber) seis maletas en el maletero.»',
      opciones: ['cabrán', 'caberán', 'queparán'],
      correcta: 0,
      explicacion: '«Caber» pierde la «e» en futuro y condicional: cabré, cabrás, cabrá, cabremos, cabréis, cabrán.',
    },
  ],
  ejercicios: [
    {
      pregunta: '¿Cuál es la forma correcta de «hacer» en futuro para «nosotros»?',
      opciones: ['haremos', 'haceremos', 'hacemos'],
      correcta: 0,
      explicacion: '«Hacer» acorta su raíz a har- en futuro y condicional: haremos.',
    },
    {
      pregunta: '¿Cómo se dice «Tendré tiempo mañana» con «venir» en lugar de tener?',
      opciones: ['Vendré mañana', 'Veniré mañana', 'Vendría mañana'],
      correcta: 0,
      explicacion: '«Venir» tiene raíz irregular en futuro: vendr-.',
    },
  ],
  testFinal: [
    {
      pregunta: '1. ¿Cuál de estos grupos contiene únicamente terminaciones reales de futuro simple?',
      opciones: ['-é, -ás, -á, -emos, -éis, -án', '-ía, -ías, -ía, -íamos, -íais, -ían', '-o, -as, -a, -amos, -áis, -an'],
      correcta: 0,
      explicacion: 'Solo «-emos» va sin tilde entre las 6 terminaciones.',
    },
    {
      pregunta: '2. Conjuga «poner» y «saber» en «él/ella» en futuro:',
      opciones: ['pondrá / sabrá', 'ponerá / saberá', 'pondrá / sabirá'],
      correcta: 0,
      explicacion: 'Raíces irregulares pondr- y sabr-.',
    },
    {
      pregunta: '3. Corrige: «*Si vendrás temprano, habrá suficiente tiempo.»',
      opciones: ['Si vienes temprano, habrá suficiente tiempo.', 'Si vendrás temprano, tendrá suficiente tiempo.', 'Si vienes temprano, hay suficiente tiempo mañana.'],
      correcta: 0,
      explicacion: 'Tras «si» se usa el presente («vienes») y para la existencia futura se mantiene «habrá».',
    },
  ],
  actividadOral: {
    instruccion: 'Écoutez la prononciation appuyée sur la dernière syllabe (-É, -ÁS, -Á, -ÁN) et répétez les futurs irréguliers.',
    palabras: [
      { es: 'hablaré / comeré / viviré', fr: 'je parlerai / je mangerai / je vivrai' },
      { es: 'tendré / vendré', fr: 'j’aurai / je viendrai' },
      { es: 'podré / sabré', fr: 'je pourrai / je saurai' },
      { es: 'haré / diré', fr: 'je ferai / je dirai' },
      { es: 'habrá', fr: 'il y aura' },
    ],
    frases: [
      'El año que viene viajaré por toda España.',
      'Mañana saldremos temprano y llegaremos antes del mediodía.',
      '¿Qué hora será? Serán las cuatro de la tarde.',
    ],
  },
  resumen:
    'El futuro añade -é, -ás, -á, -emos, -éis, -án al infinitivo entero (todas con tilde salvo -emos). Sus 12 raíces irregulares (tendr-, podr-, har-, dir-, sabr-, saldr-, vendr-, pondr-, querr-, habr-, valdr-, cabr-) son exactamente las mismas que en el condicional.',
  disponible: true,
}
