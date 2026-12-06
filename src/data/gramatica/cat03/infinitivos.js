export const VERB_02_INFINITIVOS = {
  id: 'verb-02-infinitivos',
  categoria: 'verbos-conjugacion',
  titulo: 'Los infinitivos: -AR, -ER e -IR',
  nivel: 'A1',
  duracion: '20 min',
  descripcion: 'Las tres conjugaciones del español (-ar, -er, -ir) y las reglas obligatorias de uso del infinitivo.',
  objetivos: [
    'Classer immédiatement n’importe quel verbe espagnol dans son groupe (-ar, -er ou -ir).',
    'Savoir pourquoi les verbes pronominaux apparaissent avec « -se » collé à l’infinitif (levantarse).',
    'Appliquer la règle d’or : toujours utiliser l’infinitif après une préposition.',
    'Utiliser l’infinitif comme nom masculin (el viajar, el aprender) et après un verbe modal.',
  ],
  introduccion: [
    'En français, quand vous ouvrez un dictionnaire, vous trouvez des verbes qui se terminent de quatre façons différentes (-er, -ir, -oir, -re : parler, finir, voir, prendre), plus de nombreux pièges entre les groupes. En espagnol, le système est beaucoup plus ordonné et transparent !',
    'TOUS les verbes espagnols sans exception appartiennent à seulement trois groupes appelés « conjugaciones » (conjugaisons), faciles à reconnaître à leurs deux dernières lettres à l’infinitif : -AR (1er groupe), -ER (2e groupe) et -IR (3e groupe).',
    'Comprendre l’infinitif est capital dès le premier jour : non seulement c’est le point de départ pour conjuguer tous les temps, mais en plus l’infinitif s’utilise tel quel dans des dizaines de phrases quotidiennes (après « quiero », « me gusta », « para », « antes de », « sin »…).',
  ],
  definicionEs:
    'El infinitivo es la forma no personal básica del verbo que lo nombra en el diccionario y termina siempre en -ar, -er o -ir.',
  definicionFr:
    'L’infinitif est la forme de base du verbe (celle qui figure dans le dictionnaire) ; en espagnol, il se termine toujours par -ar, -er ou -ir.',
  explicacionFr: [
    'Voici comment reconnaître et utiliser les trois conjugaisons de l’espagnol :',
    '1. La 1.ª conjugación (-AR) est de loin la plus grande : environ 80 % des verbes espagnols se terminent en -ar (hablar, trabajar, estudiar, viajar, cocinar). Tous les nouveaux verbes empruntés à l’informatique ou à l’anglais vont dans ce groupe (clicar, chatear, escanear).',
    '2. La 2.ª conjugación (-ER) regroupe des verbes très courants comme comer (manger), beber (boire), leer (lire), aprender (apprendre), tener (avoir), hacer (faire).',
    '3. La 3.ª conjugación (-IR) rassemble des verbes essentiels comme vivir (vivre), escribir (écrire), abrir (ouvrir), salir (sortir), dormir (dormir), ir (aller).',
    '4. Le cas des verbes avec « -se » (levantarse, llamarse) : en réalité, « levantarse » appartient à la 1.ª conjugación (-ar) ; le pronom « se » est juste collé derrière l’infinitif ! On retire « -se » pour trouver son vrai groupe.',
    '5. Emplois clés de l’infinitif : après un verbe conjugué (« Quiero viajar », « Puedo hablar »), après les tournures d’obligation (« Hay que practicar », « Tengo que estudiar ») et TOUJOURS après une préposition (« para aprender », « antes de salir », « después de comer », « sin pensar »).',
  ],
  reglas: [
    'Todo verbo español pertenece a una de las 3 conjugaciones: 1.ª (-ar), 2.ª (-er) o 3.ª (-ir).',
    'Los verbos pronominales mantienen su conjugación original aunque lleven «-se» al final: ducharse (1.ª, -ar), ponerse (2.ª, -er), vestirse (3.ª, -ir).',
    'Después de cualquier preposición (a, de, en, con, para, por, sin, antes de, después de) se usa SIEMPRE el infinitivo, nunca el gerundio ni un tiempo personal.',
    'Cuando un verbo actúa como sujeto o sustantivo (l’action de...), se usa el infinitivo en masculino singular: «Fumar es malo», «El viajar enriquece».',
    'Tras verbos de deseo, capacidad u obligación (querer, poder, deber, tener que, soler) va el infinitivo sin «que» ni «de» (salvo «tener que» y «hay que»).',
  ],
  tablas: [
    {
      titulo: 'Les trois conjugaisons de la langue espagnole',
      conAudio: true,
      columnaAudio: 2,
      cabeceras: ['Conjugación', 'Terminación', 'Ejemplos frecuentes', 'Frecuencia'],
      filas: [
        ['1.ª conjugación', '-AR', 'hablar, cantar, estudiar, trabajar, viajar', 'Muy numerosa (~80 %)'],
        ['2.ª conjugación', '-ER', 'comer, beber, leer, comprender, tener', 'Frecuente (~10 %)'],
        ['3.ª conjugación', '-IR', 'vivir, escribir, abrir, decidir, dormir', 'Frecuente (~10 %)'],
        ['Pronominales', '-arse / -erse / -irse', 'llamarse (-ar), ponerse (-er), irse (-ir)', 'Según su terminación base'],
      ],
    },
    {
      titulo: 'Quand utiliser l’infinitif sans hésiter ?',
      conAudio: true,
      columnaAudio: 1,
      cabeceras: ['Structure', 'Ejemplo ES', 'Traducción FR'],
      filas: [
        ['Verbo + infinitivo', 'Quiero aprender español.', 'Je veux apprendre l’espagnol.'],
        ['Me gusta + infinitivo', 'Nos gusta escuchar música.', 'Nous aimons écouter de la musique.'],
        ['Para + infinitivo', 'Estudio para trabajar en Madrid.', 'J’étudie pour travailler à Madrid.'],
        ['Antes de / Después de + inf.', 'Lávate las manos antes de comer.', 'Lave-toi les mains avant de manger.'],
        ['Al + infinitivo (= quand)', 'Al llegar, llámame.', 'En arrivant / Quand tu arrives, appelle-moi.'],
      ],
    },
  ],
  seccionesDetalladas: [
    {
      titulo: 'Piège francophone : préposition + infinitif',
      intro: 'Là où le français ou l’anglais utilisent parfois un gérondif ou « après avoir fait », l’espagnol privilégie très souvent l’infinitif simple juste après la préposition :',
      items: [
        {
          clave: 'Después de + infinitivo',
          afi: '[desˈpwes ðe]',
          ejemploAudio: 'Después de cenar, damos un paseo.',
          explicacion: 'Traduit à la fois « après avoir dîné » et « après le dîner ». Inutile de conjuguer !',
          ejemplos: [
            { es: 'Después de cenar, damos un paseo.', fr: 'Après avoir dîné, nous faisons une promenade.' },
          ],
        },
        {
          clave: 'Sin + infinitivo',
          afi: '[sin]',
          ejemploAudio: 'Salió de casa sin coger el paraguas.',
          explicacion: 'Équivaut à « sans + infinitif » en français.',
          ejemplos: [
            { es: 'Salió de casa sin coger el paraguas.', fr: 'Il est sorti de chez lui sans prendre le parapluie.' },
          ],
        },
        {
          clave: 'Al + infinitivo',
          afi: '[al]',
          ejemploAudio: 'Al abrir la ventana, entró el sol.',
          explicacion: '« Al » (= a + el) suivi d’un infinitif traduit la simultanéité : « en ouvrant » ou « au moment où l’on ouvre ».',
          ejemplos: [
            { es: 'Al abrir la ventana, entró la luz del sol.', fr: 'En ouvrant la fenêtre, la lumière du soleil est entrée.' },
          ],
        },
      ],
    },
  ],
  comparacion: {
    titulo: 'Attention : pas de « de » ou « à » après querer, poder, esperar, intentar !',
    texto: 'En français, on dit « J’essaie DE parler » ou « J’espère DE réussir ». En espagnol, les verbes querer, poder, deber, intentar, esperar, preferir et necesitar se relient DIRECTEMENT à l’infinitif sans préposition.',
    puntos: [
      'Intentar + infinitivo : « Intento pronunciar bien » (et jamais « intento de pronunciar »).',
      'Esperar + infinitivo : « Espero viajar pronto » (j’espère voyager bientôt).',
      'Aprender A + infinitivo : ici la préposition « a » est obligatoire ! (« Aprendo a cocinar »).',
    ],
  },
  ejemplos: [
    { es: 'Estudio mucho para hablar español con fluidez.', fr: 'J’étudie beaucoup pour parler espagnol couramment.' },
    { es: 'Me gusta viajar en tren por Andalucía.', fr: 'J’aime voyager en train à travers l’Andalousie.' },
    { es: 'Antes de salir, comprueba que tienes las llaves.', fr: 'Avant de sortir, vérifie que tu as les clés.' },
    { es: 'El caminar media hora al día mejora la salud.', fr: 'Marcher une demi-heure par jour améliore la santé.' },
    { es: '¿Sabes nadar o estás aprendiendo ahora?', fr: 'Sais-tu nager ou es-tu en train d’apprendre maintenant ?' },
    { es: 'Al escuchar el audio varias veces, entiendes cada palabra.', fr: 'En écoutant l’audio plusieurs fois, tu comprends chaque mot.' },
  ],
  errores: [
    {
      mal: 'Antes de saliendo de casa.',
      bien: 'Antes de salir de casa.',
      porque: 'Tras cualquier preposición («antes de», «después de», «sin», «para»), el español exige el infinitivo.',
    },
    {
      mal: 'Intento de hablar más despacio.',
      bien: 'Intento hablar más despacio.',
      porque: '«Intentar» va seguido directamente del infinitivo sin la preposición «de».',
    },
    {
      mal: '«Vestirse» pertenece a la 1.ª conjugación.',
      bien: '«Vestirse» pertenece a la 3.ª conjugación (-ir).',
      porque: 'Al quitar el pronombre «se», el infinitivo base es «vestir», terminado en «-ir».',
    },
  ],
  ejerciciosFaciles: [
    {
      pregunta: '¿A qué conjugación pertenece el verbo «escribir»?',
      opciones: ['3.ª conjugación (-ir)', '1.ª conjugación (-ar)', '2.ª conjugación (-er)'],
      correcta: 0,
      explicacion: '«Escribir» termina en -ir, por lo que pertenece a la tercera conjugación.',
    },
    {
      pregunta: '¿Cuál es el verbo más numeroso en español: el grupo -ar, -er o -ir?',
      opciones: ['El grupo -ar (1.ª conjugación)', 'El grupo -er (2.ª conjugación)', 'El grupo -ir (3.ª conjugación)'],
      correcta: 0,
      explicacion: 'Alrededor del 80 % de los verbos españoles pertenecen a la primera conjugación (-ar).',
    },
    {
      pregunta: 'Completa: «Voy al mercado ___ comprar fruta fresca.»',
      opciones: ['para', 'por qué', 'cuando'],
      correcta: 0,
      explicacion: 'La finalidad se expresa con «para + infinitivo».',
    },
    {
      pregunta: '¿A qué conjugación pertenece «proteger»?',
      opciones: ['2.ª conjugación (-er)', '1.ª conjugación (-ar)', '3.ª conjugación (-ir)'],
      correcta: 0,
      explicacion: 'Su terminación es -er, por lo tanto es de la segunda conjugación.',
    },
  ],
  ejerciciosIntermedios: [
    {
      pregunta: '¿A qué conjugación pertenece el verbo pronominal «acostarse»?',
      opciones: ['1.ª conjugación (-ar)', '2.ª conjugación (-er)', '3.ª conjugación (-ir)'],
      correcta: 0,
      explicacion: 'Sin el pronombre «se», la forma base es «acostar», que acaba en -ar.',
    },
    {
      pregunta: 'Elige la opción correcta: «Después de ___ el café, salimos a caminar.»',
      opciones: ['tomar', 'tomando', 'tomamos'],
      correcta: 0,
      explicacion: 'Después de la preposición «después de» se emplea siempre el infinitivo.',
    },
    {
      pregunta: '¿Qué frase está bien construida?',
      opciones: ['Quiero aprender a tocar la guitarra.', 'Quiero aprender tocar la guitarra.', 'Quiero de aprender tocar la guitarra.'],
      correcta: 0,
      explicacion: '«Querer» enlaza directamente con «aprender», pero «aprender» exige «a» antes de otro infinitivo («aprender a tocar»).',
    },
    {
      pregunta: '¿Qué significa «Al llegar a casa, me quito los zapatos»?',
      opciones: ['En arrivant à la maison, j’enlève mes chaussures.', 'Avant d’arriver à la maison...', 'Sans arriver à la maison...'],
      correcta: 0,
      explicacion: '«Al + infinitivo» expresa el momento exacto en que ocurre una acción («au moment où / en arrivant»).',
    },
  ],
  ejerciciosAvanzados: [
    {
      pregunta: 'Señala la frase que contiene un error de preposición delante de un infinitivo:',
      opciones: [
        'Intento de mejorar mi pronunciación.',
        'Aprendo a pronunciar la erre.',
        'Dejó de llover hace una hora.',
      ],
      correcta: 0,
      explicacion: '«Intentar» no lleva «de»: se dice «Intento mejorar mi pronunciación».',
    },
    {
      pregunta: 'En «El leer cada noche relaja la mente», ¿qué función cumple «leer»?',
      opciones: ['Funciona como un sustantivo masculino singular', 'Es un verbo en pasado', 'Es un adjetivo femenino'],
      correcta: 0,
      explicacion: 'Cualquier infinitivo puede sustantivarse en masculino singular (el leer, el viajar).',
    },
    {
      pregunta: '¿Cómo traduces «Elle est partie sans dire au revoir»?',
      opciones: ['Se fue sin decir adiós.', 'Se fue sin diciendo adiós.', 'Se fue sin dijo adiós.'],
      correcta: 0,
      explicacion: 'Tras «sin» se usa obligatoriamente el infinitivo «decir».',
    },
  ],
  ejercicios: [
    {
      pregunta: '¿A qué conjugación pertenece el verbo «escribir»?',
      opciones: ['3.ª conjugación (-ir)', '1.ª conjugación (-ar)', '2.ª conjugación (-er)'],
      correcta: 0,
      explicacion: '«Escribir» termina en -ir, por lo que pertenece a la tercera conjugación.',
    },
    {
      pregunta: '¿Qué forma va siempre después de una preposición como «antes de» o «para»?',
      opciones: ['El infinitivo', 'El gerundio', 'El imperativo'],
      correcta: 0,
      explicacion: 'En español, después de cualquier preposición se usa el infinitivo.',
    },
  ],
  testFinal: [
    {
      pregunta: '1. ¿Cuáles son las tres únicas terminaciones posibles del infinitivo español?',
      opciones: ['-ar, -er, -ir', '-ar, -er, -re', '-ar, -or, -ur'],
      correcta: 0,
      explicacion: 'El sistema verbal español se organiza exclusivamente en -ar, -er e -ir.',
    },
    {
      pregunta: '2. ¿A qué conjugación pertenece «despedirse»?',
      opciones: ['3.ª (-ir)', '1.ª (-ar)', '2.ª (-er)'],
      correcta: 0,
      explicacion: 'Al quitar «se», queda «despedir» (-ir).',
    },
    {
      pregunta: '3. Completa: «___ entrar en el museo, compramos las entradas.»',
      opciones: ['Antes de', 'Antes que', 'Antes'],
      correcta: 0,
      explicacion: 'Con un infinitivo se utiliza la locución prepositiva «antes de».',
    },
  ],
  actividadOral: {
    instruccion: 'Écoutez la prononciation nette de chaque infinitif (on accentue toujours la dernière syllabe : ha-BLAR, co-MER, vi-VIR !) puis répétez les phrases.',
    palabras: [
      { es: 'hablar', fr: 'parler (1re conj.)' },
      { es: 'comer', fr: 'manger (2e conj.)' },
      { es: 'vivir', fr: 'vivre (3e conj.)' },
      { es: 'aprender a leer', fr: 'apprendre à lire' },
      { es: 'antes de salir', fr: 'avant de sortir' },
    ],
    frases: [
      'Me gusta escuchar música antes de dormir.',
      'Estudio español para viajar por América Latina.',
      'Al abrir la puerta, vimos el mar.',
    ],
  },
  resumen:
    'Todos los verbos españoles acaban en -ar (1.ª), -er (2.ª) o -ir (3.ª). El infinitivo se usa siempre después de preposición (para estudiar, antes de comer, sin hablar) y directamente tras verbos como querer, poder o intentar.',
  disponible: true,
}
