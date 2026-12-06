export const PRON_01_PERSONALES = {
  id: 'pron-01-personales',
  categoria: 'pronombres',
  titulo: 'Los pronombres personales',
  nivel: 'A1',
  duracion: '25 min',
  descripcion: 'Mapa completo de los pronombres personales según su función: sujeto, tras preposición (tónicos) y átonos junto al verbo.',
  objetivos: [
    'Distinguer les pronoms personnels sujets (yo, tú...), toniques après préposition (mí, ti, conmigo) et atones auprès du verbe (me, te, lo, le).',
    'Ne plus confondre « mí » (pronom avec accent) et « mi » (adjectif possessif sans accent), et se souvenir que « ti » ne prend JAMAIS d’accent.',
    'Utiliser automatiquement les formes soudées « conmigo », « contigo » et « consigo » après la préposition « con ».',
    'Appliquer la règle spéciale des prépositions « entre » et « según » : entre tú y yo.',
  ],
  introduccion: [
    'En français, nous disons « je » devant un verbe (« je parle »), mais « moi » après une préposition (« pour moi, avec moi, sans moi ») et « me » comme complément (« tu me vois »).',
    'En espagnol, c’est exactement la même logique ! Un même individu change de « costume » grammatical selon la place qu’il occupe dans la phrase : pronom sujet (yo), pronom tonique après préposition (para mí, sin mí, conmigo), ou pronom atone devant/après un verbe (me ves, dame).',
    'Cette leçon vous donne la carte routière complète des pronoms personnels pour ne jamais dire *« para yo » ou *« con mí ».',
  ],
  definicionEs:
    'Los pronombres personales son las palabras que designan a las tres personas gramaticales (hablante, oyente y aquello de lo que se habla) adoptando formas distintas según su función sintáctica.',
  definicionFr:
    'Les pronoms personnels désignent les trois personnes du discours et changent de forme selon leur fonction syntaxique (sujet, après préposition, ou complément du verbe).',
  explicacionFr: [
    'Regardons les trois colonnes du système des pronoms personnels espagnols :',
    '1. Pronoms SUJETS : yo, tú, él/ella/usted, nosotros/-as, vosotros/-as, ellos/ellas/ustedes.',
    '2. Pronoms PRÉPOSITIONNELS (tónicos), utilisés juste après una préposition (a, de, para, por, sin, hacia, contra...) :',
    '   • Seules les deux premières personnes du singulier changent ! « yo » devient MÍ (AVEC accent écrit : « para mí ») et « tú » devient TI (SANS accent écrit : « sin ti »).',
    '   • Toutes les autres personnes restent identiques au sujet : para él, para ella, para usted, para nosotros, para vosotros, para ellos/ustedes.',
    '   • Forme réfléchie de 3e personne après préposition : « sí » (avec accent : « volvió en sí », « habla para sí »).',
    '3. Les trois exceptions soudées avec « CON » : quand on dit « avec moi / toi / soi », la préposition « con » et le pronom fusionnent en un seul mot : CONMIGO, CONTIGO, CONSIGO (et jamais *con mí !). Mais pour nous/vous/lui/elle, ça reste normal : con nosotros, con él, con ella.',
    '4. Deux exceptions après « ENTRE » et « SEGÚN » (et « excepto / salvo / menos ») : on garde les pronoms sujets yo et tú → « Entre tú y yo no hay secretos », « Según tú, ¿qué hora es? ».',
  ],
  reglas: [
    'Después de casi todas las preposiciones (para, por, de, a, sin, en, sobre) se usa MÍ (con tilde) y TI (¡nunca lleva tilde!).',
    'Con la preposición «con» nunca se dice *«con mí» ni *«con ti»: se fusionan obligatoriamente en CONMIGO, CONTIGO y CONSIGO.',
    'Después de «entre», «según», «excepto», «salvo» y «menos» se utilizan las formas de sujeto «tú» y «yo»: «Entre tú y yo», «Todos menos yo».',
    '«Mí» (pronombre tras preposición: «a mí me gusta») lleva tilde diacrítica para distinguirse de «mi» (posesivo: «mi libro»).',
    'Los pronombres átonos (me, te, lo, la, le, se, nos, os) nunca llevan tilde y dependen siempre de un verbo.',
  ],
  tablas: [
    {
      titulo: 'Carte complète des pronoms personnels (Sujet · Prépositionnel · Atone)',
      conAudio: true,
      columnaAudio: 2,
      cabeceras: ['Personne', 'Sujet', 'Après préposition', 'Avec « con »', 'Atone (OD / OI)'],
      filas: [
        ['1.ª sing.', 'yo', 'mí (para mí)', 'conmigo', 'me'],
        ['2.ª sing.', 'tú (vos)', 'ti (para ti / vos)', 'contigo (con vos)', 'te'],
        ['3.ª sing.', 'él / ella / usted', 'él / ella / usted (refl.: sí)', 'con él / ella / usted (consigo)', 'lo, la / le / se'],
        ['1.ª pl.', 'nosotros / -as', 'nosotros / -as', 'con nosotros / -as', 'nos'],
        ['2.ª pl.', 'vosotros / -as', 'vosotros / -as', 'con vosotros / -as', 'os'],
        ['3.ª pl.', 'ellos / ellas / ustedes', 'ellos / ellas / ustedes (refl.: sí)', 'con ellos / ellas / ustedes', 'los, las / les / se'],
      ],
    },
  ],
  seccionesDetalladas: [
    {
      titulo: 'Pièges d’orthographe et de fréquence : mí vs mi, ti sans accent, sí vs si',
      items: [
        {
          clave: 'MÍ (avec accent) ≠ MI (sans accent) · TI (jamais d’accent !)',
          afi: '[mi] / [ti]',
          ejemploAudio: 'Este libro es para mí, no es mi cuaderno; y la carta es para ti.',
          explicacion: '« Mí » pronom porte un accent pour ne pas le confondre avec « mi » (mon/ma : mi casa). Comme il n’existe aucun autre mot « ti » en espagnol, « ti » ne porte JAMAIS d’accent écrit ! Écrire *« tí » est une faute d’orthographe fréquente.',
          ejemplos: [
            { es: 'Para mí es importante que vengas conmigo.', fr: 'Pour moi, il est important que tu viennes avec moi.' },
            { es: '¿Esta postal es para ti o para mí?', fr: 'Cette carte postale est-elle pour toi ou pour moi ?' },
          ],
        },
        {
          clave: 'Entre tú y yo / Según tú',
          afi: '[ˈentɾe ˈtu i ˈʝo]',
          ejemploAudio: 'Entre tú y yo podemos resolver este problema.',
          explicacion: 'Même si ce sont des prépositions, « entre » et « según » utilisent yo et tú (et non mí/ti), dans l’ordre de politesse tú avant yo : « Entre tú y yo ».',
          ejemplos: [
            { es: 'Según tú, ¿cuál es el mejor restaurante del barrio?', fr: 'Selon toi, quel est le meilleur restaurant du quartier ?' },
          ],
        },
      ],
    },
  ],
  comparacion: {
    titulo: '« A mí me gusta » : pourquoi met-on souvent les deux pronoms ?',
    texto: 'Avec les verbes du type « gustar, encantar, parecer, importar », on peut dire simplement « Me gusta viajar ». Si l’on ajoute « a mí » pour insister ou contraster (« Moi, j’aime voyager »), on ne supprime surtout pas « me » : « A mí me gusta viajar, pero a él no le gusta ».',
    puntos: [
      'Correct : « A mí me encanta », « A ti te parece bien », « A usted le conviene ».',
      'Incorrect : *« A mí encanta » (le pronom atone me/te/le est obligatoire !).',
    ],
  },
  ejemplos: [
    { es: 'Este regalo es para ti; ¿quieres venir conmigo al concierto?', fr: 'Ce cadeau est pour toi ; veux-tu venir avec moi au concert ?' },
    { es: 'Sin ti no habríamos terminado el proyecto a tiempo.', fr: 'Sans toi, nous n’aurions pas fini le projet à temps.' },
    { es: 'Entre tú y yo, creo que este hotel es mejor que aquel.', fr: 'Entre toi et moi, je crois que cet hôtel est meilleur que celui-là.' },
    { es: 'A mí me interesa la historia, pero ¿qué te interesa a ti?', fr: 'Moi, l’histoire m’intéresse, mais qu’est-ce qui t’intéresse, toi ?' },
    { es: 'Ella siempre lleva un diccionario español consigo cuando viaja.', fr: 'Elle emporte toujours un dictionnaire espagnol avec elle quand elle voyage.' },
    { es: 'Todos fueron al parque menos yo, porque tenía trabajo.', fr: 'Tout le monde est allé au parc sauf moi, parce que j’avais du travail.' },
  ],
  errores: [
    {
      mal: '¿Vienes con mí? / Este café es para tú.',
      bien: '¿Vienes conmigo? / Este café es para ti.',
      porque: 'Tras preposición «tú» cambia a «ti» (sin tilde) y «con + mí/ti» forman siempre «conmigo / contigo».',
    },
    {
      mal: 'Estas flores son para tí.',
      bien: 'Estas flores son para ti.',
      porque: 'El pronombre «ti» es un monosílabo que NUNCA lleva tilde en español.',
    },
    {
      mal: 'Entre ti y mí no hay secretos.',
      bien: 'Entre tú y yo no hay secretos.',
      porque: 'Las preposiciones «entre» y «según» exigen los pronombres «tú» y «yo».',
    },
  ],
  ejerciciosFaciles: [
    {
      pregunta: 'Completa: «¿Quieres venir al cine ___?» (avec moi)',
      opciones: ['conmigo', 'con mí', 'con yo'],
      correcta: 0,
      explicacion: '«Con + mí» se fusionan obligatoriamente en «conmigo».',
    },
    {
      pregunta: 'Elige la grafía correcta del pronombre tras «para»:',
      opciones: ['para ti (sin tilde)', 'para tí (con tilde)', 'para tú'],
      correcta: 0,
      explicacion: '«Ti» nunca lleva tilde escrita en español.',
    },
    {
      pregunta: 'Completa: «Esta carta es para ___ (moi), no para mi hermano.»',
      opciones: ['mí', 'mi', 'yo'],
      correcta: 0,
      explicacion: 'El pronombre tras preposición lleva tilde diacrítica («mí») para distinguirse del posesivo «mi».',
    },
    {
      pregunta: 'Completa: «Entre ___ y ___, prefiero viajar en tren.»',
      opciones: ['tú / yo', 'ti / mí', 'te / me'],
      correcta: 0,
      explicacion: 'Las preposiciones «entre» y «según» rigen las formas «tú» y «yo».',
    },
  ],
  ejerciciosIntermedios: [
    {
      pregunta: 'Completa la frase correcta: «¿Puedo ir ___ (avec toi) a la estación?»',
      opciones: ['contigo', 'con ti', 'con tú'],
      correcta: 0,
      explicacion: '«Con + ti» se convierte siempre en «contigo».',
    },
    {
      pregunta: 'Elige la frase que distingue bien «mí» de «mi»:',
      opciones: ['A mí me gusta mucho mi bicicleta nueva.', 'A mi me gusta mucho mí bicicleta nueva.', 'A mí me gusta mucho mí bicicleta nueva.'],
      correcta: 0,
      explicacion: '«A mí» = pronombre con tilde; «mi bicicleta» = posesivo sin tilde.',
    },
    {
      pregunta: 'Completa: «Todos llegaron puntuales menos ___ (moi) y según ___ (toi), fue culpa del tráfico.»',
      opciones: ['yo / tú', 'mí / ti', 'me / te'],
      correcta: 0,
      explicacion: 'Tras «menos» y «según» se usan las formas sujeto «yo» y «tú».',
    },
    {
      pregunta: '¿Qué pronombre va después de «con» cuando hablamos de nosotros o de ella?',
      opciones: ['con nosotros / con ella', 'connosotros / conella', 'conmigo / contigo'],
      correcta: 0,
      explicacion: 'Solo 1.ª, 2.ª y reflexivo 3.ª singular se unen a «con» (conmigo, contigo, consigo).',
    },
  ],
  ejerciciosAvanzados: [
    {
      pregunta: '¿Qué significa «consigo» en «El profesor siempre lleva los apuntes consigo»?',
      opciones: ['con él mismo (uso reflexivo)', 'con vosotros', 'para nosotros'],
      correcta: 0,
      explicacion: '«Consigo» es la fusión reflexiva de «con + sí» referida al propio sujeto de 3.ª persona.',
    },
    {
      pregunta: 'Señala la frase con un error en el pronombre tónico:',
      opciones: [
        'A ti nadie te dijo nada, pero a él lo avisaron antes que a mí mismo.',
        'Este secreto queda entre tú y mí.',
        'Según tú, ¿quién llamó primero?',
      ],
      correcta: 1,
      explicacion: '«Entre» exige «tú y yo», nunca «entre tú y mí».',
    },
    {
      pregunta: 'Completa: «No te enfades ___ (avec moi); lo hice ___ (pour toi).»',
      opciones: ['conmigo / por ti', 'con mí / para tú', 'conmigo / por tí'],
      correcta: 0,
      explicacion: '«Conmigo» (sin tilde) y «por ti» (sin tilde).',
    },
  ],
  ejercicios: [
    {
      pregunta: 'Completa: «Entre ___ y ___, prefiero viajar en tren.»',
      opciones: ['tú / yo', 'ti / mí', 'te / me'],
      correcta: 0,
      explicacion: 'Las preposiciones «entre» y «según» rigen las formas «tú» y «yo».',
    },
    {
      pregunta: '¿Cómo se dice «avec moi» en español?',
      opciones: ['conmigo', 'con mí', 'con yo'],
      correcta: 0,
      explicacion: '«Con + mí» se fusionan en «conmigo».',
    },
  ],
  testFinal: [
    {
      pregunta: '1. ¿Cuál de estos pronombres lleva obligatoriamente tilde diacrítica?',
      opciones: ['mí (tras preposición)', 'ti (tras preposición)', 'conmigo'],
      correcta: 0,
      explicacion: '«Mí» lleva tilde para diferenciarse del posesivo «mi». «Ti» nunca lleva tilde.',
    },
    {
      pregunta: '2. Completa: «¿Vienes ___ o prefieres ir sin ___?»',
      opciones: ['conmigo / mí', 'con mí / yo', 'contigo / ti'],
      correcta: 0,
      explicacion: 'Con + mí → conmigo; sin + mí → sin mí.',
    },
    {
      pregunta: '3. Corrige: «*Según ti, entre tú y mí hay un acuerdo.»',
      opciones: ['Según tú, entre tú y yo hay un acuerdo.', 'Según tú, entre ti y mí hay un acuerdo.', 'Según ti, entre tú y yo hay un acuerdo.'],
      correcta: 0,
      explicacion: 'Tanto «según» como «entre» piden los pronombres «tú» y «yo».',
    },
  ],
  actividadOral: {
    instruccion: 'Écoutez et répétez ces phrases courtes pour automatiser « para mí », « para ti », « conmigo », « contigo » et « entre tú y yo ».',
    palabras: [
      { es: 'para mí', fr: 'pour moi' },
      { es: 'para ti', fr: 'pour toi' },
      { es: 'conmigo', fr: 'avec moi' },
      { es: 'contigo', fr: 'avec toi' },
      { es: 'entre tú y yo', fr: 'entre toi et moi' },
    ],
    frases: [
      '¿Vienes conmigo al mercado o te quedas aquí?',
      'Este libro es para ti, y este café es para mí.',
      'Según tú, ¿quién tiene razón entre tú y yo?',
    ],
  },
  resumen:
    'Tras preposición usa mí (con tilde) y ti (¡sin tilde!). Con «con» di siempre conmigo, contigo y consigo. Tras «entre» y «según» usa las formas de sujeto: entre tú y yo, según tú.',
  disponible: true,
}
