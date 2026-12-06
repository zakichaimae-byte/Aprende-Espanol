export const VERB_03_PRONOMBRES_SUJETO = {
  id: 'verb-03-pronombres-sujeto',
  categoria: 'verbos-conjugacion',
  titulo: 'Los pronombres sujeto',
  nivel: 'A1',
  duracion: '20 min',
  descripcion: 'Yo, tú, vos, usted, él/ella, nosotros/-as, vosotros/-as, ellos/ellas y ustedes en España y América Latina.',
  objetivos: [
    'Connaître les pronoms personnels sujets au singulier et au pluriel et savoir comment ils accordent le verbe.',
    'Maîtriser le vouvoiement de politesse « usted / ustedes » et sa particularité grammaticale (3e personne).',
    'Distinguer les usages d’Espagne (tú / vosotros) et d’Amérique latine (tú ou vos / ustedes).',
    'Ne pas oublier l’accord au féminin de « nosotras », « vosotras » et « ellas ».',
  ],
  introduccion: [
    'Quand on passe du français à l’espagnol, trois surprises attendent généralement les débutants au sujet des pronoms personnels (« je, tu, il... »).',
    'Première surprise : le vouvoiement de politesse (« usted » au singulier, « ustedes » au pluriel) existe bel et bien, mais il ne se conjugue PAS à la 2e personne comme « vous » en français ! Il emprunte toujours les terminaisons de la 3e personne (celle de él/ella ou de ellos/ellas).',
    'Deuxième surprise : « nous » et « vous » changent de genre si tout le groupe est féminin (nosotras, vosotras). Troisième surprise : l’immense monde hispanophone n’utilise pas les mêmes pronoms pluriels des deux côtés de l’Atlantique (« vosotros » en Espagne contre « ustedes » partout en Amérique latine).',
  ],
  definicionEs:
    'Los pronombres personales sujeto representan a las tres personas del discurso que realizan la acción del verbo y determinan su concordancia en persona y número.',
  definicionFr:
    'Les pronoms personnels sujets désignent les personnes du discours qui accomplissent l’action du verbe et commandent son accord en personne et en nombre.',
  explicacionFr: [
    'Organisons tous les pronoms sujets par personne grammaticale :',
    '• 1re personne : « yo » (je) au singulier ; « nosotros » (nous, groupe masculin ou mixte) et « nosotras » (nous, uniquement des femmes) au pluriel.',
    '• 2e personne familière : « tú » (tu, avec accent écrit pour le distinguer de l’adjectif « tu » = ton/ta) en Espagne et dans la majeure partie de l’Amérique ; « vos » en Argentine, en Uruguay et dans plusieurs zones d’Amérique centrale (el voseo).',
    '• 2e personne pluriel familière : « vosotros / vosotras » en Espagne uniquement. Si deux ou plusieurs amies espagnoles parlent ensemble, on leur dit « vosotras ». S’il y a ne serait-ce qu’un garçon dans le groupe, on passe à « vosotros ».',
    '• Vouvoiement (traitement formel) : « usted » (vous, une seule personne : un inconnu, un client, une personne âgée) et « ustedes » (vous, plusieurs personnes). Bien qu’ils signifient « vous », ils se conjuguent avec la 3e personne du verbe (« Usted habla », « Ustedes hablan »).',
    '• 3e personne : « él » (il, avec accent écrit ≠ l’article « el »), « ella » (elle) au singulier ; « ellos » (ils / groupe mixte) et « ellas » (elles) au pluriel.',
  ],
  reglas: [
    '«Tú» (pronombre) y «él» (pronombre) llevan SIEMPRE tilde diacrítica para diferenciarse de «tu» (posesivo: tu casa) y «el» (artículo: el libro).',
    '«Usted» se conjuga siempre en 3.ª persona del singular (igual que él/ella) y «ustedes» en 3.ª del plural (igual que ellos/ellas).',
    '«Nosotras», «vosotras» y «ellas» se usan exclusivamente cuando todas las personas del grupo son mujeres.',
    'En España: vosotros/-as = informal plural · ustedes = formal plural.',
    'En toda América Latina (y Canarias): se usa «ustedes» para TODO plural, tanto formal como entre amigos o familiares.',
    'Recuerda que «it» (sujeto neutro inglés para objetos) NO existe como pronombre sujeto habitual: en español simplemente se omite el sujeto («Es barato», «Está roto»).',
  ],
  tablas: [
    {
      titulo: 'Tableau complet des pronoms sujets espagnols',
      conAudio: true,
      columnaAudio: 1,
      cabeceras: ['Personne', 'Pronom ES', 'Équivalent FR', 'Verbe modèle (hablar)', 'Note importante'],
      filas: [
        ['1.ª sing.', 'yo', 'je', 'hablo', 'Sans majuscule au milieu d’une phrase'],
        ['2.ª sing. fam.', 'tú (ou vos)', 'tu', 'hablas (vos hablás)', 'Accent obligatoire sur tú'],
        ['2.ª sing. form.', 'usted (Ud.)', 'vous (1 pers.)', 'habla', '3.ª pers. du singulier !'],
        ['3.ª sing.', 'él / ella', 'il / elle', 'habla', 'Accent sur él (≠ el libro)'],
        ['1.ª pl.', 'nosotros / nosotras', 'nous', 'hablamos', 'Féminin pluriel si 100 % femmes'],
        ['2.ª pl. fam. (Esp.)', 'vosotros / vosotras', 'vous (amis, Espagne)', 'habláis', 'Féminin si 100 % femmes'],
        ['2.ª pl. (Am. Lat. + form.)', 'ustedes (Uds.)', 'vous (pluriel)', 'hablan', '3.ª pers. du pluriel !'],
        ['3.ª pl.', 'ellos / ellas', 'ils / elles', 'hablan', 'Féminin si 100 % femmes'],
      ],
    },
  ],
  seccionesDetalladas: [
    {
      titulo: 'Zoom culturel : tú, usted, vosotros et vos dans le monde hispanique',
      items: [
        {
          clave: 'España : tú y vosotros / vosotras',
          afi: '[boˈsotɾos]',
          ejemploAudio: '¿Vosotras venís al cine esta noche?',
          explicacion: 'En Espagne, le tutoiement est très fréquent même dans les commerces ou avec de jeunes collègues. Pour parler à plusieurs amis ou membres de la famille, on dit « vosotros/-as ».',
          ejemplos: [
            { es: '¿Vosotras venís al cine esta noche?', fr: 'Vous venez au cinéma ce soir (entre amies, Espagne) ?' },
          ],
        },
        {
          clave: 'América Latina : ustedes para todos',
          afi: '[usˈteðes]',
          ejemploAudio: '¿Ustedes vienen al cine esta noche?',
          explicacion: 'De Mexico à Buenos Aires, « vosotros » ne s’emploie pas dans la langue courante. On dit « ustedes » aussi bien à un groupe de chefs d’entreprise qu’à ses propres enfants.',
          ejemplos: [
            { es: 'Chicos, ¿ustedes quieren más agua?', fr: 'Les enfants, vous voulez encore de l’eau ? (Amérique latine)' },
          ],
        },
        {
          clave: 'Río de la Plata : el voseo (vos)',
          afi: '[bos]',
          ejemploAudio: '¿De dónde sos vos?',
          explicacion: 'En Argentine, en Uruguay et dans d’autres régions latino-américaines, « tú » est remplacé par « vos » au singulier avec un accent sur la dernière syllabe au présent : vos hablás, vos tenés, vos sos (= tú eres).',
          ejemplos: [
            { es: '¿Vos hablás español desde hace tiempo?', fr: 'Tu parles espagnol depuis longtemps ? (Argentine/Uruguay)' },
          ],
        },
      ],
    },
  ],
  comparacion: {
    titulo: 'Attention à l’illusion du « vous » français !',
    texto: 'En français, « vous » s’accorde toujours en -ez (« Vous parlez »), qu’on parle à une seule personne vouvoyée ou à dix amis. En espagnol, il faut d’abord savoir : 1) Combien de personnes ? 2) Quel pays / quel degré de politesse ?',
    puntos: [
      '1 personne vouvoyée (partout) → usted + 3e pers. singulier : « ¿Tiene usted hora? »',
      'Plusieurs amis en Espagne → vosotros/-as + 2e pers. pluriel : « ¿Tenéis vosotros hora? »',
      'Plusieurs personnes (formel en Espagne, ou tout groupe en Amérique latine) → ustedes + 3e pers. pluriel : « ¿Tienen ustedes hora? »',
    ],
  },
  ejemplos: [
    { es: 'Nosotras somos arquitectas y trabajamos juntas en Bilbao.', fr: 'Nous sommes architectes (toutes des femmes) et nous travaillons ensemble à Bilbao.' },
    { es: 'Disculpe, señor, ¿usted sabe dónde está la estación?', fr: 'Excusez-moi, monsieur, savez-vous où se trouve la gare ?' },
    { es: 'Chicos, ¿vosotros vais a estudiar en la biblioteca hoy?', fr: 'Les amis, vous allez étudier à la bibliothèque aujourd’hui ? (Espagne)' },
    { es: 'Ustedes tienen una reserva para las nueve en punto.', fr: 'Vous avez une réservation pour neuf heures précises.' },
    { es: 'Él prefiere el té verde, pero ella toma café solo.', fr: 'Lui préfère le thé vert, mais elle prend du café noir.' },
    { es: '¿Vos tomás mate por la tarde en Buenos Aires?', fr: 'Tu bois du maté l’après-midi à Buenos Aires ? (voseo)' },
  ],
  errores: [
    {
      mal: '¿Usted hablas inglés?',
      bien: '¿Usted habla inglés?',
      porque: '«Usted» se conjuga siempre en 3.ª persona del singular (habla), nunca en 2.ª persona (hablas).',
    },
    {
      mal: 'Vosotros son muy amables.',
      bien: 'Vosotros sois muy amables. / Ustedes son muy amables.',
      porque: '«Vosotros» exige «sois» (2.ª pers. plural); «son» corresponde a «ustedes» o «ellos/ellas».',
    },
    {
      mal: 'El estudia medicina en tu universidad.',
      bien: 'Él estudia medicina en tu universidad.',
      porque: '«Él» pronombre lleva siempre tilde; sin tilde, «el» es un artículo (el libro).',
    },
  ],
  ejerciciosFaciles: [
    {
      pregunta: '¿Qué pronombre se usa en América Latina para dirigirse a un grupo de amigos?',
      opciones: ['ustedes', 'vosotros', 'tú'],
      correcta: 0,
      explicacion: 'En toda América Latina se utiliza «ustedes» tanto en registro formal como informal.',
    },
    {
      pregunta: 'Si Ana y Laura hablan de sí mismas, ¿qué pronombre utilizan?',
      opciones: ['nosotras', 'nosotros', 'vosotras'],
      correcta: 0,
      explicacion: 'Cuando el grupo de «nosotros» está formado solo por mujeres, se emplea «nosotras».',
    },
    {
      pregunta: '¿Cómo se escribe correctamente el pronombre sujeto «tu» en español?',
      opciones: ['tú (con tilde)', 'tu (sin tilde)', 'túo'],
      correcta: 0,
      explicacion: '«Tú» lleva tilde diacrítica para distinguirse del posesivo «tu» (tu amigo).',
    },
    {
      pregunta: '¿Qué pronombre traduce el «vous» de cortesía dirigido a UNA sola persona?',
      opciones: ['usted', 'ustedes', 'vosotros'],
      correcta: 0,
      explicacion: '«Usted» es el tratamiento formal en singular.',
    },
  ],
  ejerciciosIntermedios: [
    {
      pregunta: 'Completa con el verbo correcto: «Señora García, ¿___ (necesitar) ayuda con su equipaje?»',
      opciones: ['usted necesita', 'usted necesitas', 'vosotros necesitáis'],
      correcta: 0,
      explicacion: '«Usted» concuerda siempre con la 3.ª persona del singular («necesita»).',
    },
    {
      pregunta: 'Un grupo de nueve chicas y un chico hablan de ellos mismos. ¿Qué pronombre corresponde?',
      opciones: ['nosotros', 'nosotras', 'ellas'],
      correcta: 0,
      explicacion: 'Basta la presencia de un varón en el grupo para emplear la forma masculina inclusiva «nosotros».',
    },
    {
      pregunta: 'Completa en español peninsular (entre amigos): «Chicas, ¿___ (comer) en casa hoy?»',
      opciones: ['vosotras coméis', 'vosotras comen', 'ustedes coméis'],
      correcta: 0,
      explicacion: 'En España, con un grupo de amigas se usa «vosotras» + terminación «-éis».',
    },
    {
      pregunta: '¿Cuál de estas frases lleva bien las tildes diacríticas?',
      opciones: ['Él visita a tu hermano en el centro.', 'El visita a tú hermano en él centro.', 'Él visita a tú hermano en el centro.'],
      correcta: 0,
      explicacion: '«Él» (pronombre) lleva tilde; «tu» (posesivo) y «el» (artículo) no llevan tilde.',
    },
  ],
  ejerciciosAvanzados: [
    {
      pregunta: '¿Qué región hispanohablante es célebre por usar «vos» (¿vos querés?, ¿vos sos?) en lugar de «tú»?',
      opciones: ['Argentina y Uruguay (Río de la Plata)', 'Todo el norte de España', 'Únicamente México D. F.'],
      correcta: 0,
      explicacion: 'El voseo es la norma culta habitual en Argentina y Uruguay, además de usarse en partes de Centroamérica y los Andes.',
    },
    {
      pregunta: 'Si ves la frase aislada «¿Viven aquí?», ¿a qué dos sujetos podría referirse sin contexto?',
      opciones: ['ellos/ellas o ustedes', 'tú o usted', 'nosotros o vosotros'],
      correcta: 0,
      explicacion: 'La 3.ª persona del plural («viven») sirve tanto para «ellos/ellas» como para «ustedes».',
    },
    {
      pregunta: 'En una carta oficial en Madrid dirigida a dos directores, ¿qué tratamiento corresponde?',
      opciones: ['Ustedes (con verbo en 3.ª pers. plural)', 'Vosotros (con verbo en 2.ª pers. plural)', 'Tú (con verbo en 2.ª pers. singular)'],
      correcta: 0,
      explicacion: 'Incluso en España, en un contexto formal plural se usa «ustedes».',
    },
  ],
  ejercicios: [
    {
      pregunta: '¿Qué pronombre se usa en América Latina para dirigirse a un grupo de amigos?',
      opciones: ['ustedes', 'vosotros', 'tú'],
      correcta: 0,
      explicacion: 'En toda América Latina se utiliza «ustedes» tanto en registro formal como informal.',
    },
    {
      pregunta: '¿Con qué persona verbal se conjuga «usted»?',
      opciones: ['3.ª persona del singular', '2.ª persona del singular', '2.ª persona del plural'],
      correcta: 0,
      explicacion: '«Usted» utiliza siempre la 3.ª persona del singular.',
    },
  ],
  testFinal: [
    {
      pregunta: '1. Completa: «Mis compañeras de equipo dicen que ___ entrenan los jueves.»',
      opciones: ['ellas', 'ellos', 'ustedes'],
      correcta: 0,
      explicacion: '«Mis compañeras» son todas mujeres en 3.ª persona del plural: «ellas».',
    },
    {
      pregunta: '2. ¿Qué par de abreviaturas corresponde a usted y ustedes?',
      opciones: ['Ud. / Uds.', 'Ut. / Uts.', 'Vs. / Vds. únicamente'],
      correcta: 0,
      explicacion: 'Las abreviaturas estándares son Ud. / Uds. (también Vd. / Vds. en textos antiguos).',
    },
    {
      pregunta: '3. ¿Cuál es la forma correcta de dirigirte formalmente a un cliente en Lima o en Madrid?',
      opciones: ['¿Qué desea usted?', '¿Qué deseas usted?', '¿Qué desea tú?'],
      correcta: 0,
      explicacion: '«Usted» se conjuga siempre en 3.ª persona del singular («desea»).',
    },
  ],
  actividadOral: {
    instruccion: 'Écoutez ces courtes phrases et répétez-les en soignant la distinction entre tú, usted, vosotros et ustedes.',
    palabras: [
      { es: 'yo estudio', fr: 'j’étudie' },
      { es: 'tú estudias', fr: 'tu étudies' },
      { es: 'usted estudia', fr: 'vous étudiez (1 pers. formelle)' },
      { es: 'nosotras estudiamos', fr: 'nous étudions (femmes)' },
      { es: 'ustedes estudian', fr: 'vous étudiez (pluriel)' },
    ],
    frases: [
      '¿Usted habla francés o español?',
      'Nosotras vivimos juntas cerca de la universidad.',
      '¿Vosotros tenéis clase los viernes por la tarde?',
    ],
  },
  resumen:
    'Recuerda las tres claves: 1) tú y él llevan tilde diacrítica; 2) usted y ustedes se conjugan en 3.ª persona; 3) vosotros/-as solo se usa en España (en América Latina se usa ustedes para todo plural), y nosotras/vosotras/ellas indican grupos exclusivamente femeninos.',
  disponible: true,
}
