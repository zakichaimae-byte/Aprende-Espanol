export const VERB_08_PRONOMINALES = {
  id: 'verb-08-pronominales',
  categoria: 'verbos-conjugacion',
  titulo: 'Los verbos pronominales',
  nivel: 'A2–B1',
  duracion: '25 min',
  descripcion: 'Verbos que cambian de matiz al llevar pronombre (ir/irse, dormir/dormirse, quedar/quedarse) y verbos pronominales obligatorios (acordarse de, atreverse a).',
  objetivos: [
    'Distinguer clairement un verbe réfléchi (« me lavo ») d’un verbe pronominal non réfléchi (« me voy », « me duermo »).',
    'Maîtriser les nuances sémantiques essentielles : ir vs irse, quedar vs quedarse, dormir vs dormirse, llevar vs llevarse.',
    'Construire correctement les verbes pronominaux qui exigent une préposition (acordarse de, olvidarse de, fijarse en, darse cuenta de).',
    'Éviter le faux-ami fréquent entre « quedarse » (rester) et « quedar » (prendre rendez-vous).',
  ],
  introduccion: [
    'Vous savez maintenant que « lavarse » signifie se laver soi-même. Mais que veut dire « dormirse » ? On ne « dort pas soi-même » au sens physique ! Et pourquoi dit-on « Me voy » quand on quitte une pièce ?',
    'Bienvenue dans l’univers passionnant des verbes pronominaux (« los verbos pronominales ») ! Ils utilisent exactement les mêmes petits pronoms (me, te, se, nos, os, se), mais ici le pronom ne décrit pas une action physique sur soi : il apporte une nuance précise (le début d’un état, le départ, une implication émotionnelle) ou change complètement le sens du verbe.',
    'En espagnol, ajouter ou enlever « se » permet souvent d’exprimer en un mot ce qui demande un tout autre verbe en français : dormir / s’endormir, aller / partir, prendre rendez-vous / rester…',
  ],
  definicionEs:
    'Los verbos pronominales son aquellos que se conjugan necesariamente con un pronombre átono (me, te, se, nos, os, se) sin valor reflexivo literal, ya sea de forma obligatoria o para expresar un matiz aspectual o de significado.',
  definicionFr:
    'Les verbes pronominaux se conjuguent avec un pronom atone (me, te, se, nos, os, se) sans valeur réfléchie littérale, soit obligatoirement, soit pour marquer un changement d’aspect ou de sens.',
  explicacionFr: [
    'On peut ranger les verbes pronominaux en trois grandes catégories très faciles à comprendre :',
    '1. Les paires où « se » exprime le CHANGEMENT D’ÉTAT ou le POINT DE DÉPART :',
    '   • dormir (= être endormi : « Duermo ocho horas ») vs dormirse (= s’endormir, basculer dans le sommeil : « Me dormí en el sofá »).',
    '   • ir (= aller vers une destination : « Voy al cine ») vs irse (= partir, quitter l’endroit où l’on est : « ¡Adiós, me voy ya! »).',
    '2. Les paires où « se » CHANGE LE SENS du verbe :',
    '   • quedar (= convenir d’un rendez-vous, ou aller bien pour un vêtement) vs quedarse (= rester sur place : « Me quedo en Madrid »).',
    '   • llevar (= porter, emmener) vs llevarse (= emporter avec soi, ou s’entendre avec quelqu’un : « Me llevo bien con Ana »).',
    '   • parecer (= sembler) vs parecerse a (= ressembler physiquement/moralement à quelqu’un).',
    '   • poner (= poser, mettre) vs ponerse (= devenir brusquement — émotion : « Se puso rojo / nervioso »).',
    '3. Les verbes TOUJOURS pronominaux avec préposition (impossibles sans pronom !) : acordarse DE (se souvenir de), olvidarse DE (oublier), atreverse A (oser), quejarse DE (se plaindre de), arrepentirse DE (se repentir de), darse cuenta DE (se rendre compte de).',
  ],
  reglas: [
    '«Ir» exige un destino («Voy a casa»); «irse» destaca la salida o partida («Me voy de aquí», «Se fue temprano»).',
    '«Quedar» significa concertar una cita («Quedamos a las seis») o restar cantidad («Quedan dos entradas»); «quedarse» significa permanecer en un lugar («Nos quedamos en el hotel»).',
    '«Dormir» indica duración del sueño; «dormirse» indica el instante en que uno cae dormido.',
    'Muchos verbos pronominales rigen una preposición fija: acordarse DE, olvidarse DE, fijarse EN, preocuparse POR, atreverse A.',
    '¡Ojo! No confundas «recordar algo» (SIN pronombre y SIN «de»: «Recuerdo tu nombre») con «acordarse DE algo» (CON pronombre y CON «de»: «Me acuerdo DE tu nombre»).',
  ],
  tablas: [
    {
      titulo: 'Contraste clave : sans pronom vs avec pronom',
      conAudio: true,
      columnaAudio: 2,
      cabeceras: ['Sin pronombre', 'Significado FR', 'Pronominal', 'Significado FR', 'Ejemplo ES'],
      filas: [
        ['ir', 'aller (vers)', 'irse', 'partir / s’en aller', 'Es tarde, me voy a casa.'],
        ['dormir', 'dormir (durée)', 'dormirse', 's’endormir', 'Ayer me dormí enseguida.'],
        ['quedar', 'fixer un RDV / rester (objet)', 'quedarse', 'rester (quelque part)', 'Nos quedamos dos días más.'],
        ['llevar', 'porter / amener', 'llevarse', 'emporter / s’entendre', 'Me llevo bien con mis vecinos.'],
        ['encontrar', 'trouver', 'encontrarse', 'se sentir / se situer / se croiser', '¿Cómo te encuentras hoy?'],
        ['parecer', 'sembler', 'parecerse a', 'ressembler à', 'Te pareces mucho a tu madre.'],
      ],
    },
    {
      titulo: 'Verbes toujours pronominaux + leur préposition obligatoire',
      conAudio: true,
      columnaAudio: 2,
      cabeceras: ['Verbe pronominal', 'Préposition', 'Ejemplo ES', 'Traducción FR'],
      filas: [
        ['acordarse', 'de', 'No me acuerdo de su número.', 'Je ne me souviens pas de son numéro.'],
        ['atreverse', 'a', '¿Te atreves a hablar en público?', 'Oses-tu parler en public ?'],
        ['quejarse', 'de', 'Nunca se queja del calor.', 'Il/Elle ne se plaint jamais de la chaleur.'],
        ['fijarse', 'en', 'Fíjate en la tercera frase.', 'Fais attention à / Regarde la 3e phrase.'],
        ['darse cuenta', 'de', 'Me di cuenta de mi error.', 'Je me suis rendu compte de mon erreur.'],
      ],
    },
  ],
  seccionesDetalladas: [
    {
      titulo: 'Le piège « recordar » vs « acordarse de »',
      items: [
        {
          clave: 'Dos formas correctas, pero ¡no las mezcles!',
          afi: '[rekoɾˈðaɾ] / [akoɾˈðaɾse ðe]',
          ejemploAudio: 'Recuerdo aquel verano / Me acuerdo de aquel verano.',
          explicacion: 'En français on dit « je me souviens DE » et « je me rappelle quelque chose ». C’est identique en espagnol : « acordarse DE » (pronominal + de) et « recordar » (sans pronom ni préposition).',
          ejemplos: [
            { es: 'Recuerdo perfectamente nuestra primera clase.', fr: 'Je me rappelle parfaitement notre premier cours.' },
            { es: 'Me acuerdo perfectamente de nuestra primera clase.', fr: 'Je me souviens parfaitement de notre premier cours.' },
          ],
        },
      ],
    },
  ],
  comparacion: {
    titulo: '« Quedar » vs « Quedarse » : deux faux-amis pour les francophones !',
    texto: 'Comme « quedar » traduit souvent « rester » pour les choses (« Queda un minuto » = il reste une minute), beaucoup de francophones disent à tort *« Quedo en París » pour « Je reste à Paris ». Pour une personne qui décide de rester quelque part, c’est obligatoirement « quedarse » !',
    puntos: [
      'Quedar con alguien = donner rendez-vous / se retrouver (« Quedamos a las cinco en el café »).',
      'Quedar (cantidad / ropa) = rester en stock ou aller bien (« Solo quedan dos cafés », « Esta camisa te queda genial »).',
      'Quedarse = rester sur place volontairement ou séjourner (« Este verano me quedo en Valencia »).',
    ],
  },
  ejemplos: [
    { es: 'Nos quedamos dos noches más en este pueblo tan tranquilo.', fr: 'Nous restons deux nuits de plus dans ce village si calme.' },
    { es: 'Quedamos mañana a las seis frente al museo, ¿vale?', fr: 'On se retrouve demain à six heures devant le musée, d’accord ?' },
    { es: '¡Qué sueño tengo! Creo que voy a dormirme pronto.', fr: 'Comme j’ai sommeil ! Je crois que je vais m’endormir tôt.' },
    { es: 'Me llevo el paraguas por si llueve esta tarde.', fr: 'J’emporte le parapluie au cas où il pleuvrait cet après-midi.' },
    { es: 'Mis primos y yo nos llevamos estupendamente.', fr: 'Mes cousins et moi nous entendons formidablement bien.' },
    { es: 'No me di cuenta de que había dejado la ventana abierta.', fr: 'Je ne me suis pas rendu compte que j’avais laissé la fenêtre ouverte.' },
  ],
  errores: [
    {
      mal: 'Me acuerdo tu nombre.',
      bien: 'Me acuerdo de tu nombre. (o: Recuerdo tu nombre.)',
      porque: 'El verbo pronominal «acordarse» exige siempre la preposición «de»; «recordar» no lleva pronombre ni «de».',
    },
    {
      mal: 'Quedo en el hotel toda la mañana porque llueve.',
      bien: 'Me quedo en el hotel toda la mañana porque llueve.',
      porque: 'Para indicar permanencia de una persona en un lugar se usa siempre el pronominal «quedarse».',
    },
    {
      mal: 'Siempre duermo a las diez (para decir «je m’endors»).',
      bien: 'Siempre me duermo a las diez.',
      porque: '«Dormir» es estar dormido (acción continua), mientras que «dormirse» expresa el momento de conciliar el sueño.',
    },
  ],
  ejerciciosFaciles: [
    {
      pregunta: '¿Qué verbo significa «s’endormir»?',
      opciones: ['dormirse', 'dormir', 'acostar'],
      correcta: 0,
      explicacion: '«Dormirse» expresa el paso del estado despierto al sueño (s’endormir).',
    },
    {
      pregunta: 'Completa: «Ya es muy tarde; lo siento, pero ___ (irse, yo).»',
      opciones: ['me voy', 'voy', 'me va'],
      correcta: 0,
      explicacion: 'Para expresar que uno abandona un lugar («je m’en vais») se emplea «irse».',
    },
    {
      pregunta: 'Elige la opción correcta para «Je reste chez moi ce soir»:',
      opciones: ['Esta noche me quedo en casa.', 'Esta noche quedo en casa.', 'Esta noche me voy en casa.'],
      correcta: 0,
      explicacion: 'Permanecer en un lugar requiere el verbo pronominal «quedarse».',
    },
    {
      pregunta: 'Completa: «No me acuerdo ___ cómo se llama esta calle.»',
      opciones: ['de', 'a', 'con'],
      correcta: 0,
      explicacion: 'La estructura fija es «acordarse de algo».',
    },
  ],
  ejerciciosIntermedios: [
    {
      pregunta: '¿Cuál es la diferencia entre «Quedamos en la plaza» y «Nos quedamos en la plaza»?',
      opciones: [
        'El primero significa fijar una cita; el segundo, permanecer en la plaza.',
        'Significan exactamente lo mismo.',
        'El primero está en pasado y el segundo en futuro.',
      ],
      correcta: 0,
      explicacion: '«Quedar (con alguien)» = fijar cita; «quedarse» = permanecer en el sitio.',
    },
    {
      pregunta: 'Elige la pareja correcta sin mezcla de construcciones:',
      opciones: ['Me acuerdo de ti / Te recuerdo', 'Me recuerdo de ti / Acuerdo tu cara', 'Me acuerdo ti / Te recuerdo de ti'],
      correcta: 0,
      explicacion: '«Acordarse de» (pronominal + de) frente a «recordar» (transitivo directo).',
    },
    {
      pregunta: 'Completa: «¿Te atreves ___ probar el plato más picante?»',
      opciones: ['a', 'de', 'en'],
      correcta: 0,
      explicacion: '«Atreverse» rige siempre la preposición «a» delante de infinitivo.',
    },
    {
      pregunta: '¿Qué significa «Me llevo muy bien con mis compañeros»?',
      opciones: ['Je m’entends très bien avec mes collègues.', 'J’emmène mes collègues en voiture.', 'Je me lève tôt avec mes collègues.'],
      correcta: 0,
      explicacion: '«Llevarse bien/mal con alguien» significa tener buena o mala relación.',
    },
  ],
  ejerciciosAvanzados: [
    {
      pregunta: 'Completa: «Cuando recibió la noticia, Laura ___ muy pálida.»',
      opciones: ['se puso', 'puso', 'quedó en'],
      correcta: 0,
      explicacion: '«Ponerse + adjetivo» expresa un cambio brusco o temporal de estado físico o anímico.',
    },
    {
      pregunta: 'Señala la frase que contiene un error preposicional con un verbo pronominal:',
      opciones: [
        'No me di cuenta que habías llegado.',
        'Siempre se fija en todos los detalles.',
        'Se quejaron del ruido durante la noche.',
      ],
      correcta: 0,
      explicacion: 'Falta «de»: «No me di cuenta DE que habías llegado» (prohibido omitir «de» = queísmo).',
    },
    {
      pregunta: '¿Cómo traduces «Cette veste te va très bien et il n’en reste qu’une»?',
      opciones: [
        'Esta chaqueta te queda muy bien y solo queda una.',
        'Esta chaqueta se queda muy bien y solo se queda una.',
        'Esta chaqueta te lleva muy bien y solo queda una.',
      ],
      correcta: 0,
      explicacion: 'Sentar bien la ropa y quedar existencia de algo usan «quedar» (no pronominal).',
    },
  ],
  ejercicios: [
    {
      pregunta: '¿Qué verbo significa «s’endormir»?',
      opciones: ['dormirse', 'dormir', 'acostar'],
      correcta: 0,
      explicacion: '«Dormirse» expresa el paso del estado despierto al sueño (s’endormir).',
    },
    {
      pregunta: 'Completa: «¿Te acuerdas ___ aquella canción?»',
      opciones: ['de', 'a', 'en'],
      correcta: 0,
      explicacion: '«Acordarse» siempre exige la preposición «de».',
    },
  ],
  testFinal: [
    {
      pregunta: '1. Completa: «Este domingo ___ en casa porque queremos descansar.»',
      opciones: ['nos quedamos', 'quedamos', 'nos vamos'],
      correcta: 0,
      explicacion: 'Permanecer en un sitio = «quedarse».',
    },
    {
      pregunta: '2. Elige la forma correcta de «atreverse» con «nosotros»:',
      opciones: ['nos atrevemos a', 'nos atrevemos de', 'atrevemos a'],
      correcta: 0,
      explicacion: '«Atreverse» es obligatoriamente pronominal y lleva la preposición «a».',
    },
    {
      pregunta: '3. ¿Cuál es la diferencia entre «voy al parque» y «me voy del parque»?',
      opciones: [
        '«Ir» marca dirección hacia un lugar; «irse» marca la salida o marcha de un lugar.',
        '«Irse» solo se usa en plural.',
        'No hay ninguna diferencia de significado.',
      ],
      correcta: 0,
      explicacion: '«Ir» enfatiza el destino y «irse» el acto de marcharse.',
    },
  ],
  actividadOral: {
    instruccion: 'Écoutez ces phrases contrastées et répétez-les en notant bien le changement de sens avec ou sans pronom.',
    palabras: [
      { es: 'voy / me voy', fr: 'je vais (vers) / je m’en vais' },
      { es: 'quedo / me quedo', fr: 'je fixe RDV / je reste' },
      { es: 'duermo / me duermo', fr: 'je dors / je m’endors' },
      { es: 'me acuerdo de', fr: 'je me souviens de' },
      { es: 'me doy cuenta de', fr: 'je me rends compte de' },
    ],
    frases: [
      'Quedamos a las cinco, pero yo me quedo hasta las siete.',
      'Siempre me duermo en cuanto abro un libro por la noche.',
      'No me acuerdo de su apellido, pero me acuerdo de su cara.',
    ],
  },
  resumen:
    'Los verbos pronominales no son reflexivos literales: añaden matices de cambio o inicio (dormir/dormirse, ir/irse, quedar/quedarse) o exigen siempre pronombre y preposición (acordarse de, atreverse a, fijarse en, darse cuenta de).',
  disponible: true,
}
