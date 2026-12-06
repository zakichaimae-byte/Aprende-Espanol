export const VERB_01_QUE_ES = {
  id: 'verb-01-que-es',
  categoria: 'verbos-conjugacion',
  titulo: '¿Qué es un verbo?',
  nivel: 'A1',
  duracion: '20 min',
  descripcion: 'Función del verbo en la frase: raíz, desinencia, persona, número, tiempo y modo.',
  objetivos: [
    'Comprendre le rôle central du verbe (le moteur de la phrase) en espagnol et en français.',
    'Distinguer clairement le radical (la raíz) de la terminaison (la desinencia).',
    'Identifier les 5 informations contenues dans une seule forme conjuguée espagnole.',
    'Savoir pourquoi l’espagnol permet très souvent d’omettre le pronom sujet.',
  ],
  introduccion: [
    'Imaginez une phrase comme un train : les noms sont les wagons, les adjectifs sont la peinture, et le verbe est la locomotive. Sans verbe conjugué, une phrase espagnole ne peut pas avancer ! C’est lui qui indique quelle action se déroule (manger, parler, voyager), qui agit, et à quel moment (passé, présent, futur).',
    'En français, à l’oral, beaucoup de terminaisons verbales se prononcent exactement de la même manière (« je parle, tu parles, il parle, ils parlent » s’entendent tous /paʁl/). Résultat : en français, il est obligatoire de dire « je, tu, il, ils » devant le verbe.',
    'En espagnol, c’est tout le contraire ! Chaque personne possède une terminaison sonore bien distincte : « hablo, hablas, habla, hablamos, habláis, hablan ». Comme la fin du verbe dit déjà à elle seule QUI fait l’action, les hispanophones suppriment le pronom sujet la plupart du temps : on dit simplement « Hablo español » au lieu de « Yo hablo español ».',
  ],
  definicionEs:
    'El verbo es la clase de palabra variable que expresa acciones, estados o procesos e informa sobre la persona, el número, el tiempo, el modo y el aspecto.',
  definicionFr:
    'Le verbe est la classe de mots variables qui exprime des actions, des états ou des processus et renseigne sur la personne, le nombre, le temps, le mode et l’aspect.',
  explicacionFr: [
    'Pour comprendre n’importe quel verbe espagnol, il suffit de le couper en deux morceaux comme un jeu de Lego : la racine (la raíz) + la terminaison (la desinencia).',
    '1. La raíz (le radical) : on l’obtient en retirant les deux dernières lettres de l’infinitif (-ar, -er ou -ir). Par exemple, dans « hablar » (parler), si on enlève « -ar », il reste « habl- ». Ce morceau porte le sens du mot.',
    '2. La desinencia (la terminaison) : c’est la pièce que l’on colle après le radical. Par exemple, si on ajoute « -amos » à « habl- », on obtient « hablamos », qui contient cinq informations à la fois : 1re personne (nous), pluriel, présent, indicatif, action habituelle/actuelle.',
    'Enfin, un verbe peut exister sous deux grands visages : les formes personnelles (conjuguées avec un sujet : « canto, cantaron ») et les formes non personnelles ou impersonnelles (l’infinitif « cantar », le gérondif « cantando » et le participe passé « cantado »).',
  ],
  reglas: [
    'Todo verbo se divide en raíz (significado léxico) + desinencia (información gramatical).',
    'Para hallar la raíz de un verbo regular, quita la terminación de infinitivo (-ar, -er o -ir): trabaj-ar → trabaj-.',
    'La desinencia indica siempre la persona (1.ª, 2.ª, 3.ª) y el número (singular o plural), por lo que el pronombre sujeto suele omitirse.',
    'El verbo es el núcleo obligatorio del predicado en las oraciones completas.',
    'Existen tres formas no personales que no llevan persona ni número: infinitivo (hablar), gerundio (hablando) y participio (hablado).',
  ],
  tablas: [
    {
      titulo: 'Anatomie d’un verbe : raíz + desinencia',
      conAudio: true,
      columnaAudio: 0,
      cabeceras: ['Verbe conjugué', 'Infinitif', 'Raíz (sens)', 'Desinencia', 'Informations données'],
      filas: [
        ['hablo', 'hablar', 'habl-', '-o', '1.ª sing. (yo) · presente · indicativo'],
        ['hablas', 'hablar', 'habl-', '-as', '2.ª sing. (tú) · presente · indicativo'],
        ['comemos', 'comer', 'com-', '-emos', '1.ª pl. (nosotros) · presente · indicativo'],
        ['vivieron', 'vivir', 'viv-', '-ieron', '3.ª pl. (ellos) · pretérito indefinido'],
        ['cantará', 'cantar', 'cant-', '-ará', '3.ª sing. (él/ella) · futuro simple'],
      ],
    },
    {
      titulo: 'Formes personnelles vs formes non personnelles',
      conAudio: true,
      columnaAudio: 1,
      cabeceras: ['Type', 'Exemple ES', 'Traducción FR', 'Rôle dans la phrase'],
      filas: [
        ['Forma personal', 'Estudiamos español.', 'Nous étudions l’espagnol.', 'Noyau conjugué avec personne et temps.'],
        ['Infinitivo', 'estudiar', 'étudier', 'Nom du verbe (après préposition ou autre verbe).'],
        ['Gerundio', 'estudiando', 'en étudiant', 'Action en cours de déroulement (avec estar).'],
        ['Participio', 'estudiado', 'étudié', 'Temps composés (he estudiado) ou adjectif.'],
      ],
    },
  ],
  seccionesDetalladas: [
    {
      titulo: 'Les trois notions exprimées par le verbe',
      items: [
        {
          clave: 'Acción (Action)',
          afi: '[akˈθjon] / [akˈsjon]',
          ejemploAudio: 'Corro por el parque cada mañana.',
          explicacion: 'Le sujet fait quelque chose de visible ou de volontaire : correr (courir), escribir (écrire), viajar (voyager).',
          ejemplos: [
            { es: 'Corro por el parque cada mañana.', fr: 'Je cours dans le parc chaque matin.' },
            { es: 'Escribimos una carta a nuestra abuela.', fr: 'Nous écrivons une lettre à notre grand-mère.' },
          ],
        },
        {
          clave: 'Estado (État)',
          afi: '[esˈtaðo]',
          ejemploAudio: 'Lucía está contenta hoy.',
          explicacion: 'Le verbe décrit une manière d’être, une émotion ou une situation sans mouvement physique : ser, estar, parecer (sembler).',
          ejemplos: [
            { es: 'Lucía está muy contenta hoy.', fr: 'Lucía est très contente aujourd’hui.' },
            { es: 'La puerta parece cerrada.', fr: 'La porte semble fermée.' },
          ],
        },
        {
          clave: 'Proceso (Processus)',
          afi: '[pɾoˈθeso] / [pɾoˈseso]',
          ejemploAudio: 'Las hojas cambian de color en otoño.',
          explicacion: 'Une transformation progressive ou un événement naturel : crecer (grandir), aprender (apprendre), llover (pleuvoir).',
          ejemplos: [
            { es: 'Las plantas crecen rápidamente en primavera.', fr: 'Les plantes poussent rapidement au printemps.' },
            { es: 'Aprendo palabras nuevas todos los días.', fr: 'J’apprends de nouveaux mots tous les jours.' },
          ],
        },
      ],
    },
  ],
  comparacion: {
    titulo: 'Français vs Espagnol : pourquoi dit-on « Hablo » sans « Yo » ?',
    texto: 'En français, « je parle, tu parles, il parle » se prononcent pareil : sans le pronom sujet, l’interlocuteur ne comprendrait pas qui parle. En espagnol, les six terminaisons s’entendent clairement : on ne met « yo, tú, nosotros » que pour insister ou éviter une ambiguïté (par exemple entre él, ella et usted qui partagent la même forme).',
    puntos: [
      'Phrase neutre : « Vivo en Lyon. » (= J’habite à Lyon.)',
      'Pour insister ou contraster : « Yo vivo en Lyon, pero tú vives en Madrid. »',
      'Pour clarifier la 3e personne : « Él trabaja los lunes, pero ella descansa. »',
    ],
  },
  ejemplos: [
    { es: 'Nosotros aprendemos español con entusiasmo.', fr: 'Nous apprenons l’espagnol avec enthousiasme.' },
    { es: 'Escucho música española mientras cocino.', fr: 'J’écoute de la musique espagnole pendant que je cuisine.' },
    { es: '¿A qué hora abren las tiendas en Sevilla?', fr: 'À quelle heure ouvrent les magasins à Séville ?' },
    { es: 'Quiero visitar el Museo del Prado mañana.', fr: 'Je veux visiter le musée du Prado demain.' },
    { es: 'Está lloviendo suavemente desde las cinco.', fr: 'Il pleut doucement depuis cinq heures.' },
    { es: 'Hemos terminado todos los ejercicios de la lección.', fr: 'Nous avons terminé tous les exercices de la leçon.' },
  ],
  errores: [
    {
      mal: 'Nosotros hablar español en clase.',
      bien: 'Nosotros hablamos español en clase.',
      porque: 'Le verbe principal d’une phrase affirmative doit être conjugué pour indiquer la personne et le temps, pas laissé à l’infinitif.',
    },
    {
      mal: 'Yo me llamo, yo vivo en París, yo estudio medicina.',
      bien: 'Me llamo Clara, vivo en París y estudio medicina.',
      porque: 'Répéter « yo » devant chaque verbe sonne lourd et artificiel en espagnol : la terminaison -o suffit.',
    },
    {
      mal: 'En «comemos», la raíz es «come-».',
      bien: 'En «comemos», la raíz es «com-» y la desinencia es «-emos».',
      porque: 'L’infinitif est «comer» : on retire les deux lettres «-er» pour obtenir le radical «com-».',
    },
  ],
  ejerciciosFaciles: [
    {
      pregunta: 'En el verbo «cantamos», ¿cuál es la raíz?',
      opciones: ['cant-', '-amos', 'canta-'],
      correcta: 0,
      explicacion: 'El infinitivo es «cantar». Al quitar la terminación «-ar», queda la raíz «cant-».',
    },
    {
      pregunta: '¿Qué parte del verbo indica quién realiza la acción y en qué tiempo?',
      opciones: ['La desinencia', 'El artículo', 'El adjetivo'],
      correcta: 0,
      explicacion: 'La desinencia (terminación) aporta la información de persona, número, tiempo y modo.',
    },
    {
      pregunta: '¿Cuál de estas palabras es una forma NO personal del verbo?',
      opciones: ['escribir', 'escribo', 'escribieron'],
      correcta: 0,
      explicacion: '«Escribir» es un infinitivo: no expresa persona ni número.',
    },
    {
      pregunta: '¿Por qué en español se suele omitir el pronombre sujeto «yo»?',
      opciones: [
        'Porque la terminación del verbo ya identifica claramente al sujeto',
        'Porque el pronombre «yo» es incorrecto en español moderno',
        'Porque los verbos españoles nunca cambian',
      ],
      correcta: 0,
      explicacion: 'Cada persona verbal posee una terminación audible distinta (hablo, hablas, hablamos...).',
    },
  ],
  ejerciciosIntermedios: [
    {
      pregunta: 'En «vivisteis», ¿cuál es el infinitivo y la raíz?',
      opciones: ['Infinitivo «vivir», raíz «viv-»', 'Infinitivo «vivir», raíz «vivi-»', 'Infinitivo «viver», raíz «viv-»'],
      correcta: 0,
      explicacion: 'Al quitar «-ir» a «vivir», queda la raíz «viv-».',
    },
    {
      pregunta: '¿Qué expresa el verbo en «Mi hermano parece cansado»?',
      opciones: ['Un estado o apariencia', 'Una acción física rápida', 'Un fenómeno meteorológico'],
      correcta: 0,
      explicacion: '«Parecer» describe un estado o percepción sin acción física.',
    },
    {
      pregunta: 'Señala la frase gramaticalmente correcta y natural en español:',
      opciones: ['Trabajo en Madrid y estudio arte.', 'Yo trabajar en Madrid y yo estudiar arte.', 'Trabajando en Madrid y estudio arte.'],
      correcta: 0,
      explicacion: 'Los verbos principales van conjugados («trabajo», «estudio») y sin repetir innecesariamente «yo».',
    },
    {
      pregunta: '¿Qué forma no personal completa «Estoy ___ una paella»?',
      opciones: ['cocinando (gerundio)', 'cocinar (infinitivo)', 'cocino (presente)'],
      correcta: 0,
      explicacion: 'La acción en curso se construye con «estar + gerundio» (-ando / -iendo).',
    },
  ],
  ejerciciosAvanzados: [
    {
      pregunta: 'En la frase «Tú hablas alemán, pero él habla italiano», ¿por qué SÍ aparecen «tú» y «él»?',
      opciones: [
        'Para marcar un contraste explícito entre dos personas',
        'Porque «hablas» y «habla» se pronuncian igual',
        'Porque delante de «pero» siempre es obligatorio un pronombre',
      ],
      correcta: 0,
      explicacion: 'Se añaden los pronombres sujeto para enfatizar o contrastar dos sujetos distintos.',
    },
    {
      pregunta: '¿Cuál de estas tres formas corresponde a un participio?',
      opciones: ['viajado', 'viajando', 'viajar'],
      correcta: 0,
      explicacion: 'Los participios regulares terminan en «-ado» (1.ª conjugación) o «-ido» (2.ª y 3.ª).',
    },
    {
      pregunta: 'Si ves el verbo «llegaron», ¿qué dos informaciones deduce al instante cualquier hispanohablante?',
      opciones: [
        'Acción pasada + sujeto «ellos/ellas/ustedes»',
        'Acción futura + sujeto «nosotros»',
        'Acción presente + sujeto «tú»',
      ],
      correcta: 0,
      explicacion: 'La desinencia «-aron» corresponde a la 3.ª persona del plural del pretérito indefinido.',
    },
  ],
  ejercicios: [
    {
      pregunta: 'En el verbo «cantamos», ¿cuál es la raíz?',
      opciones: ['cant-', '-amos', 'canta-'],
      correcta: 0,
      explicacion: 'Al quitar la terminación de infinitivo -ar a «cantar», queda la raíz «cant-».',
    },
    {
      pregunta: '¿Cuál de estas formas es un gerundio?',
      opciones: ['leyendo', 'leer', 'leído'],
      correcta: 0,
      explicacion: 'El gerundio termina en «-ando» o «-iendo/-yendo».',
    },
  ],
  testFinal: [
    {
      pregunta: '1. ¿Qué dos partes forman todo verbo conjugado?',
      opciones: ['Raíz + desinencia', 'Prefijo + artículo', 'Sujeto + preposición'],
      correcta: 0,
      explicacion: 'La raíz da el sentido y la desinencia indica persona, número, tiempo y modo.',
    },
    {
      pregunta: '2. ¿Cuál es la raíz de «aprenderíamos»?',
      opciones: ['aprend-', 'aprende-', 'aprender-'],
      correcta: 0,
      explicacion: 'Quitando «-er» al infinitivo «aprender» obtenemos «aprend-».',
    },
    {
      pregunta: '3. ¿Cuándo conviene escribir el pronombre sujeto en español?',
      opciones: ['Para enfatizar, contrastar o evitar ambigüedad en 3.ª persona', 'Siempre delante de cada verbo', 'Únicamente en preguntas'],
      correcta: 0,
      explicacion: 'El español omite el pronombre sujeto por defecto salvo énfasis o aclaración.',
    },
  ],
  actividadOral: {
    instruccion: 'Écoutez chaque forme verbale et répétez à voix haute en détachant clairement la fin du mot (la desinencia), car c’est elle qui indique la personne !',
    palabras: [
      { es: 'Hablo español', fr: 'Je parle espagnol' },
      { es: 'Hablas español', fr: 'Tu parles espagnol' },
      { es: 'Hablamos español', fr: 'Nous parlons espagnol' },
      { es: 'Comen fruta', fr: 'Ils mangent des fruits' },
      { es: 'Vivimos aquí', fr: 'Nous vivons ici' },
    ],
    frases: [
      'Estudio español por la mañana.',
      '¿Vives cerca del centro o lejos?',
      'Aprendemos poco a poco cada día.',
    ],
  },
  resumen:
    'El verbo es el motor de la oración. Se compone de una raíz (el significado básico) y una desinencia (persona, número, tiempo y modo). Como cada persona tiene su propia terminación sonora, el español suele omitir el pronombre sujeto.',
  disponible: true,
}
