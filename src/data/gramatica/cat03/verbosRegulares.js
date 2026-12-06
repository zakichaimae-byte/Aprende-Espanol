export const VERB_05_VERBOS_REGULARES = {
  id: 'verb-05-verbos-regulares',
  categoria: 'verbos-conjugacion',
  titulo: 'Los verbos regulares',
  nivel: 'A1',
  duracion: '25 min',
  descripcion: 'Tabla completa y método infalible para conjugar todos los verbos regulares en -ar, -er e -ir en presente de indicativo.',
  objetivos: [
    'Mémoriser durablement les trois jeux de terminaisons régulières en -ar, -er et -ir au présent.',
    'Repérer les similitudes entre -er et -ir pour économiser son effort de mémorisation.',
    'Placer correctement l’accent tonique oral et l’accent écrit de « vosotros » (habláis, coméis, vivís).',
    'Conjuguer spontanément des dizaines de verbes réguliers du quotidien (trabajar, beber, abrir...).',
  ],
  introduccion: [
    'Voici la clé qui va vous ouvrir les portes de milliers de verbes espagnols d’un seul coup ! Un verbe est dit « regular » (régulier) lorsque sa racine ne change jamais d’une seule lettre et qu’il suit exactement les terminaisons modèles de sa famille (-ar, -er ou -ir).',
    'Les trois modèles universels sont : HABLAR (parler, -ar), COMER (manger, -er) et VIVIR (vivre, -ir). Si vous savez conjuguer ces trois verbes, vous savez automatiquement conjuguer viajar, estudiar, trabajar, comprar, aprender, beber, leer, escribir, abrir, recibir et des milliers d’autres !',
    'Mieux encore : vous allez remarquer que le 2e groupe (-er) et le 3e groupe (-ir) sont presque jumeaux au présent de l’indicatif. Ils ne diffèrent qu’à deux personnes (nosotros et vosotros).',
  ],
  definicionEs:
    'Los verbos regulares son aquellos cuya raíz permanece invariable en todas las formas y que toman las desinencias modelo de las conjugaciones -ar, -er o -ir.',
  definicionFr:
    'Les verbes réguliers sont ceux dont le radical reste invariable à toutes les formes et qui prennent les terminaisons modèles des conjugaisons -ar, -er ou -ir.',
  explicacionFr: [
    'Comment conjuguer n’importe quel verbe régulier en 3 secondes ?',
    'Étape 1 : Prenez l’infinitif et coupez la terminaison (-ar, -er ou -ir). Exemple : trabajar → trabaj- ; beber → beb- ; escribir → escrib-.',
    'Étape 2 : Ajoutez la terminaison selon la personne et la voyelle thématique du groupe :',
    '• Règle universelle pour « yo » : les trois groupes terminent TOUS en « -o » ! (hablo, como, vivo).',
    '• Groupe -AR : la voyelle dominante est le A → -o, -as, -a, -amos, -áis, -an.',
    '• Groupe -ER : la voyelle dominante est le E → -o, -es, -e, -emos, -éis, -en.',
    '• Groupe -IR : identique à -ER partout, SAUF à nosotros (-imos) et vosotros (-ís) → -o, -es, -e, -imos, -ís, -en.',
    'Étape 3 (prononciation) : L’accent tonique tombe sur la syllabe du radical pour yo, tú, él, ellos (HA-blo, HA-blas, HA-bla, HA-blan) et glisse sur la terminaison pour nosotros et vosotros (ha-BLA-mos, ha-BLÁIS). C’est pour cela que vosotros porte toujours un accent écrit !',
  ],
  reglas: [
    'La 1.ª persona del singular (yo) termina SIEMPRE en -o en los verbos regulares de las tres conjugaciones: hablo, como, vivo.',
    'Las conjugaciones -er e -ir comparten exactamente las mismas terminaciones en yo (-o), tú (-es), él/ella/usted (-e) y ellos/ustedes (-en).',
    'Solo nosotros y vosotros distinguen -er de -ir: comemos / coméis frente a vivimos / vivís.',
    'La forma «vosotros» lleva siempre tilde gráfica en presente: habláis, coméis, vivís (para conservar el acento en la terminación).',
    '¡Cuidado ortográfico! Verbos acabados en -ger o -gir (coger, elegir) o -guir (distinguir) cambian g→j o gu→g solo en «yo» para mantener el sonido (cojo, elijo, distingo), pero siguen el mismo esquema de desinencias.',
  ],
  tablas: [
    {
      titulo: 'Tableau maître du présent régulier (-AR, -ER, -IR)',
      conAudio: true,
      columnaAudio: 1,
      cabeceras: ['Pronombre', '1.ª: HABLAR (-ar)', '2.ª: COMER (-er)', '3.ª: VIVIR (-ir)'],
      filas: [
        ['yo', 'habl-o', 'com-o', 'viv-o'],
        ['tú', 'habl-as', 'com-es', 'viv-es'],
        ['él / ella / usted', 'habl-a', 'com-e', 'viv-e'],
        ['nosotros / -as', 'habl-amos', 'com-emos', 'viv-imos'],
        ['vosotros / -as', 'habl-áis', 'com-éis', 'viv-ís'],
        ['ellos / ellas / ustedes', 'habl-an', 'com-en', 'viv-en'],
      ],
    },
    {
      titulo: 'Autres verbes réguliers très utiles pour s’entraîner',
      conAudio: true,
      columnaAudio: 0,
      cabeceras: ['Verbo', 'Conjugación', 'yo / tú / él', 'nosotros / vosotros / ellos'],
      filas: [
        ['trabajar (travailler)', '-ar', 'trabajo, trabajas, trabaja', 'trabajamos, trabajáis, trabajan'],
        ['estudiar (étudier)', '-ar', 'estudio, estudias, estudia', 'estudiamos, estudiáis, estudian'],
        ['aprender (apprendre)', '-er', 'aprendo, aprendes, aprende', 'aprendemos, aprendéis, aprenden'],
        ['leer (lire)', '-er', 'leo, lees, lee', 'leemos, leéis, leen'],
        ['escribir (écrire)', '-ir', 'escribo, escribes, escribe', 'escribimos, escribís, escriben'],
        ['abrir (ouvrir)', '-ir', 'abro, abres, abre', 'abrimos, abrís, abren'],
      ],
    },
  ],
  seccionesDetalladas: [
    {
      titulo: 'La prononciation correcte des terminaisons (surtout -an/-en et -áis/-éis)',
      items: [
        {
          clave: '3.ª plural (-an / -en) : on prononce le N !',
          afi: '[ˈaβlan] / [ˈkomen]',
          ejemploAudio: 'Ellos hablan muy bien y comen temprano.',
          explicacion: 'Contrairement au français où « ils parlent » est muet sur -ent, en espagnol le -n final s’entend nettement : ha-blan, co-men, vi-ven. Ne déplacez pas l’accent vers la fin : on dit HA-blan, jamais *ha-BLAN.',
          ejemplos: [
            { es: 'Mis padres trabajan mucho y descansan el domingo.', fr: 'Mes parents travaillent beaucoup et se reposent le dimanche.' },
          ],
        },
        {
          clave: 'Vosotros (-áis / -éis / -ís)',
          afi: '[aˈβlajs] / [koˈmejs] / [biˈβis]',
          ejemploAudio: 'Vosotros habláis rápido, bebéis té y vivís lejos.',
          explicacion: 'Dans habláis et coméis, on appuie sur la voyelle accentuée (á / é) suivie du petit son « y » de -is : [a-BLÁÏS], [ko-MÉÏS]. Pour -ir, il n’y a qu’un seul « i » accentué : vi-VÍS.',
          ejemplos: [
            { es: '¿A qué hora abrís la tienda vosotros?', fr: 'À quelle heure ouvrez-vous le magasin ?' },
          ],
        },
      ],
    },
  ],
  comparacion: {
    titulo: 'Le point commun magique entre -ER et -IR',
    texto: 'Beaucoup de débutants pensent devoir retenir 18 terminaisons par cœur (6 × 3). En réalité, il n’y en a que 14 distinctes, et l’astuce est simple :',
    puntos: [
      'Apprenez -AR : -o, -as, -a, -amos, -áis, -an.',
      'Apprenez -ER : remplacez juste le « a » par « e » → -o, -es, -e, -emos, -éis, -en.',
      'Passez à -IR : gardez tout -ER intact, et changez seulement nosotros (-imos) et vosotros (-ís) !',
    ],
  },
  ejemplos: [
    { es: 'Mis primos viven en Sevilla y hablan tres idiomas.', fr: 'Mes cousins vivent à Séville et parlent trois langues.' },
    { es: 'Bebo mucha agua y como fruta todos los días.', fr: 'Je bois beaucoup d’eau et je mange des fruits tous les jours.' },
    { es: '¿A qué hora llegas tú a la estación?', fr: 'À quelle heure arrives-tu à la gare ?' },
    { es: 'Nosotros aprendemos vocabulario nuevo con tarjetas.', fr: 'Nous apprenons du nouveau vocabulaire avec des cartes.' },
    { es: 'Vosotros leéis periódicos españoles cada mañana.', fr: 'Vous lisez des journaux espagnols chaque matin.' },
    { es: 'Ellas abren las ventanas para que entre aire fresco.', fr: 'Elles ouvrent les fenêtres pour faire entrer l’air frais.' },
  ],
  errores: [
    {
      mal: 'Nosotros vivemos en París.',
      bien: 'Nosotros vivimos en París.',
      porque: 'En la 3.ª conjugación (-ir), la terminación de «nosotros» es siempre «-imos» (y nunca «-emos»).',
    },
    {
      mal: 'Ellos hablan → prononcer [ha-BLAN] ou [ha-blə].',
      bien: 'Prononcer [HA-blan] en appui sur la première syllabe.',
      porque: 'En español todas las formas de 3.ª plural en presente son llanas (acento en la penúltima sílaba) y se pronuncia claramente la -n.',
    },
    {
      mal: 'Tú comes muy bien → *Tú comas muy bien.',
      bien: 'Tú comes muy bien.',
      porque: '«Comer» es de la 2.ª conjugación (-er), por lo que en presente indicativo usa la vocal «e» (comes), no «a».',
    },
  ],
  ejerciciosFaciles: [
    {
      pregunta: 'Conjuga «aprender» en 3.ª persona del plural (ellos):',
      opciones: ['aprenden', 'aprendan', 'aprendon'],
      correcta: 0,
      explicacion: 'Para verbos regulares en -er, ellos termina en -en: aprenden.',
    },
    {
      pregunta: '¿Cuál es la forma correcta de «trabajar» con «yo»?',
      opciones: ['trabajo', 'trabaja', 'trabajas'],
      correcta: 0,
      explicacion: 'En los verbos regulares, «yo» termina siempre en -o.',
    },
    {
      pregunta: 'Conjuga «vivir» con «nosotros»:',
      opciones: ['vivimos', 'vivemos', 'vivamos'],
      correcta: 0,
      explicacion: '«Vivir» es de la 3.ª conjugación (-ir), que usa «-imos» para nosotros.',
    },
    {
      pregunta: 'Completa: «¿Tú ___ (beber) té verde o café?»',
      opciones: ['bebes', 'bebas', 'bebe'],
      correcta: 0,
      explicacion: 'Con «tú» en la 2.ª conjugación (-er), la desinencia es «-es».',
    },
  ],
  ejerciciosIntermedios: [
    {
      pregunta: 'Completa: «Vosotros ___ (leer) muy rápido en voz alta.»',
      opciones: ['leéis', 'leís', 'leáis'],
      correcta: 0,
      explicacion: '«Leer» (-er) en vosotros lleva -éis con tilde en la segunda e: leéis.',
    },
    {
      pregunta: 'Elige la opción correcta: «Mis compañeras ___ (escribir) los apuntes en su cuaderno.»',
      opciones: ['escriben', 'escriban', 'escribimos'],
      correcta: 0,
      explicacion: '«Mis compañeras» equivale a «ellas» (3.ª pers. plural); para -ir la terminación es -en.',
    },
    {
      pregunta: '¿En qué dos personas se diferencian las conjugaciones regulares -ER y -IR en presente?',
      opciones: ['nosotros y vosotros', 'yo y tú', 'él y ellos'],
      correcta: 0,
      explicacion: '-ER hace -emos / -éis, mientras que -IR hace -imos / -ís.',
    },
    {
      pregunta: 'Completa: «Usted ___ (abrir) la tienda a las nueve, ¿verdad?»',
      opciones: ['abre', 'abres', 'abren'],
      correcta: 0,
      explicacion: '«Usted» se conjuga en 3.ª persona del singular (-e).',
    },
  ],
  ejerciciosAvanzados: [
    {
      pregunta: 'Señala la serie donde los tres verbos están conjugados correctamente en «vosotros»:',
      opciones: ['cantáis, bebéis, abrís', 'cantáis, bebís, abréis', 'cantaís, bebeís, abriís'],
      correcta: 0,
      explicacion: 'Respectivamente -áis (-ar), -éis (-er) y -ís (-ir), todos con la tilde bien colocada.',
    },
    {
      pregunta: '¿Qué verbo cambia la «g» por «j» solo en «yo» para conservar el sonido [x]?',
      opciones: ['coger → cojo', 'comer → como', 'vivir → vivo'],
      correcta: 0,
      explicacion: 'Delante de -o, «g» sonaría suave (*cogo); por ortografía se escribe «cojo» (luego coges, coge...).',
    },
    {
      pregunta: 'Traduce sin pronombre: «Nous recevons les lettres et nous répondons aussitôt.»',
      opciones: [
        'Recibimos las cartas y contestamos enseguida.',
        'Recibemos las cartas y contestemos enseguida.',
        'Reciban las cartas y contesta enseguida.',
      ],
      correcta: 0,
      explicacion: '«Recibir» (-ir) → recibimos; «contestar» (-ar) → contestamos.',
    },
  ],
  ejercicios: [
    {
      pregunta: 'Conjuga «aprender» en 3.ª persona del plural (ellos):',
      opciones: ['aprenden', 'aprendan', 'aprendon'],
      correcta: 0,
      explicacion: 'Para verbos regulares en -er, ellos termina en -en: aprenden.',
    },
    {
      pregunta: 'Conjuga «vivir» en 1.ª persona del plural (nosotros):',
      opciones: ['vivimos', 'vivemos', 'vivamos'],
      correcta: 0,
      explicacion: 'La 3.ª conjugación (-ir) usa -imos en nosotros.',
    },
  ],
  testFinal: [
    {
      pregunta: '1. ¿Qué terminación corresponde a «nosotros» para el verbo «comprender»?',
      opciones: ['comprendemos', 'comprendimos', 'comprendamos'],
      correcta: 0,
      explicacion: '«Comprender» termina en -er, luego usa -emos en presente: comprendemos.',
    },
    {
      pregunta: '2. ¿Qué terminación corresponde a «vosotros» para «subir»?',
      opciones: ['subís', 'subéis', 'subáis'],
      correcta: 0,
      explicacion: '«Subir» (-ir) en vosotros termina en -ís con tilde.',
    },
    {
      pregunta: '3. Conjuga «descansar» para «ustedes»:',
      opciones: ['descansan', 'descansáis', 'descansen'],
      correcta: 0,
      explicacion: '«Ustedes» toma la 3.ª persona del plural (-an para los verbos en -ar).',
    },
  ],
  actividadOral: {
    instruccion: 'Écoutez la conjugaison rythmée des trois groupes et répétez sans oublier de prononcer la « -n » finale de « ellos » !',
    palabras: [
      { es: 'hablo, hablas, habla, hablamos, habláis, hablan', fr: 'conjugaison de hablar (-ar)' },
      { es: 'como, comes, come, comemos, coméis, comen', fr: 'conjugaison de comer (-er)' },
      { es: 'vivo, vives, vive, vivimos, vivís, viven', fr: 'conjugaison de vivir (-ir)' },
    ],
    frases: [
      'Estudiamos español, leemos novelas y escribimos mensajes cada día.',
      '¿Vosotros vivís en Madrid o trabajáis en Barcelona?',
      'Ellos aprenden muy rápido porque practican todos los días.',
    ],
  },
  resumen:
    'Quita -ar, -er o -ir para hallar la raíz y añade las terminaciones fijas: -AR (-o, -as, -a, -amos, -áis, -an), -ER (-o, -es, -e, -emos, -éis, -en) e -IR (-o, -es, -e, -imos, -ís, -en). Solo nosotros y vosotros distinguen -er de -ir.',
  disponible: true,
}
