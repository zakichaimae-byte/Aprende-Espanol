// Cours 4 complet (Catégorie 01 — Fundamentos) : Las sílabas.

export const CURSO_SILABAS = {
  id: 'fund-04-silabas',
  categoria: 'fundamentos',
  titulo: 'Las sílabas',
  nivel: 'A1',
  duracion: '25 min',
  descripcion:
    'Aprende paso a paso cómo dividir cualquier palabra en sílabas y a distinguir diptongos, triptongos e hiatos con ejemplos reales.',
  objetivos: [
    'Comprender qué es una sílaba y cómo se pronuncia cada golpe de voz.',
    'Aplicar las cuatro reglas de división silábica con consonantes sencillas y dobles.',
    'Diferenciar diptongos, triptongos e hiatos para preparar el aprendizaje de la acentuación.',
  ],
  introduccion: [
    'Cuando escuchamos hablar español, percibimos que las palabras avanzan en golpes de voz muy regulares y marcados. Cada uno de esos golpes de voz se llama sílaba.',
    'Aprender a dividir una palabra en sílabas no es solo un ejercicio teórico: es la herramienta práctica que te permite leer palabras largas sin tropezar, saber dónde cortar una palabra al final de una línea y aplicar sin errores las reglas de las tildes.',
  ],
  definicionEs:
    'La sílaba es el conjunto de sonidos que se pronuncia en un solo golpe de voz; en español toda sílaba contiene obligatoriamente al menos una vocal.',
  definicionFr:
    'La syllabe est l’unité sonore prononcée en une seule émission de voix ; en espagnol, toute syllabe comporte obligatoirement au moins une voyelle.',
  explicacionFr: [
    'En espagnol, il est impossible d’avoir une syllabe composée uniquement de consonnes. Au cœur de chaque syllabe se trouve une voyelle (ou deux/trois voyelles unies en diphtongue ou triphtongue).',
    'Pour couper un mot en syllabes facilement, regardez d’abord les voyelles : une consonne isolée entre deux voyelles part toujours avec la voyelle suivante (« ca-sa », « a-mi-go »). Lorsqu’il y a deux voyelles côte à côte, demandez-vous si elles restent ensemble (diptongo) ou si elles se séparent (hiato).',
  ],
  reglas: [
    'Regla 1 (C-V): Una consonante entre dos vocales forma sílaba con la vocal siguiente (ca-mi-sa, mé-di-co).',
    'Regla 2 (CC): Dos consonantes entre vocales suelen separarse (ar-tis-ta, can-tar), SALVO los grupos inseparables con R o L (p, b, t, d, c, g, f + l/r: li-bro, a-bril, a-tlas, gra-cias).',
    'Regla 3 (Dígrafos): Los dígrafos ch, ll y rr jamás se dividen (co-che, ca-lle, pe-rro).',
    'Regla 4 (Diptongo vs. Hiato): Vocal abierta + cerrada átona permanecen juntas en 1 sílaba (bue-no, ciu-dad); dos abiertas se separan (te-a-tro, le-er) y una cerrada tónica con tilde también se separa (pa-ís, dí-a).',
  ],
  tablas: [
    {
      titulo: 'Reglas de división silábica con consonantes y vocales',
      conAudio: true,
      columnaAudio: 1,
      cabeceras: ['Caso', 'Ejemplo', 'División silábica', 'Explicación'],
      filas: [
        ['1 consonante entre vocales', 'amigo', 'a-mi-go', 'Cada consonante abre la sílaba siguiente'],
        ['Grupo inseparable (+ l/r)', 'libro / abrazo', 'li-bro / a-bra-zo', '«br», «pr», «tr», «pl», «cl», «gr» van juntos'],
        ['2 consonantes separables', 'artista / campo', 'ar-tis-ta / cam-po', 'La primera cierra una sílaba y la segunda abre la otra'],
        ['Dígrafos (ch, ll, rr)', 'perro / calle', 'pe-rro / ca-lle', 'Nunca se separan al escribir ni al hablar'],
        ['Diptongo (misma sílaba)', 'ciudad / cielo', 'ciu-dad / cie-lo', 'Cerrada átona + vocal unidas en 1 sílaba'],
        ['Hiato (sílabas distintas)', 'teatro / país', 'te-a-tro / pa-ís', 'Dos abiertas o cerrada tónica se separan'],
      ],
    },
  ],
  seccionesDetalladas: [
    {
      titulo: 'Diptongos, triptongos e hiatos explicados con claridad',
      items: [
        {
          clave: 'Diptongo (2 vocales juntas = 1 sílaba)',
          ejemploAudio: 'aire, cielo, bueno, ciudad',
          explicacion:
            'Se forma al unir una vocal abierta (a, e, o) con una cerrada sin fuerza (i, u) o dos cerradas distintas (iu, ui). Se pronuncian de un solo golpe.',
          ejemplos: 'ai-re · bue-no · cie-lo · ciu-dad · cui-da-do',
        },
        {
          clave: 'Triptongo (3 vocales = 1 sílaba)',
          ejemploAudio: 'estudiáis, Uruguay, miau',
          explicacion:
            'Es la unión en la misma sílaba de: cerrada átona + abierta + cerrada átona. Aparece en formas de «vosotros» (-áis, -éis) y nombres propios.',
          ejemplos: 'ha-bláis · es-tu-diéis · Pa-ra-guay',
        },
        {
          clave: 'Hiato simple (2 abiertas = 2 sílabas)',
          ejemploAudio: 'poeta, museo, leer',
          explicacion:
            'Cuando coinciden dos vocales abiertas (a, e, o), cada una exige abrir la boca por separado y forma su propia sílaba.',
          ejemplos: 'po-e-ta · mu-se-o · le-er · ca-er',
        },
        {
          clave: 'Hiato acentual (cerrada tónica = 2 sílabas)',
          ejemploAudio: 'María, río, baúl, país',
          explicacion:
            'Si la vocal cerrada (i, u) recibe el golpe de voz frente a una vocal abierta, rompe el diptongo, se separa en sílaba aparte y lleva tilde OBLIGATORIA.',
          ejemplos: 'Ma-rí-a · rí-o · pa-ís · ba-úl · frí-o',
        },
      ],
    },
  ],
  ejemplos: [
    { es: 'Mi tía María vive en un país muy bonito.', fr: 'Ma tante María vit dans un très beau pays.' },
    { es: 'Vamos al teatro con mis amigos de la ciudad.', fr: 'Nous allons au théâtre avec mes amis de la ville.' },
    { es: 'Abrimos un libro nuevo cada sábado.', fr: 'Nous ouvrons un nouveau livre chaque samedi.' },
  ],
  errores: [
    { mal: 'Dividir «teatro» en 2 sílabas (*tea-tro)', bien: 'te-a-tro (3 sílabas)', porque: '«e» y «a» son vocales abiertas y siempre forman sílabas separadas.' },
    { mal: 'Separar «rr» al final de renglón (*per-ro)', bien: 'pe-rro', porque: 'Los dígrafos ch, ll y rr nunca se parten entre dos sílabas.' },
  ],
  ejerciciosFaciles: [
    { pregunta: '¿Cuántas sílabas tiene «mesa»?', opciones: ['2 (me-sa)', '1', '3'], correcta: 0, explicacion: 'Una consonante entre vocales va con la vocal siguiente: me-sa.' },
    { pregunta: '¿Cómo se divide «libro»?', opciones: ['li-bro', 'lib-ro', 'l-ib-ro'], correcta: 0, explicacion: 'El grupo consonántico «br» es inseparable.' },
    { pregunta: '¿Cómo se divide «coche»?', opciones: ['co-che', 'coc-he', 'c-o-c-he'], correcta: 0, explicacion: 'El dígrafo «ch» no puede dividirse.' },
  ],
  ejerciciosIntermedios: [
    { pregunta: '¿Cuál de estas palabras tiene un diptongo (2 vocales en 1 sílaba)?', opciones: ['bueno (bue-no)', 'leer (le-er)', 'día (dí-a)'], correcta: 0, explicacion: '«u» cerrada átona + «e» abierta forman una sola sílaba: bue-no.' },
    { pregunta: '¿Cuántas sílabas tiene «poeta»?', opciones: ['3 (po-e-ta)', '2 (poe-ta)', '4'], correcta: 0, explicacion: '«o» y «e» son dos vocales abiertas y forman hiato.' },
  ],
  ejerciciosAvanzados: [
    { pregunta: '¿Por qué «raíz» tiene 2 sílabas (ra-íz) y lleva tilde?', opciones: ['Porque la «í» cerrada es tónica junto a «a» abierta (hiato acentual)', 'Porque es palabra aguda en z', 'Porque es esdrújula'], correcta: 0, explicacion: 'En los hiatos con vocal cerrada tónica se separan las sílabas y siempre se pone tilde sobre la cerrada.' },
  ],
  ejercicios: [
    { pregunta: '¿Cómo se divide «hotel»?', opciones: ['ho-tel', 'hot-el', 'h-o-tel'], correcta: 0, explicacion: 'La «h» abre la primera sílaba con «o», y la «t» abre la segunda: ho-tel.' },
    { pregunta: '¿Qué palabra tiene un hiato?', opciones: ['país (pa-ís)', 'agua (a-gua)', 'aire (ai-re)'], correcta: 0, explicacion: 'La «í» tónica separa las dos vocales en sílabas distintas.' },
  ],
  testFinal: [
    { pregunta: '¿Cómo se divide correctamente «estrella»?', opciones: ['es-tre-lla', 'est-re-lla', 'e-strel-la'], correcta: 0, explicacion: '«tr» y «ll» son inseparables: es-tre-lla.' },
    { pregunta: '¿Cuántas sílabas tiene «ciudad»?', opciones: ['2 (ciu-dad)', '3 (ci-u-dad)', '1'], correcta: 0, explicacion: '«i+u» forman un diptongo en la primera sílaba.' },
  ],
  actividadOral: {
    instruccion: 'Pronuncia marcando suavemente cada sílaba y distingue los hiatos de los diptongos.',
    palabras: [
      { es: 'te-a-tro', fr: 'théâtre' },
      { es: 'ciu-dad', fr: 'ville' },
      { es: 'pa-ís', fr: 'pays' },
      { es: 'bue-no', fr: 'bon' },
    ],
    frases: ['María lee poesía en la biblioteca de la ciudad.'],
  },
  resumen:
    'Toda sílaba lleva al menos una vocal. Los grupos con l/r y los dígrafos ch/ll/rr no se separan; dos vocales abiertas o una cerrada tónica se dividen en hiato.',
  disponible: true,
}
