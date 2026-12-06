export const PRON_03_DEMOSTRATIVOS = {
  id: 'pron-03-demostrativos',
  categoria: 'pronombres',
  titulo: 'Los pronombres demostrativos',
  nivel: 'A1–A2',
  duracion: '25 min',
  descripcion: 'Este/ese/aquel (3 grados de distancia espacial y temporal) y las formas neutras invariables esto, eso, aquello.',
  objetivos: [
    'Maîtriser les trois degrés de distance en espagnol (este = proche de moi · ese = proche de toi / distance moyenne · aquel = loin des deux).',
    'Accorder correctement les démonstratifs masculins et féminins au singulier et au pluriel (¡ojo a « estos/esos », nunca *estos libros → este/estos, nunca *estes!).',
    'Savoir quand employer les trois formes neutres invariables « esto, eso, aquello » (idées, phrases, objets non nommés).',
    'Connaître la règle orthographique actuelle de la RAE : plus besoin d’accent écrit sur éste/ése/aquél.',
  ],
  introduccion: [
    'En français, quand vous montrez un objet ou un gâteau dans une vitrine, vous n’avez que deux options : « celui-ci » (proche) ou « celui-là » (plus loin).',
    'L’espagnol est encore plus précis : il découpe l’espace (et le temps !) en TROIS zones comme un radar !',
    '• Zone 1 (ESTE / ESTA) : tout près de moi, dans ma main ou dans le présent immédiat (« este libro que tengo »).',
    '• Zone 2 (ESE / ESA) : près de toi (mon interlocuteur) ou à distance moyenne (« ese bolso que llevas »).',
    '• Zone 3 (AQUEL / AQUELLA) : loin de nous deux, tout au fond du magasin, ou dans un passé lointain (« aquella época »).',
  ],
  definicionEs:
    'Los demostrativos señalan a seres u objetos situándolos en tres grados de distancia espacial o temporal respecto al hablante y al oyente.',
  definicionFr:
    'Les démonstratifs désignent des êtres ou des objets en les situant selon trois degrés de distance spatiale ou temporelle par rapport au locuteur et à son interlocuteur.',
  explicacionFr: [
    'Voici tout ce qu’il faut savoir pour ne jamais vous tromper :',
    '1. Les formes variables (comme déterminant avant un nom : « este libro », OU comme pronom à la place du nom : « prefiero este ») :',
    '   • Proche de moi (aquí) : este / esta / estos / estas. ATTENTION au piège classique : le masculin singulier finit en -E (este), mais le masculin pluriel finit en -OS (estos), JAMAIS *estes !',
    '   • Près de toi / moyen (ahí) : ese / esa / esos / esas.',
    '   • Loin de nous deux (allí / allá) : aquel / aquella / aquellos / aquellas.',
    '2. Les formes NEUTRES (ESTO, ESO, AQUELLO) : ce sont UNIQUEMENT des pronoms (jamais devant un nom !). Elles n’ont NI pluriel NI féminin et servent dans deux situations :',
    '   • Pour montrer un objet inconnu dont on ne connaît pas encore le nom ou le genre : « ¿Qué es esto? » (= Qu’est-ce que c’est que ça ?).',
    '   • Pour résumer une phrase, une idée ou une situation : « Eso es verdad », « Esto no me gusta nada ».',
    '3. Bonne nouvelle orthographique : depuis 2010, la Real Academia Española (RAE) recommande de NE PLUS mettre d’accent écrit sur les pronoms (on écrit « prefiero este », et non *« éste »).',
  ],
  reglas: [
    'Tres grados de distancia: este (aquí, cerca de mí), ese (ahí, cerca de ti), aquel (allí, lejos de ambos).',
    '¡Atención al masculino singular vs plural! Singular en -e (este, ese) + aquel → Plural SIEMPRE en -os (estos, esos, aquellos). Nunca *estes ni *eses.',
    'Las formas neutras «esto, eso, aquello» son SIEMPRE pronombres invariables (no llevan nunca tilde y nunca van delante de un sustantivo: *esto libro es imposible).',
    'Según la ortografía actual de la RAE (2010), los pronombres demostrativos no llevan tilde.',
    'En el tiempo: «esta semana» (presente), «ese día que me dijiste» (pasado o futuro medio), «aquellos años de mi infancia» (pasado lejano).',
  ],
  tablas: [
    {
      titulo: 'Les trois distances : formes variables et formes neutres',
      conAudio: true,
      columnaAudio: 1,
      cabeceras: ['Distancia (adverbio)', 'Masculino (sg / pl)', 'Femenino (sg / pl)', 'Neutro (solo pronombre)'],
      filas: [
        ['Cerca de mí (aquí)', 'este / estos', 'esta / estas', 'esto'],
        ['Cerca de ti / media (ahí)', 'ese / esos', 'esa / esas', 'eso'],
        ['Lejos de ambos (allí / allá)', 'aquel / aquellos', 'aquella / aquellas', 'aquello'],
      ],
    },
  ],
  seccionesDetalladas: [
    {
      titulo: 'Comment choisir entre « este », « esto » et « aquel » dans un vrai dialogue ?',
      items: [
        {
          clave: '¿Qué es ESTO? → C’est un objet inconnu / une idée',
          afi: '[ˈesto]',
          ejemploAudio: '¿Qué es esto que hay encima de la mesa? — Eso es un abanico.',
          explicacion: 'Tant que l’objet n’est pas nommé, on emploie le neutre (« ¿Qué es esto? » / « Eso es increíble »). Dès que le nom apparaît ou qu’on le connaît (« esta mesa », « esa guitarra »), on accorde en masculin ou féminin !',
          ejemplos: [
            { es: 'Todo aquello que vivimos en Andalucía fue inolvidable.', fr: 'Tout ce que nous avons vécu en Andalousie a été inoubliable.' },
          ],
        },
        {
          clave: '«Este» y «aquel» para distinguir dos elementos en una frase',
          afi: '[ˈeste] / [aˈkel]',
          ejemploAudio: 'Vinieron Pablo y Lucía; esta estudia arte y aquel medicina.',
          explicacion: 'En français « celui-ci / celui-là » : « este/esta » reprend la dernière personne citée (la plus proche dans la phrase) et « aquel/aquella » la première.',
          ejemplos: [
            { es: 'Prefiero estas zapatillas rojas a aquellas azules del escaparate.', fr: 'Je préfère ces baskets rouges-ci à celles bleues là-bas dans la vitrine.' },
          ],
        },
      ],
    },
  ],
  comparacion: {
    titulo: 'Le piège absolu des pluriels masculins : « estos » y « esos », pas *« estes » !',
    texto: 'Parce que le masculin singulier est « este » et le féminin « esta / estas », on est tenté de dire *« estes » pour le masculin pluriel. Erreur ! Le masculin pluriel retrouve le -os normal des adjectifs :',
    puntos: [
      'Masculino singular : este, ese, aquel.',
      'Masculino plural : estos, esos, aquellos (« estos libros », « esos días », « aquellos museos »).',
    ],
  },
  ejemplos: [
    { es: '¿Cuánto cuesta esta camisa? — Y aquella de ahí arriba, ¿qué talla es?', fr: 'Combien coûte cette chemise ? — Et celle là-haut, quelle taille est-ce ?' },
    { es: 'Eso que acabas de decir me parece una idea brillante.', fr: 'Ce que tu viens de dire me semble une idée brillante.' },
    { es: 'Estos zapatos son comodísimos, pero aquellos negros son más elegantes.', fr: 'Ces chaussures-ci sont très confortables, mais celles noires là-bas sont plus élégantes.' },
    { es: '¿Qué es esto? Nunca había visto una fruta así.', fr: 'Qu’est-ce que c’est que ça ? Je n’avais jamais vu un fruit pareil.' },
    { es: '¡Qué bonitos recuerdos tengo de aquellos veranos en Valencia!', fr: 'Quels beaux souvenirs j’ai de ces étés lointains à Valence !' },
    { es: 'Pásame ese cuaderno que tienes al lado de tu ordenador, por favor.', fr: 'Passe-moi ce cahier que tu as à côté de ton ordinateur, s’il te plaît.' },
  ],
  errores: [
    {
      mal: '¿Qué es este? / Esto libro es muy bueno.',
      bien: '¿Qué es esto? / Este libro es muy bueno.',
      porque: '«Esto» es neutro e invariable para cosas sin identificar o ideas, y nunca puede acompañar a un sustantivo; delante de «libro» (masc. sg.) se usa «este».',
    },
    {
      mal: 'Estes zapatos y eses pantalones son nuevos.',
      bien: 'Estos zapatos y esos pantalones son nuevos.',
      porque: 'El plural masculino de «este» y «ese» es «estos» y «esos» (con -o-), jamás *«estes» ni *«eses».',
    },
    {
      mal: 'Por eso cosas no fuimos ayer.',
      bien: 'Por esas cosas no fuimos ayer.',
      porque: '«Eso» es neutro sin plural; delante de «cosas» (fem. pl.) hace falta «esas».',
    },
  ],
  ejerciciosFaciles: [
    {
      pregunta: '¿Qué pronombre neutro usas para preguntar por algo que tienes en la mano sin saber su nombre?',
      opciones: ['esto', 'este', 'esta'],
      correcta: 0,
      explicacion: 'Las formas neutras (esto, eso, aquello) se refieren a cosas no identificadas o ideas.',
    },
    {
      pregunta: '¿Cuál es el plural masculino de «este»?',
      opciones: ['estos', 'estes', 'estas'],
      correcta: 0,
      explicacion: 'El plural masculino termina en -os: estos (estos libros).',
    },
    {
      pregunta: 'Completa: «Mira allá lejos en la colina: ¿qué es ___ edificio blanco?»',
      opciones: ['aquel', 'este', 'esto'],
      correcta: 0,
      explicacion: 'Algo lejos tanto del hablante como del oyente exige «aquel».',
    },
    {
      pregunta: 'Elige la opción correcta: «___ que me contaste ayer me sorprendió mucho.»',
      opciones: ['Eso', 'Ese', 'Esa'],
      correcta: 0,
      explicacion: 'Para referirse a una frase o idea mencionada se utiliza el neutro «eso».',
    },
  ],
  ejerciciosIntermedios: [
    {
      pregunta: 'Completa el diálogo en una tienda: «Señorita, ¿cuánto cuestan ___ sandalias que usted tiene ahí?»',
      opciones: ['esas', 'estas', 'aquellas'],
      correcta: 0,
      explicacion: 'Cuando el objeto está cerca del oyente («ahí»), corresponde el grado intermedio «ese / esa / esos / esas».',
    },
    {
      pregunta: 'Elige la frase SIN ningún error:',
      opciones: [
        'Estos cuadros son modernos, pero aquellos de la otra sala son antiguos.',
        'Estes cuadros son modernos, pero aquelles de la otra sala son antiguos.',
        'Esto cuadro es moderno, pero aquello de la otra sala es antiguo.',
      ],
      correcta: 0,
      explicacion: '«Estos» y «aquellos» concuerdan en masculino plural con «cuadros».',
    },
    {
      pregunta: 'Completa pensando en un pasado lejano: «En ___ años no existía internet.»',
      opciones: ['aquellos', 'estos', 'aquelles'],
      correcta: 0,
      explicacion: 'Para un pasado remoto en el tiempo se utiliza «aquel / aquellos».',
    },
    {
      pregunta: '¿Por qué es incorrecta la frase «*Esto problema es difícil»?',
      opciones: [
        'Porque «esto» es neutro y nunca puede ir delante de un sustantivo; debe decirse «este problema»',
        'Porque «problema» es femenino',
        'Porque «esto» solo se usa en plural',
      ],
      correcta: 0,
      explicacion: 'Las formas neutras esto, eso, aquello funcionan exclusivamente como pronombres solos.',
    },
  ],
  ejerciciosAvanzados: [
    {
      pregunta: 'En la ortografía actual de la RAE, ¿cómo se escribe correctamente «Prefiero esta silla, no aquella»?',
      opciones: [
        'Sin tilde en ninguno de los dos demostrativos',
        'Con tilde en ambos por ser pronombres',
        'Con tilde solo en «aquélla»',
      ],
      correcta: 0,
      explicacion: 'Desde la Ortografía de 2010, los pronombres demostrativos no llevan tilde diacrítica.',
    },
    {
      pregunta: 'Elige la opción más idiomática: «Tengo dos diccionarios, uno de francés y otro de español: ___ es muy antiguo y ___ lo compré ayer.»',
      opciones: ['aquel / este', 'aquello / esto', 'ese / estos'],
      correcta: 0,
      explicacion: '«Aquel» (el primero mencionado, más lejano en la frase) y «este» (el último, más cercano) en masculino singular para «diccionario».',
    },
    {
      pregunta: '¿Cuál es el plural del pronombre neutro «aquello»?',
      opciones: ['No tiene plural (los neutros son invariables)', 'aquellos', 'aquellas'],
      correcta: 0,
      explicacion: 'Esto, eso y aquello son invariables; «aquellos» es el plural del masculino «aquel».',
    },
  ],
  ejercicios: [
    {
      pregunta: '¿Qué pronombre neutro usas para preguntar por algo que tienes en la mano sin saber su nombre?',
      opciones: ['esto', 'este', 'esta'],
      correcta: 0,
      explicacion: 'Las formas neutras (esto, eso, aquello) se refieren a cosas no identificadas o ideas.',
    },
    {
      pregunta: '¿Cuál es el plural masculino de «ese»?',
      opciones: ['esos', 'eses', 'esas'],
      correcta: 0,
      explicacion: 'El plural masculino de ese es «esos».',
    },
  ],
  testFinal: [
    {
      pregunta: '1. Completa: «¿De quién es ___ maleta que está allí al fondo de la estación?»',
      opciones: ['aquella', 'esta', 'aquello'],
      correcta: 0,
      explicacion: '«Maleta» es femenino singular y «allí al fondo» marca lejanía = «aquella».',
    },
    {
      pregunta: '2. Completa: «Por ___ motivo (que acabamos de comentar) decidimos cambiar de fecha.»',
      opciones: ['ese', 'eso', 'eses'],
      correcta: 0,
      explicacion: 'Delante del sustantivo masculino «motivo» va «ese» (y nunca el neutro «eso»).',
    },
    {
      pregunta: '3. ¿Qué dos grupos de demostrativos existen en español?',
      opciones: [
        'Variables en 3 distancias (este/ese/aquel) + 3 neutros invariables (esto/eso/aquello)',
        'Únicamente dos distancias como en francés',
        'Variables con tilde obligatoria en plural',
      ],
      correcta: 0,
      explicacion: 'El español distingue tres grados de distancia y posee tres pronombres neutros invariables.',
    },
  ],
  actividadOral: {
    instruccion: 'Écoutez et répétez en imaginant la distance de chaque objet : dans ma main (este), près de toi (ese), loin au fond (aquel).',
    palabras: [
      { es: 'este libro / estos libros', fr: 'ce livre-ci / ces livres-ci' },
      { es: 'esa mesa / esas mesas', fr: 'cette table (près de toi) / ces tables' },
      { es: 'aquel edificio / aquellos árboles', fr: 'ce bâtiment là-bas / ces arbres là-bas' },
      { es: '¿qué es esto? / eso es verdad', fr: 'qu’est-ce que c’est ? / c’est vrai' },
    ],
    frases: [
      '¿Qué es esto que tienes aquí encima de la silla?',
      'Prefiero estas gafas modernas a aquellas de la derecha.',
      'En aquella época vivíamos sin teléfonos móviles.',
    ],
  },
  resumen:
    'Tres distancias: este/esta/estos/estas (cerca de mí), ese/esa/esos/esas (cerca de ti), aquel/aquella/aquellos/aquellas (lejos de ambos). Los neutros esto, eso, aquello son invariables, sin tilde y nunca preceden a un sustantivo.',
  disponible: true,
}
