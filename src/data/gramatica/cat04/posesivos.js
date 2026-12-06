export const PRON_04_POSESIVOS = {
  id: 'pron-04-posesivos',
  categoria: 'pronombres',
  titulo: 'Los pronombres posesivos',
  nivel: 'A2',
  duracion: '25 min',
  descripcion: 'El mío, la tuya, los suyos, el nuestro: diferencia entre determinantes posesivos (mi, tu, su) y pronombres tónicos (mío, tuyo, suyo).',
  objetivos: [
    'Distinguer les déterminants possessifs placés AVANT le nom (mi, tu, su, nuestro) des pronoms possessifs (el mío, la tuya, lo suyo).',
    'Accorder toujours le pronom possessif avec l’OBJET POSSÉDÉ (jamais avec le possesseur !) : « las gafas de Juan → las suyas ».',
    'Savoir quand mettre l’article défini (« El mío es azul ») et quand l’omettre après « ser » pour exprimer la propriété (« Es mío »).',
    'Éviter l’ambiguïté de « suyo/suya » grâce à « de él, de ella, de usted, de ustedes ».',
  ],
  introduccion: [
    'En français, nous distinguons parfaitement « MON passeport » (avant le nom) de « LE MIEN » (qui remplace le nom pour éviter de le répéter).',
    'L’espagnol fait exactement la même séparation entre deux séries : les formes courtes atones avant le nom (« mi, tu, su, nuestro, vuestro ») et les formes longues toniques (« mío, tuyo, suyo, nuestro, vuestro ») qui servent de pronoms !',
    'Attention à une grande différence avec le français pour la 3e personne : « suyo / suya / suyos / suyas » veut dire à la fois « le sien, la sienne, le leur, la leur, le vôtre (de usted/ustedes) » ! Voyons comment être toujours 100 % clair.',
  ],
  definicionEs:
    'Los pronombres posesivos sustituyen a un sustantivo ya conocido indicando relación de posesión o pertenencia, y concuerdan siempre en género y número con la cosa poseída.',
  definicionFr:
    'Les pronoms possessifs remplacent un nom connu en indiquant à qui appartient l’objet et s’accordent toujours en genre et en nombre avec l’objet possédé.',
  explicacionFr: [
    'Comment maîtriser les pronoms possessifs en 4 règles simples :',
    '1. Les formes : el mío / la mía / los míos / las mías · el tuyo / la tuya / los tuyos / las tuyas · el suyo / la suya... · el nuestro / la nuestra... · el vuestro / la vuestra... · el suyo / la suya... (3e pluriel identique à 3e singulier !).',
    '2. Règle d’accord absolue : le pronom prend le genre et le nombre de l’OBJET possédé, jamais de la personne qui possède ! Ainsi, « las llaves de Pedro » (les clés, fém. plur.) deviennent « las suyas » ; « el coche de María » (masc. sing.) devient « el suyo ».',
    '3. Avec ou sans article (el/la/los/las) ?',
    '   • Quand il remplace le nom dans la phrase, l’article est obligatoire : « Tu maleta es roja y LA MÍA es negra ».',
    '   • Après le verbe SER pour indiquer le propriétaire (appartenance simple), on OMET généralement l’article : « ¿De quién es este bolígrafo? — Es MÍO » (= Il est à moi). On ne met l’article que pour identifier un objet parmi d’autres : « ¿Cuál es tu bolso? — Este es el mío » (= C’est le mien).',
    '4. Forme neutre « lo mío / lo tuyo / lo suyo » : très idiomatique ! « Lo mío no son los números » (= Les chiffres, ce n’est pas mon truc / mon point fort).',
  ],
  reglas: [
    'Delante del sustantivo van siempre los determinantes cortos (mi, tu, su, nuestro, vuestro); nunca *«la mía casa».',
    'Cuando sustituyen al sustantivo llevan artículo definido: el mío, la tuya, los nuestros, las suyas.',
    'Tras el verbo «ser» para indicar mera pertenencia («Il est à moi / à toi») se omite el artículo: «Estas llaves son mías», «El error fue tuyo».',
    'Concuerdan SIEMPRE con el objeto poseído (género y número), nunca con el sexo del poseedor.',
    'Para evitar la ambigüedad de «el suyo / la suya» (que sirve para él, ella, usted, ellos, ellas y ustedes), puedes usar «el de él / la de ella / el de usted».',
  ],
  tablas: [
    {
      titulo: 'Déterminant (avant le nom) vs Pronom possessif (remplace le nom)',
      conAudio: true,
      columnaAudio: 2,
      cabeceras: ['Poseedor', 'Determinante (delante)', 'Pronombre (sg. m/f)', 'Pronombre (pl. m/f)', 'Traducción FR'],
      filas: [
        ['yo', 'mi / mis', '(el) mío / (la) mía', '(los) míos / (las) mías', 'le mien / la mienne / les miens'],
        ['tú', 'tu / tus', '(el) tuyo / (la) tuya', '(los) tuyos / (las) tuyas', 'le tien / la tienne / les tiens'],
        ['él / ella / usted', 'su / sus', '(el) suyo / (la) suya', '(los) suyos / (las) suyas', 'le sien / le vôtre (formel)'],
        ['nosotros / -as', 'nuestro/-a/-os/-as', '(el) nuestro / (la) nuestra', '(los) nuestros / (las) nuestras', 'le nôtre / la nôtre / les nôtres'],
        ['vosotros / -as', 'vuestro/-a/-os/-as', '(el) vuestro / (la) vuestra', '(los) vuestros / (las) vuestras', 'le vôtre / la vôtre (Espagne)'],
        ['ellos / ellas / ustedes', 'su / sus', '(el) suyo / (la) suya', '(los) suyos / (las) suyas', 'le leur / la leur / le vôtre (pl.)'],
      ],
    },
  ],
  seccionesDetalladas: [
    {
      titulo: 'Emplois postposés et expressions très espagnoles',
      items: [
        {
          clave: '«Un amigo mío» (= un de mes amis)',
          afi: '[un aˈmiɣo ˈmio]',
          ejemploAudio: 'Hoy viene a cenar una amiga mía de Sevilla.',
          explicacion: 'En espagnol, on ne peut pas mettre à la fois « un » et « mi » devant un nom (*un mi amigo est impossible). On place donc la forme longue APRÈS le nom : « un amigo mío », « una idea tuya », « unos vecinos nuestros ».',
          ejemplos: [
            { es: 'Conocí a un compañero tuyo de la universidad.', fr: 'J’ai fait la connaissance d’un de tes camarades d’université.' },
          ],
        },
        {
          clave: '«Lo mío / lo tuyo» (= mon point fort / ce qui me concerne)',
          afi: '[lo ˈmio]',
          ejemploAudio: 'Cocinar es lo suyo, pero cantar no es lo mío.',
          explicacion: 'L’article neutre « lo » + possessif masculin singulier crée une expression idiomatique très vivante équivalente à « mon truc / mon domaine / mon affaire ».',
          ejemplos: [
            { es: 'Lo tuyo es la fotografía: tienes mucho talento.', fr: 'Ton truc à toi, c’est la photo : tu as beaucoup de talent.' },
          ],
        },
      ],
    },
  ],
  comparacion: {
    titulo: 'Le piège « su / suyo » : quand préciser avec « de él / de ella / de usted » ?',
    texto: 'Comme « su / suyo » représente six personnes différentes (il, elle, vous poli sing., ils, elles, vous pl.), la phrase « Este móvil es suyo » peut prêter à confusion si deux personnes parlent ensemble. N’hésitez pas à remplacer ou préciser :',
    puntos: [
      '« Aquí está mi billete, pero ¿dónde está el de usted? » (au lieu de « el suyo », plus clair !).',
      '« La bicicleta de Elena es azul y la de Carlos (= la suya de Carlos) es verde. »',
    ],
  },
  ejemplos: [
    { es: 'Mi tren sale a las ocho y cuarto; ¿a qué hora sale el tuyo?', fr: 'Mon train part à huit heures et quart ; à quelle heure part le tien ?' },
    { es: '¿De quién son estas llaves? — No son mías, creo que son de Ana.', fr: 'À qui sont ces clés ? — Elles ne sont pas à moi, je crois qu’elles sont à Ana.' },
    { es: 'Nuestro apartamento es luminoso, aunque el vuestro tiene terraza.', fr: 'Notre appartement est lumineux, même si le vôtre a une terrasse.' },
    { es: 'Ayer cenamos con unos primos míos que viven en Bilbao.', fr: 'Hier nous avons dîné avec des cousins à moi qui vivent à Bilbao.' },
    { es: 'Señor, aquí tiene su paraguas; el mío está en la entrada.', fr: 'Monsieur, voici votre parapluie ; le mien est dans l’entrée.' },
    { es: 'Lo nuestro es viajar en verano hacia el norte.', fr: 'Notre truc à nous, c’est de voyager l’été vers le nord.' },
  ],
  errores: [
    {
      mal: 'La mía casa es más grande que la tuya.',
      bien: 'Mi casa es más grande que la tuya.',
      porque: 'Delante del sustantivo se usa el determinante corto («mi»), y en el segundo miembro donde se omite «casa» va el pronombre («la tuya»).',
    },
    {
      mal: 'Un mi amigo viene hoy de París.',
      bien: 'Un amigo mío viene hoy de París.',
      porque: 'En español «un» y «mi» nunca pueden ir juntos delante del nombre; la forma tónica «mío» se coloca detrás.',
    },
    {
      mal: '¿Estas gafas son de Carlos? — Sí, son los suyos.',
      bien: '¿Estas gafas son de Carlos? — Sí, son suyas.',
      porque: '«Gafas» es femenino plural («suyas» sin artículo tras «ser»), y no concuerda con el género de Carlos.',
    },
  ],
  ejerciciosFaciles: [
    {
      pregunta: 'Completa: «¿De quién son estas gafas? — Son ___.» (de nosotros)',
      opciones: ['nuestras', 'nuestros', 'nuestra'],
      correcta: 0,
      explicacion: '«Gafas» es femenino plural, así que el posesivo concuerda como «nuestras».',
    },
    {
      pregunta: 'Completa: «Tu coche es blanco, pero ___ (le mien) es azul.»',
      opciones: ['el mío', 'mío', 'la mía'],
      correcta: 0,
      explicacion: '«Coche» es masculino singular y sustituimos el nombre: «el mío».',
    },
    {
      pregunta: '¿Cómo se dice «un de mes amis» en español?',
      opciones: ['un amigo mío', 'un mi amigo', 'un mío amigo'],
      correcta: 0,
      explicacion: 'Tras artículo indefinido («un/una/unos») el posesivo tónico va detrás del sustantivo.',
    },
    {
      pregunta: 'Completa tras «ser»: «Este diccionario no es mío, es ___ (à toi).»',
      opciones: ['tuyo', 'tu', 'el tuyo'],
      correcta: 0,
      explicacion: 'Para indicar mera propiedad tras «ser» se usa la forma sin artículo («tuyo»).',
    },
  ],
  ejerciciosIntermedios: [
    {
      pregunta: 'Completa teniendo en cuenta el género del objeto: «Elena olvidó su pasaporte, y Javier no encuentra ___ (son passeport à lui).»',
      opciones: ['el suyo', 'la suya', 'el tuyo'],
      correcta: 0,
      explicacion: '«Pasaporte» es masculino singular, así que el pronombre concuerda en masculino singular: «el suyo».',
    },
    {
      pregunta: 'Elige la frase SIN error:',
      opciones: ['Nuestras maletas ya salieron, pero las vuestras todavía no.', 'Las nuestras maletas ya salieron, pero vuestras todavía no.', 'Nuestras maletas ya salieron, pero los vuestros todavía no.'],
      correcta: 0,
      explicacion: 'Delante de «maletas» va «nuestras» sin artículo; en la segunda parte «las vuestras» sustituye a «vuestras maletas».',
    },
    {
      pregunta: '¿Qué significa «La informática no es lo mío»?',
      opciones: ['L’informatique, ce n’est pas mon truc / mon point fort.', 'L’ordinateur n’est pas à moi.', 'Mon ordinateur est en panne.'],
      correcta: 0,
      explicacion: 'La fórmula neutra «lo mío / lo tuyo» expresa una aptitud, gusto o especialidad personal.',
    },
    {
      pregunta: '¿Cuándo se suele preferir «el de usted» en vez de «el suyo»?',
      opciones: [
        'Cuando queremos evitar ambigüedad entre usted, él, ella y ellos',
        'Cuando hablamos en plural femenino únicamente',
        'Siempre que el poseedor sea «nosotros»',
      ],
      correcta: 0,
      explicacion: 'Como «suyo» corresponde a seis sujetos posibles, «el de usted / de ella» aporta claridad total.',
    },
  ],
  ejerciciosAvanzados: [
    {
      pregunta: 'Señala la diferencia correcta entre «Es mío» y «Es el mío»:',
      opciones: [
        '«Es mío» indica pertenencia general (Il est à moi); «Es el mío» identifica un objeto específico entre varios (C’est le mien).',
        '«Es el mío» es siempre incorrecto en español.',
        '«Es mío» solo se usa con objetos femeninos.',
      ],
      correcta: 0,
      explicacion: 'El artículo aparece cuando se identifica o selecciona un ejemplar concreto frente a otros.',
    },
    {
      pregunta: 'Elige la traducción correcta de «Deux de tes collègues m’ont téléphoné ce matin»:',
      opciones: [
        'Dos compañeros tuyos me llamaron esta mañana.',
        'Dos tus compañeros me llamaron esta mañana.',
        'Unos tuyos compañeros me llamaron esta mañana.',
      ],
      correcta: 0,
      explicacion: 'Con numerales e indefinidos delante del sustantivo («dos», «algunos», «muchos»), el posesivo tónico va detrás.',
    },
  ],
  ejercicios: [
    {
      pregunta: 'Completa: «¿De quién son estas gafas? — Son ___.» (de nosotros)',
      opciones: ['nuestras', 'nuestros', 'nuestra'],
      correcta: 0,
      explicacion: '«Gafas» es femenino plural, así que el posesivo concuerda como «nuestras».',
    },
    {
      pregunta: '¿Cómo se dice «un de mes livres»?',
      opciones: ['un libro mío', 'un mi libro', 'un mío libro'],
      correcta: 0,
      explicacion: 'Tras «un/una» el posesivo va después del nombre en su forma tónica.',
    },
  ],
  testFinal: [
    {
      pregunta: '1. Completa: «Mis apuntes están ordenados, pero ___ (les tiens) están en la mochila.»',
      opciones: ['los tuyos', 'tus', 'las tuyas'],
      correcta: 0,
      explicacion: '«Apuntes» es masculino plural → «los tuyos».',
    },
    {
      pregunta: '2. Completa: «Esta bufanda es ___ (à moi), ¿verdad?»',
      opciones: ['mía', 'mío', 'mi'],
      correcta: 0,
      explicacion: 'Concuerda en femenino singular con «bufanda» y prescinde del artículo tras «ser».',
    },
    {
      pregunta: '3. Corrige: «*Ayer vi a una mi amiga de México.»',
      opciones: ['Ayer vi a una amiga mía de México.', 'Ayer vi a la mía amiga de México.', 'Ayer vi a una amiga mi de México.'],
      correcta: 0,
      explicacion: 'Con «una» delante, el posesivo va detrás en forma larga («amiga mía»).',
    },
  ],
  actividadOral: {
    instruccion: 'Écoutez ces dialogues rapides sur la propriété et la comparaison pour automatiser les pronoms possessifs.',
    palabras: [
      { es: 'el mío / la mía', fr: 'le mien / la mienne' },
      { es: 'los tuyos / las tuyas', fr: 'les tiens / les tiennes' },
      { es: 'es nuestro / es nuestra', fr: 'c’est à nous' },
      { es: 'un amigo mío', fr: 'un de mes amis' },
      { es: 'lo mío', fr: 'mon point fort / mon truc' },
    ],
    frases: [
      'Mi habitación da al jardín, y la tuya da a la calle.',
      '¿Estos guantes son suyos o son de Carlos?',
      'Aprender idiomas es lo tuyo, ¡se te da genial!',
    ],
  },
  resumen:
    'Delante del nombre usa mi, tu, su, nuestro, vuestro. Cuando sustituyas al nombre, usa el artículo + mío, tuyo, suyo, nuestro, vuestro concordando siempre con el objeto poseído («las tuyas»). Tras «ser» de pertenencia omite el artículo («Es mío»).',
  disponible: true,
}
