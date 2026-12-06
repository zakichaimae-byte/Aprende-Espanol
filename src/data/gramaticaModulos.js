// Módulos adicionales de gramática: El artículo, Los tiempos verbales y Estructuras gramaticales.

export const MODULO_ARTICULO = {
  id: 'articulo',
  titulo: 'El artículo',
  subtitulo: 'Determinados, indeterminados, neutro «lo» y contracciones',
  definicionEs: 'Palabra variable que precede al sustantivo para concretar su género, su número y si es conocido o no por el hablante.',
  definicionFr: 'Mot variable placé devant le nom pour indiquer son genre, son nombre et s’il est défini ou indéfini.',
  explicacionFr:
    'En espagnol, il existe des articles définis (el, la, los, las), indéfinis (un, una, unos, unas) et un article neutre invariable (lo) qui sert à transformer un adjectif en nom abstrait (ex. lo bueno = ce qui est bon). Attention aux contractions obligatoires : a + el = al, de + el = del, ainsi qu’à la règle euphonique devant un nom féminin commençant par un « a » ou « ha » tonique (el agua, el águila).',
  tabla: {
    cabeceras: ['Tipo', 'Masc. sing.', 'Fem. sing.', 'Masc. plural', 'Fem. plural'],
    filas: [
      ['Definidos', 'el (el libro)', 'la (la mesa)', 'los (los libros)', 'las (las mesas)'],
      ['Indefinidos', 'un (un café)', 'una (una casa)', 'unos (unos amigos)', 'unas (unas flores)'],
      ['Neutro / Contracción', 'lo (lo importante)', '—', 'al (a + el)', 'del (de + el)'],
    ],
  },
  ejemplos: [
    { es: 'El agua fría está en la mesa.', fr: 'L’eau fraîche est sur la table.' },
    { es: 'Vamos al museo del Prado.', fr: 'Nous allons au musée du Prado.' },
    { es: 'Lo mejor del viaje fue la comida.', fr: 'Le meilleur du voyage a été la nourriture.' },
  ],
  ejercicios: [
    {
      pregunta: '¿Qué artículo acompaña correctamente al sustantivo femenino «águila» en singular?',
      opciones: ['el águila', 'la águila', 'los águila'],
      correcta: 0,
      explicacion: 'Por empezar por «a» tónica, «águila» lleva el artículo «el» en singular (el águila), pero «las águilas» en plural.',
    },
    {
      pregunta: 'Completa: «Salimos ___ hotel a las nueve de la mañana.»',
      opciones: ['del', 'de el', 'al'],
      correcta: 0,
      explicacion: 'La preposición «de» + el artículo «el» se contraen obligatoriamente en «del».',
    },
  ],
}

export const TIEMPOS_VERBALES = [
  {
    id: 'presente',
    titulo: 'Presente de indicativo',
    nivel: 'A1',
    definicionEs: 'Expresa acciones habituales, hechos generales, estados actuales o planes próximos.',
    definicionFr: 'Exprime des actions habituelles, des vérités générales, des situations actuelles ou un futur proche.',
    explicacionFr:
      'C’est le temps de base pour parler de sa routine, décrire le présent et exprimer des faits permanents. Les terminaisons régulières varient selon le groupe : -ar (hablo, hablas, habla), -er (como, comes, come) et -ir (vivo, vives, vive).',
    tabla: {
      cabeceras: ['Pronombre', 'Hablar (-ar)', 'Comer (-er)', 'Vivir (-ir)'],
      filas: [
        ['yo', 'hablo', 'como', 'vivo'],
        ['tú', 'hablas', 'comes', 'vives'],
        ['él / ella / usted', 'habla', 'come', 'vive'],
        ['nosotros / -as', 'hablamos', 'comemos', 'vivimos'],
        ['vosotros / -as', 'habláis', 'coméis', 'vivís'],
        ['ellos / ustedes', 'hablan', 'comen', 'viven'],
      ],
    },
    ejemplos: [
      { es: 'Cada mañana estudio español treinta minutos.', fr: 'Chaque matin j’étudie l’espagnol trente minutes.' },
      { es: 'Mis padres viven en Valencia.', fr: 'Mes parents vivent à Valence.' },
    ],
  },
  {
    id: 'preterito-perfecto',
    titulo: 'Pretérito perfecto compuesto',
    nivel: 'A2',
    definicionEs: 'Expresa acciones pasadas conectadas con el presente o ocurridas en un periodo que aún no ha terminado (hoy, esta semana).',
    definicionFr: 'Exprime une action passée reliée au présent ou située dans une période non révolue (hoy, esta semana, este año).',
    explicacionFr:
      'Il se forme avec l’auxiliaire haber au présent (he, has, ha, hemos, habéis, han) suivi du participe passé invariable (-ado / -ido). En français, il ressemble au passé composé, mais en Espagne on le réserve aux actions proches du présent ou aux expériences de vie (¿Has estado en México?).',
    tabla: {
      cabeceras: ['Pronombre', 'Haber', 'Participio (-ar / -er / -ir)'],
      filas: [
        ['yo', 'he', 'hablado / comido / vivido'],
        ['tú', 'has', 'hablado / comido / vivido'],
        ['él / ella / usted', 'ha', 'hablado / comido / vivido'],
        ['nosotros / -as', 'hemos', 'hablado / comido / vivido'],
        ['vosotros / -as', 'habéis', 'hablado / comido / vivido'],
        ['ellos / ustedes', 'han', 'hablado / comido / vivido'],
      ],
    },
    ejemplos: [
      { es: 'Hoy he trabajado todo el día.', fr: 'Aujourd’hui, j’ai travaillé toute la journée.' },
      { es: '¿Alguna vez has probado el ceviche peruano?', fr: 'As-tu déjà goûté le ceviche péruvien ?' },
    ],
  },
  {
    id: 'indefinido',
    titulo: 'Pretérito perfecto simple (Indefinido)',
    nivel: 'A2–B1',
    definicionEs: 'Sitúa acciones completadas en un pasado cerrado (ayer, el año pasado, en 2020).',
    definicionFr: 'Situe des actions ponctuelles et achevées dans un passé révolu (ayer, la semana pasada, en 2020).',
    explicacionFr:
      'Temps du récit par excellence en espagnol. Contrairement au français qui utilise souvent le passé composé à l’oral, l’espagnol distingue nettement l’indefinido (passé coupé du présent) du pretérito perfecto.',
    tabla: {
      cabeceras: ['Pronombre', 'Hablar (-ar)', 'Comer / Vivir (-er / -ir)'],
      filas: [
        ['yo', 'hablé', 'comí / viví'],
        ['tú', 'hablaste', 'comiste / viviste'],
        ['él / ella / usted', 'habló', 'comió / vivió'],
        ['nosotros / -as', 'hablamos', 'comimos / vivimos'],
        ['vosotros / -as', 'hablasteis', 'comisteis / vivisteis'],
        ['ellos / ustedes', 'hablaron', 'comieron / vivieron'],
      ],
    },
    ejemplos: [
      { es: 'Ayer visitamos el Museo del Prado.', fr: 'Hier, nous avons visité le musée du Prado.' },
      { es: 'El año pasado viajé a Colombia.', fr: 'L’année dernière, j’ai voyagé en Colombie.' },
    ],
  },
  {
    id: 'imperfecto',
    titulo: 'Pretérito imperfecto',
    nivel: 'B1',
    definicionEs: 'Describe hábitos pasados, circunstancias, edades, horas o el escenario de una narración.',
    definicionFr: 'Décrit des habitudes passées, des descriptions, le cadre d’un récit ou des actions en cours dans le passé.',
    explicacionFr:
      'Équivalent de l’imparfait français. Il est très régulier (seulement trois irréguliers : ser, ir, ver). Terminaisons : -aba pour le 1er groupe, -ía pour les 2e et 3e groupes.',
    tabla: {
      cabeceras: ['Pronombre', 'Hablar (-aba)', 'Tener / Vivir (-ía)', 'Ir (irregular)'],
      filas: [
        ['yo', 'hablaba', 'tenía / vivía', 'iba'],
        ['tú', 'hablabas', 'tenías / vivías', 'ibas'],
        ['él / ella', 'hablaba', 'tenía / vivía', 'iba'],
        ['nosotros', 'hablábamos', 'teníamos / vivíamos', 'íbamos'],
        ['ellos / ustedes', 'hablaban', 'tenían / vivían', 'iban'],
      ],
    },
    ejemplos: [
      { es: 'Cuando era niño, jugaba en el parque todos los días.', fr: 'Quand j’étais enfant, je jouais au parc tous les jours.' },
      { es: 'Hacía sol mientras caminábamos por Sevilla.', fr: 'Il faisait soleil pendant que nous marchions dans Séville.' },
    ],
  },
  {
    id: 'futuro-condicional',
    titulo: 'Futuro simple y Condicional',
    nivel: 'B1–B2',
    definicionEs: 'El futuro proyecta acciones venideras o hipótesis presentes; el condicional expresa cortesía, consejos y situaciones hipotéticas.',
    definicionFr: 'Le futur exprime l’avenir ou la probabilité ; le conditionnel sert pour la politesse, le conseil et l’hypothèse.',
    explicacionFr:
      'Ces deux temps se construisent à partir de l’infinitif complet auquel on ajoute les mêmes terminaisons pour les trois groupes (-é, -ás, -á, -emos, -éis, -án pour le futur ; -ía, -ías, -ía, -íamos, -íais, -ían pour le conditionnel).',
    tabla: {
      cabeceras: ['Pronombre', 'Futuro (viajar)', 'Condicional (poder — irr.)'],
      filas: [
        ['yo', 'viajaré', 'podría'],
        ['tú', 'viajarás', 'podrías'],
        ['él / ella / usted', 'viajará', 'podría'],
        ['nosotros / -as', 'viajaremos', 'podríamos'],
        ['ellos / ustedes', 'viajarán', 'podrían'],
      ],
    },
    ejemplos: [
      { es: 'El próximo verano aprenderé más vocabulario.', fr: 'L’été prochain, j’apprendrai plus de vocabulaire.' },
      { es: '¿Podría reservar una mesa para cuatro personas?', fr: 'Pourrais-je réserver une table pour quatre personnes ?' },
    ],
  },
  {
    id: 'subjuntivo',
    titulo: 'Presente de subjuntivo',
    nivel: 'B2–C1',
    definicionEs: 'Expresa deseo, duda, recomendación, emoción o valoración subjetiva.',
    definicionFr: 'Exprime le souhait, le doute, le conseil, le sentiment ou la nécessité (après quiero que, es importante que, ojalá…).',
    explicacionFr:
      'Pour former le subjonctif présent régulier, on inverse la voyelle thématique : les verbes en -ar prennent des terminaisons en -e (hable, hables, hable), et les verbes en -er / -ir prennent des terminaisons en -a (coma, viva).',
    tabla: {
      cabeceras: ['Pronombre', 'Hablar (-ar → -e)', 'Comer (-er → -a)', 'Vivir (-ir → -a)'],
      filas: [
        ['yo', 'hable', 'coma', 'viva'],
        ['tú', 'hables', 'comas', 'vivas'],
        ['él / ella / usted', 'hable', 'coma', 'viva'],
        ['nosotros / -as', 'hablemos', 'comamos', 'vivamos'],
        ['ellos / ustedes', 'hablen', 'coman', 'vivan'],
      ],
    },
    ejemplos: [
      { es: 'Espero que tengas un buen viaje.', fr: 'J’espère que tu feras un bon voyage.' },
      { es: 'Es necesario que practiquemos todos los días.', fr: 'Il est nécessaire que nous pratiquions tous les jours.' },
    ],
  },
]

export const EJERCICIOS_TIEMPOS = [
  {
    pregunta: 'Elige el tiempo correcto: «El verano pasado ___ (ir, nosotros) a Granada.»',
    opciones: ['fuimos', 'íbamos', 'hemos ido', 'iremos'],
    correcta: 0,
    explicacion: '«El verano pasado» marca un tiempo pasado terminado; por eso usamos el pretérito indefinido: «fuimos».',
  },
  {
    pregunta: 'Completa con cortesía: «¿___ (poder, usted) indicarme dónde está la estación?»',
    opciones: ['Podría', 'Pudo', 'Pueda', 'Podrá'],
    correcta: 0,
    explicacion: 'El condicional simple («podría») es la forma más habitual de petición cortés en español.',
  },
  {
    pregunta: 'Completa en subjuntivo: «Ojalá ___ (hacer) buen tiempo mañana.»',
    opciones: ['haga', 'hace', 'hará', 'hacía'],
    correcta: 0,
    explicacion: 'Después de «ojalá» para expresar un deseo presente o futuro se utiliza el presente de subjuntivo: «haga».',
  },
]

export const ESTRUCTURAS_GRAMATICALES = [
  {
    id: 'ser-estar',
    titulo: 'Ser vs. Estar',
    nivel: 'A1–B1',
    definicionEs: 'Dos verbos distintos para expresar identidad/esencia (ser) frente a estado/ubicación (estar).',
    definicionFr: 'Deux verbes distincts pour traduire « être » : SER (identité, essence, origine) et ESTAR (lieu, état temporaire, résultat).',
    explicacionFr:
      'Utilisez SER pour la profession, la nationalité, la matière, l’heure, les caractéristiques durables et l’événement (« La reunión es en la sala 2 »). Utilisez ESTAR pour situer dans l’espace (« Madrid está en España »), exprimer un état physique ou émotionnel (« Estoy cansado ») et avec le gérondif (« Estamos leyendo »).',
    tabla: {
      cabeceras: ['Verbo', 'Usos principales', 'Ejemplo ES', 'Traducción FR'],
      filas: [
        ['SER', 'Identidad, profesión, origen, hora', 'Ana es médica y es de Lima.', 'Ana est médecin et vient de Lima.'],
        ['ESTAR', 'Ubicación, estado de ánimo, resultado', 'El hotel está cerca y está lleno.', 'L’hôtel est proche et il est complet.'],
      ],
    },
    ejemplos: [
      { es: 'La paella es un plato típico; hoy está deliciosa.', fr: 'La paella est un plat typique ; aujourd’hui elle est délicieuse.' },
      { es: 'El museo está en el centro de la ciudad.', fr: 'Le musée est dans le centre de la ville.' },
    ],
  },
  {
    id: 'hay-estar',
    titulo: 'Hay vs. Está / Están',
    nivel: 'A1–A2',
    definicionEs: '«Hay» indica existencia de algo indeterminado; «está/están» sitúa algo definido y conocido.',
    definicionFr: '« Hay » (il y a) introduit quelque chose de non identifié ; « está / están » localise un élément précis et déjà identifié.',
    explicacionFr:
      '« Hay » est invariable (singulier ou pluriel) et s’emploie avec un, una, unos, nombres ou sans article. « Está / están » s’accorde en nombre et s’emploie avec el, la, los, las, les possessifs (mi, tu) ou les noms propres.',
    tabla: {
      cabeceras: ['Estructura', 'Acompañantes frecuentes', 'Ejemplo ES', 'Traducción FR'],
      filas: [
        ['HAY (invariable)', 'un, una, muchos, dos, Ø', 'Hay dos farmacias en esta calle.', 'Il y a deux pharmacies dans cette rue.'],
        ['ESTÁ / ESTÁN', 'el, la, mi, este, nombre propio', 'La farmacia está junto al banco.', 'La pharmacie est à côté de la banque.'],
      ],
    },
    ejemplos: [
      { es: '¿Hay una parada de metro por aquí?', fr: 'Y a-t-il un arrêt de métro par ici ?' },
      { es: 'La parada de metro está al final de la avenida.', fr: 'L’arrêt de métro est au bout de l’avenue.' },
    ],
  },
  {
    id: 'por-para',
    titulo: 'Por vs. Para',
    nivel: 'B1–B2',
    definicionEs: 'Preposiciones que distinguen causa o medio (por) frente a finalidad o destinatario (para).',
    definicionFr: 'Deux prépositions souvent traduites par « pour » : POR indique la cause, le moyen ou le lieu de passage ; PARA indique le but, le destinataire ou l’échéance.',
    explicacionFr:
      'POR exprime le motif (« Gracias por tu ayuda »), le moyen (« Hablamos por teléfono »), le moment de la journée (« por la tarde ») et l’échange. PARA exprime l’objectif (« Estudio para aprender »), la direction (« Salgo para Madrid »), le destinataire (« Un regalo para ti ») et le délai (« para el lunes »).',
    tabla: {
      cabeceras: ['Preposición', 'Valores clave', 'Ejemplo ES', 'Traducción FR'],
      filas: [
        ['POR', 'Causa, medio, intercambio, parte del día', 'Viajamos por tren por la mañana.', 'Nous voyageons en train le matin.'],
        ['PARA', 'Finalidad, destinatario, dirección, plazo', 'Practico para hablar mejor.', 'Je pratique pour mieux parler.'],
      ],
    },
    ejemplos: [
      { es: 'Gracias por reservar la habitación para mañana.', fr: 'Merci d’avoir réservé la chambre pour demain.' },
      { es: 'Este libro es para mi hermana.', fr: 'Ce livre est pour ma sœur.' },
    ],
  },
  {
    id: 'gustar',
    titulo: 'Verbos tipo «gustar»',
    nivel: 'A1–B1',
    definicionEs: 'Verbos en los que la persona que experimenta el sentimiento es complemento indirecto (me, te, le, nos, os, les).',
    definicionFr: 'Verbes à construction inversée (gustar, encantar, interesar, doler) : le sujet grammatical est la chose aimée ou qui intéresse.',
    explicacionFr:
      'On dit littéralement « la musique me plaît » (Me gusta la música) ou « les voyages me plaisent » (Me gustan los viajes). Le verbe s’accorde uniquement avec le sujet placé après lui : singulier ou infinitif → gusta ; pluriel → gustan.',
    tabla: {
      cabeceras: ['Pronombre CI', 'Sujeto singular / infinitivo', 'Sujeto plural', 'Traducción FR'],
      filas: [
        ['(A mí) me', 'gusta viajar / el café', 'gustan los museos', 'J’aime voyager / le café / les musées'],
        ['(A ti) te', 'encanta leer', 'encantan las tapas', 'Tu adores lire / les tapas'],
        ['(A nosotros) nos', 'interesa la cultura', 'interesan las lenguas', 'La culture / les langues nous intéressent'],
      ],
    },
    ejemplos: [
      { es: 'A Sofía le encantan las playas de Costa Rica.', fr: 'Sofía adore les plages du Costa Rica.' },
      { es: 'Nos interesa mucho la historia hispanoamericana.', fr: 'L’histoire hispano-américaine nous intéresse beaucoup.' },
    ],
  },
]

export const EJERCICIOS_ESTRUCTURAS = [
  {
    pregunta: 'Elige la opción correcta: «Mi apartamento ___ en el tercer piso y ___ muy luminoso.»',
    opciones: ['está / es', 'es / está', 'hay / es', 'está / está'],
    correcta: 0,
    explicacion: 'La ubicación usa «está» («está en el tercer piso») y la característica esencial del apartamento usa «es» («es muy luminoso»).',
  },
  {
    pregunta: 'Completa: «A mis amigos ___ mucho los deportes acuáticos.»',
    opciones: ['les gustan', 'les gusta', 'ellos gustan', 'se gustan'],
    correcta: 0,
    explicacion: 'El sujeto es plural («los deportes acuáticos»), así que el verbo concuerda en plural («gustan») con el pronombre «les».',
  },
  {
    pregunta: 'Completa: «Te envío el informe ___ correo electrónico ___ que lo revises antes del viernes.»',
    opciones: ['por / para', 'para / por', 'por / por', 'para / para'],
    correcta: 0,
    explicacion: 'El medio de envío lleva «por» («por correo») y la finalidad lleva «para» («para que lo revises»).',
  },
]
