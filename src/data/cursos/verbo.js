// Curso Completo Oficial: LECCIÓN 3 — EL VERBO (Niveles A1–B2)
// Basado en la Nueva Gramática de la Lengua Española (RAE y ASALE)
// y el Plan Curricular del Instituto Cervantes

export const CURSO_VERBO = {
  id: 'verbo',
  titulo: 'El verbo',
  tituloCompleto: 'EL VERBO — Acciones, estados, tiempos y conjugaciones en español',
  subtitulo: 'Aprende a conjugar los verbos españoles en todos sus tiempos y modos',

  // =========================================================================
  // PARTE 1 — ¿QUÉ ES EL VERBO?
  // =========================================================================
  parte1: {
    definicionAcademica:
      'Clase de palabras variable y núcleo indiscutible del predicado oracional que expresa una acción, proceso, estado, cambio o existencia, flexionando morfológicamente en persona, número, tiempo, aspecto y modo (RAE).',
    definicionSencilla:
      'El verbo es la palabra más dinámica de una frase: indica qué hace el sujeto, qué le ocurre o en qué estado se encuentra. Sin verbo conjugado no existe una oración con sentido pleno.',
    explicacionFr:
      'Le verbe est le cœur dynamique de la phrase. En espagnol, il exprime une action, un état, un changement ou un processus. Il varie en personne, en nombre, en temps et en mode.',
    roles: [
      {
        tipo: 'Acción física o mental',
        ejemplos: 'correr (courir), estudiar (étudier), escribir (écrire)',
        descripcion: 'El sujeto realiza activamente una actividad.',
      },
      {
        tipo: 'Estado o condición',
        ejemplos: 'estar (être), parecer (sembler), permanecer (demeurer)',
        descripcion: 'Expresa una situación, sensación o apariencia sin movimiento físico.',
      },
      {
        tipo: 'Cambio o transformación',
        ejemplos: 'convertirse (devenir), crecer (grandir), envejecer (vieillir)',
        descripcion: 'Indica el paso de un estado a otro en el tiempo.',
      },
      {
        tipo: 'Proceso o fenómeno involuntario',
        ejemplos: 'llover (pleuvoir), amanecer (faire jour), florecer (fleurir)',
        descripcion: 'Acontecimientos naturales u orgánicos que no dependen de la voluntad.',
      },
    ],
    comoReconocerlo: [
      'Tiene terminación de infinitivo en -ar, -er o -ir cuando está sin conjugar (hablar, comer, vivir).',
      'Cambia de forma si modificas la persona gramatical: yo hablo, nosotros hablamos.',
      'Puede situarse en el pasado (ayer hablé), en el presente (ahora hablo) o en el futuro (mañana hablaré).',
      'Concuerda obligatoriamente en número (singular/plural) y persona (1ª, 2ª o 3ª) con el sujeto.',
    ],
    ejemplosAnalizados: [
      {
        oracion: 'María estudia español todos los días.',
        traduccionFr: 'María étudie l\'espagnol tous les jours.',
        verbo: 'estudia',
        infinitivo: 'estudiar (1ª conj.)',
        analisis: '3ª persona del singular del presente de indicativo. Concuerda con el sujeto singular «María». Expresa una acción habitual.',
      },
      {
        oracion: 'Los niños juegan alegremente en el parque.',
        traduccionFr: 'Les enfants jouent joyeusement dans le parc.',
        verbo: 'juegan',
        infinitivo: 'jugar (1ª conj. con diptongación u→ue)',
        analisis: '3ª persona del plural del presente. Concuerda con el sujeto plural «Los niños».',
      },
      {
        oracion: 'Estoy cansada después del viaje.',
        traduccionFr: 'Je suis fatiguée après le voyage.',
        verbo: 'estoy',
        infinitivo: 'estar (verbo de estado)',
        analisis: '1ª persona del singular. Expresa un estado físico transitorio. El pronombre sujeto «yo» está elidido.',
      },
      {
        oracion: 'El agua hierve a cien grados.',
        traduccionFr: 'L\'eau bout à cent degrés.',
        verbo: 'hierve',
        infinitivo: 'hervir (3ª conj. con cambio e→ie)',
        analisis: 'Expresa un proceso físico universal en presente atemporal o gnómico.',
      },
    ],
  },

  // =========================================================================
  // PARTE 2 — LOS PRONOMBRES PERSONALES Y LAS PERSONAS GRAMATICALES
  // =========================================================================
  parte2: {
    introduccion:
      'El español es una lengua de sujeto nulo o «pro-drop»: gracias a la riqueza de las desinencias verbales, el pronombre personal sujeto suele omitirse. Solo se expresa para enfatizar, contrastar o resolver una ambigüedad.',
    tablaPronombres: [
      { persona: '1ª sing.', pronombre: 'yo', traduccionFr: 'je / moi', uso: 'Quien habla (el emisor).' },
      { persona: '2ª sing. (informal)', pronombre: 'tú / vos', traduccionFr: 'tu / toi', uso: 'Trato de confianza o familiaridad. «Vos» se utiliza en Argentina, Uruguay, Centroamérica (voseo).' },
      { persona: '2ª sing. (formal)', pronombre: 'usted', traduccionFr: 'vous (singulier de politesse)', uso: 'Trato de respeto o cortesía. ¡OJO! Se conjuga gramaticalmente en 3ª persona del singular.' },
      { persona: '3ª sing.', pronombre: 'él / ella', traduccionFr: 'il / elle', uso: 'Persona o entidad de la que se habla ajena a la conversación.' },
      { persona: '1ª plur.', pronombre: 'nosotros / nosotras', traduccionFr: 'nous (masc. / fém.)', uso: 'El hablante más otras personas. Distingue género gramatical.' },
      { persona: '2ª plur. (informal España)', pronombre: 'vosotros / vosotras', traduccionFr: 'vous (pluriel familier en Espagne)', uso: 'Se utiliza casi exclusivamente en España peninsular para tutear a un grupo.' },
      { persona: '2ª plur. (Hispanoamérica y formal España)', pronombre: 'ustedes', traduccionFr: 'vous (pluriel universel en Amérique latine, politesse en Espagne)', uso: 'En América Latina es la ÚNICA forma de 2ª persona plural (familiar y formal). Se conjuga en 3ª persona plural.' },
      { persona: '3ª plur.', pronombre: 'ellos / ellas', traduccionFr: 'ils / elles', uso: 'Entidades o personas de las que se habla. Distingue género.' },
    ],
    reglasProDrop: [
      {
        regla: 'Omisión natural del pronombre',
        ejemplo: '«Vivo en Barcelona» (en vez de «Yo vivo en Barcelona»).',
        motivo: 'La desinencia «-o» señala con total precisión y sin dudas a la primera persona singular.',
      },
      {
        regla: 'Uso obligatorio o enfático',
        ejemplo: '«Ella trabaja aquí, pero yo estudio allí».',
        motivo: 'Contraste deliberado entre dos personas o para evitar confusión en tiempos donde 1ª y 3ª persona coinciden (ej. en imperfecto: «yo cantaba» vs «él cantaba»).',
      },
      {
        regla: 'Cortesía con USTED y USTEDES',
        ejemplo: '«¿Cómo está usted?» / «¿Tienen ustedes la reserva?»',
        motivo: 'El pronombre usted/ustedes suele explicitarse para confirmar el registro formal de respeto frente a la 3ª persona ordinaria.',
      },
    ],
  },

  // =========================================================================
  // PARTE 3 — EL INFINITIVO Y LAS TRES CONJUGACIONES (-AR, -ER, -IR)
  // =========================================================================
  parte3: {
    introduccion:
      'Todos los verbos en español se distribuyen en tres grandes familias según la terminación de su forma no personal de infinitivo. La vocal temática determina el paradigma flexivo del verbo.',
    grupos: [
      {
        grupo: '1ª Conjugación (-AR)',
        vocalTematica: '-a-',
        caracteristicas:
          'Es el grupo más numeroso de la lengua española (más del 80% del léxico verbal). Es la conjugación productiva: todos los nuevos verbos que ingresan al idioma adoptan el modelo en -AR (tuitear, chatear, cliquear, escanear). Además, es el grupo con mayor regularidad morfológica.',
        verbosFrecuentes: ['hablar', 'cantar', 'estudiar', 'trabajar', 'viajar', 'amar', 'comprar', 'escuchar', 'cocinar', 'bailar'],
        ejemploOracion: 'Hablamos tres idiomas en nuestra familia.',
        ejemploFr: 'Nous parlons trois langues dans notre famille.',
      },
      {
        grupo: '2ª Conjugación (-ER)',
        vocalTematica: '-e-',
        caracteristicas:
          'Comprende un número moderado de verbos pero de altísima frecuencia comunicativa diaria. Presenta abundantes verbos de cambio vocálico (querer, entender) y varias irregularidades propias de raíz fuerte.',
        verbosFrecuentes: ['comer', 'beber', 'aprender', 'comprender', 'leer', 'vender', 'correr', 'temer', 'creer', 'romper'],
        ejemploOracion: 'Ellos comen frutas frescas cada mañana.',
        ejemploFr: 'Ils mangent des fruits frais chaque matin.',
      },
      {
        grupo: '3ª Conjugación (-IR)',
        vocalTematica: '-i-',
        caracteristicas:
          'Contiene verbos fundamentales. Comparte la mayor parte de sus desinencias con la 2ª conjugación (salvo en nosotros «-imos» y vosotros «-ís» del presente). Es el grupo donde con mayor fuerza se manifiesta el debilitamiento vocálico e→i (pedir, servir) y o→u (dormir).',
        verbosFrecuentes: ['vivir', 'escribir', 'abrir', 'recibir', 'partir', 'decidir', 'subir', 'descubrir', 'cumplir', 'permitir'],
        ejemploOracion: 'Vivimos en una casa luminosa cerca del mar.',
        ejemploFr: 'Nous vivons dans une maison lumineuse près de la mer.',
      },
    ],
  },

  // =========================================================================
  // PARTE 4 — LA ESTRUCTURA DEL VERBO: RAÍZ, VOCAL TEMÁTICA Y DESINENCIAS
  // =========================================================================
  parte4: {
    introduccion:
      'Desde el punto de vista morfológico, toda forma verbal conjugada es un compuesto bimembranal o trimembranal perfectamente organizado.',
    componentes: [
      {
        termino: 'Raíz léxica (o Lexema)',
        funcion: 'Aporta el significado básico de la palabra.',
        comoEncontrarla: 'Se obtiene quitando la terminación -ar, -er o -ir del infinitivo.',
        ejemplos: 'cant-ar → cant- | com-er → com- | viv-ir → viv-',
      },
      {
        termino: 'Vocal temática (VT)',
        funcion: 'Vincula la raíz con las desinencias y clasifica el verbo en una de las tres conjugaciones.',
        comoEncontrarla: '-a- para 1ª conjugación; -e- o -i- para 2ª y 3ª.',
        ejemplos: 'cant-a-mos (-a-) | com-e-mos (-e-) | viv-i-mos (-i-)',
      },
      {
        termino: 'Desinencias flexivas (Morfemas TMA y PN)',
        funcion: 'Aportan toda la información gramatical simultáneamente: Tiempo, Modo, Aspecto (TMA) y Persona y Número (PN).',
        comoEncontrarla: 'El segmento final que cambia según el tiempo y el sujeto.',
        ejemplos: '-ba- (tiempo pasado imperfecto) + -mos (1ª persona del plural).',
      },
    ],
    desgloseEjemplo: {
      palabra: 'cantábamos',
      segmentos: [
        { parte: 'cant-', tipo: 'Raíz léxica', significado: 'Acción de emitir sonidos modulados (cantar)' },
        { parte: '-á-', tipo: 'Vocal temática', significado: '1ª conjugación (-ar)' },
        { parte: '-ba-', tipo: 'Morfema TMA', significado: 'Tiempo: pretérito imperfecto | Modo: indicativo | Aspecto: durativo' },
        { parte: '-mos', tipo: 'Morfema PN', significado: 'Persona: 1ª (nosotros) | Número: plural' },
      ],
    },
  },

  // =========================================================================
  // PARTE 5 — LOS MODOS VERBALES
  // =========================================================================
  parte5: {
    introduccion:
      'El modo refleja la actitud subjetiva u objetiva del hablante ante la información que transmite. El español posee tres modos personales diferenciados y tres formas no personales.',
    modos: [
      {
        nombre: 'Modo Indicativo',
        caracter: 'Modo de la realidad, la certeza y la objetividad',
        explicacion:
          'Se emplea para expresar hechos reales, constatados, seguros o habituales, tanto del presente como del pasado y del futuro.',
        ejemplos: [
          'Hoy llueve en Madrid. (Fait réel présent)',
          'Ayer compré un billete de tren. (Fait réel passé)',
          'Mañana saldremos a las ocho. (Fait projeté certain)',
        ],
      },
      {
        nombre: 'Modo Subjuntivo',
        caracter: 'Modo de la subjetividad, el deseo, la duda y la hipótesis',
        explicacion:
          'Se utiliza en oraciones subordinadas que expresan deseos, emociones, dudas, posibilidades, valoraciones o mandatos negativos.',
        ejemplos: [
          'Ojalá haga buen tiempo mañana. (Souhait)',
          'Dudo que ellos vengan a tiempo. (Doute)',
          'Es necesario que estudies más. (Nécessité)',
          '¡No hables tan alto! (Ordre négatif obligatoire au subjonctif)',
        ],
      },
      {
        nombre: 'Modo Imperativo',
        caracter: 'Modo de la orden directa, el ruego y la instrucción',
        explicacion:
          'Se utiliza exclusivamente para dar órdenes afirmativas, consejos, peticiones o ruegos directos a un interlocutor presente (tú, usted, vosotros, ustedes).',
        ejemplos: [
          '¡Escucha con atención! (Ordre à « tú »)',
          'Pase, por favor, y tome asiento. (Politesse avec « usted »)',
          'Abrid la ventana. (Ordre à « vosotros » en Espagne)',
        ],
      },
    ],
    formasNoPersonales: [
      {
        nombre: 'Infinitivo (-ar, -er, -ir)',
        funciones: 'Forma nominal del verbo. Puede actuar como sustantivo.',
        ejemplo: '«El viajar ensancha la mente.» / «Quiero aprender español.»',
      },
      {
        nombre: 'Gerundio (-ando, -iendo)',
        funciones: 'Forma adverbial del verbo. Expresa acción en desarrollo continuo.',
        ejemplo: '«Estoy leyendo una novela.» / «Salió corriendo.»',
      },
      {
        nombre: 'Participio (-ado, -ido)',
        funciones: 'Forma adjetival del verbo. Forma los tiempos compuestos con HABER y actúa como adjetivo calificativo concordado.',
        ejemplo: '«Hemos terminado la clase.» / «La puerta está cerrada.»',
      },
    ],
  },

  // =========================================================================
  // PARTE 6 — EL SISTEMA DE LOS TIEMPOS VERBALES (SIMPLES Y COMPUESTOS)
  // =========================================================================
  parte6: {
    introduccion:
      'El sistema verbal del español cuenta con tiempos simples (constitución de una sola palabra conjugada) y tiempos compuestos (formados con el auxiliar HABER conjugado + el participio invariable en -ado/-ido).',
    reglaInvariabilidadParticipio:
      '¡REGLA DE ORO DE LA RAE! A diferencia del francés o del italiano, en español el participio de los tiempos compuestos con HABER es 100% INVARIABLE. NUNCA concuerda con el sujeto ni con el complemento directo: se dice «Ellas han comido» (jamás *comidas), «Las cartas que he escrito» (jamás *escritas).',
    tiemposIndicativo: [
      { tiempo: 'Presente', tipo: 'Simple', ejemplo: 'canto / como / vivo', traduccionFr: 'je chante / je mange / je vis' },
      { tiempo: 'Pretérito Imperfecto', tipo: 'Simple', ejemplo: 'cantaba / comía / vivía', traduccionFr: 'je chantais / je mangeais / je vivais' },
      { tiempo: 'Pretérito Perfecto Simple (Indefinido)', tipo: 'Simple', ejemplo: 'canté / comí / viví', traduccionFr: 'je chantai / je mangeai / j\'ai mangé (passé simple)' },
      { tiempo: 'Futuro Simple', tipo: 'Simple', ejemplo: 'cantaré / comeré / viviré', traduccionFr: 'je chanterai / je mangerai / je vivrai' },
      { tiempo: 'Condicional Simple', tipo: 'Simple', ejemplo: 'cantaría / comería / viviría', traduccionFr: 'je chanterais / je mangerais / je vivrais' },
      { tiempo: 'Pretérito Perfecto Compuesto', tipo: 'Compuesto', ejemplo: 'he cantado / he comido / he vivido', traduccionFr: 'j\'ai chanté / j\'ai mangé / j\'ai vécu (période non révolue)' },
      { tiempo: 'Pretérito Pluscuamperfecto', tipo: 'Compuesto', ejemplo: 'había cantado / había comido', traduccionFr: 'j\'avais chanté / j\'avais mangé' },
      { tiempo: 'Futuro Compuesto', tipo: 'Compuesto', ejemplo: 'habré cantado / habré comido', traduccionFr: 'j\'aurai chanté / j\'aurai mangé' },
      { tiempo: 'Condicional Compuesto', tipo: 'Compuesto', ejemplo: 'habría cantado / habría comido', traduccionFr: 'j\'aurais chanté / j\'aurais mangé' },
    ],
    tiemposSubjuntivo: [
      { tiempo: 'Presente de Subjuntivo', tipo: 'Simple', ejemplo: 'cante / coma / viva', traduccionFr: 'que je chante / que je mange / que je vive' },
      { tiempo: 'Pretérito Imperfecto de Subjuntivo', tipo: 'Simple', ejemplo: 'cantara o cantase / comiera / viviera', traduccionFr: 'que je chantasse / que je mangeasse' },
      { tiempo: 'Pretérito Perfecto de Subjuntivo', tipo: 'Compuesto', ejemplo: 'haya cantado / haya comido', traduccionFr: 'que j\'aie chanté / que j\'aie mangé' },
      { tiempo: 'Pretérito Pluscuamperfecto de Subjuntivo', tipo: 'Compuesto', ejemplo: 'hubiera o hubiese cantado', traduccionFr: 'que j\'eusse chanté' },
    ],
  },

  // =========================================================================
  // PARTE 7 — LOS VERBOS REGULARES (PARADIGMAS COMPLETOS)
  // =========================================================================
  parte7: {
    introduccion:
      'Un verbo es regular cuando conserva la raíz idéntica a la del infinitivo en todas sus formas y adopta las terminaciones canónicas de su conjugación.',
    modelos: [
      {
        verbo: 'HABLAR (1ª conjugación en -AR)',
        raiz: 'habl-',
        presente: ['hablo', 'hablas', 'habla', 'hablamos', 'habláis', 'hablan'],
        indefinido: ['hablé', 'hablaste', 'habló', 'hablamos', 'hablasteis', 'hablaron'],
        imperfecto: ['hablaba', 'hablabas', 'hablaba', 'hablábamos', 'hablabais', 'hablaban'],
        futuro: ['hablaré', 'hablarás', 'hablará', 'hablaremos', 'hablaréis', 'hablarán'],
        condicional: ['hablaría', 'hablarías', 'hablaría', 'hablaríamos', 'hablaríais', 'hablarían'],
        presenteSubj: ['hable', 'hables', 'hable', 'hablemos', 'habléis', 'hablen'],
      },
      {
        verbo: 'COMER (2ª conjugación en -ER)',
        raiz: 'com-',
        presente: ['como', 'comes', 'come', 'comemos', 'coméis', 'comen'],
        indefinido: ['comí', 'comiste', 'comió', 'comimos', 'comisteis', 'comieron'],
        imperfecto: ['comía', 'comías', 'comía', 'comíamos', 'comíais', 'comían'],
        futuro: ['comeré', 'comerás', 'comerá', 'comeremos', 'comeréis', 'comerán'],
        condicional: ['comería', 'comerías', 'comería', 'comeríamos', 'comeríais', 'comerían'],
        presenteSubj: ['coma', 'comas', 'coma', 'comamos', 'comáis', 'coman'],
      },
      {
        verbo: 'VIVIR (3ª conjugación en -IR)',
        raiz: 'viv-',
        presente: ['vivo', 'vives', 'vive', 'vivimos', 'vivís', 'viven'],
        indefinido: ['viví', 'viviste', 'vivió', 'vivimos', 'vivisteis', 'vivieron'],
        imperfecto: ['vivía', 'vivías', 'vivía', 'vivíamos', 'vivíais', 'vivían'],
        futuro: ['viviré', 'vivirás', 'vivirá', 'viviremos', 'viviréis', 'vivirán'],
        condicional: ['viviría', 'vivirías', 'viviría', 'viviríamos', 'viviríais', 'vivirían'],
        presenteSubj: ['viva', 'vivas', 'viva', 'vivamos', 'viváis', 'vivan'],
      },
    ],
  },

  // =========================================================================
  // PARTE 8 — LOS VERBOS IRREGULARES Y SUS FAMILIAS
  // =========================================================================
  parte8: {
    introduccion:
      'Las irregularidades en español no son caóticas: responden a familias fonéticas y etimológicas bien delimitadas. Conocer estas familias permite deducir la conjugación de cientos de verbos.',
    familias: [
      {
        tipo: 'A. Cambio vocálico (Diptongación y debilitamiento)',
        explicacion:
          'Cuando la vocal del radical es tónica (lleva el golpe de voz), diptonga o se debilita. ¡REGLA CRUCIAL!: Las personas «nosotros» y «vosotros» NUNCA diptongan porque el acento recae en la terminación desinencial.',
        subtipos: [
          { cambio: 'e → ie', verbos: 'pensar (pienso, pensamos), querer (quiero, queremos), cerrar, entender, empezar' },
          { cambio: 'o → ue', verbos: 'dormir (duermo, dormimos), volver (vuelvo, volvemos), poder (puedo, podemos), soñar' },
          { cambio: 'u → ue', verbos: 'jugar (juego, juegas, juega, jugamos, jugáis, juegan - único verbo con u)' },
          { cambio: 'e → i (debilitamiento)', verbos: 'pedir (pido, pides, pide, pedimos, pedís, piden), servir, repetir, seguir' },
        ],
      },
      {
        tipo: 'B. Primera persona irregular en -GO o -ZCO en Presente',
        explicacion:
          'Verbos cuya 1ª persona singular («yo») es fuertemente irregular, pero que en el resto de personas siguen patrones estables.',
        subtipos: [
          { cambio: 'Terminación en -GO', verbos: 'hacer → hago | poner → pongo | salir → salgo | valer → valgo | caer → caigo | traer → traigo' },
          { cambio: 'Diptongo + GO', verbos: 'tener → tengo (tú tienes) | venir → vengo (tú vienes) | decir → digo (tú dices)' },
          { cambio: 'Terminación en -ZCO', verbos: 'conocer → conozco | traducir → traduzco | conducir → conduzco | nacer → nazco | parecer → parezco' },
          { cambio: 'Otras 1ª personas únicas', verbos: 'saber → sé | dar → doy | ver → veo | caber → quepo' },
        ],
      },
      {
        tipo: 'C. Verbos totalmente irregulares',
        explicacion: 'Poseen raíces heteróclitas provenientes de diferentes verbos latinos.',
        subtipos: [
          { cambio: 'SER', verbos: 'Presente: soy, eres, es, somos, sois, son | Pasado simple: fui, fuiste, fue, fuimos, fuisteis, fueron' },
          { cambio: 'IR', verbos: 'Presente: voy, vas, va, vamos, vais, van | Pasado simple: fui, fuiste, fue... (idéntico a SER en indefinido)' },
          { cambio: 'HABER', verbos: 'Presente auxiliar: he, has, ha, hemos, habéis, han | Presente impersonal: hay' },
        ],
      },
      {
        tipo: 'D. Pretéritos fuertes (Indefinidos con raíz irregular acentuada)',
        explicacion:
          'En el pretérito indefinido, un grupo de verbos adopta una raíz especial y desinencias atónicas (-e, -iste, -o, -imos, -isteis, -ieron). No llevan tilde en 1ª ni en 3ª persona singular.',
        subtipos: [
          { cambio: 'Raíz en -uv-', verbos: 'tener → tuv- (tuve, tuviste, tuvo...) | estar → estuv- (estuve...) | andar → anduv- (anduve...)' },
          { cambio: 'Raíz en -u-', verbos: 'poner → pus- (puse) | poder → pud- (pude) | saber → sup- (supe) | haber → hub- (hube)' },
          { cambio: 'Raíz en -i-', verbos: 'hacer → hic-/hiz- (hice, hiciste, hizo, hicimos...) | querer → quis- (quise) | venir → vin- (vine)' },
          { cambio: 'Raíz en -j- (con -eron en 3ª plur)', verbos: 'decir → dij- (dije, dijiste, dijo, dijeron) | traer → traj- (traje, trajeron) | conducir → conduj- (conduje)' },
        ],
      },
      {
        tipo: 'E. Participios irregulares indispensables',
        explicacion: 'No terminan en -ado/-ido sino en terminaciones especiales (-to, -so, -cho).',
        subtipos: [
          { cambio: 'Participios en -to / -cho', verbos: 'abrir → abierto | escribir → escrito | poner → puesto | ver → visto | volver → vuelto | morir → muerto | romper → roto | hacer → hecho | decir → dicho' },
        ],
      },
    ],
  },

  // =========================================================================
  // PARTE 9 — LOS VERBOS REFLEXIVOS Y PRONOMINALES
  // =========================================================================
  parte9: {
    introduccion:
      'Los verbos reflexivos o pronominales se conjugan obligatoriamente con los pronombres reflexivos correspondientes a la persona: me, te, se, nos, os, se.',
    cuadroPronombres: [
      { persona: 'yo', pronombre: 'me', ejemplo: 'me levanto' },
      { persona: 'tú', pronombre: 'te', ejemplo: 'te levantas' },
      { persona: 'él / ella / usted', pronombre: 'se', ejemplo: 'se levanta' },
      { persona: 'nosotros / nosotras', pronombre: 'nos', ejemplo: 'nos levantamos' },
      { persona: 'vosotros / vosotras', pronombre: 'os', ejemplo: 'os levantáis' },
      { persona: 'ellos / ellas / ustedes', pronombre: 'se', ejemplo: 'se levantan' },
    ],
    tiposDeUso: [
      {
        tipo: 'Reflexivos puros',
        significado: 'El sujeto ejecuta y recibe directamente la acción sobre sí mismo.',
        ejemplos: 'lavarse (se laver), ducharse (se doucher), peinarse (se coiffer), vestirse (s\'habiller).',
        frase: 'Me ducho con agua tibia cada mañana.',
      },
      {
        tipo: 'Recíprocos',
        significado: 'Dos o más sujetos intercambian mutuamente la acción.',
        ejemplos: 'abrazarse (s\'embrasser), ayudarse (s\'entraider), conocerse (se connaître).',
        frase: 'Mis hermanos y yo nos ayudamos siempre.',
      },
      {
        tipo: 'Verbos que cambian de significado con SE',
        significado: 'El pronombre cambia completamente el matiz o el sentido del verbo.',
        ejemplos: 'dormir (dormir) vs. dormirse (s\'endormir) | ir (aller) vs. irse (partir / s\'en aller) | acordar (décider d\'un commun accord) vs. acordarse de (se souvenir de).',
        frase: 'Voy a la escuela (j\'y vais) vs. Me voy de la fiesta (je pars).',
      },
    ],
    reglasPosicionPronombre: [
      {
        posicion: 'Proclisis (delante y separado)',
        regla: 'Ante verbos conjugados en indicativo, subjuntivo y en imperativo negativo.',
        ejemplo: '«Me levanto temprano.» / «No te levantes.»',
      },
      {
        posicion: 'Enclisis (detrás y unido en una sola palabra)',
        regla: 'Soldado obligatoriamente al final de: infinitivo, gerundio e imperativo afirmativo.',
        ejemplo: '«Voy a levantarme.» / «Estoy levantándome.» / «¡Levántate!»',
      },
    ],
  },

  // =========================================================================
  // PARTE 10 — SER, ESTAR Y HABER (LA TRILOGÍA FUNDAMENTAL)
  // =========================================================================
  parte10: {
    introduccion:
      'Es el obstáculo más celebre para los estudiantes. Reducirlo a «permanente frente a temporal» es un grave error que conduce a equivocaciones. La verdadera distinción radica en la naturaleza de la propiedad.',
    analisisSer: {
      titulo: 'SER: Identidad, naturaleza, definición y clasificación',
      usos: [
        { uso: 'Identidad y nombres', ej: 'Soy Carlos. Es mi hermana.' },
        { uso: 'Profesión u oficio', ej: 'Es médica. Son arquitectos.' },
        { uso: 'Nacionalidad y origen', ej: 'Soy marroquí. Es de Madrid.' },
        { uso: 'Materia y composición', ej: 'La mesa es de madera maciza.' },
        { uso: 'Hora, fecha y precio total', ej: 'Son las tres. Hoy es lunes. Son 20 euros.' },
        { uso: 'Lugar y tiempo de EVENTOS', ej: '¡OJO!: «El concierto ES en el estadio» (un evento tiene lugar, por tanto usa SER, no estar).' },
      ],
    },
    analisisEstar: {
      titulo: 'ESTAR: Estado resultante, localización espacial y circunstancia',
      usos: [
        { uso: 'Localización de cosas y personas en el espacio', ej: 'Madrid está en el centro. Las llaves están sobre la mesa.' },
        { uso: 'Estados físicos y de salud', ej: 'Estoy cansado. El niño está enfermo.' },
        { uso: 'Estados anímicos y psicológicos', ej: 'Estamos muy contentos con la noticia.' },
        { uso: 'Acciones en desarrollo con gerundio', ej: 'Está lloviendo a cántaros. Estamos estudiando.' },
        { uso: 'Estado civil o situación circunstancial', ej: 'Está casado. La ventana está abierta (estado resultante).' },
      ],
    },
    cambioDeSignificado: [
      { adjetivo: 'listo', ser: 'Es listo (= inteligente, astuto)', estar: 'Está listo (= preparado para salir)' },
      { adjetivo: 'bueno', ser: 'Es bueno (= bondadoso / de buena calidad)', estar: 'Está bueno (= sabroso al paladar / atractivo)' },
      { adjetivo: 'malo', ser: 'Es malo (= malvado / pésima calidad)', estar: 'Está malo (= enfermo / estropeado o agrio)' },
      { adjetivo: 'rico', ser: 'Es rico (= posee mucho dinero)', estar: 'Está rico (= plato delicioso al comerlo)' },
      { adjetivo: 'verde', ser: 'Es verde (= de color verde)', estar: 'Está verde (= fruta no madura aún / persona inexperta)' },
      { adjetivo: 'negro', ser: 'Es negro (= color negro / raza)', estar: 'Está negro (= furioso, enfadado / muy bronceado)' },
    ],
    distincionHaberEstar: {
      titulo: 'Distinción crucial: HAY (existencia) vs. ESTÁ / ESTÁN (localización)',
      explicacion:
        'Se utiliza «HAY» (forma impersonal de haber) con artículos indeterminados (un, una) o sin artículo para constatar la pura existencia de algo no identificado. Se utiliza «ESTÁ / ESTÁN» con artículos determinados (el, la, los, las) o nombres propios para ubicar algo ya conocido.',
      ejemplos: [
        '«Hay una farmacia cerca de aquí.» (Existence d\'une pharmacie non spécifiée)',
        '«La farmacia de guardia está al final de la calle.» (Localisation de la pharmacie connue)',
      ],
    },
  },

  // =========================================================================
  // PARTE 11 — LAS PERÍFRASIS VERBALES
  // =========================================================================
  parte11: {
    introduccion:
      'Una perífrasis verbal es la unión de dos o más verbos que funcionan como una única unidad predicativa: Verbo auxiliar conjugado + (nexo: que, de, a) + Verbo principal en infinitivo, gerundio o participio.',
    categorias: [
      {
        nombre: 'Perífrasis de Futuro e Intención',
        formula: 'IR A + Infinitivo',
        uso: 'Expresa un futuro inmediato, planificado o con evidencia en el presente.',
        ejemplo: '«Voy a estudiar toda la tarde.» (Je vais étudier)',
      },
      {
        nombre: 'Perífrasis de Obligación personal',
        formula: 'TENER QUE + Infinitivo',
        uso: 'Obligación o necesidad ineludible impuesta por las circunstancias.',
        ejemplo: '«Tenemos que entregar el proyecto hoy.» (Nous devons rendre)',
      },
      {
        nombre: 'Perífrasis de Obligación impersonal',
        formula: 'HAY QUE + Infinitivo',
        uso: 'Norma general aplicable a todo el mundo sin sujeto específico.',
        ejemplo: '«Hay que respetar las normas de tráfico.» (Il faut respecter)',
      },
      {
        nombre: 'Perífrasis de Probabilidad o Hipótesis',
        formula: 'DEBER DE + Infinitivo',
        uso: 'Conjetura, sospecha o deducción lógica del hablante.',
        ejemplo: '«Son las diez; debe de estar durmiendo.» (Il doit probablement dormir)',
      },
      {
        nombre: 'Perífrasis de Acción recién terminada',
        formula: 'ACABAR DE + Infinitivo',
        uso: 'Equivale al «venir de + infinitif» francés: acción consumada hace instantes.',
        ejemplo: '«Acabo de comer una manzana deliciosa.» (Je viens de manger)',
      },
      {
        nombre: 'Perífrasis de Reiteración',
        formula: 'VOLVER A + Infinitivo',
        uso: 'Indica la repetición de un acto que ya había ocurrido.',
        ejemplo: '«Vuelvo a leer este capítulo para entenderlo mejor.» (Je relis)',
      },
      {
        nombre: 'Perífrasis de Acción continua',
        formula: 'ESTAR + Gerundio',
        uso: 'Acción que se desarrolla en el momento mismo de la enunciación.',
        ejemplo: '«Estamos aprendiendo las perífrasis verbales.» (Nous sommes en train d\'apprendre)',
      },
    ],
  },

  // =========================================================================
  // PARTE 12 — LA VOZ PASIVA Y LAS CONSTRUCCIONES CON «SE»
  // =========================================================================
  parte12: {
    introduccion:
      'En español la voz pasiva tradicional con SER es mucho menos frecuente que en francés o inglés. El español prefiere sistemáticamente la «pasiva refleja» o las construcciones impersonales con el pronombre SE.',
    tipos: [
      {
        nombre: 'Pasiva Analítica (SER + Participio concordado)',
        formula: 'Sujeto paciente + SER + Participio (-ado/-ido concordado) + por + Agente',
        uso: 'Se reserva casi exclusivamente para el registro periodístico, histórico o literario.',
        ejemplo: '«El Quijote fue escrito por Cervantes en 1605.»',
      },
      {
        nombre: 'Pasiva Refleja con SE (Uso cotidiano mayoritario)',
        formula: 'SE + Verbo en 3ª persona (singular o plural) + Sujeto paciente inanimado',
        uso: 'El verbo concuerda rigurosamente en número con la cosa producida o vendida.',
        ejemplo: '«Se vende piso en el centro.» (singular) / «Se venden pisos en el centro.» (plural)',
      },
      {
        nombre: 'Impersonal con SE',
        formula: 'SE + Verbo siempre en 3ª persona del singular',
        uso: 'No existe sujeto gramatical. Se generaliza una experiencia humana.',
        ejemplo: '«En España se vive muy bien.» / «Se trabaja con ganas.»',
      },
    ],
  },

  // =========================================================================
  // PARTE 13 — ERRORES FRECUENTES Y FALSOS AMIGOS
  // =========================================================================
  parte13: {
    introduccion:
      'Análisis lingüístico de los errores más comunes cometidos por estudiantes extranjeros en la conjugación española, con explicaciones razonadas de la RAE.',
    lista: [
      {
        mal: 'Yo soy cansado',
        bien: 'Yo estoy cansado',
        explicacion: 'El cansancio es un estado físico transitorio y accidental, jamás una propiedad identitaria o permanente; por tanto, exige obligatoriamente ESTAR.',
        fr: 'Pour exprimer la fatigue physique, on utilise toujours « estar » : « Estoy cansado ».',
      },
      {
        mal: 'Nosotros sabimos la lección',
        bien: 'Nosotros sabemos la lección',
        explicacion: '«Saber» es un verbo de la 2ª conjugación (-er). Su desinencia de 1ª persona del plural es regular: -emos («sabemos»).',
        fr: 'Saber est du 2e groupe en -er : la terminaison est -emos (« sabemos »).',
      },
      {
        mal: 'Yo sabo la verdad',
        bien: 'Yo sé la verdad',
        explicacion: 'La primera persona singular del presente de indicativo de «saber» es irregular: «yo sé», con tilde diacrítica.',
        fr: 'La première personne de « saber » est « sé » avec accent diacritique.',
      },
      {
        mal: 'Ellas han llegadas tarde',
        bien: 'Ellas han llegado tarde',
        explicacion: 'En los tiempos compuestos con el auxiliar HABER, el participio es 100% INVARIABLE en español. No concuerda con el género ni con el plural.',
        fr: 'Le participe passé avec « haber » ne s\'accorde JAMAIS en genre ni en nombre en espagnol.',
      },
      {
        mal: 'El concierto está en el estadio',
        bien: 'El concierto es en el estadio',
        explicacion: 'Los eventos, acontecimientos o celebraciones se ubican en el espacio y en el tiempo con el verbo SER, nunca con estar.',
        fr: 'Pour localiser un événement (fête, concert, match), on emploie « ser » : « El concierto es en... ».',
      },
      {
        mal: 'Yo pienso de salir ahora',
        bien: 'Pienso salir ahora',
        explicacion: 'El verbo «pensar» con valor de intención rige directamente un infinitivo sin preposición: «pensar + infinitivo» (pensar hacer algo).',
        fr: '« Penser faire quelque chose » se traduit directement par « pensar + infinitif » sans « de ».',
      },
      {
        mal: 'Yo me recuerdo de su nombre',
        bien: 'Me acuerdo de su nombre / Recuerdo su nombre',
        explicacion: 'No se debe cruzar la sintaxis de «acordarse de» (pronominal con de) con «recordar» (transitivo directo sin preposición).',
        fr: 'On dit « me acuerdo de » (avec de) OU « recuerdo » (direct sans de), jamais *me recuerdo de.',
      },
      {
        mal: 'Habían muchas personas en la calle',
        bien: 'Había muchas personas en la calle',
        explicacion: 'El verbo HABER con sentido de existencia es estrictamente IMPERSONAL. «Muchas personas» es el complemento directo, no el sujeto, por lo que el verbo debe permanecer en 3ª singular («había»).',
        fr: 'Haber impersonnel reste toujours au singulier : « Había muchas personas ».',
      },
      {
        mal: 'Voy a preguntar un café al camarero',
        bien: 'Voy a pedir un café al camarero',
        explicacion: '«Preguntar» significa hacer una pregunta o pedir una información. Para solicitar un objeto o comida se utiliza «pedir» (commander / demander un service).',
        fr: '« Preguntar » = poser une question. Pour commander un café ou solliciter quelque chose, on utilise « pedir ».',
      },
    ],
  },

  // =========================================================================
  // PARTE 14 — GUÍA DEFINITIVA DE LOS TIEMPOS DEL PASADO
  // =========================================================================
  parte14: {
    introduccion:
      'El contraste entre los diferentes tiempos del pasado es el núcleo del aprendizaje intermedio y avanzado en español. Cada tiempo cumple una función aspectual única y se asocia a marcadores temporales precisos.',
    tiempos: [
      {
        nombre: 'Pretérito Perfecto Simple (Indefinido)',
        formas: 'hablé / comí / viví',
        valorAspectual: 'Acción puntual, delimitada, cerrada y concluida en una unidad temporal pasada que ya no incluye el momento presente.',
        marcadores: ['ayer (hier)', 'anoche (hier soir)', 'la semana pasada (la semaine dernière)', 'el año pasado', 'en 1998', 'hace tres días'],
        ejemplo: '«Ayer compré una bicicleta nueva y visité a mis abuelos.»',
        ejemploFr: 'Hier j\'ai acheté un vélo neuf et j\'ai rendu visite à mes grands-parents.',
      },
      {
        nombre: 'Pretérito Imperfecto',
        formas: 'hablaba / comía / vivía',
        valorAspectual: 'Descripción del contexto, estados continuos, acciones habituales o repetidas en el pasado, y acciones en desarrollo interrumpidas por otra.',
        marcadores: ['siempre (toujours)', 'todos los días (tous les jours)', 'mientras (pendant que)', 'de niño / cuando era pequeño', 'antes'],
        ejemplo: '«Cuando era niño, jugaba en la calle mientras mi madre cocinaba.»',
        ejemploFr: 'Quand j\'étais enfant, je jouais dans la rue pendant que ma mère cuisinait.',
      },
      {
        nombre: 'Pretérito Perfecto Compuesto',
        formas: 'he hablado / he comido / he vivido',
        valorAspectual: 'Acción concluida pero situada en una unidad de tiempo que aún incluye el presente, o experiencia vital sin fecha concreta.',
        marcadores: ['hoy (aujourd\'hui)', 'esta mañana', 'esta semana', 'este año', 'últimamente', 'alguna vez', 'nunca (jusqu\'à présent)'],
        ejemplo: '«Esta semana he estudiado mucho para el examen de lingüística.»',
        ejemploFr: 'Cette semaine j\'ai beaucoup étudié pour l\'examen de linguistique.',
      },
      {
        nombre: 'Pretérito Pluscuamperfecto',
        formas: 'había hablado / había comido / había vivido',
        valorAspectual: 'Acción pasada que ocurrió con anterioridad a otra acción también pasada (el pasado del pasado).',
        marcadores: ['ya (déjà)', 'todavía no (pas encore)', 'cuando llegó...'],
        ejemplo: '«Cuando llegué a la estación de tren, el convoy ya había partido.»',
        ejemploFr: 'Quand je suis arrivé à la gare, le train était déjà parti.',
      },
    ],
    ejemploContrasteIntegrado: {
      oracion: 'Ayer, mientras leía tranquilamente en mi habitación, sonó el teléfono: era mi hermana, que me llamaba para decirme que había ganado una beca.',
      analisis: [
        '«leía»: Imperfecto (acción de fondo en desarrollo).',
        '«sonó»: Indefinido (acción puntual que irrumpe y corta el fondo).',
        '«era»: Imperfecto (descripción de la identidad de la persona al teléfono).',
        '«llamaba»: Imperfecto continuo.',
        '«había ganado»: Pluscuamperfecto (la obtención de la beca ocurrió ANTES de la llamada).',
      ],
    },
  },

  // =========================================================================
  // EJERCICIOS COMPLETOS Y AUTOEVALUACIÓN MULTI-NIVEL
  // =========================================================================
  autoevaluacion: {
    principiante: [
      {
        id: 'ver-a1-1',
        tipo: 'qcm',
        pregunta: '¿Cuál es la forma correcta del presente de indicativo: «Nosotros ___ español»?',
        opciones: ['hablo', 'hablas', 'hablamos', 'hablan'],
        correcta: 2,
        explicacion: 'Para el sujeto «nosotros», la terminación regular de 1ª conjugación (-ar) es -amos: «hablamos».',
      },
      {
        id: 'ver-a1-2',
        tipo: 'completar',
        pregunta: 'Elige el verbo correcto: «Hoy María ___ enferma y no puede asistir a clase».',
        opciones: ['es', 'está', 'ser', 'son'],
        correcta: 1,
        explicacion: 'Estar enfermo es un estado de salud transitorio, por lo que se emplea rigurosamente «está».',
      },
      {
        id: 'ver-a1-3',
        tipo: 'vf',
        pregunta: 'Verdadero o Falso: En español, el participio de los tiempos compuestos concuerda con el sujeto femenino (ej. *«Ellas han comidas»).',
        opciones: ['Verdadero', 'Falso'],
        correcta: 1,
        explicacion: 'Falso. El participio tras el auxiliar haber es siempre invariable en español: «Ellas han comido».',
      },
      {
        id: 'ver-a1-4',
        tipo: 'qcm',
        pregunta: '¿Cuál es la terminación de infinitivo del verbo «escribir» y a qué grupo pertenece?',
        opciones: ['-ar (1ª conjugación)', '-er (2ª conjugación)', '-ir (3ª conjugación)', '-ir (1ª conjugación)'],
        correcta: 2,
        explicacion: '«Escribir» termina en -ir, por lo que pertenece a la 3ª conjugación canónica.',
      },
    ],
    intermedio: [
      {
        id: 'ver-a2-1',
        tipo: 'qcm',
        pregunta: '¿Cuál es la 1ª persona del plural («nosotros») del verbo con cambio vocálico «dormir» en presente?',
        opciones: ['duermemos', 'dormimos', 'duermimos', 'dormemos'],
        correcta: 1,
        explicacion: '«Dormir» es de 3ª conjugación (-ir) y la persona «nosotros» NUNCA diptonga: «dormimos».',
      },
      {
        id: 'ver-a2-2',
        tipo: 'identificar',
        pregunta: 'En «El profesor está aburrido», ¿qué significa exactamente la oración?',
        opciones: [
          'El profesor es una persona tediosa por naturaleza que aburre a los demás.',
          'El profesor siente aburrimiento en este momento concreto.',
          'El profesor da clases divertidas.',
          'Es una frase agramatical en español.',
        ],
        correcta: 1,
        explicacion: '«Estar aburrido» indica un estado anímico momentáneo. Si dijéramos «Es aburrido», describiría un rasgo de personalidad que cansa a los alumnos.',
      },
      {
        id: 'ver-a2-3',
        tipo: 'corregir',
        pregunta: 'Señala la forma irregular correcta de 1ª persona del singular del presente de «poner»:',
        opciones: ['pono', 'pongo', 'puesto', 'pongoe'],
        correcta: 1,
        explicacion: '«Poner» tiene una 1ª persona irregular en -go: «yo pongo».',
      },
      {
        id: 'ver-a2-4',
        tipo: 'qcm',
        pregunta: 'Completa con el tiempo del pasado adecuado: «Ayer a las tres de la tarde ___ un café con Lucía».',
        opciones: ['tomaba', 'tomé', 'he tomado', 'había tomado'],
        correcta: 1,
        explicacion: 'El marcador «ayer» delimita una unidad de tiempo concluida y cerrada en el pasado: exige el Pretérito Indefinido («tomé»).',
      },
    ],
    avanzado: [
      {
        id: 'ver-b1-1',
        tipo: 'analisis',
        pregunta: '¿Qué valor temporal y aspectual tiene el verbo en «Cuando llegué a la estación, el tren ya había salido»?',
        opciones: [
          'Pretérito imperfecto de indicativo (hábito pasado)',
          'Pretérito pluscuamperfecto de indicativo (acción pasada anterior a otra acción también pasada)',
          'Condicional simple de posibilidad',
          'Pretérito perfecto compuesto de experiencia vital',
        ],
        correcta: 1,
        explicacion: '«Había salido» es pretérito pluscuamperfecto: sitúa la salida del tren como un hecho terminado con anterioridad a la llegada del hablante.',
      },
      {
        id: 'ver-b1-2',
        tipo: 'qcm',
        pregunta: '¿En cuál de las siguientes oraciones es OBLIGATORIO el uso del modo subjuntivo?',
        opciones: [
          'Sé con certeza que ellos vienen mañana.',
          'Veo claramente que estás cansado.',
          'Dudo mucho que ellos vengan mañana a la reunión.',
          'Creo firmemente que tenemos razón.',
        ],
        correcta: 2,
        explicacion: 'El verbo «dudar» expresa incertidumbre en la oración principal afirmativa, lo que exige obligatoriamente el modo subjuntivo en la subordinada: «vengan».',
      },
      {
        id: 'ver-b1-3',
        tipo: 'qcm',
        pregunta: '¿Cuál es la forma correcta del pretérito indefinido de 3ª persona plural de «decir»?',
        opciones: ['dijieron', 'dijeron', 'decieron', 'dicieron'],
        correcta: 1,
        explicacion: 'En los pretéritos fuertes con raíz en -j (dij-, traj-, conduj-), la terminación de 3ª persona del plural pierde la «i»: se dice «dijeron», «trajeron», «condujeron» (nunca *dijieron).',
      },
    ],
  },

  // =========================================================================
  // FICHA DE SÍNTESIS A4 DESCARGABLE
  // =========================================================================
  resumenDescargable: {
    titulo: 'Ficha de Síntesis: El Verbo',
    nivel: 'Niveles A1–B2',
    definicionClave:
      'Palabra variable núcleo del predicado que expresa acción, proceso, estado o existencia con flexión morfológica en tiempo, aspecto, modo, persona y número.',
    puntosClave: [
      'Tres conjugaciones canónicas: 1ª en -ar (la más numerosa y productiva), 2ª en -er y 3ª en -ir.',
      'Formas no personales: Infinitivo (-ar/-er/-ir, valor de sustantivo), Gerundio (-ando/-iendo, valor adverbial/continuo) y Participio (-ado/-ido, valor adjetival y auxiliar).',
      'Tres modos: Indicativo (hechos reales), Subjuntivo (deseos, dudas e hipótesis) e Imperativo (órdenes directas).',
      'Regla definitiva SER vs. ESTAR: SER para identidad, profesión, origen, cualidad definitoria y eventos; ESTAR para localización de objetos, estados físicos/anímicos transitorios y perífrasis continuas.',
      'Diptongación: e → ie, o → ue, u → ue en personas tónicas (yo, tú, él, ellos). Las personas nosotros y vosotros NUNCA diptongan.',
      'Tiempos compuestos con HABER: el participio es 100% INVARIABLE en español («han comido», «han llegado»).',
      'Pretéritos del indicativo: Indefinido (ayer/cerrado), Imperfecto (descripción/hábito), Perfecto compuesto (hoy/período abierto) y Pluscuamperfecto (anterioridad en el pasado).',
      'Perífrasis clave: IR A + inf. (futuro inmediato), TENER QUE + inf. (obligación), ACABAR DE + inf. (recién terminado) y ESTAR + gerundio (acción en curso).',
    ],
    reglasDeOro: [
      'NUNCA digas «yo soy cansado»: di siempre «estoy cansado».',
      'Los eventos se ubican con SER: «El concierto es en el estadio» (nunca *está).',
      'No hagas concordar el participio con haber (*ellas han llegadas es incorrecto).',
      'En pretéritos en -j: dijeron, trajeron (sin -i- en 3ª plural).',
    ],
    ejemplosMemoria: [
      { esp: 'yo hablo / nosotros hablamos', fr: 'je parle / nous parlons' },
      { esp: 'soy estudiante / estoy cansado', fr: 'je suis étudiant / je suis fatigué' },
      { esp: 'yo duermo / nosotros dormimos', fr: 'je dors / nous dormons' },
      { esp: 'ayer comí / hoy he comido', fr: 'hier j\'ai mangé / aujourd\'hui j\'ai mangé' },
      { esp: 'vamos a estudiar', fr: 'nous allons étudier' },
    ],
  },

  // =========================================================================
  // RETROCOMPATIBILIDAD CON TESTS EXISTENTES Y MÓDULOS GLOBALES
  // =========================================================================
  definicion: 'El verbo es la palabra que expresa una acción, un estado o un proceso.',
  definicionFr: 'Le verbe est le mot qui exprime une action, un état ou un processus.',
  truco: 'Truco para principiantes: si puedes conjugarlo con «yo», «tú», «él» (yo hablo, tú hablas), es un verbo.',
  trucoFr: 'Astuce débutant : si on peut le conjuguer (yo hablo, tú hablas), c\'est un verbe.',
  explicacion: [
    'Los verbos en infinitivo terminan en -ar (1ª conjugación), -er (2ª) o -ir (3ª).',
    'El verbo cambia según la persona (yo, tú, él...) y el tiempo (presente, pasado, futuro).',
    'En español existen dos verbos para el francés «être» : «ser» (esencia, identidad) y «estar» (estado, lugar).',
  ],
  explicacionFr: [
    'Les verbes à l\'infinitif se terminent par -ar, -er ou -ir.',
    'Le verbe varie selon la personne et le temps.',
    'L\'espagnol distingue « ser » (essence, identité) et « estar » (état passager, localisation).',
  ],
  ejemplos: ['hablar', 'comer', 'vivir', 'ser', 'estar', 'tener', 'hacer'],
  frases: [
    { pre: 'Nosotros ', palabra: 'hablamos', post: ' español todos los días.', traduccionFr: 'Nous parlons espagnol tous les jours.' },
    { pre: 'Ella ', palabra: 'come', post: ' una manzana.', traduccionFr: 'Elle mange une pomme.' },
    { pre: 'Yo ', palabra: 'vivo', post: ' en Madrid.', traduccionFr: 'J\'habite à Madrid.' },
    { pre: 'Hoy ', palabra: 'estoy', post: ' muy contento con el resultado.', traduccionFr: 'Aujourd\'hui je suis très content du résultat.' },
  ],
  tipos: [
    { nombre: '1ª conjugación (-ar)', nombreFr: '1er groupe (-ar)', descripcion: 'Verbos cuyo infinitivo termina en -ar.', descripcionFr: 'Verbes terminés en -ar.', ejemplos: ['cantar', 'viajar', 'amar'] },
    { nombre: '2ª conjugación (-er)', nombreFr: '2e groupe (-er)', descripcion: 'Verbos cuyo infinitivo termina en -er.', descripcionFr: 'Verbes terminés en -er.', ejemplos: ['comer', 'beber', 'aprender'] },
    { nombre: '3ª conjugación (-ir)', nombreFr: '3e groupe (-ir)', descripcion: 'Verbos cuyo infinitivo termina en -ir.', descripcionFr: 'Verbes terminés en -ir.', ejemplos: ['vivir', 'escribir', 'abrir'] },
  ],
  tabla: {
    cabeceras: ['Pronombre', 'Hablar (-ar)', 'Comer (-er)', 'Vivir (-ir)'],
    filas: [
      ['yo', 'hablo', 'como', 'vivo'],
      ['tú', 'hablas', 'comes', 'vives'],
      ['él / ella / usted', 'habla', 'come', 'vive'],
      ['nosotros / nosotras', 'hablamos', 'comemos', 'vivimos'],
      ['ellos / ellas / ustedes', 'hablan', 'comen', 'viven'],
    ],
  },
  tablaTitulo: 'Presente de indicativo (verbos regulares)',
  errores: [
    { mal: 'yo soy cansado', bien: 'yo estoy cansado', explicacion: '«Cansado» es un estado físico puntual, no una cualidad esencial; por eso se usa «estar».', explicacionFr: 'Pour un état passager (fatigue), on utilise « estar », jamais « ser ».' },
    { mal: 'nosotros hablais', bien: 'nosotros hablamos', explicacion: '«-áis» corresponde a «vosotros». Para «nosotros» la desinencia es «-amos».', explicacionFr: 'Pour « nosotros », la terminaison est -amos (« hablamos »).' },
  ],
  ejercicio: [
    { pregunta: '¿Cuál de estas palabras es un verbo en infinitivo?', opciones: ['rápido', 'comer', 'mesa', 'ayer'], correcta: 1, explicacion: '«Comer» es un verbo en infinitivo (2ª conjugación).' },
    { pregunta: 'Completa: «Ellos ___ en una casa grande».', opciones: ['vivo', 'vives', 'vive', 'viven'], correcta: 3, explicacion: 'La forma de «ellos» para vivir en presente es «viven».' },
    { pregunta: '¿Cómo se dice correctamente «Je suis fatigué»?', opciones: ['Soy cansado', 'Estoy cansado', 'Tengo cansado', 'Hago cansado'], correcta: 1, explicacion: 'Para estados físicos o anímicos temporales se utiliza siempre el verbo «estar».' },
  ],
}
