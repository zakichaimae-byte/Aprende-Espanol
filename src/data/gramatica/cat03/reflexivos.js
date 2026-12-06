export const VERB_07_REFLEXIVOS = {
  id: 'verb-07-reflexivos',
  categoria: 'verbos-conjugacion',
  titulo: 'Los verbos reflexivos',
  nivel: 'A1–A2',
  duracion: '25 min',
  descripcion: 'Verbos de rutina diaria y acciones sobre uno mismo con los pronombres me, te, se, nos, os, se y su colocación exacta.',
  objetivos: [
    'Maîtriser les 6 pronoms réfléchis espagnols (me, te, se, nos, os, se).',
    'Conjuguer tous les verbes de la routine quotidienne (levantarse, ducharse, vestirse, acostarse).',
    'Placer correctement le pronom réfléchi devant un verbe conjugué ou collé après l’infinitif / gérondif.',
    'Ne pas confondre « levantarse » (se lever) avec « levantar » (soulever quelque chose).',
  ],
  introduccion: [
    'Pour raconter votre journée en espagnol (« je me réveille, je me douche, je m’habille, je me couche »), vous avez absolument besoin des verbes réfléchis (« los verbos reflexivos »).',
    'Le principe est très familier pour un francophone : le sujet fait l’action SUR lui-même. Comme « je me lave » ou « nous nous levons » en français, l’espagnol ajoute un petit pronom réfléchi devant le verbe.',
    'La seule différence importante à retenir concerne la place du pronom : devant un verbe conjugué (« me levanto »), mais collé à la fin s’il s’agit d’un infinitif ou d’un impératif affirmatif (« voy a levantarme », « ¡levántate! »). De plus, pour les parties du corps ou vêtements, l’espagnol évite le possessif et utilise l’article défini : « me lavo LAS manos » (= je me lave les mains), jamais *« me lavo mis manos » !',
  ],
  definicionEs:
    'Un verbo reflexivo es aquel cuya acción recae sobre el mismo sujeto que la realiza, indicado mediante los pronombres átonos me, te, se, nos, os, se.',
  definicionFr:
    'Un verbe réfléchi est un verbe dont l’action revient sur le sujet lui-même, marqué par les pronoms atones me, te, se, nos, os, se.',
  explicacionFr: [
    'Comment conjuguer un verbe réfléchi en 3 étapes simples :',
    '1. Repérez le « -se » à la fin de l’infinitif (duchar-se, vestir-se, acostar-se). Ce « -se » n’est pas fixe : il change selon la personne !',
    '2. Choisissez le pronom réfléchi correspondant : yo → me · tú → te · él/ella/usted → se · nosotros/-as → nos · vosotros/-as → os · ellos/ellas/ustedes → se.',
    '3. Conjuguez le verbe normalement (attention aux diphtongues éventuelles : acostarse → me acuesto, despertarse → me despierto, vestirse → me visto !).',
    'Où placer le pronom ? Devant le verbe conjugué (« Me ducho a las siete »), y compris à la forme négative (« No me ducho por la noche »). Avec « verbe + infinitif » ou « estar + gérondif », vous avez deux options équivalentes : avant le premier verbe (« Me voy a duchar ») ou soudé à la fin de l’infinitif (« Voy a ducharme »).',
  ],
  reglas: [
    'Los seis pronombres reflexivos son: me (yo), te (tú), se (él/ella/usted), nos (nosotros/-as), os (vosotros/-as), se (ellos/ellas/ustedes).',
    'Con un verbo simple conjugado, el pronombre va SIEMPRE delante: «Me lavo la cara», «¿A qué hora te acuestas?».',
    'Con «no», la negación va delante de todo el bloque: «Hoy no me levanto tarde» (nunca *«me no levanto»).',
    'Con perífrasis de infinitivo o gerundio (ir a, querer, poder, estar + gerundio), el pronombre puede ir delante del auxiliar O pegado al final: «Me quiero acostar» = «Quiero acostarme».',
    'Con partes del cuerpo y ropa, el español usa el artículo definido (el, la, los, las) en vez del posesivo: «Me cepillo los dientes», «Se pone la chaqueta».',
  ],
  tablas: [
    {
      titulo: 'Conjugaison modèle : levantarse (régulier) et acostarse (o→ue)',
      conAudio: true,
      columnaAudio: 1,
      cabeceras: ['Pronombre', 'Levantarse (se lever)', 'Acostarse (se coucher, o→ue)', 'Traducción FR'],
      filas: [
        ['yo', 'me levanto', 'me acuesto', 'je me lève / couche'],
        ['tú', 'te levantas', 'te acuestas', 'tu te lèves / couches'],
        ['él / ella / usted', 'se levanta', 'se acuesta', 'il / elle / vous se lève'],
        ['nosotros / -as', 'nos levantamos', 'nos acostamos', 'nous nous levons / couchons'],
        ['vosotros / -as', 'os levantáis', 'os acostáis', 'vous vous levez / couchez'],
        ['ellos / ellas / ustedes', 'se levantan', 'se acuestan', 'ils / elles / vous se lèvent'],
      ],
    },
    {
      titulo: '10 verbes réfléchis essentiels de la routine quotidienne',
      conAudio: true,
      columnaAudio: 0,
      cabeceras: ['Verbo', 'Irregularidad', 'Ejemplo en «yo»', 'Significado FR'],
      filas: [
        ['despertarse', 'e → ie', 'me despierto', 'se réveiller'],
        ['levantarse', 'regular', 'me levanto', 'se lever'],
        ['ducharse / bañarse', 'regular', 'me ducho', 'se doucher / prendre un bain'],
        ['lavarse (la cara)', 'regular', 'me lavo la cara', 'se laver (le visage)'],
        ['cepillarse (los dientes)', 'regular', 'me cepillo los dientes', 'se brosser (les dents)'],
        ['afeitarse / maquillarse', 'regular', 'me afeito / me maquillo', 'se raser / se maquiller'],
        ['vestirse', 'e → i', 'me visto', 's’habiller'],
        ['ponerse (la ropa)', '-go (pongo)', 'me pongo el abrigo', 'mettre (un vêtement)'],
        ['peinarse', 'regular', 'me peino', 'se coiffer'],
        ['acostarse', 'o → ue', 'me acuesto', 'se coucher'],
      ],
    },
  ],
  seccionesDetalladas: [
    {
      titulo: 'Attention aux verbes réciproques (nos, os, se = « l’un l’autre »)',
      items: [
        {
          clave: 'Acción mutua entre dos o más personas',
          afi: '[nos aβɾaˈθamos]',
          ejemploAudio: 'Mis amigos y yo nos escribimos cada semana.',
          explicacion: 'Les mêmes pronoms pluriels (nos, os, se) servent aussi à exprimer la réciprocité : « se regarder », « s’écrire », « s’aider », « se retrouver ».',
          ejemplos: [
            { es: 'Ana y Lucas se miran y se sonríen.', fr: 'Ana et Lucas se regardent et se sourient.' },
            { es: 'Nos vemos mañana en la plaza.', fr: 'On se voit demain sur la place.' },
          ],
        },
      ],
    },
  ],
  comparacion: {
    titulo: 'Le piège « levantarse » vs « levantar » (avec ou sans pronom ?)',
    texto: 'Beaucoup de verbes fonctionnent à la fois en version simple (quand l’action vise une autre personne ou un objet) et en version réfléchie (quand l’action revient sur soi-même) :',
    puntos: [
      'Llamar (appeler quelqu’un : « Llamo a mi madre ») vs Llamarse (s’appeler : « Me llamo Mateo »).',
      'Lavar (laver quelque chose : « Lavo el coche ») vs Lavarse (se laver : « Me lavo las manos »).',
      'Acostar (coucher un enfant : « Acuesto al bebé ») vs Acostarse (se coucher : « Me acuesto a las once »).',
    ],
  },
  ejemplos: [
    { es: 'Me despierto a las siete, pero me levanto a las siete y diez.', fr: 'Je me réveille à sept heures, mais je me lève à sept heures dix.' },
    { es: 'Me ducho por la mañana y me acuesto pronto los días de trabajo.', fr: 'Je prends ma douche le matin et je me couche tôt les jours de travail.' },
    { es: '¿A qué hora te vistes para ir a la oficina?', fr: 'À quelle heure t’habilles-tu pour aller au bureau ?' },
    { es: 'No nos ponemos las botas porque hace sol hoy.', fr: 'Nous ne mettons pas nos bottes parce qu’il fait soleil aujourd’hui.' },
    { es: 'Voy a ducharme antes de salir (ou: Me voy a duchar).', fr: 'Je vais prendre une douche avant de sortir.' },
    { es: 'Mis padres se escriben mensajes todos los días.', fr: 'Mes parents s’écrivent des messages tous les jours.' },
  ],
  errores: [
    {
      mal: 'Yo levanto a las ocho.',
      bien: 'Yo me levanto a las ocho.',
      porque: 'Sin el pronombre «me», «levantar» significa soulever un objet («levanto una maleta»), no levantarse de la cama.',
    },
    {
      mal: 'Me lavo mis manos y me pongo mi chaqueta.',
      bien: 'Me lavo las manos y me pongo la chaqueta.',
      porque: 'Con partes del cuerpo y ropa tras verbo reflexivo no se usan posesivos (mi/tu/su), sino el artículo definido (el/la/los/las).',
    },
    {
      mal: 'Mañana me no levanto temprano.',
      bien: 'Mañana no me levanto temprano.',
      porque: 'En español, «no» precede siempre al pronombre reflexivo.',
    },
  ],
  ejerciciosFaciles: [
    {
      pregunta: 'Completa: «Mis hermanos siempre ___ acuestan tarde.»',
      opciones: ['se', 'nos', 'te'],
      correcta: 0,
      explicacion: 'Con sujeto en 3.ª persona del plural («mis hermanos»), el pronombre reflexivo es «se».',
    },
    {
      pregunta: '¿Qué pronombre corresponde a «vosotros» en los verbos reflexivos?',
      opciones: ['os', 'se', 'vos'],
      correcta: 0,
      explicacion: 'Para vosotros/-as el pronombre reflexivo es «os» (vosotros os levantáis).',
    },
    {
      pregunta: 'Completa: «Yo ___ ducho con agua tibia.»',
      opciones: ['me', 'te', 'se'],
      correcta: 0,
      explicacion: 'Con «yo» el pronombre es «me».',
    },
    {
      pregunta: 'Elige la frase correcta:',
      opciones: ['Me cepillo los dientes.', 'Me cepillo mis dientes.', 'Cepillo me los dientes.'],
      correcta: 0,
      explicacion: 'Se coloca «me» delante del verbo conjugado y se usa el artículo «los» en lugar de «mis».',
    },
  ],
  ejerciciosIntermedios: [
    {
      pregunta: 'Conjuga «vestirse» (e→i) en 1.ª persona del singular (yo):',
      opciones: ['me visto', 'me vesto', 'me viesto'],
      correcta: 0,
      explicacion: '«Vestirse» cambia e→i en la bota: me visto, te vistes, se viste, nos vestimos, os vestís, se visten.',
    },
    {
      pregunta: '¿Dónde puede ir «se» en «Ella está ___ (maquillar)»? Elige la única opción correcta:',
      opciones: ['maquillándose (o: Se está maquillando)', 'se maquillando', 'maquillando se'],
      correcta: 0,
      explicacion: 'Con el gerundio, el pronombre va pegado detrás (con tilde en -ándo) o antes de «está».',
    },
    {
      pregunta: 'Señala la frase negativa correcta:',
      opciones: ['Hoy no nos despertamos antes de las nueve.', 'Hoy nos no despertamos antes de las nueve.', 'Hoy no despertámonos antes de las nueve.'],
      correcta: 0,
      explicacion: '«No» precede siempre al pronombre reflexivo («no nos despertamos»).',
    },
    {
      pregunta: 'Completa con «despertarse» (e→ie): «¿A qué hora ___ (despertarse, nosotros) mañana?»',
      opciones: ['nos despertamos', 'nos despiertamos', 'se despertamos'],
      correcta: 0,
      explicacion: '«Nosotros» no diptonga y toma el pronombre «nos».',
    },
  ],
  ejerciciosAvanzados: [
    {
      pregunta: '¿Qué par de frases diferencia correctamente la acción reflexiva de la no reflexiva?',
      opciones: [
        '«Lavo el coche» (un objeto) / «Me lavo la cara» (a mí mismo).',
        '«Me lavo el coche» / «Lavo mi cara».',
        '«Acuesto temprano» / «Me acuesto al niño».',
      ],
      correcta: 0,
      explicacion: 'Cuando la acción recae en un objeto externo no hay pronombre reflexivo; cuando recae en el propio sujeto, sí.',
    },
    {
      pregunta: 'Completa el imperativo afirmativo de «tú» del verbo «sentarse» (e→ie):',
      opciones: ['¡Siéntate!', '¡Te sienta!', '¡Sentate tú!'],
      correcta: 0,
      explicacion: 'En el imperativo afirmativo el pronombre se une al final del verbo y se añade tilde para conservar el acento.',
    },
    {
      pregunta: '¿Qué expresa «se» en «Marta y Pablo se abrazan en el aeropuerto»?',
      opciones: ['Una acción recíproca (el uno al otro)', 'Un error gramatical', 'Una voz pasiva en pasado'],
      correcta: 0,
      explicacion: 'Se trata de un uso recíproco porque ambos realizan y reciben el abrazo mutuamente.',
    },
  ],
  ejercicios: [
    {
      pregunta: 'Completa: «Mis hermanos siempre ___ acuestan tarde.»',
      opciones: ['se', 'nos', 'te'],
      correcta: 0,
      explicacion: 'Con sujeto en 3.ª persona del plural («mis hermanos»), el pronombre reflexivo es «se».',
    },
    {
      pregunta: 'Elige la opción correcta: «Cada mañana me lavo ___ manos.»',
      opciones: ['las', 'mis', 'unas'],
      correcta: 0,
      explicacion: 'Con partes del cuerpo tras verbo reflexivo se emplea el artículo determinado.',
    },
  ],
  testFinal: [
    {
      pregunta: '1. ¿Cuál es la forma correcta de «acostarse» (o→ue) en «tú»?',
      opciones: ['te acuestas', 'te acostas', 'se acuestas'],
      correcta: 0,
      explicacion: 'Pronombre «te» + diptongo «acuestas».',
    },
    {
      pregunta: '2. ¿Qué alternativa es equivalente a «Voy a peinarme ahora»?',
      opciones: ['Me voy a peinar ahora.', 'Voy me a peinar ahora.', 'Me a peinar voy ahora.'],
      correcta: 0,
      explicacion: 'En «ir a + infinitivo», el pronombre puede ir unido al infinitivo o delante de «ir».',
    },
    {
      pregunta: '3. Corrige: «*Yo levanto a las siete y pongo mi abrigo.»',
      opciones: ['Me levanto a las siete y me pongo el abrigo.', 'Me levanto a las siete y pongo mi abrigo.', 'Levanto a las siete y me pongo mi abrigo.'],
      correcta: 0,
      explicacion: 'Ambos verbos son reflexivos en este contexto y la prenda de vestir lleva artículo («el abrigo»).',
    },
  ],
  actividadOral: {
    instruccion: 'Racontez votre routine du matin en répétant ces phrases dans l’ordre chronologique.',
    palabras: [
      { es: 'me despierto', fr: 'je me réveille' },
      { es: 'me levanto', fr: 'je me lève' },
      { es: 'me ducho', fr: 'je me douche' },
      { es: 'me visto', fr: 'je m’habille' },
      { es: 'me acuesto', fr: 'je me couche' },
    ],
    frases: [
      'Me despierto a las siete y me levanto enseguida.',
      'Me lavo la cara, me cepillo los dientes y me pongo el abrigo.',
      'Por la noche leo un rato antes de acostarme.',
    ],
  },
  resumen:
    'Los verbos reflexivos usan me, te, se, nos, os, se delante del verbo conjugado (o unidos al infinitivo/gerundio). Recuerda usar el artículo (las manos, la cara) en lugar del posesivo con partes del cuerpo y ropa.',
  disponible: true,
}
