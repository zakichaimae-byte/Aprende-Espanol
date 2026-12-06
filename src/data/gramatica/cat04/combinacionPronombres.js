export const PRON_11_COMBINACION_PRONOMBRES = {
  id: 'pron-11-combinacion-pronombres',
  categoria: 'pronombres',
  titulo: 'La combinación de pronombres',
  nivel: 'B1',
  duracion: '30 min',
  descripcion: 'Orden estricto OI + OD cuando coinciden dos pronombres ante el verbo y la regla obligatoria «le / les → se» delante de lo, la, los, las.',
  objetivos: [
    'Appliquer dans le bon ordre la séquence OI + OD : d’abord la personne qui reçoit (me, te, se, nos, os), ensuite la chose donnée/dite (lo, la, los, las).',
    'Transformer automatiquement « le / les » en « se » dès qu’il précède « lo, la, los, las » (règle d’or : *le lo → se lo).',
    'Savoir lever toute ambiguïté possible sur « se lo » en ajoutant « a él / a ella / a usted / a ellos » en fin de phrase.',
    'Placer et accentuer correctement deux pronoms soudés à la fin d’un infinitif, d’un gérondif ou d’un impératif (« dáselo », « explicándomelo »).',
  ],
  introduccion: [
    'En français, nous disons « Il ME le donne » (COI + COD), MAIS à la 3e personne nous inversons l’ordre en disant « Il LE lui donne » (COD + COI) ! En espagnol, c’est beaucoup plus cohérent : la personne (OI) passe TOUJOURS en premier, sans exception !',
    'Cela donne donc au début : me lo, te lo, nos lo, os lo (« Me lo dijo » = Il me l’a dit ; « Te la presto » = Je te la prête).',
    'Mais que se passe-t-il à la 3e personne quand « le » ou « les » rencontre « lo, la, los, las » ? Dire *« le lo di » faisait trop de « L » à la suite, alors l’espagnol transforme obligatoirement « le / les » en « SE » ! On obtient « SE lo di », « SE la envié », « SE los expliqué ». Jamais *« le lo » ni *« se los » si l’objet est singulier !',
  ],
  definicionEs:
    'Cuando concurren un pronombre de objeto indirecto (OI) y otro de objeto directo (OD) ante o tras el mismo verbo, siguen el orden fijo OI + OD y los pronombres «le / les» se sustituyen obligatoriamente por «se» ante «lo, la, los, las».',
  definicionFr:
    'Lorsque deux pronoms (COI et COD) coexistent auprès du même verbe, ils respectent l’ordre strict COI + COD, et les pronoms « le / les » deviennent obligatoirement « se » devant « lo, la, los, las ».',
  explicacionFr: [
    'Suivez ce guide étape par étape et vous ne vous tromperez plus jamais :',
    'Étape 1 — Identifiez chaque élément dans la phrase d’origine : « Doy [el libro] [a Marta] » → el libro = OD masculin singulier = LO · a Marta = OI singulier = LE.',
    'Étape 2 — Placez TOUJOURS le OI avant le OD : « LE » + « LO » (et JAMAIS *lo le).',
    'Étape 3 — Appliquez la transformation « le/les → se » : comme « le » est devant « lo », il devient « SE » → « SE LO doy » !',
    'Attention au piège du pluriel (« se lo » vs « se los ») ! Supposons que j’envoie UNE lettre (la carta = LA) à MES PARENTS (a mis padres = LES). « Les » devient « se », et « la » reste « la » → « SE LA envío » (et surtout PAS *« se las envío » sous prétexte qu’il y a plusieurs parents ! Le -s final appartient à la lettre, pas aux parents !).',
    'Étape 4 — Comment clarifier si « se » veut dire à lui, à elle, à vous ou à eux ? On ajoute simplement « a él / a ella / a usted / a ellos / a ustedes » à la fin : « Se lo entregué a usted ».',
    'Étape 5 — Si les deux pronoms sont collés à un infinitif, gérondif ou impératif (« dáselo », « comprármelo », « escribiéndosela »), le mot devient presque toujours esdrújulo : l’accent écrit est donc obligatoire !',
  ],
  reglas: [
    'Orden invariable en español: SIEMPRE OI (me, te, se, nos, os) + OD (lo, la, los, las). Nunca *lo me ni *la te.',
    'Regla de oro de sustitución: le / les + lo / la / los / las → SE LO, SE LA, SE LOS, SE LAS. (Jamás *le lo, *les la).',
    'El número de «lo/la/los/las» depende EXCLUSIVAMENTE de la cosa (OD), NO de cuántas personas la reciben (OI): «Les di un consejo a mis amigos» → «Se lo di» (y no *se los di).',
    'La negación va delante del bloque entero: «No se lo digas todavía».',
    'Cuando los dos pronombres se unen detrás de un infinitivo, gerundio o imperativo afirmativo, la sílaba tónica del verbo necesita casi siempre tilde: dámelo, enviárselo, contándotelo.',
  ],
  tablas: [
    {
      titulo: 'Transformation pas à pas (Phrase complète → OI + OD)',
      conAudio: true,
      columnaAudio: 2,
      cabeceras: ['Frase original', 'OI + OD', 'Resultado correcto ES', 'Traducción FR'],
      filas: [
        ['Te doy el libro.', 'te + lo', 'Te lo doy.', 'Je te le donne.'],
        ['Me explicas las reglas.', 'me + las', 'Me las explicas.', 'Tu me les expliques.'],
        ['Le envío la carta a Ana.', 'le + la → se + la', 'Se la envío.', 'Je la lui envoie.'],
        ['Les compro un regalo a mis padres.', 'les + lo → se + lo', 'Se lo compro.', 'Je le leur achète (1 cadeau !).'],
        ['Les traigo los cafés a ustedes.', 'les + los → se + los', 'Se los traigo.', 'Je vous les apporte.'],
        ['Voy a decirle la verdad a Juan.', 'le + la → se + la', 'Voy a decírsela / Se la voy a decir.', 'Je vais la lui dire.'],
      ],
    },
  ],
  seccionesDetalladas: [
    {
      titulo: 'Piège n° 1 des hispanophones et apprenants : « Les di el regalo → *Se los di »',
      items: [
        {
          clave: 'Le « -s » perdu de « les » ne doit PAS sauter sur « lo » !',
          afi: '[se lo ˈði]',
          ejemploAudio: '¿Ese coche? Ya se lo presté a mis hermanos.',
          explicacion: 'En français, comme « leur » et « le » sont distincts (« Je le leur donne »), on ne fait pas cette faute. Mais en espagnol, quand « les » (pluriel) se transforme en « se » (invariable), on a l’impression d’avoir perdu la marque du pluriel des destinataires, alors on a tendance à la rajouter à tort sur « lo » → *« Se los dije a ellos » (très courant au Mexique/Amérique latine, mais considéré comme fautif dans la grammaire normative si la chose dite est singulière !). Retenez : « se lo » pour UNE chose même donnée à dix personnes ; « a ellos » à la fin lèvera l’ambiguïté si besoin.',
          ejemplos: [
            { es: 'Les agradecí el favor → Se lo agradecí mucho (a ellos).', fr: 'Je les ai remerciés pour le service → Je les en ai beaucoup remerciés.' },
          ],
        },
      ],
    },
  ],
  comparacion: {
    titulo: 'Attention : différence d’ordre à la 3e personne (français vs espagnol)',
    texto: 'Méfiez-vous du réflexe français uniquement à la 3e personne :',
    puntos: [
      '1re et 2e personne : même ordre ! (« Tu me le donnes » = « Me lo das »).',
      '3e personne : ordre INVERSÉ ! En français « Je LE LUI donne » (COD puis COI) → En espagnol « SE LO doy » (COI « se » puis COD « lo »).',
    ],
  },
  ejemplos: [
    { es: '¿Las llaves de la habitación? Se las dejé al recepcionista antes de salir.', fr: 'Les clés de la chambre ? Je les ai laissées au réceptionniste avant de sortir.' },
    { es: '¿Me pasas la sal, por favor? — Sí, claro, te la paso ahora mismo.', fr: 'Tu me passes le sel, s’il te plaît ? — Oui bien sûr, je te le passe tout de suite.' },
    { es: 'Si ves a tus primos, dales este paquete; o mejor, envíaselo por correo.', fr: 'Si tu vois tes cousins, donne-leur ce colis ; ou mieux, envoie-le-leur par la poste.' },
    { es: 'No nos lo habían dicho antes, por eso nos sorprendió tanto.', fr: 'On ne nous l’avait pas dit avant, c’est pourquoi cela nous a tant surpris.' },
    { es: '¿El informe? Estoy revisándoselo ahora mismo para enviárselo hoy.', fr: 'Le rapport ? Je suis en train de le vérifier pour lui/leur maintenant afin de le lui/leur envoyer aujourd’hui.' },
    { es: 'Aunque mis hijos pidieron un perro, todavía no se lo hemos comprado.', fr: 'Bien que mes enfants aient demandé un chien, nous ne le leur avons pas encore acheté.' },
  ],
  errores: [
    {
      mal: 'Le lo dije ayer a tu hermano.',
      bien: 'Se lo dije ayer a tu hermano.',
      porque: '«Le» y «les» cambian SIEMPRE a «se» delante de lo, la, los, las.',
    },
    {
      mal: 'Lo me prestó durante las vacaciones.',
      bien: 'Me lo prestó durante las vacaciones.',
      porque: 'El orden en español es siempre OI (me, te, se, nos, os) antes que OD (lo, la, los, las).',
    },
    {
      mal: '¿El secreto? Se los conté a todos mis amigos.',
      bien: '¿El secreto? Se lo conté a todos mis amigos.',
      porque: '«El secreto» es singular («lo»), independientemente de que los destinatarios («mis amigos») sean varios.',
    },
  ],
  ejerciciosFaciles: [
    {
      pregunta: 'Sustituye ambos complementos en «Compré un regalo a mi madre»:',
      opciones: ['Se lo compré.', 'Le lo compré.', 'Lo se compré.'],
      correcta: 0,
      explicacion: 'A mi madre = le → se; un regalo = lo → Se lo compré.',
    },
    {
      pregunta: 'Completa: «¿Me dejas tu diccionario? — Sí, ___ dejo hasta mañana.»',
      opciones: ['te lo', 'lo te', 'se lo'],
      correcta: 0,
      explicacion: 'A ti (OI = te) + el diccionario (OD = lo) → «te lo dejo».',
    },
    {
      pregunta: 'Sustituye en «Envié las fotos a mis abuelos»:',
      opciones: ['Se las envié.', 'Les las envié.', 'Las se envié.'],
      correcta: 0,
      explicacion: 'Les → se; las fotos → las = «Se las envié».',
    },
    {
      pregunta: 'Completa: «Nuestro profesor nos explicó la regla → Nos ___ explicó muy bien.»',
      opciones: ['la', 'lo', 'se'],
      correcta: 0,
      explicacion: 'OI «nos» ya está puesto; «la regla» (fem. sg.) = «la» → «Nos la explicó».',
    },
  ],
  ejerciciosIntermedios: [
    {
      pregunta: 'Sustituye correctamente en «Dieron una noticia muy buena a los alumnos»:',
      opciones: ['Se la dieron.', 'Se las dieron.', 'Les la dieron.'],
      correcta: 0,
      explicacion: '«Una noticia» es femenino singular («la»), y «a los alumnos» («les») pasa a «se» → «Se la dieron».',
    },
    {
      pregunta: 'Elige la opción con tilde correcta al unir ambos pronombres al imperativo: «Tienes el número de Pedro; ___ (decir, tú + a mí + lo) por favor.»',
      opciones: ['dímelo', 'dimelo', 'me lo di'],
      correcta: 0,
      explicacion: 'Di + me + lo forma una palabra esdrújula que requiere tilde en la í: «dímelo».',
    },
    {
      pregunta: 'Elige las dos respuestas equivalentes para «Voy a prestar el coche a Elena»:',
      opciones: ['«Se lo voy a prestar» y «Voy a prestárselo»', '«Le lo voy a prestar» y «Voy a prestarlelo»', '«Lo se voy a prestar» y «Voy a prestarlolo»'],
      correcta: 0,
      explicacion: 'Con infinitivo, el bloque «se lo» va delante de «voy» o pegado al final con tilde en -ár-.',
    },
    {
      pregunta: 'Completa en negativo: «Es una sorpresa para Marta; ___ (no + contar, tú + a ella + la) todavía.»',
      opciones: ['no se la cuentes', 'no le la cuentes', 'no cuéntasela'],
      correcta: 0,
      explicacion: 'Imperativo negativo: «no» + «se» (por le) + «la» (sorpresa) + subjuntivo «cuentes».',
    },
  ],
  ejerciciosAvanzados: [
    {
      pregunta: '¿Por qué es un error normativo decir «*Ya se los expliqué a ustedes» si lo que explicaste es «el horario»?',
      opciones: [
        'Porque «el horario» es singular («lo»), y no debe pasarse la «-s» de «les» al pronombre «lo»',
        'Porque «ustedes» siempre lleva «os»',
        'Porque «se» no puede ir delante de «lo»',
      ],
      correcta: 0,
      explicacion: 'En la norma académica, el número de «lo/la/los/las» depende solo del OD («el horario» = lo → «Ya se lo expliqué a ustedes»).',
    },
    {
      pregunta: 'Elige la frase correcta con gerundio y doble pronombre:',
      opciones: [
        'Estaba mostrándoselas cuando sonó el teléfono.',
        'Estaba mostrandoselas cuando sonó el teléfono.',
        'Se las mostraba estaba cuando sonó el teléfono.',
      ],
      correcta: 0,
      explicacion: 'Al unir «se + las» al gerundio «mostrando», pasa a palabra sobresdrújula y lleva tilde en «-án-»: mostrándoselas.',
    },
  ],
  ejercicios: [
    {
      pregunta: 'Sustituye ambos complementos en «Compré un regalo a mi madre»:',
      opciones: ['Se lo compré.', 'Le lo compré.', 'Lo se compré.'],
      correcta: 0,
      explicacion: 'A mi madre = le → se; un regalo = lo → Se lo compré.',
    },
    {
      pregunta: 'Sustituye en «Enviamos las cartas a nuestros clientes»:',
      opciones: ['Se las enviamos.', 'Les las enviamos.', 'Las les enviamos.'],
      correcta: 0,
      explicacion: '«Les» se transforma en «se» delante de «las».',
    },
  ],
  testFinal: [
    {
      pregunta: '1. ¿Cuál es el orden obligatorio cuando coinciden OI y OD ante un verbo?',
      opciones: ['OI + OD (ej.: me lo, te la, se los)', 'OD + OI (ej.: lo me, la se)', 'Depende de la persona gramatical como en francés'],
      correcta: 0,
      explicacion: 'Siempre OI antes que OD sin ninguna excepción.',
    },
    {
      pregunta: '2. Transforma: «Trajeron el postre a los invitados → ___ trajeron.»',
      opciones: ['Se lo', 'Se los', 'Les lo'],
      correcta: 0,
      explicacion: 'A los invitados = les → se; el postre (sg.) = lo → Se lo trajeron.',
    },
    {
      pregunta: '3. Corrige: «*Dáselo a tu hermana» vs «*No dáselo»:',
      opciones: ['Dáselo / No se lo des', 'Dáselo / No dáselo', 'Se lo da / No se lo da'],
      correcta: 0,
      explicacion: 'En afirmativo va unido detrás con tilde («dáselo»); en negativo va separado delante con subjuntivo («no se lo des»).',
    },
  ],
  actividadOral: {
    instruccion: 'Écoutez et répétez ces dialogues ultra-courants en automatisant les combinaisons te lo, me la, se lo et se las.',
    palabras: [
      { es: 'te lo doy', fr: 'je te le donne' },
      { es: 'me lo dices', fr: 'tu me le dis' },
      { es: 'se lo envío', fr: 'je le lui / le leur envoie' },
      { es: 'se las dejo aquí', fr: 'je les lui / les leur laisse ici' },
      { es: '¡dímelo!', fr: 'dis-le-moi !' },
    ],
    frases: [
      '¿El billete? Ya se lo he dado al revisor.',
      'Si necesitas mis apuntes, te los presto hasta el lunes.',
      'No se lo digas a nadie todavía, es un secreto.',
    ],
  },
  resumen:
    'Orden fijo: siempre OI + OD (me lo, te la, nos los). Cuando «le» o «les» preceden a lo, la, los, las cambian obligatoriamente a «se» (se lo, se la, se los, se las). Recuerda que lo/la/los/las concuerdan solo con la cosa (OD) y nunca llevan tilde salvo al unirse al final del verbo (dímelo).',
  disponible: true,
}
