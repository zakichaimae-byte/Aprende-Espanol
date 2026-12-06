export const PRON_05_OBJETO_DIRECTO = {
  id: 'pron-05-objeto-directo',
  categoria: 'pronombres',
  titulo: 'Los pronombres de objeto directo',
  nivel: 'A2',
  duracion: '25 min',
  descripcion: 'Uso, concordancia y colocación exacta de me, te, lo, la, nos, os, los, las para sustituir el complemento directo.',
  objetivos: [
    'Identifier rapidement le complément d’objet direct (COD) en posant la question « ¿qué? » ou « ¿a quién? » sans aucune préposition (sauf le « a » personnel devant une personne).',
    'Choisir entre lo, la, los et las selon le genre et le nombre du mot remplacé — et utiliser « lo » neutre pour une phrase ou idée (« No lo sé »).',
    'Placer correctement le pronom COD devant un verbe conjugué, ou collé à la fin d’un infinitif, gérondif ou impératif affirmatif.',
    'Éviter la faute typique *« le » à la place de « la » ou « lo » quand on veut remplacer un COD clair, ainsi que la répétition inutile du nom.',
  ],
  introduccion: [
    'Imaginez une conversation sans pronoms COD : « ¿Compraste el periódico? — Sí, compré el periódico y ya leí el periódico ». C’est horriblement répétitif ! Grâce aux pronoms d’objet direct (« los pronombres de objeto directo »), on dit naturellement : « Sí, LO compré y ya LO leí ».',
    'En français, nous utilisons « me, te, le, la, nous, vous, les ». En espagnol, c’est quasiment le même tableau : me, te, LO / LA, nos, os, LOS / LAS.',
    'Attention à deux petits secrets espagnols très importants : d’abord, devant une personne précise en COD, l’espagnol ajoute la préposition « a » (« Veo A María »), mais malgré ce « a », María reste bien un objet direct → « LA veo » ! Ensuite, on utilise très souvent « LO » au sens neutre pour dire « cela / le » (« Ya lo sé » = Je le sais déjà).',
  ],
  definicionEs:
    'Los pronombres de objeto directo (OD) sustituyen al complemento que recibe directamente la acción del verbo sin necesidad de repetir el sustantivo.',
  definicionFr:
    'Les pronoms d’objet direct (COD) remplacent le complément qui reçoit directement l’action du verbe afin d’éviter la répétition du nom.',
  explicacionFr: [
    'Voici la méthode complète en 4 points :',
    '1. Comment repérer un Objet Direct (COD) ? Posez la question « quoi ? » (¿qué?) ou « qui ? » (¿a quién?) directement après le verbe (sans préposition « pour / à / de » dans la question française) : « Leo el libro » → je lis QUOI ? el libro → masc. sing. = LO (« Lo leo »). « Ayudo a Laura » → j’aide QUI ? Laura → fém. sing. = LA (« La ayudo »).',
    '2. Les 8 formes : me (me), te (te), lo (le / cela), la (la / vous fém. polie), nos (nous), os (vous pl. Espagne), los (les masc./mixte), las (les fém.).',
    '3. Le « lo » neutre : quand on reprend une idée entière, un fait ou ce que quelqu’un vient de dire (« ¿Sabes dónde está? — No LO sé », « Te LO prometo »), on utilise TOUJOURS « lo ».',
    '4. Où placer le pronom COD ?',
    '   • Règle n° 1 : DEVANT le verbe conjugué, y compris aux temps composés (en français on dit « je l’ai vu », en espagnol aussi « LO he visto », jamais *« he lo visto » !). À la négation, « no » va devant le pronom : « No la conozco ».',
    '   • Règle n° 2 : Avec infinitif ou gérondif dépendant d’un verbe conjugué, DOUBLE PLACEMENT au choix : « Voy a comprarlo » OU « Lo voy a comprar » ; « Estoy leyéndolo » OU « Lo estoy leyendo ».',
    '   • Règle n° 3 : À l’impératif AFFIRMATIF, obligatoirement collé derrière : « ¡Cómpralo! » ; à l’impératif NÉGATIF, obligatoirement devant : « ¡No lo compres! ».',
  ],
  reglas: [
    'Formas de OD: me, te, lo (masc. sg. y neutro) / la (fem. sg.), nos, os, los (masc. pl.) / las (fem. pl.).',
    'Delante del verbo simple o compuesto: «Lo compré ayer», «La hemos visto esta mañana». Jamás entre «haber» y el participio (*«he lo visto»).',
    'Con infinitivo o gerundio hay dos opciones válidas: «Quiero verlo» = «Lo quiero ver».',
    '«Usted» masculino como OD usa «lo» (¿Lo ayudo, señor?) y femenino usa «la» (¿La acompaño, señora?).',
    'Cuando el complemento directo va ANTES del verbo para enfatizarlo, es OBLIGATORIO duplicarlo con su pronombre: «A tu hermana la vi ayer», «Ese libro ya lo leí».',
  ],
  tablas: [
    {
      titulo: 'Correspondance COD → Pronom objet direct (OD)',
      conAudio: true,
      columnaAudio: 2,
      cabeceras: ['Complément remplacé', 'Genre / Nombre', 'Pronombre OD', 'Ejemplo ES', 'Traducción FR'],
      filas: [
        ['el diccionario / a Pablo', 'Masculino singular', 'lo', 'Lo consulto a menudo.', 'Je le consulte souvent.'],
        ['la carta / a Sofía', 'Femenino singular', 'la', 'La escribo ahora mismo.', 'Je l’écris tout de suite.'],
        ['los billetes / a mis amigos', 'Masculino plural', 'los', 'Los compré por internet.', 'Je les ai achetés sur internet.'],
        ['las maletas / a mis amigas', 'Femenino plural', 'las', 'Las dejamos en la consigna.', 'Nous les laissons à la consigne.'],
        ['una idea / una frase («eso»)', 'Neutro invariable', 'lo', 'No lo entiendo todavía.', 'Je ne le comprends pas encore.'],
      ],
    },
  ],
  seccionesDetalladas: [
    {
      titulo: 'Deux cas importants : la reprise obligatoire devant le verbe + le « leísmo » en Espagne',
      items: [
        {
          clave: 'Redoublement obligatoire quand l’objet est en tête de phrase !',
          afi: '[el kaˈfe lo ˈtomo ˈsolo]',
          ejemploAudio: 'El café lo tomo sin azúcar, pero la paella la prefiero picante.',
          explicacion: 'En espagnol, si vous mettez l’objet direct au début de la phrase pour parler de son thème (« Ce film, je l’ai adoré »), vous DEVEZ remettre le pronom avant le verbe : « Esa película LA vi dos veces » (et jamais *« Esa película vi dos veces »).',
          ejemplos: [
            { es: 'Las llaves las dejé encima de la mesa.', fr: 'Les clés, je les ai laissées sur la table.' },
          ],
        },
        {
          clave: 'Note culturelle : qué es el «leísmo»',
          afi: '[leˈizmo]',
          ejemploAudio: 'Vi a Juan y lo saludé (norma general) / le saludé (España).',
          explicacion: 'Selon la norme générale panhispanique, le COD masculin est toujours « lo » (« A Carlos lo conozco bien »). Dans le centre de l’Espagne, l’Académie tolère « le » uniquement pour UNE personne masculine au singulier (« le vi ayer »), mais jamais pour des choses (*« el coche le compré » est toujours fautif) ni pour des femmes en COD (*« a María le vi » = laísmo/leísmo incorrect). En apprenant « lo/la/los/las », vous avez toujours juste partout !',
          ejemplos: [
            { es: 'Compré el diccionario y lo puse en la estantería.', fr: 'J’ai acheté le dictionnaire et je l’ai mis sur l’étagère. (Toujours « lo » pour une chose !)' },
          ],
        },
      ],
    },
  ],
  comparacion: {
    titulo: 'Attention : où placer le pronom aux temps composés ? (He + visto)',
    texto: 'En français on dit « Je L’ai vu » (pronom avant « ai »). Beaucoup d’élèves hésitent et essaient de le glisser au milieu (*« He lo visto »). Interdit ! Le bloc « haber + participe » est inséparable : le pronom va TOUJOURS devant « he/has/ha... » :',
    puntos: [
      'Correct : « ¿Las entradas? Sí, ya LAS he comprado. »',
      'Incorrect : *« Ya he las comprado » / *« Ya he comprádolas ».',
    ],
  },
  ejemplos: [
    { es: '¿Tienes la llave de la habitación? — Sí, la llevo en el bolsillo.', fr: 'Tu as la clé de la chambre ? — Oui, je l’ai dans ma poche.' },
    { es: '¿Conoces a los padres de Lucía? — No, todavía no los conozco.', fr: 'Connais-tu les parents de Lucía ? — Non, je ne les connais pas encore.' },
    { es: 'Si ves a tu hermana en la plaza, salúdala de mi parte.', fr: 'Si tu vois ta sœur sur la place, salue-la de ma part.' },
    { es: 'El desayuno lo servimos de siete a diez de la mañana.', fr: 'Le petit-déjeuner, nous le servons de sept heures à dix heures du matin.' },
    { es: '¿Dónde has puesto el pasaporte? — Lo he guardado en la mochila.', fr: 'Où as-tu mis le passeport ? — Je l’ai rangé dans le sac à dos.' },
    { es: 'No entiendo por qué lo dice, pero pronto lo sabremos.', fr: 'Je ne comprends pas pourquoi il le dit, mais nous le saurons bientôt.' },
  ],
  errores: [
    {
      mal: 'Compro el café y bebo lo enseguida.',
      bien: 'Compro el café y lo bebo enseguida.',
      porque: 'Con un verbo simple conjugado en indicativo, el pronombre átono va SIEMPRE delante del verbo, nunca detrás.',
    },
    {
      mal: '¿Viste la película? — Sí, he la visto ayer.',
      bien: '¿Viste la película? — Sí, la vi ayer / Sí, la he visto hoy.',
      porque: 'El auxiliar «haber» y el participio nunca pueden separarse; el pronombre va delante de «haber».',
    },
    {
      mal: 'Las gafas dejé en el coche.',
      bien: 'Las gafas las dejé en el coche.',
      porque: 'Cuando el objeto directo aparece delante del verbo, exige la duplicación obligatoria con el pronombre correspondiente («las»).',
    },
  ],
  ejerciciosFaciles: [
    {
      pregunta: 'Sustituye el complemento en «Visitamos las ruinas de Tikal»:',
      opciones: ['Las visitamos.', 'Los visitamos.', 'Les visitamos.'],
      correcta: 0,
      explicacion: '«Las ruinas» es femenino plural, por lo que su pronombre OD es «las».',
    },
    {
      pregunta: 'Completa: «¿Compraste el pan? — Sí, ___ compré esta mañana.»',
      opciones: ['lo', 'la', 'le'],
      correcta: 0,
      explicacion: '«El pan» es objeto directo masculino singular: «lo».',
    },
    {
      pregunta: 'Completa: «¿Dónde está mi mochila? No ___ encuentro.»',
      opciones: ['la', 'lo', 'las'],
      correcta: 0,
      explicacion: '«Mochila» es femenino singular → «la».',
    },
    {
      pregunta: 'Completa: «¿Sabes la respuesta? — No, no ___ sé.»',
      opciones: ['lo (neutro) / la (si te refieres a «la respuesta»)', 'le', 'se'],
      correcta: 0,
      explicacion: 'Si sustituyes «la respuesta» usas «la»; si te refieres a la idea («eso»), usas «lo» («No lo sé»).',
    },
  ],
  ejerciciosIntermedios: [
    {
      pregunta: 'Elige la frase correcta en pretérito perfecto compuesto:',
      opciones: ['¿El correo? Ya lo he enviado.', '¿El correo? Ya he lo enviado.', '¿El correo? Ya he enviádolo.'],
      correcta: 0,
      explicacion: 'En tiempos compuestos el pronombre precede siempre al auxiliar («lo he enviado»).',
    },
    {
      pregunta: 'Completa por orden: «A tus primas ___ vi ayer en el metro y ___ invité a cenar.»',
      opciones: ['las / las', 'les / les', 'los / las'],
      correcta: 0,
      explicacion: '«Ver a alguien» e «invitar a alguien» llevan objeto directo; «tus primas» (fem. pl.) exige «las».',
    },
    {
      pregunta: '¿Qué dos formas equivalentes sustituyen a «Voy a leer esta novela»?',
      opciones: ['«Voy a leerla» y «La voy a leer»', 'Únicamente «Voy a la leer»', 'Únicamente «Voy la a leer»'],
      correcta: 0,
      explicacion: 'Con perífrasis de infinitivo, el pronombre va delante de «voy» o unido al final de «leer».',
    },
    {
      pregunta: 'Completa con duplicación obligatoria: «Aquel museo antiguo ___ visitamos el lunes.»',
      opciones: ['lo', 'le', '(nada)'],
      correcta: 0,
      explicacion: 'Al colocar el objeto directo («aquel museo antiguo») delante del verbo, el pronombre «lo» es obligatorio.',
    },
  ],
  ejerciciosAvanzados: [
    {
      pregunta: '¿Cuál de estas frases con un objeto inanimado es SIEMPRE incorrecta según la RAE?',
      opciones: [
        'Compré ese libro ayer, pero todavía no le he leído.',
        'Llamé a Pedro y lo (o le) invité a la reunión.',
        'A Marta la saludé en la estación.',
      ],
      correcta: 0,
      explicacion: 'El uso de «le» para cosas inanimadas masculinas («ese libro») es un leísmo de cosa rechazado; debe ser «lo he leído».',
    },
    {
      pregunta: 'Elige la forma correcta con gerundio y tilde:',
      opciones: ['Las fotos? Estoy mirándolas ahora.', 'Las fotos? Estoy mirando las ahora.', 'Las fotos? Estoy mirandolas ahora.'],
      correcta: 0,
      explicacion: 'Al unir «las» al gerundio «mirando», pasa a palabra esdrújula y necesita tilde en «-ándo-»: mirándolas.',
    },
    {
      pregunta: 'Completa: «Señora Directora, si usted me lo permite, ___ acompañaré hasta la salida.»',
      opciones: ['la', 'le', 'lo'],
      correcta: 0,
      explicacion: '«Acompañar» rige objeto directo y el tratamiento va dirigido a una mujer («usted» femenino) = «la».',
    },
  ],
  ejercicios: [
    {
      pregunta: 'Sustituye el complemento en «Visitamos las ruinas de Tikal»:',
      opciones: ['Las visitamos.', 'Los visitamos.', 'Les visitamos.'],
      correcta: 0,
      explicacion: '«Las ruinas» es femenino plural, por lo que su pronombre OD es «las».',
    },
    {
      pregunta: 'Completa: «¿El informe? Ya ___ he terminado.»',
      opciones: ['lo', 'le', 'los'],
      correcta: 0,
      explicacion: '«El informe» es masculino singular y en tiempo compuesto «lo» precede a «he».',
    },
  ],
  testFinal: [
    {
      pregunta: '1. ¿Qué pronombre sustituye a «una idea o frase completa» (ej. «No ___ comprendo»)?',
      opciones: ['lo', 'le', 'la'],
      correcta: 0,
      explicacion: 'El pronombre neutro invariable es «lo».',
    },
    {
      pregunta: '2. Corrige: «*Esa canción cantamos todos los días.»',
      opciones: ['Esa canción la cantamos todos los días.', 'Esa canción le cantamos todos los días.', 'Esa canción lo cantamos todos los días.'],
      correcta: 0,
      explicacion: 'Un objeto directo adelantado al principio («esa canción», fem. sg.) exige duplicarse con «la».',
    },
    {
      pregunta: '3. ¿Cuál es la forma correcta de «Debes escuchar estos audios → Debes ___»?',
      opciones: ['escucharlos', 'los escuchar', 'escucharles'],
      correcta: 0,
      explicacion: '«Estos audios» (masc. pl.) → «los» unido detrás del infinitivo («escucharlos») o delante («los debes escuchar»).',
    },
  ],
  actividadOral: {
    instruccion: 'Répondez rapidement à chaque question en remplaçant le nom par lo, la, los ou las.',
    palabras: [
      { es: '¿El libro? Lo tengo aquí.', fr: 'Le livre ? Je l’ai ici.' },
      { es: '¿La carta? La envié ayer.', fr: 'La lettre ? Je l’ai envoyée hier.' },
      { es: '¿Los billetes? Los compré ya.', fr: 'Les billets ? Je les ai déjà achetés.' },
      { es: '¿Las llaves? Las dejé en casa.', fr: 'Les clés ? Je les ai laissées à la maison.' },
    ],
    frases: [
      'A mis amigos los veo todos los viernes por la tarde.',
      '¿Ese problema? No te preocupes, lo resolvemos mañana.',
      'Si quieres aprender esta canción, tienes que escucharla varias veces.',
    ],
  },
  resumen:
    'OD = me, te, lo (masc. sg. y neutro), la, nos, os, los, las. Se colocan delante del verbo conjugado (también ante «haber»: lo he visto), o unidos al final del infinitivo, gerundio e imperativo afirmativo. Si el OD abre la frase, duplícalo con su pronombre.',
  disponible: true,
}
