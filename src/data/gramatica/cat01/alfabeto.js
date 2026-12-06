// Cours 1 complet (Catégorie 01 — Fundamentos) : El alfabeto español.
// Conçu comme un véritable chapitre universitaire et débutant-friendly (20 sections + 50 exercices).

export const CURSO_ALFABETO = {
  id: 'fund-01-alfabeto',
  categoria: 'fundamentos',
  titulo: 'El alfabeto español',
  nivel: 'A1',
  duracion: '35 min',
  descripcion:
    'Capítulo completo: las 27 letras de la A a la Z, vocales y consonantes, casos clave (C, G, H, J, LL, Ñ, R/RR, V/B, Z), sílabas, acento tónico, variantes regionales y 50 ejercicios.',
  objetivos: [
    'Conocer los nombres y el orden de las 27 letras del alfabeto español (incluida la «ñ»).',
    'Pronunciar cada vocal y cada consonante con claridad usando transcripción AFI y comparación con el francés.',
    'Dominar las letras cuya pronunciación cambia según la vocal (C, G, R/RR) y las variantes regionales (España vs. América Latina).',
    'Separar palabras en sílabas, identificar la sílaba tónica y deletrear nombres en español.',
  ],
  introduccion: [
    'Un alfabeto (o abecedario) es el conjunto ordenado de letras que utiliza una lengua para representar sus sonidos por escrito. Aprender el alfabeto es el primer paso imprescindible porque te permite leer cualquier palabra nueva, entender cómo suena y deletrear tu nombre, tu correo electrónico o una dirección en español.',
    'El alfabeto español moderno está formado oficialmente por 27 letras, de la A a la Z, incluyendo la letra propia «ñ». Hasta hace unos años se incluían también «ch» y «ll» como letras separadas, pero la Real Academia Española (RAE) confirmó en 2010 que son dígrafos (combinaciones de dos letras), por lo que hoy el abecedario tiene 27 letras exactas: 26 letras compartidas con el francés más la «ñ».',
    'La gran ventaja para un estudiante francófono es que el español es una lengua muy transparente: casi siempre cada letra escrita se pronuncia, no hay vocales nasales ni consonantes finales mudas como en francés, y sabiendo estas reglas podrás leer en voz alta desde el primer día.',
  ],
  definicionEs:
    'El alfabeto o abecedario español es el sistema ordenado de 27 letras (5 vocales y 22 consonantes) con las que se escriben las palabras del idioma español, destacando la letra «ñ» y los dígrafos «ch», «ll», «gu», «qu» y «rr».',
  definicionFr:
    'L’alphabet espagnol est la série ordonnée de 27 lettres (5 voyelles et 22 consonnes) utilisées pour écrire la langue espagnole, caractérisée par la lettre « ñ » et les digrammes « ch », « ll », « gu », « qu » et « rr ».',
  explicacionFr: [
    'En français, l’alphabet compte 26 lettres et certaines combinaisons comme « eau », « oin » ou « -ent » créent de nombreux sons silencieux ou variables. En espagnol, les 27 lettres forment un système beaucoup plus régulier.',
    'Toutes les lettres portent un nom grammaticalement FÉMININ en espagnol : on dit « la a », « la be », « la eñe », « la zeta ». Et n’oubliez jamais la « ñ » : changer un « n » en « ñ » change complètement le mot (« mano » = main ≠ « maño » ; « sonar » = sonner ≠ « soñar » = rêver).',
  ],
  reglas: [
    'El alfabeto español actual consta de 27 letras: A, B, C, D, E, F, G, H, I, J, K, L, M, N, Ñ, O, P, Q, R, S, T, U, V, W, X, Y, Z.',
    'CH (che) y LL (elle) son dígrafos (dos letras juntas para un solo sonido), no letras independientes del alfabeto.',
    'Todas las letras en español son de género femenino: la a, la eñe, la erre.',
    'Existen 5 vocales puras (a, e, i, o, u) que suenan siempre igual, sin nasalizarse ni volverse mudas.',
    'La letra «h» es muda en español estándar; la «u» también es muda en las sílabas «que, qui, gue, gui» (salvo si lleva diéresis: güe, güi).',
    'Las consonantes «b» y «v» representan exactamente el mismo sonido en español.',
  ],
  tablas: [
    {
      titulo: 'Las 27 letras del alfabeto español (A–Z)',
      nota: 'Pulsa el altavoz en cada fila para escuchar el ejemplo en español.',
      conAudio: true,
      columnaAudio: 4,
      cabeceras: ['Mayúscula', 'Minúscula', 'Nombre en español', 'Pronunciación (AFI)', 'Ejemplo', 'Traducción FR', 'Pronunciación en la palabra'],
      filas: [
        ['A', 'a', 'a', '/a/', 'amigo', 'ami', 'Vocal abierta clara, como en « papa ».'],
        ['B', 'b', 'be', '/be/', 'bueno', 'bon', 'Sonido bilabial suave (/b/ al inicio, /β/ entre vocales).'],
        ['C', 'c', 'ce', '/θe/ o /se/', 'casa / cine', 'maison / cinéma', '/k/ ante a, o, u; /θ/ (ES) o /s/ (AL) ante e, i.'],
        ['D', 'd', 'de', '/de/', 'día', 'jour', 'Lengua tras los dientes; suave entre vocales (como en « todo »).'],
        ['E', 'e', 'e', '/e/', 'elefante', 'éléphant', 'Siempre próxima a « é » neta, nunca muda al final.'],
        ['F', 'f', 'efe', '/ˈefe/', 'familia', 'famille', 'Igual que la « f » francesa.'],
        ['G', 'g', 'ge', '/xe/', 'gato / gente', 'chat / gens', '/g/ ante a, o, u; sonido fuerte /x/ ante e, i.'],
        ['H', 'h', 'hache', '/ˈatʃe/', 'hola', 'bonjour', 'Letra muda: se pronuncia [o-la].'],
        ['I', 'i', 'i', '/i/', 'isla', 'île', 'Vocal cerrada aguda, siempre igual que « i » en « si ».'],
        ['J', 'j', 'jota', '/ˈxota/', 'jardín', 'jardin', 'Sonido velar espirado (/x/) desde la garganta con todas las vocales.'],
        ['K', 'k', 'ka', '/ka/', 'kilómetro', 'kilomètre', 'Sonido /k/ duro, usada sobre todo en préstamos internacionales.'],
        ['L', 'l', 'ele', '/ˈele/', 'libro', 'livre', 'Igual que la « l » francesa; doble « ll » suena como /ʝ/ o /ʎ/.'],
        ['M', 'm', 'eme', '/ˈeme/', 'mesa', 'table', 'Igual que en francés, pero nunca nasaliza la vocal anterior.'],
        ['N', 'n', 'ene', '/ˈene/', 'noche', 'nuit', 'Se pronuncia siempre con la punta de la lengua sin nasalizar la vocal.'],
        ['Ñ', 'ñ', 'eñe', '/ˈeɲe/', 'niño', 'enfant', 'Sonido nasal palatal /ɲ/, similar a « gn » en « montagne ».'],
        ['O', 'o', 'o', '/o/', 'oro', 'or', 'Vocal redondeada estable, nunca suena « ou ».'],
        ['P', 'p', 'pe', '/pe/', 'padre', 'père', 'Oclusiva bilabial sorda, sin aspiración fuerte.'],
        ['Q', 'q', 'cu', '/ku/', 'queso', 'fromage', 'Siempre seguida de « u » muda antes de e/i: que, qui = /k/.'],
        ['R', 'r', 'erre', '/ˈere/', 'pero / rosa', 'mais / rose', 'Suave (/ɾ/) entre vocales; vibrante fuerte (/r/) al inicio o doble « rr ».'],
        ['S', 's', 'ese', '/ˈese/', 'sol', 'soleil', 'Siempre sorda como « ss » en « poisson », nunca /z/ entre vocales.'],
        ['T', 't', 'te', '/te/', 'taza', 'tasse', 'Dental sorda seca, igual que la « t » francesa.'],
        ['U', 'u', 'u', '/u/', 'uva', 'raisin', 'Suena siempre « ou » (/u/) como en « loup »; muda tras q o g (+e/i).'],
        ['V', 'v', 'uve', '/ˈube/', 'vida', 'vie', 'Se pronuncia igual que la « b » en español (/b/ o /β/), nunca /v/.'],
        ['W', 'w', 'uve doble', '/ˈube ˈdoβle/', 'web', 'web', 'Usada en palabras extranjeras, pronunciada /w/ o /b/.'],
        ['X', 'x', 'equis', '/ˈekis/', 'examen', 'examen', 'Normalmente /ks/ entre vocales (examen); /x/ en México/Oaxaca.'],
        ['Y', 'y', 'ye', '/ʝe/', 'yo / hoy', 'je / aujourd’hui', 'Consonante /ʝ/ al inicio (yo); vocal /i/ al final (hoy, y).'],
        ['Z', 'z', 'zeta', '/ˈθeta/ o /ˈseta/', 'zapato', 'chaussure', '/θ/ interdental en centro/norte de España; /s/ en América Latina y Andalucía.'],
      ],
    },
    {
      titulo: 'Las cinco vocales españolas: articulación y comparación con el francés',
      cabeceras: ['Vocal', 'Articulación', 'Posición de boca y labios', 'Ejemplo + FR', 'Comparación con el francés'],
      filas: [
        ['A (/a/)', 'Abierta central', 'Boca bien abierta, lengua plana abajo.', 'casa (maison)', 'Más clara y estable que la «a» francesa; nunca se nasaliza (pan ≠ /pɑ̃/).'],
        ['E (/e/)', 'Media anterior', 'Labios estirados suavemente, boca semicerrada.', 'café, clase (café, classe)', 'Sonido medio próximo a «é»; se pronuncia incluso al final (toma-te).'],
        ['I (/i/)', 'Cerrada anterior', 'Comisuras hacia atrás, lengua alta adelante.', 'libro (livre)', 'Igual que «i» en «ami»; combinada con a/e/o forma diptongo (aire).'],
        ['O (/o/)', 'Media posterior', 'Labios redondeados en círculo fijo.', 'lobo (loup)', 'Siempre /o/ firme; nunca diptonga ni se cierra en «ou».'],
        ['U (/u/)', 'Cerrada posterior', 'Labios muy redondeados hacia delante.', 'luna (lune)', 'Equivale siempre al sonido francés «ou» (luna = [lu-na]), jamás /y/.'],
      ],
    },
    {
      titulo: 'Clasificación del acento tónico y reglas de la tilde',
      cabeceras: ['Categoría', 'Sílaba tónica', 'Regla de la tilde (´)', 'Ejemplos + FR'],
      filas: [
        ['Agudas', 'Última sílaba', 'Llevan tilde si terminan en vocal, -n o -s.', 'café (café), camión (camion), reloj (horloge, sin tilde)'],
        ['Llanas (graves)', 'Penúltima sílaba', 'Llevan tilde si NO terminan en vocal, -n o -s.', 'árbol (arbre), lápiz (crayon), casa (maison, sin tilde)'],
        ['Esdrújulas', 'Antepenúltima sílaba', 'Llevan tilde SIEMPRE.', 'música (musique), sábado (samedi), teléfono (téléphone)'],
        ['Sobresdrújulas', 'Anterior a la antepenúltima', 'Llevan tilde SIEMPRE.', 'dímelo (dis-le-moi), fácilmente (facilement)'],
      ],
    },
  ],
  seccionesDetalladas: [
    {
      titulo: 'Pronunciación detallada de las letras clave (C, G, H, J, LL, Ñ, R/RR, V/B, Z)',
      intro: 'Presta especial atención a estas nueve letras: explican casi todas las diferencias respecto al francés.',
      items: [
        {
          clave: 'C (ca, co, cu vs. ce, ci)',
          afi: '/k/ · /θ/ o /s/',
          ejemploAudio: 'casa, cocina, cine, cero',
          explicacion:
            'Ante a, o, u suena /k/ fuerte («casa, poco, cultura»). Ante e, i suena /θ/ interdental en el centro/norte de España (lengua entre los dientes, como «th» inglés de «think») y /s/ suave en América Latina, Canarias y gran parte de Andalucía («cero, cine»).',
          ejemplos: 'casa [ˈkasa] · cocina [koˈθina / koˈsina] · cine [ˈθine / ˈsine]',
        },
        {
          clave: 'G (ga/go/gu, ge/gi, gue/gui, güe/güi)',
          afi: '/g/ · /x/ · /gw/',
          ejemploAudio: 'gato, gente, guitarra, pingüino',
          explicacion:
            'Ante a, o, u suena /g/ suave («gato, gorra, gusano»). Ante e, i suena /x/ fuerte desde la garganta como la J («gente, girar»). Para mantener el sonido /g/ ante e, i se inserta una U muda («guerra, guitarra»). Si la U debe sonar ante e, i, lleva diéresis obligatoria: güe, güi («pingüino, vergüenza»).',
          ejemplos: 'gato (/g/) · gente (/x/) · guitarra (/g/, u muda) · pingüino (/gw/)',
        },
        {
          clave: 'H (siempre muda)',
          afi: '∅ (sin sonido)',
          ejemploAudio: 'hola, hotel, ahora, alcohol',
          explicacion:
            'En español estándar la H nunca se pronuncia ni se aspira: sirve para conservar la historia de la palabra o separar vocales. Excepción: en el dígrafo «ch» («chico») suena /tʃ/, como «tch» en «match».',
          ejemplos: 'hola [ˈola] · hotel [oˈtel] · hermano [eɾˈmano] · ahora [aˈoɾa]',
        },
        {
          clave: 'J (ja, je, ji, jo, ju)',
          afi: '/x/',
          ejemploAudio: 'jardín, jefe, jirafa, joven, julio',
          explicacion:
            'Su sonido característico se produce acercando la parte trasera de la lengua al velo del paladar y dejando salir el aire con fricción (nunca como la «j» francesa de «jardin»!). Suena igual ante las cinco vocales.',
          ejemplos: 'jardín (jardin) · jefe (chef) · jirafa (girafe) · joven (jeune) · julio (juillet)',
        },
        {
          clave: 'LL (dígrafo «elle»)',
          afi: '/ʝ/ · /ʎ/ · /ʃ/',
          ejemploAudio: 'llave, calle, lluvia, llamo',
          explicacion:
            'En casi todo el mundo hispanohablante («yeísmo»), LL y Y consonántica suenan igual (/ʝ/, cercano a una «y» fuerte de «yaourt»). En zonas andinas o rurales de España se mantiene el sonido lateral /ʎ/, y en Argentina y Uruguay suena parecido a «ch» (/ʃ/) o «j» (/ʒ/) francesa («me llamo» ≈ [me ˈʃamo]).',
          ejemplos: 'llave (clé) · calle (rue) · lluvia (pluie)',
        },
        {
          clave: 'Ñ (letra «eñe»)',
          afi: '/ɲ/',
          ejemploAudio: 'España, niño, mañana, año',
          explicacion:
            'Sonido nasal palatal idéntico a «gn» en francés («montagne», «champagne»). No es una N normal: el dorso de la lengua toca el paladar.',
          ejemplos: 'España (Espagne) · niño (enfant) · mañana (demain) · año (année)',
        },
        {
          clave: 'R simple y RR doble',
          afi: '/ɾ/ vs. /r/',
          ejemploAudio: 'pero, perro, caro, carro, rosa',
          explicacion:
            'Con R simple entre vocales («pero, caro»), la punta de la lengua da un solo golpe suave contra los alvéolos (detrás de los dientes superiores). Con RR doble entre vocales («perro, carro») o R al principio de palabra («rosa, rápido»), la lengua vibra varias veces seguidas. ¡Distinguir ambas cambia el significado!',
          ejemplos: 'pero (mais) ≠ perro (chien) · caro (cher) ≠ carro (voiture/chariot)',
        },
        {
          clave: 'V y B (idénticas en español)',
          afi: '/b/ · /β/',
          ejemploAudio: 'vaca, barco, vivir, beber',
          explicacion:
            'A diferencia del francés, en español la V no se pronuncia con los dientes sobre el labio inferior (/v/), sino juntando suavemente ambos labios igual que la B: «vaca» y «baca» suenan idénticas. Entre vocales ambas suenan muy suaves (/β/).',
          ejemplos: 'vaca (vache) · barco (bateau) · vivir (vivre) · beber (boire)',
        },
        {
          clave: 'Z (za, zo, zu)',
          afi: '/θ/ (ES) o /s/ (AL)',
          ejemploAudio: 'zapato, azul, zumo, luz',
          explicacion:
            'Nunca suena como la /z/ sonora vibrante del francés («zéro»)! En el centro y norte de España se pronuncia con la punta de la lengua entre los dientes (/θ/). En América Latina, Canarias y gran parte de Andalucía se pronuncia como una /s/ sorda clara («seseo»).',
          ejemplos: 'zapato (chaussure) · azul (bleu) · zumo (jus) · luz (lumière)',
        },
      ],
    },
    {
      titulo: 'Sílabas, diptongos, hiatos y variantes regionales',
      intro: 'Cómo dividir palabras naturalmente y comprender los grandes acentos del español.',
      items: [
        {
          clave: 'Sílabas y consonantes',
          explicacion:
            'Cada sílaba tiene al menos una vocal. Una consonante sola entre vocales va siempre con la vocal siguiente (ca-mi-no). Los grupos pr, br, tr, dr, cr, gr, pl, bl, cl, gl, fl no se separan (li-bro, a-bril).',
          ejemplos: 'es-pa-ñol · u-ni-ver-si-dad · bi-blio-te-ca · te-lé-fo-no',
        },
        {
          clave: 'Diptongos e hiatos',
          explicacion:
            'Vocales abiertas (a, e, o) + vocales cerradas (i, u): si están juntas y la cerrada NO es tónica, forman una sola sílaba llamada diptongo (cie-lo, a-gua, ciu-dad). Si las dos vocales son abiertas (te-a-tro, le-er) o la cerrada lleva fuerza y tilde (pa-ís, dí-a), se separan en dos sílabas llamadas hiato.',
          ejemplos: 'Diptongo: bue-no, ai-re, Eu-ro-pa · Hiato: Ma-rí-a, rí-o, ca-er',
        },
        {
          clave: 'España vs. México, Colombia y Argentina',
          explicacion:
            'Todas las variedades regionales del español son igualmente correctas y comprensibles. En España (centro/norte) se distingue C(e/i)/Z (/θ/) de S (/s/). En México, Colombia y casi toda América existe el «seseo» (/s/ para S, C+e/i y Z). En México la J suele ser más suave y la X en «México» suena /x/. En Argentina y Uruguay destaca el «sheísmo» (LL/Y → /ʃ/) y el voseo («vos hablás»).',
          ejemplos: 'Todas son normas cultas válidas: Madrid, Ciudad de México, Bogotá, Buenos Aires.',
        },
      ],
    },
  ],
  comparacion: {
    titulo: 'Dificultades principales para un hablante de français',
    texto:
      'Aunque ambos idiomas comparten origen latino, cinco sonidos españoles requieren atención especial desde el inicio:',
    puntos: [
      'J / G(+e,i): nunca son /ʒ/ (como «je»), sino un sonido aspirado desde la garganta (/x/).',
      'V / B: suenan iguales juntando ambos labios; nunca muerdas el labio inferior para la V.',
      'R / RR: diferencia clave entre un toque suave (pero) y vibración múltiple (perro).',
      'U / E / N-M finales: la U siempre suena «ou», la E nunca es muda y la N/M no nasaliza las vocales.',
    ],
  },
  ejemplos: [
    { es: 'España tiene veintisiete letras en su alfabeto.', fr: 'L’Espagne a vingt-sept lettres dans son alphabet.' },
    { es: 'El perro corre rápido por el jardín de Jorge.', fr: 'Le chien court vite dans le jardin de Jorge.' },
    { es: 'El pingüino bebe agua fría en la isla.', fr: 'Le pingouin boit de l’eau fraîche sur l’île.' },
    { es: 'La guitarra de mi hermana suena muy bien.', fr: 'La guitare de ma sœur sonne très bien.' },
    { es: 'Hoy viajamos a Ciudad de México y mañana a Oaxaca.', fr: 'Aujourd’hui nous voyageons à Mexico et demain à Oaxaca.' },
    { es: 'El sábado compramos un lápiz azul en la librería.', fr: 'Samedi nous avons acheté un crayon bleu à la librairie.' },
  ],
  errores: [
    { mal: 'Contar 29 letras (incluyendo ch y ll)', bien: '27 letras oficiales', porque: 'Desde 2010 la RAE clasifica «ch» y «ll» como dígrafos, no como letras independientes.' },
    { mal: 'Pronunciar la «u» en «guerra» o «queso»', bien: 'La «u» es muda salvo si lleva diéresis (ü)', porque: 'En que, qui, gue, gui la u solo modifica el sonido de q/g; en güe/güi sí suena.' },
    { mal: 'Pronunciar la «s» entre vocales como /z/ («casa» = *caza)', bien: 'Pronunciar siempre /s/ sorda', porque: 'En español «s» suena siempre sorda como «ss» francesa; *caza cambia la palabra.' },
    { mal: 'Nasalizar «en, an, on» («pan» como en français «pan»)', bien: 'Pronunciar [pan] con vocal abierta + n', porque: 'En español no existen vocales nasales.' },
  ],
  // 50 ejercicios distribuidos en bloques progresivos (10+10+10+10+5+5 = 50 preguntas)
  ejerciciosFaciles: [
    // 10 ejercicios de reconocimiento de letras
    { pregunta: '1. ¿Cuántas letras tiene actualmente el alfabeto español?', opciones: ['27 letras', '26 letras', '29 letras'], correcta: 0, explicacion: 'Tiene 27 letras: 5 vocales y 22 consonantes, incluida la «ñ».' },
    { pregunta: '2. ¿Qué letra existe en el alfabeto español pero NO en el francés?', opciones: ['Ñ', 'W', 'K'], correcta: 0, explicacion: 'La «ñ» (eñe) es la letra característica del español.' },
    { pregunta: '3. ¿Qué combinación es un dígrafo y NO una letra separada desde 2010?', opciones: ['ch y ll', 'ñ y z', 'k y w'], correcta: 0, explicacion: '«ch» y «ll» son dígrafos (dos letras que forman un sonido).' },
    { pregunta: '4. ¿Cómo se llama la letra «H» en español?', opciones: ['hache', 'ache', 'jota'], correcta: 0, explicacion: 'Su nombre oficial es «hache» (femenino: la hache).' },
    { pregunta: '5. ¿Cómo se llama la letra «V» en español?', opciones: ['uve', 've grande', 'zeta'], correcta: 0, explicacion: 'La RAE recomienda «uve» para distinguirla de la «be» (b).' },
    { pregunta: '6. ¿Cómo se llama la letra «Y» según la RAE actual?', opciones: ['ye (también i griega)', 'ye doble', 'equis'], correcta: 0, explicacion: 'La RAE recomienda el nombre corto «ye».' },
    { pregunta: '7. ¿Qué género gramatical tienen los nombres de todas las letras?', opciones: ['Femenino (la a, la eñe)', 'Masculino (el a)', 'Neutro (lo a)'], correcta: 0, explicacion: 'Todas las letras se nombran en femenino (sobreentendiendo «la letra»).' },
    { pregunta: '8. ¿Qué letra va justo después de la «N» en el diccionario español?', opciones: ['Ñ', 'O', 'M'], correcta: 0, explicacion: 'El orden alfabético exacto es M, N, Ñ, O.' },
    { pregunta: '9. ¿Qué letra se llama «equis» en español?', opciones: ['X', 'Z', 'Q'], correcta: 0, explicacion: 'La letra X recibe el nombre de «equis».' },
    { pregunta: '10. ¿Qué signo lleva la «u» cuando SÍ debe pronunciarse en «güe / güi»?', opciones: ['Diéresis (¨)', 'Tilde aguda (´)', 'Virgulilla (~)'], correcta: 0, explicacion: 'La diéresis (dos puntos sobre la u) indica que la u se pronuncia (pingüino).' },
    // 10 ejercicios de pronunciación
    { pregunta: '11. ¿Cómo se pronuncia «hola» en español?', opciones: ['[o-la] (h muda)', '[ho-la] (h aspirada)', '[o-le]'], correcta: 0, explicacion: 'La «h» siempre es muda en español.' },
    { pregunta: '12. ¿Cómo suena la «u» en la palabra «luna»?', opciones: ['Como «ou» en «loup» (/u/)', 'Como «u» en «tu» francés (/y/)', 'Es muda'], correcta: 0, explicacion: 'La vocal española «u» siempre representa el sonido /u/ («ou»).' },
    { pregunta: '13. ¿En qué palabra la «g» suena fuerte desde la garganta (/x/)?', opciones: ['gente', 'gato', 'guitarra'], correcta: 0, explicacion: 'Delante de «e» e «i», la «g» sin «u» suena /x/ (gente, girar).' },
    { pregunta: '14. ¿Qué pareja de palabras suena exactamente igual en español?', opciones: ['vaca y baca', 'pero y perro', 'casa y caza (en España)'], correcta: 0, explicacion: 'La «b» y la «v» tienen exactamente la misma pronunciación en español.' },
    { pregunta: '15. ¿En qué palabra la «u» NO se pronuncia?', opciones: ['queso', 'agua', 'vergüenza'], correcta: 0, explicacion: 'En «que» y «qui» la «u» es siempre muda.' },
    { pregunta: '16. ¿Cómo suena la «c» en «cine» en Madrid?', opciones: ['/θ/ (lengua entre los dientes)', '/k/ (como «casa»)', '/tʃ/'], correcta: 0, explicacion: 'En el centro y norte de España, ce/ci se pronuncian /θ/.' },
    { pregunta: '17. ¿Cómo suena la «c» en «cine» en Ciudad de México o Bogotá?', opciones: ['/s/ suave (seseo)', '/k/', '/x/'], correcta: 0, explicacion: 'En toda América Latina se practica el seseo: ce/ci y z suenan /s/.' },
    { pregunta: '18. ¿Cómo se pronuncia la «j» de «jardín»?', opciones: ['Fuerte desde la garganta (/x/)', 'Como la «j» francesa (/ʒ/)', 'Es muda'], correcta: 0, explicacion: 'La «j» española es una fricativa velar /x/, nunca suave como en francés.' },
    { pregunta: '19. ¿Qué sonido representa la «ñ» en «español»?', opciones: ['Similar a «gn» en «montagne» (/ɲ/)', 'Como «n» normal', 'Como «ni» separado'], correcta: 0, explicacion: 'La «ñ» corresponde al sonido palatal nasal /ɲ/.' },
    { pregunta: '20. ¿Qué letra suena suave (/ɾ/) en «caro» y vibrante múltiple (/r/) en «carro»?', opciones: ['r vs. rr', 'l vs. ll', 'n vs. ñ'], correcta: 0, explicacion: 'Entre vocales, «r» es vibrante simple (/ɾ/) y «rr» es vibrante múltiple (/r/).' },
  ],
  ejerciciosIntermedios: [
    // 10 ejercicios sobre sílabas
    { pregunta: '21. ¿Cómo se divide en sílabas la palabra «amigo»?', opciones: ['a-mi-go', 'am-i-go', 'ami-go'], correcta: 0, explicacion: 'Una consonante entre vocales va siempre con la vocal siguiente.' },
    { pregunta: '22. ¿Cuántas sílabas tiene «teatro» (hiato de dos abiertas)?', opciones: ['3 (te-a-tro)', '2 (tea-tro)', '1'], correcta: 0, explicacion: 'Las dos vocales abiertas «e» y «a» se separan en dos sílabas distintas: te-a-tro.' },
    { pregunta: '23. ¿Cómo se divide «ciudad» (diptongo de dos vocales cerradas)?', opciones: ['ciu-dad (2 sílabas)', 'ci-u-dad (3 sílabas)', 'c-iu-dad'], correcta: 0, explicacion: 'Dos vocales cerradas distintas (i+u) juntas forman una sola sílaba: ciu-dad.' },
    { pregunta: '24. ¿Cuál de estas palabras contiene un hiato acentual (con tilde)?', opciones: ['pa-ís', 'ai-re', 'bue-no'], correcta: 0, explicacion: 'En «país», la «í» tónica rompe el diptongo y obliga a separar: pa-ís.' },
    { pregunta: '25. ¿Cuántas sílabas tiene la palabra «libro»?', opciones: ['2 (li-bro)', '3 (li-b-ro)', '2 (lib-ro)'], correcta: 0, explicacion: 'El grupo consonántico «br» nunca se separa entre sílabas: li-bro.' },
    { pregunta: '26. ¿Cómo se divide «universidad»?', opciones: ['u-ni-ver-si-dad (5)', 'un-i-ver-si-dad (5)', 'u-ni-vers-i-dad (5)'], correcta: 0, explicacion: 'Separación correcta: u-ni-ver-si-dad.' },
    { pregunta: '27. ¿En qué palabra «ia» forma un diptongo (en una sola sílaba)?', opciones: ['farmacia (far-ma-cia)', 'día (dí-a)', 'María (Ma-rí-a)'], correcta: 0, explicacion: 'En «farmacia», la «i» es átona y se une a la «a» en la misma sílaba.' },
    { pregunta: '28. ¿Cómo se separa «perro»?', opciones: ['pe-rro', 'per-ro', 'p-erro'], correcta: 0, explicacion: 'El dígrafo «rr» no se divide: va entero al inicio de la segunda sílaba.' },
    { pregunta: '29. ¿Cómo se separa «calle»?', opciones: ['ca-lle', 'cal-le', 'c-alle'], correcta: 0, explicacion: 'El dígrafo «ll» es inseparable al dividir en sílabas.' },
    { pregunta: '30. ¿Cuántas sílabas tiene «español»?', opciones: ['3 (es-pa-ñol)', '2 (es-pañol)', '4 (e-s-pa-ñol)'], correcta: 0, explicacion: 'Tres vocales que forman tres sílabas: es-pa-ñol.' },
    // 10 ejercicios sobre acento tónico
    { pregunta: '31. ¿Qué tipo de palabra es «café» (acento en la última sílaba)?', opciones: ['Aguda', 'Llana', 'Esdrújula'], correcta: 0, explicacion: 'La sílaba tónica es la última (-fé) y acaba en vocal → aguda con tilde.' },
    { pregunta: '32. ¿Qué tipo de palabra es «mesa» (ME-sa)?', opciones: ['Llana (grave)', 'Aguda', 'Esdrújula'], correcta: 0, explicacion: 'La sílaba tónica es la penúltima; como acaba en vocal, no lleva tilde.' },
    { pregunta: '33. ¿Por qué «árbol» lleva tilde?', opciones: ['Es llana acabada en «l» (ni vocal, ni -n, ni -s)', 'Es aguda', 'Es esdrújula'], correcta: 0, explicacion: 'Las palabras llanas llevan tilde cuando no terminan en vocal, -n ni -s.' },
    { pregunta: '34. ¿Cuándo llevan tilde las palabras esdrújulas (como «sábado»)?', opciones: ['Siempre, sin excepción', 'Solo si acaban en vocal', 'Nunca'], correcta: 0, explicacion: 'Todas las palabras esdrújulas y sobresdrújulas llevan tilde siempre.' },
    { pregunta: '35. ¿Cuál es la sílaba tónica de «Madrid»?', opciones: ['-drid (aguda sin tilde)', 'Ma- (llana)', 'Ambas'], correcta: 0, explicacion: 'Acaba en «d», así que la fuerza recae al final sin tilde: Ma-DRID.' },
    { pregunta: '36. ¿Por qué «canción» lleva tilde pero «canciones» NO?', opciones: ['«Canción» es aguda en -n; «canciones» es llana en -s', 'Porque el plural nunca lleva tilde', 'Por excepción arbitraria'], correcta: 0, explicacion: 'Al añadir -es, «can-CIO-nes» se vuelve llana terminada en -s y pierde la tilde.' },
    { pregunta: '37. ¿Cuál de estas palabras es ESDRÚJULA?', opciones: ['teléfono', 'lápiz', 'camión'], correcta: 0, explicacion: 'Te-LÉ-fo-no lleva el acento en la antepenúltima sílaba.' },
    { pregunta: '38. ¿Qué palabra está correctamente tildada?', opciones: ['fácil', 'facíl', 'fácíl'], correcta: 0, explicacion: 'FÁ-cil es llana acabada en -l, con tilde en la «a».' },
    { pregunta: '39. ¿Por qué «joven» no lleva tilde pero «jóvenes» SÍ?', opciones: ['En plural pasa a ser esdrújula (JÓ-ve-nes)', 'Porque los plurales siempre llevan tilde', 'Por ser palabra aguda'], correcta: 0, explicacion: 'Todas las esdrújulas llevan tilde obligatoria.' },
    { pregunta: '40. ¿Qué signo gráfico es el único que existe como acento en español?', opciones: ['La tilde aguda (´)', 'El acento grave (`)', 'El circunflejo (^)'], correcta: 0, explicacion: 'En español solo existe la tilde aguda (´).' },
  ],
  ejerciciosAvanzados: [
    // 5 ejercicios de comparación de sonidos
    { pregunta: '41. ¿Qué diferencia sonora distingue «pero» de «perro»?', opciones: ['R simple (/ɾ/) frente a RR múltiple (/r/)', 'El acento tónico', 'La pronunciación de la «o»'], correcta: 0, explicacion: 'La vibración simple o múltiple de la R distingue ambos significados.' },
    { pregunta: '42. ¿En qué par de palabras la «g» suena diferente?', opciones: ['gato (/g/) vs. gente (/x/)', 'guerra (/g/) vs. guitarra (/g/)', 'gorra (/g/) vs. gusano (/g/)'], correcta: 0, explicacion: 'Con «a» suena /g/; con «e» sin «u» intermedia suena /x/.' },
    { pregunta: '43. ¿Qué pareja de palabras se pronuncia de forma distinta en TODO el mundo hispanohablante?', opciones: ['año (/ˈaɲo/) y ano (/ˈano/)', 'vaca y baca', 'bello y vello'], correcta: 0, explicacion: 'La «ñ» (/ɲ/) y la «n» (/n/) mantienen siempre su contraste fonológico.' },
    { pregunta: '44. En «pingüino», ¿por qué es necesaria la diéresis (ü)?', opciones: ['Para que la «u» suene (/gw/) antes de «i»', 'Para marcar el acento tónico', 'Para hacer la «g» muda'], correcta: 0, explicacion: 'Sin diéresis, «pinguino» tendría «u» muda como en «guitarra».' },
    { pregunta: '45. ¿Qué sonido tienen en común «joven», «girasol» y «México»?', opciones: ['El sonido velar /x/', 'El sonido /k/', 'El sonido /ʒ/ francés'], correcta: 0, explicacion: 'En las tres palabras se pronuncia la fricativa velar /x/.' },
    // 5 ejercicios de transcripción y lectura
    { pregunta: '46. ¿Cómo se pronuncia correctamente «guerra»?', opciones: ['[ˈgera] (sin pronunciar la u)', '[ˈgwera]', '[ˈxera]'], correcta: 0, explicacion: 'En «gue/gui» sin diéresis la «u» es muda y la «rr» vibra fuerte.' },
    { pregunta: '47. ¿Qué transcripción corresponde a la pronunciación de «niño»?', opciones: ['[ˈniɲo]', '[ˈnino]', '[ˈnijo]'], correcta: 0, explicacion: 'La «ñ» se transcribe en AFI como /ɲ/.' },
    { pregunta: '48. ¿Cómo se pronuncia «Oaxaca» en español mexicano?', opciones: ['[waˈxaka] (con sonido /x/ en la x)', '[oaˈksaka]', '[oaˈtʃaka]'], correcta: 0, explicacion: 'En topónimos mexicanos como México y Oaxaca, la «x» conserva el sonido /x/.' },
    { pregunta: '49. ¿Cómo se pronuncia «hora»?', opciones: ['[ˈoɾa] (h muda, r suave)', '[ˈhoɾa]', '[ˈora] con rr fuerte'], correcta: 0, explicacion: 'La h es muda y la r entre vocales es simple (/ɾ/).' },
    { pregunta: '50. ¿Cómo se pronuncia «zapato» en América Latina vs. Madrid?', opciones: ['[saˈpato] (AL) vs. [θaˈpato] (Madrid)', '[zaˈpato] en ambos', '[kwaˈpato]'], correcta: 0, explicacion: 'Seseo (/s/) en América Latina y distinción (/θ/) en el centro/norte de España.' },
  ],
  // Compatible con datos.test.js
  ejercicios: [
    { pregunta: '¿Cuántas letras tiene actualmente el alfabeto español?', opciones: ['27 letras', '26 letras', '29 letras'], correcta: 0, explicacion: 'Tiene 27 letras (A–Z con la Ñ); CH y LL son dígrafos.' },
    { pregunta: '¿En qué palabra la «u» SÍ se pronuncia delante de «i»?', opciones: ['pingüino', 'guitarra', 'quince'], correcta: 0, explicacion: 'La diéresis (ü) indica que la «u» debe pronunciarse: [pinˈgwino].' },
  ],
  testFinal: [
    { pregunta: '¿Cuál es el orden correcto de las letras tras la M?', opciones: ['M, N, Ñ, O', 'M, Ñ, N, O', 'M, N, LL, O'], correcta: 0, explicacion: 'La «ñ» ocupa un lugar propio justo entre la «n» y la «o».' },
    { pregunta: '¿Cómo suenan «b» y «v» en español estándar?', opciones: ['Iguales (sonido bilabial /b/ o /β/)', 'La v se pronuncia con los dientes como en francés', 'La b es muda entre vocales'], correcta: 0, explicacion: 'En español «b» y «v» comparten la misma pronunciación.' },
    { pregunta: '¿Por qué palabra es esdrújula «música»?', opciones: ['Porque la tónica es la antepenúltima sílaba (MÚ-si-ca)', 'Porque termina en vocal', 'Porque empieza por m'], correcta: 0, explicacion: 'Todas las palabras esdrújulas llevan el acento en la antepenúltima sílaba y siempre llevan tilde.' },
    { pregunta: '¿Qué diferencia a «pero» de «perro»?', opciones: ['R suave frente a RR vibrante múltiple', 'El género del sustantivo', 'La pronunciación de la «e»'], correcta: 0, explicacion: 'R simple (/ɾ/) = «pero» (mais); RR doble (/r/) = «perro» (chien).' },
  ],
  actividadOral: {
    instruccion: 'Lee en voz alta cada palabra prestando atención a las letras especiales (h muda, ñ, j, g, r/rr, ü), practica deletrear nombres y repite las frases completas.',
    deletrear: true,
    palabras: [
      { es: 'España', fr: 'Espagne' },
      { es: 'guitarra', fr: 'guitare' },
      { es: 'pingüino', fr: 'pingouin' },
      { es: 'jardín', fr: 'jardin' },
      { es: 'hotel', fr: 'hôtel' },
      { es: 'perro', fr: 'chien' },
      { es: 'zapato', fr: 'chaussure' },
      { es: 'ciudad', fr: 'ville' },
    ],
    frases: [
      'Hola, me llamo Sofía Peña y vivo en Zaragoza.',
      'El perro corre por el jardín del hotel.',
      'Mi hermana toca la guitarra los sábados por la tarde.',
    ],
  },
  resumen:
    'El alfabeto español tiene 27 letras (A–Z + Ñ) en femenino; las 5 vocales suenan siempre claras; recuerda h muda, j/g(+e,i) = /x/, ñ = /ɲ/, b=v, r vs rr, güe/güi con diéresis y las reglas de agudas, llanas y esdrújulas.',
  disponible: true,
}
