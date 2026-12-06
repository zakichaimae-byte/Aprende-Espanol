// =============================================================================
// CURSO COMPLETO DE GRAMÁTICA: LECCIÓN 1 — EL SUSTANTIVO
// Aprende Español · Plataforma Didáctica Universitaria
// Basado en la Nueva Gramática de la Lengua Española (RAE y ASALE)
// =============================================================================

export const CURSO_SUSTANTIVO = {
  id: 'sustantivo',
  numeroLeccion: 1,
  titulo: 'El sustantivo',
  tituloCompleto: 'EL SUSTANTIVO',
  subtitulo: 'Comprender los nombres en español',
  descripcionCorta: 'Aprende a identificar, clasificar y usar correctamente los sustantivos en español: género, número, formación, concordancia y funciones sintácticas.',
  nivel: 'Niveles A1–B2',

  // ---------------------------------------------------------------------------
  // PARTE 1 — ¿QUÉ ES EL SUSTANTIVO?
  // ---------------------------------------------------------------------------
  parte1: {
    titulo: '¿Qué es el sustantivo?',
    subtitulo: 'Definición, rol en la lengua y reconocimiento en la frase',
    definicionAcademica: 'El sustantivo (o nombre) es una clase de palabras con género intrínseco (masculino o femenino) y flexión de número (singular o plural) que designa personas, animales, objetos materiales, lugares, nociones abstractas, sentimientos, procesos y fenómenos de la realidad.',
    definicionSencilla: 'El sustantivo es la palabra que empleamos para dar nombre a todo lo que existe a nuestro alrededor o en nuestro pensamiento. Si puedes poner delante un artículo definido como «el», «la», «los» o «las», estás ante un sustantivo.',
    explicacionFr: 'Le nom (ou substantif) est la catégorie grammaticale fondamentale permettant de nommer des êtres vivants, des objets du monde réel, des lieux, des idées abstraites, des sentiments ou des phénomènes. En espagnol, chaque nom possède un genre grammatical propre (masculin ou féminin, car il n\'existe pas de nom neutre) et varie en nombre (singulier ou pluriel).',
    rolEnLaLengua: 'En la estructura del idioma español, el sustantivo es el pilar de la comunicación y el eje del Sintagma Nominal (SN). Gobierna la concordancia de los determinantes y de los adjetivos que lo acompañan, y fija la persona y el número del verbo cuando asume la función cardinal de sujeto oracional.',
    comoReconocerlo: [
      {
        nombre: '1. La prueba del determinante (artículo)',
        descripcion: 'Coloca delante «el», «la», «un» o «una». Si la combinación tiene sentido gramatical natural en español, se trata indefectiblemente de un sustantivo.',
        ejemplo: '«el libro», «la libertad», «un dilema», «la montaña». (No es posible decir *«el rápidamente» ni *«la correr»).',
      },
      {
        nombre: '2. La prueba de la flexión de número',
        descripcion: 'La inmensa mayoría de sustantivos admiten variación morfológica entre singular (uno solo) y plural (más de uno).',
        ejemplo: 'estudiante → estudiantes ; perro → perros ; felicidad → felicidades.',
      },
      {
        nombre: '3. La prueba de la compatibilidad con el adjetivo calificativo',
        descripcion: 'El sustantivo es la única clase gramatical que puede recibir adjetivos calificativos directos que expresan sus cualidades.',
        ejemplo: '«un día soleado», «una persona generosa», «el agua fría».',
      },
    ],
    queDesigna: [
      { tipo: 'Personas', ejemplos: ['estudiante', 'profesor', 'médico', 'niña', 'María', 'Cervantes'] },
      { tipo: 'Animales', ejemplos: ['perro', 'gato', 'caballo', 'león', 'abeja', 'águila'] },
      { tipo: 'Objetos y cosas materiales', ejemplos: ['libro', 'mesa', 'guitarra', 'ordenador', 'reloj', 'pan'] },
      { tipo: 'Lugares e instituciones', ejemplos: ['escuela', 'biblioteca', 'hospital', 'Madrid', 'España', 'montaña'] },
      { tipo: 'Sentimientos y emociones', ejemplos: ['felicidad', 'amor', 'miedo', 'tristeza', 'alegría', 'esperanza'] },
      { tipo: 'Ideas y conceptos abstractos', ejemplos: ['libertad', 'justicia', 'igualdad', 'paz', 'verdad', 'paciencia'] },
      { tipo: 'Fenómenos naturales y procesos', ejemplos: ['lluvia', 'viento', 'tormenta', 'nieve', 'crecimiento', 'estudio'] },
    ],
    frasesModelo: [
      {
        oracion: 'La niña lee un libro.',
        traduccionFr: 'La petite fille lit un livre.',
        analisis: '«Niña» es un sustantivo porque nombra a una persona (femenino, singular, precedido de «la»). «Libro» es un sustantivo porque nombra un objeto físico (masculino, singular, precedido de «un»). En esta oración, «la niña» funciona de sujeto y «un libro» de complemento directo.',
      },
      {
        oracion: 'El perro corre alegremente en el parque.',
        traduccionFr: 'Le chien court joyeusement dans le parc.',
        analisis: '«Perro» designa un animal doméstico (núcleo del sujeto). «Parque» designa un lugar físico (término del complemento circunstancial de lugar encabezado por «en el»).',
      },
      {
        oracion: 'La felicidad y la libertad son anhelos universales.',
        traduccionFr: 'Le bonheur et la liberté sont des aspirations universelles.',
        analisis: '«Felicidad» y «libertad» son sustantivos abstractos femeninos en función de sujeto coordinado; gobiernan el verbo en plural «son».',
      },
      {
        oracion: 'La lluvia limpia las calles de la ciudad.',
        traduccionFr: 'La pluie nettoie les rues de la ville.',
        analisis: '«Lluvia» (fenómeno natural, sujeto), «calles» (lugares públicos, complemento directo en plural) y «ciudad» (complemento del nombre introducido por «de la»).',
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // PARTE 2 — CLASIFICACIÓN DE LOS SUSTANTIVOS
  // ---------------------------------------------------------------------------
  parte2: {
    titulo: 'Clasificación de los sustantivos',
    subtitulo: 'Las seis grandes distinciones morfológicas y semánticas',
    introduccion: 'En la gramática española los sustantivos se dividen según distintos criterios independientes. Una misma palabra pertenece a varias clases a la vez: por ejemplo, «perro» es simultáneamente común, concreto, individual, contable, simple y primitivo.',
    grupos: [
      {
        letra: 'A',
        titulo: 'Sustantivos comunes y sustantivos propios',
        definicion: 'Los sustantivos comunes nombran a todos los miembros de una especie o clase de forma general (ciudad, país, río). Los sustantivos propios identifican a un ser o lugar individualizándolo respecto de los demás de su misma especie y se escriben SIEMPRE con mayúscula inicial (Madrid, Marruecos, Guadalquivir).',
        diferencias: 'Los sustantivos comunes admiten determinantes y plural («las ciudades modernas»). Los sustantivos propios suelen prescindir de artículo en singular (*«el Madrid» es incorrecto, salvo excepciones fijas como «el Cairo», «la Habana», «los Pirineos») y no suelen usarse en plural salvo para familias («los García») o homónimos («hay dos Marías en clase»).',
        ejemplos: [
          { com: 'ciudad', prop: 'Madrid / Barcelona', desc: 'ciudad es común; Madrid es el nombre propio de la capital.' },
          { com: 'país', prop: 'Marruecos / España', desc: 'país se escribe en minúscula; Marruecos y España con mayúscula.' },
          { com: 'persona / mujer', prop: 'María / Elena', desc: 'persona nombra la clase; María individualiza al sujeto.' },
          { com: 'río', prop: 'el Guadalquivir / el Ebro', desc: 'río es común; Guadalquivir es el hidrónimo propio.' },
          { com: 'montaña', prop: 'el Teide / los Andes', desc: 'montaña es común; el Teide es el volcán propio canario.' },
        ],
        frases: [
          { esp: 'Madrid es una ciudad hermosa de España.', fr: 'Madrid est une belle ville d\'Espagne.' },
          { esp: 'María viajó a Marruecos con su familia.', fr: 'María a voyagé au Maroc avec sa famille.' },
        ],
      },
      {
        letra: 'B',
        titulo: 'Sustantivos concretos y sustantivos abstractos',
        definicion: 'Los sustantivos concretos nombran seres o realidades perceptibles directamente a través de los cinco sentidos corporales (vista, oído, tacto, olfato, gusto): se pueden ver, tocar, oler o saborear. Los sustantivos abstractos nombran ideas, conceptos, valores, cualidades morales o estados de ánimo creados por la mente y el corazón humano.',
        diferencias: 'Prueba práctica: ¿Puedes dibujarlo físicamente o tocarlo en el mundo material? Si la respuesta es sí («mesa», «árbol», «pan», «guitarra»), es concreto. Si solo existe como concepto o emoción («justicia», «amor», «paz», «nostalgia»), es abstracto.',
        ejemplos: [
          { conc: 'mesa (table)', abs: 'inteligencia (intelligence)', desc: 'Mesa se toca físicamente; inteligencia se percibe en las acciones.' },
          { conc: 'árbol (arbre)', abs: 'naturaleza (nature / concept)', desc: 'Árbol es un ser físico observable; naturaleza engloba el concepto.' },
          { conc: 'pan (pain)', abs: 'hambre (faim)', desc: 'Pan es alimento material; hambre es la sensación interna fisiológica.' },
          { conc: 'nieve (neige)', abs: 'frío (froid / sensation)', desc: 'Nieve es sustancia blanca física; frío es la sensación térmica.' },
          { conc: 'campana (cloche)', abs: 'alegría (joie)', desc: 'Campana es objeto de bronce; alegría es un sentimiento vivo interior.' },
        ],
        frases: [
          { esp: 'El carpintero construyó una mesa de madera sólida.', fr: 'Le menuisier a construit une table en bois solide.' },
          { esp: 'La libertad y la justicia son valores fundamentales.', fr: 'La liberté et la justice sont des valeurs fondamentales.' },
        ],
      },
      {
        letra: 'C',
        titulo: 'Sustantivos individuales y sustantivos colectivos',
        definicion: 'Los sustantivos individuales nombran, en su forma SINGULAR, a un solo ser o elemento (abeja, oveja, árbol). Los sustantivos colectivos nombran, TAMBIÉN EN SINGULAR, a un conjunto ordenado y homogéneo de seres o cosas de la misma especie.',
        diferencias: '¡Atención a la concordancia! Un sustantivo colectivo en singular exige siempre verbo en singular: se dice «El rebaño descendió por la colina», NUNCA *«El rebaño descendieron». El plural de un colectivo indica varios conjuntos: «dos rebaños» = dos conjuntos de ovejas.',
        ejemplos: [
          { ind: 'abeja (une abeille)', col: 'enjambre (un essaim)', desc: 'Un enjambre es un conjunto numeroso de abejas en vuelo.' },
          { ind: 'oveja (un mouton)', col: 'rebaño (un troupeau)', desc: 'Un rebaño es un grupo agrupado de ovejas o cabras.' },
          { ind: 'árbol (un arbre)', col: 'bosque (une forêt)', desc: 'Un bosque es una gran concentración vegetal de árboles.' },
          { ind: 'soldado (un soldat)', col: 'ejército (une armée)', desc: 'Un ejército es el cuerpo militar formado por soldados.' },
          { ind: 'pájaro (un oiseau)', col: 'bandada (une volée / volée d\'oiseaux)', desc: 'Una bandada es un grupo coordinado de pájaros en el cielo.' },
          { ind: 'pez (un poisson)', col: 'banco / cardumen (un banc de poissons)', desc: 'Un banco de peces nada al unísono en el agua marina.' },
        ],
        frases: [
          { esp: 'Una abeja solitaria entró en la colmena.', fr: 'Une abeille solitaire est entrée dans la ruche.' },
          { esp: 'El rebaño pasta pacíficamente en la montaña verde.', fr: 'Le troupeau broute paisiblement sur la montagne verte.' },
        ],
      },
      {
        letra: 'D',
        titulo: 'Sustantivos contables y sustantivos incontables',
        definicion: 'Los sustantivos contables nombran realidades que se pueden separar, aislar y enumerar directamente con números cardinales (uno, dos, tres libros). Los sustantivos incontables (o no contables / continuos) designan sustancias, masas o materias que se pueden medir o pesar, pero no fraccionar en unidades individuales sin un contenedor o medida.',
        diferencias: 'Con sustantivos contables se usan numerales y cuantificadores de plural («muchos libros», «pocas manzanas», «tres coches»). Con incontables se usan cuantificadores en singular («mucho dinero», «poca leche», «bastante arroz»). Decir *«tres arroces» es incorrecto: se dice «tres kilos de arroz» o «tres platos de arroz».',
        ejemplos: [
          { cont: 'manzana (pomme)', incont: 'agua (eau)', desc: 'Puedo contar «cuatro manzanas», pero mido «dos litros de agua».' },
          { cont: 'libro (livre)', incont: 'leche (lait)', desc: '«Cinco libros en la mesa» frente a «un vaso de leche fría».' },
          { cont: 'moneda (pièce de monnaie)', incont: 'dinero (argent / monnaie)', desc: '«Tengo tres monedas», pero «no tengo mucho dinero».' },
          { cont: 'silla (chaise)', incont: 'arroz (riz)', desc: '«Ocho sillas en el comedor» frente a «comí mucho arroz».' },
          { cont: 'grano (grain)', incont: 'arena (sable)', desc: '«Un grano de arena» (contable) en «mucha arena de playa».' },
        ],
        frases: [
          { esp: 'Compré tres manzanas dulces en la frutería.', fr: 'J\'ai acheté trois pommes douces chez le primeur.' },
          { esp: 'Bebo mucha agua limpia todos los días.', fr: 'Je bois beaucoup d\'eau propre tous les jours.' },
        ],
      },
      {
        letra: 'E',
        titulo: 'Sustantivos simples y sustantivos compuestos',
        definicion: 'Los sustantivos simples están constituidos por un solo lexema o raíz, sin adición de otra palabra (pan, sol, coche, mano). Los sustantivos compuestos se forman combinando en un solo vocablo dos o más raíces o palabras independientes de la lengua.',
        diferencias: 'Patrón de formación más fecundo en español: Verbo (en 3ª persona de singular) + Sustantivo en plural: parar + aguas → paraguas; sacar + puntas → sacapuntas; abrir + latas → abrelatas; lavar + vajillas → lavavajillas; cumplir + años → cumpleaños.',
        ejemplos: [
          { sim: 'agua', comp: 'paraguas (parapluie)', desc: 'Formado por el verbo «parar» + «aguas» (protege de la lluvia).' },
          { sim: 'punta', comp: 'sacapuntas (taille-crayon)', desc: 'Formado por el verbo «sacar» + «puntas» (afila lápices).' },
          { sim: 'año', comp: 'cumpleaños (anniversaire)', desc: 'Formado por «cumplir» + «años» (aniversario natalicio).' },
          { sim: 'lata', comp: 'abrelatas (ouvre-boîte)', desc: 'Formado por «abrir» + «latas» (utensilio de cocina).' },
          { sim: 'cielo', comp: 'rascacielos (gratte-ciel)', desc: 'Formado por «rascar» + «cielos» (edificio altísimo).' },
        ],
        frases: [
          { esp: 'Lleva el paraguas porque parece que va a llover.', fr: 'Prends le parapluie car il semble qu\'il va pleuvoir.' },
          { esp: 'Mi hermano celebró su cumpleaños con una gran fiesta.', fr: 'Mon frère a fêté son anniversaire avec une grande fête.' },
        ],
      },
      {
        letra: 'F',
        titulo: 'Sustantivos primitivos y sustantivos derivados',
        definicion: 'Los sustantivos primitivos son aquellos que no proceden ni se forman a partir de ninguna otra palabra previa del español (pan, flor, mar, sol, libro). Los sustantivos derivados nacen de un término primitivo mediante la adición de prefijos o sufijos morfológicos significativos.',
        diferencias: 'La derivación es el principal motor para crear familias de palabras en español. Permite expresar profesiones (-ero/-ista), comercios (-ería), instrumentos (-dor) o conceptos derivados.',
        ejemplos: [
          { prim: 'pan (pain)', der: 'panadero (boulanger) / panadería (boulangerie) / panecillo (petit pain)', desc: 'Familia léxica completa del pan.' },
          { prim: 'flor (fleur)', der: 'florero (vase) / florista (fleuriste) / floristería (magasin de fleurs)', desc: 'Familia léxica de la flor.' },
          { prim: 'libro (livre)', der: 'librería (librairie) / librero (libraire) / libreta (carnet)', desc: 'Familia léxica del libro.' },
          { prim: 'mar (mer)', der: 'marinero (marin) / marea (marée) / submarino (sous-marin)', desc: 'Derivación con prefijo y sufijos.' },
          { prim: 'zapato (chaussure)', der: 'zapatero (cordonnier) / zapatería (magasin de chaussures)', desc: 'Familia del calzado.' },
        ],
        frases: [
          { esp: 'El panadero hornea pan fresco todas las mañanas.', fr: 'Le boulanger cuit du pain frais tous les matins.' },
          { esp: 'Compré un ramo de rosas en la floristería del barrio.', fr: 'J\'ai acheté un bouquet de roses chez le fleuriste du quartier.' },
        ],
      },
    ],
    cuadroResumenClasificacion: {
      titulo: 'Tabla comparativa integral de clasificaciones',
      cabeceras: ['Clasificación', 'Criterio distintivo', 'Ejemplo A', 'Ejemplo B'],
      filas: [
        ['Común / Propio', 'Alcance designativo', 'río, ciudad, escritor (común)', 'Ebro, Madrid, Cervantes (propio)'],
        ['Concreto / Abstracto', 'Percepción sensorial', 'guitarra, manzana (concreto)', 'libertad, esperanza (abstracto)'],
        ['Individual / Colectivo', 'Conjunto en singular', 'árbol, oveja, abeja (individual)', 'bosque, rebaño, enjambre (colectivo)'],
        ['Contable / Incontable', 'Enumeración numérica', 'tres libros, dos mesas (contable)', 'mucha agua, poco arroz (incontable)'],
        ['Simple / Compuesto', 'Número de lexemas', 'pan, sol, coche (simple)', 'paraguas, sacapuntas (compuesto)'],
        ['Primitivo / Derivado', 'Origen morfológico', 'flor, zapato, libro (primitivo)', 'floristería, zapatero, librería (derivado)'],
      ],
    },
  },

  // ---------------------------------------------------------------------------
  // PARTE 3 — EL GÉNERO DE LOS SUSTANTIVOS
  // ---------------------------------------------------------------------------
  parte3: {
    titulo: 'El género de los sustantivos',
    subtitulo: 'Masculino, femenino, género común, epicenos y particularidades',
    definicion: 'En español, todo sustantivo tiene un género gramatical inherente: o es MASCULINO o es FEMENINO. No existe el género neutro en los sustantivos (la palabra «lo» es un artículo neutro, pero ningún sustantivo lo es). En cosas inanimadas el género es arbitrario y fijo («el libro» es masculino, «la mesa» es femenina); en personas y animales suele relacionarse con el sexo biológico.',
    secciones: [
      {
        subtitulo: 'A. Reglas generales de terminación',
        contenido: 'Como norma orientativa general:\n• La mayoría de palabras terminadas en -o son MASCULINAS: el vaso, el perro, el cielo, el libro, el barco.\n• La mayoría de palabras terminadas en -a son FEMENINAS: la casa, la mesa, la luna, la ventana, la escuela.\n• Son sistemáticamente FEMENINAS las palabras terminadas en:\n  - -ción: la canción, la emoción, la nación, la estación.\n  - -sión: la televisión, la profesión, la decisión, la pasión.\n  - -dad / -tad: la ciudad, la verdad, la libertad, la bondad.\n  - -tud: la actitud, la juventud, la gratitud, la multitud.\n  - -umbre: la costumbre, la cumbre, la certidumbre.\n  - -ie: la serie, la superficie, la especie.',
      },
      {
        subtitulo: 'B. Formación del femenino en seres animados',
        contenido: 'Cuando el sustantivo designa seres vivos, el femenino se construye mediante diversos procedimientos morfológicos:\n1. Sustitución de -o por -a: niño → niña ; gato → gata ; hermano → hermana ; amigo → amiga.\n2. Adición de -a a sustantivos terminados en consonante (-or, -ón, -án, -ín, -és): profesor → profesora ; león → leona ; capitán → capitana ; bailarín → bailarina ; francés → francesa ; juez → jueza.\n3. Sufijos especiales cultos (-esa, -isa, -ina, -triz):\n   • actor → actriz | emperador → emperatriz\n   • rey → reina | héroe → heroína | gallo → gallina\n   • príncipe → princesa | conde → condesa | duque → duquesa\n   • poeta → poetisa (o la poeta) | sacerdote → sacerdotisa\n4. Heterónimos (lexemas con raíces completamente distintas):\n   • hombre → mujer\n   • toro → vaca\n   • caballo → yegua\n   • padre → madre\n   • yerno → nuera\n   • padrino → madrina\n   • carnero → oveja',
      },
      {
        subtitulo: 'C. Sustantivos de género común',
        contenido: 'Tienen una única forma invariable para ambos sexos. El género gramatical no se manifiesta en la terminación de la palabra, sino exclusivamente a través del DETERMINANTE o ADJETIVO que la acompaña:\n• el estudiante / la estudiante\n• el artista / la artista\n• el periodista / la periodista\n• el testigo / la testigo\n• el atleta / la atleta\n• el cantante / la cantante\n• el turista / la turista\n• el pianista / la pianista\n• el especialista / la especialista',
      },
      {
        subtitulo: 'D. Sustantivos epicenos',
        contenido: 'Son sustantivos que poseen un único género gramatical fijo e inmutable para designar indistintamente a seres de ambos sexos biológicos:\n• la persona (se aplica tanto a un hombre como a una mujer: «Juan es una buena persona»).\n• la víctima (se dice «el señor fue la víctima», nunca *el víctimo).\n• el personaje (se dice «María interpretó el personaje principal»).\n• la criatura (el bebé, niño o niña).\n• En animales: la jirafa, el caracol, el águila, la serpiente, el delfín, la ballena, la hormiga.\n\n¿Cómo precisar el sexo de un animal epiceno cuando es necesario? Se añade la palabra «macho» o «hembra» DESPUÉS del sustantivo, sin alterar el artículo ni el género gramatical: «la jirafa macho», «la jirafa hembra», «el delfín hembra». Es incorrecto decir *el jirafa.',
      },
      {
        subtitulo: 'E. Casos particulares, excepciones históricas y falsos amigos',
        contenido: '¡Atención prioritaria para estudiantes francófonos y principiantes!\n\n1. Sustantivos MASCULINOS terminados en -a de origen griego:\n   En griego clásico eran neutros en -ma; al pasar al latín y al español se adaptaron como masculinos. SIEMPRE van con «el»:\n   • el problema (le problème) -> ¡NUNCA *la problema!\n   • el tema (le thème / le sujet)\n   • el sistema (le système)\n   • el idioma (la langue / l\'idiome)\n   • el clima (le climat)\n   • el planeta (la planète)\n   • el poema (le poème)\n   • el dilema (le dilemme)\n   • el esquema (le schéma)\n   • el síntoma (le symptôme)\n\n2. Otros sustantivos masculinos en -a:\n   • el día (el buen día) | el mapa (el mapa de carreteras) | el sofá | el tranvía | el pijama.\n\n3. Sustantivos FEMENINOS terminados en -o:\n   • la mano (la mano derecha) -> Palabra de origen latino que conservó el femenino.\n   • Acortamientos coloquiales (apócopes):\n     - la foto (de fotografía)\n     - la moto (de motocicleta)\n     - la bici (de bicicleta)\n     - la radio (de radiodifusión)\n\n4. Palabras homónimas que cambian radicalmente de significado según el género:\n   • el cometa (cuerpo celeste del universo) vs. la cometa (juguete que vuela con el viento / cerf-volant)\n   • el cura (sacerdote católico) vs. la cura (sanación o tratamiento médico)\n   • el orden (organización y concierto) vs. la orden (mandato, instrucción militar o religiosa)\n   • el capital (patrimonio financiero) vs. la capital (ciudad sede del gobierno)\n   • el frente (línea militar o meteorológica) vs. la frente (parte superior de la cara)\n   • el guía (persona que conduce) vs. la guía (libro de información o manual)\n   • el cólera (enfermedad infecciosa) vs. la cólera (ira o enojo extremo)\n   • el pez (animal vivo en el agua) vs. la pez (sustancia resinosa oscura)\n\n5. Sustantivos ambiguos en cuanto al género:\n   Pueden usarse indistintamente en masculino o femenino sin cambiar de significado: el mar / la mar (uso poético y marinero); el calor / la calor (dialectal); el azúcar (el azúcar blanco / la azúcar morena).',
      },
      {
        subtitulo: 'F. La particularidad de «el agua» y sustantivos femeninos con «a-» tónica',
        contenido: 'Esta es una de las dudas más frecuentes en los exámenes de español:\n\n• LA REGLA FONÉTICA (EUFONÍA):\n  Delante de los sustantivos FEMENINOS que en SINGULAR empiezan por «a-» o «ha-» TÓNICA (es decir, con el acento prosódico en esa primera sílaba), se utiliza obligatoriamente el artículo masculino «el» (o el indefinido «un» / «algún» / «ningún») para evitar la cacofonía que produciría el choque de dos vocales idénticas (*la-agua*).\n\n• ¡EL SUSTANTIVO SIGUE SIENDO RIGUROSAMENTE FEMENINO!:\n  1. Los adjetivos calificativos se escriben en FEMENINO:\n     - «el agua fría» (¡NUNCA *el agua frío!)\n     - «el agua limpia y transparente»\n     - «el águila rápida»\n     - «el hacha afilada»\n     - «el alma buena»\n  2. En PLURAL, se restablece el artículo femenino regular «las»:\n     - «las aguas frías»\n     - «las águilas veloces»\n     - «las hachas afiladas»\n     - «las almas puras»\n  3. Con demostrativos u otros determinantes se usa la forma FEMENINA:\n     - «esta agua», «esa águila», «aquella hacha» (¡NUNCA *este agua*)\n     - «mucha agua», «poca agua», «toda el agua»\n\n• LISTA COMPLETA DE SUSTANTIVOS CON «A-» TÓNICA:\n  el agua, el águila, el hacha, el alma, el aula, el hambre, el área, el arma, el hada, el arpa.\n\n• EXCEPCIONES IMPORTANTES A ESTA REGLA:\n  - Los nombres de las letras del alfabeto: «la a», «la hache».\n  - Los nombres propios femeninos o topónimos: «la Ana que conocí», «la Haya».\n  - Los adjetivos cuando preceden al nombre: «la alta montaña» (alta es adjetivo, no sustantivo).\n  - Si entre el artículo y el sustantivo se intercala un adjetivo, se usa «la»: «la cristalina agua», «la peligrosa hacha».',
      },
    ],
    tablaGeneros: {
      titulo: 'Tabla de terminaciones y géneros en español',
      cabeceras: ['Terminación', 'Género habitual', 'Regla / Ejemplo normal', 'Excepciones notables'],
      filas: [
        ['-o', 'Masculino', 'el libro, el perro, el vaso', 'la mano, la foto, la moto, la radio'],
        ['-a', 'Femenino', 'la casa, la mesa, la luna', 'el problema, el tema, el día, el mapa, el sofá, el planeta'],
        ['-ción / -sión', 'Femenino', 'la canción, la televisión', 'Sin excepciones de uso general'],
        ['-dad / -tad', 'Femenino', 'la ciudad, la libertad, la verdad', 'Sin excepciones'],
        ['-tud / -umbre', 'Femenino', 'la juventud, la costumbre', 'Sin excepciones'],
        ['a- / ha- tónica', 'Femenino (lleva «el»)', 'el agua fría, el águila rápida', 'Plural: las aguas ; demostrativo: esta agua'],
        ['-e / consonante', 'Variable / Común', 'el café (m) / la noche (f) ; el/la cantante', 'Requiere aprender con el artículo (el sol, la flor)'],
      ],
    },
  },

  // ---------------------------------------------------------------------------
  // PARTE 4 — EL NÚMERO DE LOS SUSTANTIVOS
  // ---------------------------------------------------------------------------
  parte4: {
    titulo: 'El número de los sustantivos',
    subtitulo: 'Reglas exhaustivas de formación del plural según la RAE',
    definicion: 'El número es la propiedad morfológica que opone el singular (designa una sola unidad de la entidad nombrada) al plural (designa dos o más unidades). En español, el plural se forma añadiendo los alomorfos -s o -es, o bien manteniéndose invariable según la terminación fonética del singular.',
    reglas: [
      {
        caso: '1. Palabras terminadas en vocal átona (-a, -e, -i, -o, -u) o en -á, -é, -ó tónicas',
        regla: 'Añaden la desinencia -s.',
        ejemplos: [
          'la casa → las casas',
          'el coche → los coches',
          'el libro → los libros',
          'el taxi → los taxis',
          'el menú → los menús',
          'el sofá → los sofás',
          'el café → los cafés',
          'el dominó → los dominós',
        ],
      },
      {
        caso: '2. Palabras terminadas en consonante (-d, -j, -l, -n, -r, -s aguda)',
        regla: 'Añaden la desinencia -es.',
        ejemplos: [
          'la pared → las paredes',
          'el reloj → los relojes',
          'el papel → los papeles',
          'el león → los leones',
          'el profesor → los profesores',
          'el color → los colores',
          'el autobús → los autobuses',
          'el país → los países',
        ],
      },
      {
        caso: '3. Palabras terminadas en -z (Alternancia ortográfica obligatoria z → ces)',
        regla: 'Sustituyen la letra z por c y añaden -es (la z no se escribe habitualmente ante e en español).',
        ejemplos: [
          'la luz → las luces',
          'el pez → los peces',
          'el lápiz → los lápices',
          'la voz → las voces',
          'la cruz → las cruces',
          'la actriz → las actrices',
          'el juez → los jueces',
          'la nuez → las nueces',
        ],
      },
      {
        caso: '4. Palabras terminadas en vocal tónica (-í, -ú)',
        regla: 'Admiten dos formas de plural: en la norma culta y académica se prefiere -es, aunque en la lengua estándar se acepta también -s.',
        ejemplos: [
          'el rubí → los rubíes (o rubís)',
          'el jabalí → los jabalíes (o jabalís)',
          'el tabú → los tabúes (o tabús)',
          'el bambú → los bambúes (o bambús)',
          'el israelí → los israelíes',
          'Excepciones fijadas en -s: el champú → los champús ; el menú → los menús.',
        ],
      },
      {
        caso: '5. Palabras terminadas en -s o en -x (Distinción por acentuación)',
        regla: '• Si son agudas (acento en la última sílaba) o monosílabas: añaden -es (el compás → los compases ; el mes → los meses ; el dios → los dioses).\n• Si son llanas o esdrújulas (acento en la penúltima o antepenúltima): son INVARIABLES, el plural se marca únicamente a través del determinante.',
        ejemplos: [
          'el lunes → los lunes (días de la semana)',
          'el martes → los martes',
          'el paraguas → los paraguas (compuesto)',
          'el sacapuntas → los sacapuntas',
          'el cumpleaños → los cumpleaños',
          'la crisis → las crisis',
          'el análisis → los análisis',
          'la hipótesis → las hipótesis',
          'la dosis → las dosis',
          'el tórax → los tórax',
          'el clímax → los clímax',
        ],
      },
      {
        caso: '6. Singularia tantum y Pluralia tantum',
        regla: '• Singularia tantum: sustantivos que solo se emplean en singular por designar conceptos únicos, masas o entidades indivisibles (la sed, el caos, el sur, la salud, la tez, el cenit).\n• Pluralia tantum: sustantivos que solo se emplean en plural o que nombran objetos dobles indisociables.',
        ejemplos: [
          'las tijeras (une paire de ciseaux)',
          'las gafas (des lunettes)',
          'los pantalones (un pantalon)',
          'las vacaciones (les vacances)',
          'los víveres (les vivres)',
          'las nupcias (les noces)',
          'los modales (les manières)',
          'los alrededores (les environs)',
        ],
      },
    ],
    tablaPlurales: {
      titulo: 'Tabla de formación del plural: Singular | Plural | Regla aplicada',
      cabeceras: ['Singular', 'Plural', 'Regla aplicada', 'Traducción francesa'],
      filas: [
        ['la mesa', 'las mesas', 'Vocal átona: añade -s', 'la table / les tables'],
        ['el libro', 'los libros', 'Vocal átona: añade -s', 'le livre / les livres'],
        ['el café', 'los cafés', 'Vocal tónica en -é: añade -s', 'le café / les cafés'],
        ['la pared', 'las paredes', 'Consonante -d: añade -es', 'le mur / les murs'],
        ['el león', 'los leones', 'Consonante -n: añade -es', 'le lion / les lions'],
        ['el lápiz', 'los lápices', 'Consonante -z: cambia a -ces', 'le crayon / les crayons'],
        ['la luz', 'las luces', 'Consonante -z: cambia a -ces', 'la lumière / les lumières'],
        ['el rubí', 'los rubíes', 'Vocal tónica -í: añade -es', 'le rubis / les rubis'],
        ['el autobús', 'los autobuses', 'Aguda en -s: añade -es', 'le bus / les bus'],
        ['el lunes', 'los lunes', 'Llana en -s: invariable', 'le lundi / les lundis'],
        ['el paraguas', 'los paraguas', 'Compuesto en -s: invariable', 'le parapluie / les parapluies'],
        ['la crisis', 'las crisis', 'Terminación en -is llana: invariable', 'la crise / les crises'],
      ],
    },
  },

  // ---------------------------------------------------------------------------
  // PARTE 5 — SUSTANTIVOS SEGÚN SU FORMACIÓN
  // ---------------------------------------------------------------------------
  parte5: {
    titulo: 'Sustantivos según su formación',
    subtitulo: 'Simples, compuestos, derivados, prefijos, sufijos y familias léxicas',
    definicion: 'La lengua española dispone de una enorme riqueza para generar nuevos sustantivos a partir de raíces léxicas básicas mediante la composición y la derivación afijal.',
    apartados: [
      {
        nombre: '1. Nombres simples',
        descripcion: 'Constan de un único lexema o raíz, sin adición de elementos afijales derivativos.',
        ejemplos: ['sol', 'mar', 'pan', 'flor', 'árbol', 'coche', 'casa', 'libro', 'mano'],
      },
      {
        nombre: '2. Nombres compuestos',
        descripcion: 'Se crean combinando dos o más lexemas previamente existentes en el idioma para formar una nueva unidad con significado propio:',
        ejemplos: [
          'Verbo + Sustantivo: lavar + vajillas → lavavajillas (lave-vaisselle)',
          'Verbo + Sustantivo: sacar + corchos → sacacorchos (tire-bouchon)',
          'Verbo + Sustantivo: abrir + latas → abrelatas (ouvre-boîte)',
          'Verbo + Sustantivo: parar + aguas → paraguas (parapluie)',
          'Verbo + Sustantivo: parar + caídas → paracaídas (parachute)',
          'Sustantivo + Sustantivo: telaraña (toile d\'araignée) ; bocacalle (début d\'une rue)',
          'Sustantivo + Adjetivo: nochebuena (reveillon) ; aguardiente (eau-de-vie)',
          'Adjetivo + Adjetivo: claroscuro (clair-obscur) ; agridulce (aigre-doux)',
        ],
      },
      {
        nombre: '3. Sufijos nominales frecuentes',
        descripcion: 'Morfemas que se posponen a la raíz para transformar su significado o categoría gramatical:',
        ejemplos: [
          '-ero / -era (oficio o profesión): relojero, panadero, jardinero, zapatera.',
          '-ista (actividad o partidario): periodista, florista, ciclista, guitarrista.',
          '-ería (establecimiento o tienda): panadería, librería, heladería, cafetería.',
          '-dad / -tad (cualidad abstracta): bondad, libertad, felicidad, lealtad.',
          '-eza (cualidad de un adjetivo): belleza (de bello), nobleza (de noble), pureza.',
          '-ura (cualidad física o anímica): blancura (de blanco), dulzura, altura.',
          '-ción / -sión (acción y efecto): construcción, canción, decisión, visión.',
          '-miento (acción y efecto): pensamiento, movimiento, nacimiento, sentimiento.',
          '-al / -ar (lugar poblado o colectivo): pinar, arrozal, naranjal, palmeral.',
          '-ito / -ita (diminutivos de afecto): librito, casita, perrito, hermanita.',
          '-ón / -ona (aumentativos): casona, hombrón, libretón.',
        ],
      },
      {
        nombre: '4. Prefijos nominales corrientes',
        descripcion: 'Morfemas que se anteponen a la raíz para modificar su orientación semántica:',
        ejemplos: [
          'des- (privación o inversión): desempleo, desorden, desamor, desánimo.',
          'in- / im- / i- (negación): intolerancia, impaciencia, injusticia, ilegalidad.',
          'pre- (anterioridad temporal): prehistoria, preuniversitario, precaución.',
          'sub- (inferioridad o bajo de): subdirector, subterráneo, submarino, subcampeón.',
          're- (repetición o intensificación): reconstrucción, reinicio, reapertura.',
          'anti- (oposición): anticuerpo, antifaz, antivirus.',
          'inter- (relación entre varios): interconexión, internacionalismo.',
        ],
      },
      {
        nombre: '5. Familias léxicas completas demostradas',
        descripcion: 'Observa cómo un término primitivo engendra toda una red coordinada de sustantivos derivados con matices específicos:',
        ejemplos: [
          'FLOR → florero (recipiente para flores) → florista (profesional que trabaja las flores) → floristería (tienda donde se venden flores) → florido (adjetivo cubierto de flores).',
          'PAN → panadero (persona que elabora el pan) → panadería (comercio donde se hornea y vende pan) → panecillo (pequeño pan individual) → empanada (alimento envuelto en masa de pan).',
          'LIBRO → librería (tienda de libros) → librero (comerciante de libros) → libreta (cuaderno con hojas para notas) → libretón (cuaderno grande o pesado).',
          'ZAPATO → zapatero (artesano del calzado) → zapatería (tienda de zapatos) → zapatazo (golpe dado con un zapato) → zapatilla (calzado cómodo de casa o deporte).',
        ],
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // PARTE 6 — LA FUNCIÓN DEL SUSTANTIVO EN LA ORACIÓN
  // ---------------------------------------------------------------------------
  parte6: {
    titulo: 'La función del sustantivo en la oración',
    subtitulo: 'Sintaxis del Sintagma Nominal: Sujeto, CD, CI, Atributo, CC y CN',
    advertenciaFundamental: '¡DISTINCIÓN CLAVE!: La CLASE DE PALABRA (categoría morfológica intrínseca: sustantivo) NO debe confundirse nunca con la FUNCIÓN SINTÁCTICA (el papel que asume esa palabra dentro de una frase concreta). Un sustantivo como «profesor» sigue siendo sustantivo cuando funciona de sujeto, de complemento directo, de atributo o de término preposicional.',
    funciones: [
      {
        nombre: '1. Sujeto (Sujeto oracional)',
        definicion: 'Es el elemento que realiza, experimenta o sobre el que recae la acción o estado expresado por el verbo. Mantiene una concordancia obligatoria en número y persona con el núcleo verbal.',
        preguntaGuia: '¿Quién o quiénes realizan la acción? Prueba de concordancia: cambia el número del verbo; el elemento obligado a cambiar de número es el sujeto.',
        ejemploEsp: 'Los estudiantes preparan el examen final con dedicación.',
        sustantivoDestacado: 'Los estudiantes',
        traduccionFr: 'Les étudiants préparent l\'examen final avec dévouement.',
        explicacion: '«Estudiantes» es un sustantivo común, masculino plural, núcleo del sujeto. Si el verbo pasa al singular («prepara»), el sujeto debe cambiar forzosamente a «El estudiante».',
      },
      {
        nombre: '2. Complemento Directo (CD / Objeto Directo)',
        definicion: 'Es la entidad u objeto sobre el que recae directamente la acción de un verbo transitivo. Si designa a una persona o ser animado personificado, va precedido obligatoriamente de la preposición «a» (la llamada «a» personal).',
        preguntaGuia: '¿Qué cosa + verbo? o ¿a quién + verbo? Se puede sustituir por los pronombres átonos lo, la, los, las.',
        ejemploEsp: 'La niña lee un libro fascinante todos los días.',
        sustantivoDestacado: 'un libro fascinante',
        traduccionFr: 'La petite fille lit un livre fascinant tous les jours.',
        explicacion: '«Libro» es un sustantivo masculino singular que funciona como núcleo del CD. Prueba del pronombre: «La niña LO lee todos los días». En «El profesor felicitó a María», «a María» es CD de persona con «a» («El profesor LA felicitó»).',
      },
      {
        nombre: '3. Complemento Indirecto (CI / Objeto Indirecto)',
        definicion: 'Designa al destinatario, beneficiario o perjudicado por la acción o proceso expresado por el verbo. Va SIEMPRE introducido por la preposición «a».',
        preguntaGuia: '¿A quién o para quién realiza el sujeto la acción? Se puede sustituir por los pronombres le o les (o se ante pronombre de CD).',
        ejemploEsp: 'El cartero entregó una carta urgente al vecino.',
        sustantivoDestacado: 'al vecino (a + el vecino)',
        traduccionFr: 'Le facteur a remis une lettre urgente au voisin.',
        explicacion: '«Vecino» es el sustantivo que actúa como término del sintagma preposicional «al vecino». Prueba del pronombre: «El cartero LE entregó una carta urgente».',
      },
      {
        nombre: '4. Atributo del Sujeto (con verbos copulativos)',
        definicion: 'Acompaña a los verbos copulativos (ser, estar, parecer) para atribuir una cualidad, profesión, identidad o estado al sujeto. Concuerda en género y número con el sujeto.',
        preguntaGuia: '¿Qué es o cómo parece el sujeto con el verbo ser/estar/parecer? Se puede sustituir por el pronombre neutro invariable «lo».',
        ejemploEsp: 'Elena es profesora de literatura en la universidad.',
        sustantivoDestacado: 'profesora',
        traduccionFr: 'Elena est professeure de littérature à l\'université.',
        explicacion: '«Profesora» es un sustantivo femenino singular que predica la profesión del sujeto «Elena» a través del verbo copulativo «es». Prueba de pronombre: «Elena LO es».',
      },
      {
        nombre: '5. Complemento Circunstancial (CC)',
        definicion: 'Expresa las diversas circunstancias (lugar, tiempo, modo, causa, instrumento, compañía) en las que se desarrolla la acción verbal. Puede ser un Sintagma Nominal directo (tiempo) o un sintagma preposicional.',
        preguntaGuia: '¿Dónde? (CC Lugar), ¿Cuándo? (CC Tiempo), ¿Con quién? (CC Compañía), ¿Con qué? (CC Instrumento).',
        ejemploEsp: 'Viajaremos a Madrid en tren el próximo lunes.',
        sustantivoDestacado: 'a Madrid (CC Lugar) / en tren (CC Instrumento) / el próximo lunes (CC Tiempo)',
        traduccionFr: 'Nous voyagerons à Madrid en train lundi prochain.',
        explicacion: '«Madrid», «tren» y «lunes» son sustantivos que integran tres complementos circunstanciales distintos dentro de la misma oración.',
      },
      {
        nombre: '6. Complemento del Nombre (CN / Modificador Indirecto)',
        definicion: 'Es un sustantivo precedido de preposición (casi siempre «de») que acompaña, precisa o restringe el significado de otro sustantivo que ejerce de núcleo.',
        preguntaGuia: '¿De qué material, materia o pertenencia es el sustantivo núcleo?',
        ejemploEsp: 'La puerta de madera se abrió lentamente.',
        sustantivoDestacado: 'de madera',
        traduccionFr: 'La porte en bois s\'est ouverte lentement.',
        explicacion: '«Madera» es un sustantivo concreto que funciona como término de la preposición «de», precisando el material del núcleo nominal «puerta».',
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // PARTE 7 — EL SUSTANTIVO Y SUS ACOMPAÑANTES
  // ---------------------------------------------------------------------------
  parte7: {
    titulo: 'El sustantivo y sus acompañantes',
    subtitulo: 'Estructura del Sintagma Nominal y reglas de concordancia estricta',
    estructura: 'En la gramática española, el Sintagma Nominal (SN) tiene una arquitectura fija:\n[DETERMINANTE / ACTUALIZADOR] + NÚCLEO (SUSTANTIVO) + [MODIFICADOR / ADJETIVO / CN]',
    elementos: [
      {
        tipo: '1. Artículo + Sustantivo',
        descripcion: 'El artículo actualiza al nombre y delimita su referencia:',
        ejemplos: ['el libro (m. sing.)', 'la casa (f. sing.)', 'los estudiantes (m. pl.)', 'las flores (f. pl.)'],
      },
      {
        tipo: '2. Determinante Demostrativo / Posesivo / Cuantificador + Sustantivo',
        descripcion: 'Sitúan al nombre en el espacio, la pertenencia o la cantidad exacta:',
        ejemplos: ['este libro (demostrativo)', 'mi casa (posesivo)', 'tres estudiantes (numeral)', 'muchas flores (indefinido)'],
      },
      {
        tipo: '3. Adjetivo Calificativo + Sustantivo',
        descripcion: 'Aporta cualidades, propiedades o restricciones semánticas al nombre:',
        ejemplos: ['el libro interesante', 'la casa blanca', 'los estudiantes franceses', 'las flores rojas'],
      },
    ],
    reglasConcordancia: [
      {
        titulo: 'Regla cardinal de concordancia en género y número',
        contenido: 'El determinante y el adjetivo DEBEN concordar rigurosamente en GÉNERO y en NÚMERO con el sustantivo al que acompañan. Si el sustantivo es femenino plural («flores»), el determinante debe ser femenino plural («las») y el adjetivo también («rojas»): «las flores rojas».',
      },
      {
        titulo: 'Concordancia con varios sustantivos coordinados',
        contenido: '• Si un adjetivo califica a dos o más sustantivos de distinto género coordinados, la concordancia se hace en MASCULINO PLURAL:\n  - «El padre y la madre estaban muy contentos.»\n  - «Compró un pantalón y una camisa nuevos.»\n• Si los sustantivos coordinados son todos femeninos, la concordancia se hace en FEMENINO PLURAL:\n  - «La mesa y la silla están rotas.»',
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // PARTE 8 — PARTICULARIDADES Y ERRORES FRECUENTES
  // ---------------------------------------------------------------------------
  parte8: {
    titulo: 'Particularidades y errores frecuentes',
    subtitulo: 'Trampas típicas de estudiantes principiantes y falsos amigos',
    errores: [
      {
        mal: '*La problema es difícil',
        bien: 'El problema es difícil',
        explicacion: '«Problema» procede del griego clásico πρόβλημα y en español es rigurosamente masculino. Nunca debe combinarse con «la». Igual ocurre con el tema, el sistema, el idioma, el clima, el mapa, el planeta.',
        explicacionFr: '« Problema » est masculin en espagnol bien qu\'il se termine par -a. On dit toujours « el problema ».',
      },
      {
        mal: '*El mano derecha me duele',
        bien: 'La mano derecha me duele',
        explicacion: '«Mano» procede del latín manus (4ª declinación femenina) y ha conservado su género femenino en español a pesar de su terminación en -o. Exige determinante y adjetivo femeninos.',
        explicacionFr: '« Mano » est l\'une des rares exceptions féminines terminées par -o : « la mano derecha ».',
      },
      {
        mal: '*El agua caliente es muy limpio',
        bien: 'El agua caliente es muy limpia',
        explicacion: '«Agua» es un sustantivo femenino. Lleva «el» en singular exclusivamente por razón fonética (evitar el choque *la-agua*), pero el adjetivo calificativo y el atributo deben concordar SIEMPRE en femenino: «limpia».',
        explicacionFr: 'Bien que l\'on dise « el agua » par euphonie, le mot reste féminin : l\'adjectif est obligatoirement féminin (« limpia »).',
      },
      {
        mal: '*Los lápizes de colores',
        bien: 'Los lápices de colores',
        explicacion: 'En la ortografía normativa española, la letra z no se escribe habitualmente delante de las vocales e o i (salvo excepciones como zepelín o ziga-zaga). Al formar el plural de palabras en -z, se sustituye obligatoriamente por c.',
        explicacionFr: 'En espagnol, le -z final devient obligatoirement -ces au pluriel.',
      },
      {
        mal: '*Los luneses descanso en casa',
        bien: 'Los lunes descanso en casa',
        explicacion: 'Los días de la semana llanos terminados en -s (lunes, martes, miércoles, jueves, viernes) son invariables en plural. El número se manifiesta únicamente a través del determinante: «el lunes» / «los lunes».',
        explicacionFr: 'Les jours de la semaine terminés par -s ne changent pas au pluriel : « los lunes ».',
      },
      {
        mal: '*Las estudiante estudian mucho',
        bien: 'Las estudiantes estudian mucho',
        explicacion: 'Aunque «estudiante» es un sustantivo de género común cuya terminación no varía en masculino y femenino, su flexión de NÚMERO sí es obligatoria y regular: añade -s en plural.',
        explicacionFr: 'Les noms de genre commun prennent bien la marque -s au pluriel : « las estudiantes ».',
      },
      {
        mal: '*Los casas grandes del pueblo',
        bien: 'Las casas grandes del pueblo',
        explicacion: '«Casa» es un sustantivo femenino por excelencia: exige el artículo femenino plural «las», nunca el masculino *los.',
        explicacionFr: 'Erreur d\'accord de genre : « casa » est féminin, son pluriel est « las casas ».',
      },
      {
        mal: '*Mucha gente vinieron a la fiesta',
        bien: 'Mucha gente vino a la fiesta',
        explicacion: '«Gente» es un sustantivo colectivo en SINGULAR. La concordancia gramatical con el verbo debe realizarse obligatoriamente en 3ª persona del singular: «vino», nunca en plural.',
        explicacionFr: '« Gente » est un nom singulier en espagnol, le verbe doit obligatoirement être au singulier : « la gente vino ».',
      },
    ],
    confusionesFrecuentes: [
      {
        confusion: '1. Género gramatical vs. Sexo biológico',
        aclaracion: 'El género es un rasgo formal de la lengua, no una propiedad biológica. Los objetos inanimados no tienen sexo, pero tienen género gramatical fijo («el libro» es masculino, «la mesa» es femenina). Además, en sustantivos epicenos como «la persona» o «el personaje», el género gramatical se mantiene intacto independientemente de si el individuo es hombre o mujer.',
      },
      {
        confusion: '2. Nombre propio vs. Nombre común',
        aclaracion: 'Un nombre común clasifica entidades de la misma naturaleza («país», «río», «persona»); un nombre propio particulariza a un único individuo y se escribe siempre con mayúscula («Marruecos», «Guadalquivir», «María»).',
      },
      {
        confusion: '3. Nombre concreto vs. Nombre abstracto',
        aclaracion: 'Lo concreto se capta con los sentidos corporales (la mesa de madera, el pan horneado); lo abstracto se concibe con el entendimiento o la sensibilidad interior (la justicia, la libertad, el amor).',
      },
      {
        confusion: '4. Nombre colectivo vs. Nombre plural',
        aclaracion: 'Un colectivo es morfológicamente singular pero semánticamente agrupa un conjunto homogéneo («el rebaño»). Un plural es una forma morfológica con -s o -es («los perros»). No deben confundirse: «el rebaño come» (colectivo singular con verbo singular).',
      },
      {
        confusion: '5. Clase gramatical vs. Función sintáctica',
        aclaracion: 'La clase gramatical es la naturaleza intrínseca de la palabra (sustantivo, adjetivo, verbo). La función es el papel que ejerce en la frase (sujeto, complemento directo, atributo). Un sustantivo puede desempeñar múltiples funciones sin dejar de ser sustantivo.',
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // PARTE 9 — EJEMPLOS DE ANÁLISIS GRAMATICAL (10 ORACIONES DETALLADAS)
  // ---------------------------------------------------------------------------
  parte9: {
    titulo: 'Ejemplos de análisis gramatical',
    subtitulo: 'Diez oraciones analizadas con rigurosidad morfosintáctica y semántica',
    oraciones: [
      {
        numero: 1,
        oracion: 'Los estudiantes visitan el museo con su profesor.',
        traduccionFr: 'Les étudiants visitent le musée avec leur professeur.',
        analisis: [
          {
            palabra: 'estudiantes',
            generoNumero: 'Masculino plural (género común determinado por «los»)',
            categoria: 'Común, concreto, individual, contable, simple, derivado (de estudiar).',
            funcion: 'Núcleo del Sintagma Nominal Sujeto (concuerda en 3ª persona plural con «visitan»).',
          },
          {
            palabra: 'museo',
            generoNumero: 'Masculino singular',
            categoria: 'Común, concreto, individual, contable, simple, primitivo.',
            funcion: 'Núcleo del Sintagma Nominal Complemento Directo (¿Qué visitan? -> «Lo visitan»).',
          },
          {
            palabra: 'profesor',
            generoNumero: 'Masculino singular',
            categoria: 'Común, concreto, individual, contable, simple, derivado.',
            funcion: 'Término del Complemento Circunstancial de Compañía («con su profesor»).',
          },
        ],
      },
      {
        numero: 2,
        oracion: 'La niña lee un libro fascinante en la biblioteca.',
        traduccionFr: 'La petite fille lit un livre fascinant dans la bibliothèque.',
        analisis: [
          {
            palabra: 'niña',
            generoNumero: 'Femenino singular',
            categoria: 'Común, concreto, individual, contable, simple, primitivo.',
            funcion: 'Núcleo del Sintagma Nominal Sujeto.',
          },
          {
            palabra: 'libro',
            generoNumero: 'Masculino singular',
            categoria: 'Común, concreto, individual, contable, simple, primitivo.',
            funcion: 'Núcleo del Complemento Directo («La niña lo lee»).',
          },
          {
            palabra: 'biblioteca',
            generoNumero: 'Femenino singular',
            categoria: 'Común, concreto, individual (o colectivo de libros), contable, compuesto/derivado culto.',
            funcion: 'Término del Complemento Circunstancial de Lugar («en la biblioteca»).',
          },
        ],
      },
      {
        numero: 3,
        oracion: 'El agua cristalina brota de la montaña nevada.',
        traduccionFr: 'L\'eau cristalline jaillit de la haute montagne enneigée.',
        analisis: [
          {
            palabra: 'agua',
            generoNumero: 'Femenino singular (lleva «el» por eufonía ante «a-» tónica)',
            categoria: 'Común, concreto, incontable, simple, primitivo.',
            funcion: 'Núcleo del Sujeto oracional (el adjetivo «cristalina» demuestra su género femenino).',
          },
          {
            palabra: 'montaña',
            generoNumero: 'Femenino singular',
            categoria: 'Común, concreto, individual, contable, simple, primitivo.',
            funcion: 'Término del Complemento Circunstancial de Origen o Lugar («de la montaña nevada»).',
          },
        ],
      },
      {
        numero: 4,
        oracion: 'María siente una inmensa felicidad por su amiga.',
        traduccionFr: 'María ressent un immense bonheur pour son amie.',
        analisis: [
          {
            palabra: 'María',
            generoNumero: 'Femenino singular',
            categoria: 'Propio (antropónimo), concreto, individual.',
            funcion: 'Núcleo del Sujeto.',
          },
          {
            palabra: 'felicidad',
            generoNumero: 'Femenino singular (terminación en -dad)',
            categoria: 'Común, abstracto, incontable, simple, derivado (de feliz).',
            funcion: 'Núcleo del Complemento Directo («María la siente»).',
          },
          {
            palabra: 'amiga',
            generoNumero: 'Femenino singular',
            categoria: 'Común, concreto, individual, contable, simple, primitivo.',
            funcion: 'Término del Complemento de Causa / Beneficiario («por su amiga»).',
          },
        ],
      },
      {
        numero: 5,
        oracion: 'El rebaño de ovejas cruza el río caudaloso con calma.',
        traduccionFr: 'Le troupeau de moutons traverse la rivière abondante avec calme.',
        analisis: [
          {
            palabra: 'rebaño',
            generoNumero: 'Masculino singular',
            categoria: 'Común, concreto, COLECTIVO, contable, simple, primitivo.',
            funcion: 'Núcleo del Sujeto (gobierna el verbo en singular «cruza»).',
          },
          {
            palabra: 'ovejas',
            generoNumero: 'Femenino plural',
            categoria: 'Común, concreto, individual, contable, simple, primitivo.',
            funcion: 'Término del Complemento del Nombre («de ovejas»).',
          },
          {
            palabra: 'río',
            generoNumero: 'Masculino singular',
            categoria: 'Común, concreto, individual, contable, simple, primitivo.',
            funcion: 'Núcleo del Complemento Directo («El rebaño lo cruza»).',
          },
          {
            palabra: 'calma',
            generoNumero: 'Femenino singular',
            categoria: 'Común, abstracto, incontable, simple.',
            funcion: 'Término del Complemento Circunstancial de Modo («con calma»).',
          },
        ],
      },
      {
        numero: 6,
        oracion: 'El presidente resolvió el problema diplomático con sabiduría.',
        traduccionFr: 'Le président a résolu le problème diplomatique avec sagesse.',
        analisis: [
          {
            palabra: 'presidente',
            generoNumero: 'Masculino singular (género común o flexionado)',
            categoria: 'Común, concreto, individual, contable, derivado.',
            funcion: 'Núcleo del Sujeto.',
          },
          {
            palabra: 'problema',
            generoNumero: 'Masculino singular (origen griego en -ma)',
            categoria: 'Común, abstracto / conceptual, contable, simple.',
            funcion: 'Núcleo del Complemento Directo («El presidente lo resolvió»).',
          },
          {
            palabra: 'sabiduría',
            generoNumero: 'Femenino singular',
            categoria: 'Común, abstracto, incontable, derivado (de sabio).',
            funcion: 'Término del Complemento Circunstancial de Modo («con sabiduría»).',
          },
        ],
      },
      {
        numero: 7,
        oracion: 'Compré tres sacapuntas nuevos y dos cuadernos en la papelería.',
        traduccionFr: 'J\'ai acheté trois taille-crayons neufs et deux cahiers à la papeterie.',
        analisis: [
          {
            palabra: 'sacapuntas',
            generoNumero: 'Masculino plural (compuesto invariable en -s, determinado por «tres»)',
            categoria: 'Común, concreto, COMPUESTO (sacar + puntas), contable.',
            funcion: 'Primer núcleo del Complemento Directo compuesto coordinado.',
          },
          {
            palabra: 'cuadernos',
            generoNumero: 'Masculino plural',
            categoria: 'Común, concreto, individual, contable, simple.',
            funcion: 'Segundo núcleo del Complemento Directo compuesto coordinado.',
          },
          {
            palabra: 'papelería',
            generoNumero: 'Femenino singular (sufijo de comercio -ería)',
            categoria: 'Común, concreto, individual, contable, derivado (de papel).',
            funcion: 'Término del Complemento Circunstancial de Lugar («en la papelería»).',
          },
        ],
      },
      {
        numero: 8,
        oracion: 'La paciencia infinita de mi madre es admirable.',
        traduccionFr: 'La patience infinie de ma mère est admirable.',
        analisis: [
          {
            palabra: 'paciencia',
            generoNumero: 'Femenino singular',
            categoria: 'Común, abstracto, incontable, simple, primitivo.',
            funcion: 'Núcleo del Sujeto oracional (el verbo «es» y el atributo «admirable» concuerdan con él).',
          },
          {
            palabra: 'madre',
            generoNumero: 'Femenino singular (heterónimo de padre)',
            categoria: 'Común, concreto, individual, contable, primitivo.',
            funcion: 'Término del Complemento del Nombre («de mi madre»).',
          },
        ],
      },
      {
        numero: 9,
        oracion: 'Las luces brillantes de Madrid iluminan la fría noche de invierno.',
        traduccionFr: 'Les lumières brillantes de Madrid illuminent la froide nuit d\'hiver.',
        analisis: [
          {
            palabra: 'luces',
            generoNumero: 'Femenino plural (plural de «luz» con alternancia z -> c)',
            categoria: 'Común, concreto, individual/contable, simple, primitivo.',
            funcion: 'Núcleo del Sujeto oracional.',
          },
          {
            palabra: 'Madrid',
            generoNumero: 'Masculino o neutro singular (topónimo propio)',
            categoria: 'Propio, concreto, individual.',
            funcion: 'Término del Complemento del Nombre («de Madrid»).',
          },
          {
            palabra: 'noche',
            generoNumero: 'Femenino singular',
            categoria: 'Común, concreto/temporal, contable, simple.',
            funcion: 'Núcleo del Complemento Directo («Las luces la iluminan»).',
          },
          {
            palabra: 'invierno',
            generoNumero: 'Masculino singular',
            categoria: 'Común, concreto/temporal, contable, simple.',
            funcion: 'Término del Complemento del Nombre («de invierno»).',
          },
        ],
      },
      {
        numero: 10,
        oracion: 'Aquel panadero amable hornea un pan crujiente cada mañana en el barrio.',
        traduccionFr: 'Ce boulanger aimable cuit un pain croustillant chaque matin dans le quartier.',
        analisis: [
          {
            palabra: 'panadero',
            generoNumero: 'Masculino singular',
            categoria: 'Común, concreto, individual, contable, derivado (de pan).',
            funcion: 'Núcleo del Sujeto oracional.',
          },
          {
            palabra: 'pan',
            generoNumero: 'Masculino singular',
            categoria: 'Común, concreto, incontable (o contable por piezas), simple, primitivo.',
            funcion: 'Núcleo del Complemento Directo («Aquel panadero lo hornea»).',
          },
          {
            palabra: 'mañana',
            generoNumero: 'Femenino singular',
            categoria: 'Común, temporal, contable, simple.',
            funcion: 'Núcleo del Complemento Circunstancial de Tiempo («cada mañana»).',
          },
          {
            palabra: 'barrio',
            generoNumero: 'Masculino singular',
            categoria: 'Común, concreto, individual, contable, simple.',
            funcion: 'Término del Complemento Circunstancial de Lugar («en el barrio»).',
          },
        ],
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // EJERCICIOS INTERACTIVOS COMPLETOS (9 TIPOS SOLICITADOS)
  // ---------------------------------------------------------------------------
  ejerciciosCompletos: [
    {
      id: 'ej-1-definicion',
      tipoNombre: '1. Definición del sustantivo',
      instruccion: 'Responde a las preguntas clave sobre la definición, rol y características fundamentales del sustantivo en español.',
      preguntas: [
        {
          id: 'def-1',
          pregunta: '¿Cuál es la función morfosintáctica primordial del sustantivo en la oración?',
          opciones: [
            'Modificar el significado del verbo indicando modo o tiempo.',
            'Actuar como núcleo del Sintagma Nominal y gobernar la concordancia.',
            'Conectar dos oraciones independientes mediante coordinación.',
            'Expresar cualidades secundarias de los adjetivos.',
          ],
          correcta: 1,
          explicacion: 'El sustantivo es el pilar central del Sintagma Nominal (SN); fija el género y el número de sus determinantes y adjetivos, y gobierna la persona y el número del verbo como sujeto.',
        },
        {
          id: 'def-2',
          pregunta: '¿Cuál de las siguientes palabras es un sustantivo?',
          opciones: ['rápidamente', 'mesa', 'estudiar', 'muy'],
          correcta: 1,
          explicacion: '«Mesa» nombra un objeto material. «Rápidamente» es un adverbio, «estudiar» es un infinitivo verbal y «muy» es un adverbio de cantidad.',
        },
        {
          id: 'def-3',
          pregunta: '¿En español existen sustantivos de género neutro?',
          opciones: [
            'Sí, todos los sustantivos abstractos son neutros.',
            'Sí, cuando se usan con el artículo «lo» (ej. «lo libro»).',
            'No; todo sustantivo en español es estrictamente masculino o femenino.',
            'Solo los sustantivos derivados de lenguas extranjeras.',
          ],
          correcta: 2,
          explicacion: 'En la morfología del español no existen sustantivos neutros. La palabra «lo» es un artículo neutro que sustantiva adjetivos («lo bueno»), pero ningún sustantivo del diccionario es neutro.',
        },
      ],
    },
    {
      id: 'ej-2-identificar',
      tipoNombre: '2. Identificar sustantivos en la oración',
      instruccion: 'Localiza y reconoce los sustantivos dentro de las oraciones en contexto real.',
      preguntas: [
        {
          id: 'ident-1',
          pregunta: 'En la frase «La niña pequeña lee un libro fascinante», ¿cuáles son los dos sustantivos?',
          opciones: [
            '«pequeña» y «fascinante»',
            '«niña» y «libro»',
            '«lee» y «libro»',
            '«la» y «un»',
          ],
          correcta: 1,
          explicacion: '«Niña» nombra a una persona y «libro» nombra un objeto. «Pequeña» y «fascinante» son adjetivos calificativos; «lee» es el verbo.',
        },
        {
          id: 'ident-2',
          pregunta: '¿Cuántos sustantivos contiene la oración «El profesor explica la lección a los estudiantes en el aula»?',
          opciones: ['Dos', 'Tres', 'Cuatro', 'Cinco'],
          correcta: 2,
          explicacion: 'Contiene cuatro sustantivos: 1. profesor, 2. lección, 3. estudiantes, 4. aula.',
        },
        {
          id: 'ident-3',
          pregunta: 'En la frase «La libertad exige una constante responsabilidad», ¿qué clase de palabras son «libertad» y «responsabilidad»?',
          opciones: [
            'Adjetivos abstractos de cualidad.',
            'Sustantivos abstractos.',
            'Adverbios de modo.',
            'Formas no personales del verbo.',
          ],
          correcta: 1,
          explicacion: 'Ambas palabras son sustantivos abstractos derivados de cualidad ética y social terminados en -tad y -dad.',
        },
      ],
    },
    {
      id: 'ej-3-clasificar',
      tipoNombre: '3. Clasificación según su categoría',
      instruccion: 'Asigna cada sustantivo a su categoría semántica correspondiente (propio, colectivo, abstracto, etc.).',
      preguntas: [
        {
          id: 'clas-1',
          pregunta: '¿Cuál de estos sustantivos es un sustantivo propio?',
          opciones: ['país', 'montaña', 'Marruecos', 'capital'],
          correcta: 2,
          explicacion: '«Marruecos» es un sustantivo propio (topónimo) que identifica a un país concreto y se escribe con mayúscula inicial obligatoria.',
        },
        {
          id: 'clas-2',
          pregunta: '¿Qué tipo de sustantivo es «enjambre» en «Un enjambre volaba cerca del río»?',
          opciones: [
            'Sustantivo propio e incontable.',
            'Sustantivo colectivo en singular (conjunto de abejas).',
            'Sustantivo abstracto de sentimiento.',
            'Sustantivo individual en plural.',
          ],
          correcta: 1,
          explicacion: '«Enjambre» es un sustantivo colectivo: su forma morfológica es singular, pero semánticamente designa un conjunto coordinado de abejas.',
        },
        {
          id: 'clas-3',
          pregunta: '¿Cuál de estos sustantivos es NO contable (incontable)?',
          opciones: ['manzana', 'leche', 'cuaderno', 'moneda'],
          correcta: 1,
          explicacion: '«Leche» es un sustantivo de materia o sustancia continua: no se puede enumerar con números cardinales (*tres leches), sino que se mide por litros o vasos.',
        },
      ],
    },
    {
      id: 'ej-4-genero',
      tipoNombre: '4. Determinar el género gramatical',
      instruccion: 'Identifica el género exacto y reconoce palabras con terminaciones especiales o engañosas.',
      preguntas: [
        {
          id: 'gen-1',
          pregunta: '¿Cuál es el género gramatical de «problema», «idioma» y «sistema»?',
          opciones: [
            'Femenino (porque terminan en -a).',
            'Masculino (por su origen griego clásico neutro en -ma).',
            'Ambiguo (se puede decir el o la indistintamente).',
            'Neutro.',
          ],
          correcta: 1,
          explicacion: 'Son palabras masculinas de procedencia helénica: se dice «el problema», «el idioma», «el sistema».',
        },
        {
          id: 'gen-2',
          pregunta: '¿Qué tipo de sustantivo en cuanto al género es «el periodista / la periodista»?',
          opciones: [
            'Sustantivo epiceno.',
            'Sustantivo heterónimo.',
            'Sustantivo de género común (misma forma para ambos sexos).',
            'Sustantivo ambiguo.',
          ],
          correcta: 2,
          explicacion: 'Es un sustantivo de género común: la palabra no sufre cambio morfológico alguno; el sexo se manifiesta únicamente a través del determinante («el» o «la»).',
        },
        {
          id: 'gen-3',
          pregunta: '¿Por qué «la víctima» es un sustantivo epiceno?',
          opciones: [
            'Porque solo se aplica a animales salvajes.',
            'Porque tiene género femenino fijo tanto si la persona afectada es hombre como mujer.',
            'Porque cambia a «el víctimo» cuando es varón.',
            'Porque no tiene singular.',
          ],
          correcta: 1,
          explicacion: '«Víctima» es un sustantivo epiceno: conserva inmutable su género femenino gramatical («el hombre fue la víctima»), sin que exista la forma *el víctimo.',
        },
      ],
    },
    {
      id: 'ej-5-femenino',
      tipoNombre: '5. Formación del femenino',
      instruccion: 'Aplica las reglas morfológicas para construir la forma femenina de seres animados.',
      preguntas: [
        {
          id: 'fem-1',
          pregunta: '¿Cuáles son los femeninos respectivos de «actor», «rey» y «príncipe»?',
          opciones: [
            'actora, reya, principa',
            'actriz, reina, princesa',
            'actora, reina, princesesa',
            'actriz, reyna, principesa',
          ],
          correcta: 1,
          explicacion: 'Estos sustantivos forman el femenino mediante sufijos históricos especiales: actor → actriz (-triz), rey → reina (-ina), príncipe → princesa (-esa).',
        },
        {
          id: 'fem-2',
          pregunta: '¿Cómo se denomina el fenómeno por el cual «toro / vaca» y «caballo / yegua» usan palabras con raíces totalmente distintas para masculino y femenino?',
          opciones: [
            'Epicenismo léxico.',
            'Heteronimia.',
            'Apócope morfológica.',
            'Parasíntesis.',
          ],
          correcta: 1,
          explicacion: 'La heteronimia se produce cuando el masculino y el femenino proceden de lexemas o raíces etimológicas diferentes (hombre/mujer, caballo/yegua, toro/vaca).',
        },
        {
          id: 'fem-3',
          pregunta: '¿Cuál es el femenino correcto de «el testigo» cuando se refiere a una mujer?',
          opciones: ['la testiga', 'la testigo', 'la testigona', 'la testiguina'],
          correcta: 1,
          explicacion: '«Testigo» es un sustantivo de género común: se dice «la testigo» (conserva la forma terminada en -o).',
        },
      ],
    },
    {
      id: 'ej-6-plural',
      tipoNombre: '6. Formación del plural',
      instruccion: 'Construye el plural normativo aplicando las reglas ortográficas y fonéticas de la RAE.',
      preguntas: [
        {
          id: 'plur-1',
          pregunta: '¿Cuál es el plural normativo de «la luz», «el pez» y «el lápiz»?',
          opciones: [
            'las luzes, los pezes, los lápizes',
            'las luces, los peces, los lápices',
            'las luz, los pez, los lápiz',
            'las lucis, los pecis, los lápicis',
          ],
          correcta: 1,
          explicacion: 'Regla ortográfica obligatoria: las palabras terminadas en -z sustituyen la z por c y añaden -es: luces, peces, lápices.',
        },
        {
          id: 'plur-2',
          pregunta: '¿Cómo se forma el plural de palabras llanas terminadas en -s como «el lunes» o «el paraguas»?',
          opciones: [
            'Añadiendo -es: *los luneses, *los paraguases.',
            'Son invariables: solo cambia el determinante («los lunes», «los paraguas»).',
            'Cambiando la s por c: *los lunces.',
            'Añadiendo un apóstrofo con s: *los lunes\'s.',
          ],
          correcta: 1,
          explicacion: 'Las palabras llanas o esdrújulas terminadas en -s son formalmente invariables: el número lo indica el artículo (el lunes → los lunes ; el paraguas → los paraguas).',
        },
        {
          id: 'plur-3',
          pregunta: '¿Cuál es el plural normativo de «el rubí» en la norma culta de la RAE?',
          opciones: [
            'los rubís únicamente',
            'los rubíes (forma preferida culta, aunque también se admite rubís)',
            'los rubieses',
            'los rubises',
          ],
          correcta: 1,
          explicacion: 'Los sustantivos acabados en vocal tónica -í o -ú admiten -es y -s, pero la RAE prefiere la desinencia culta -es: rubíes, tabúes, jabalíes.',
        },
      ],
    },
    {
      id: 'ej-7-funciones',
      tipoNombre: '7. Identificar la función sintáctica',
      instruccion: 'Determina qué función sintáctica desempeña el sustantivo destacado en cada frase.',
      preguntas: [
        {
          id: 'func-1',
          pregunta: 'En la oración «El profesor felicitó a María por sus notas», ¿qué función sintáctica cumple «a María»?',
          opciones: [
            'Sujeto de la oración.',
            'Complemento Directo (CD) de persona con preposición «a».',
            'Complemento Circunstancial de Modo.',
            'Atributo copulativo.',
          ],
          correcta: 1,
          explicacion: '«A María» es el Complemento Directo (ser animado de persona introducido por la «a» personal). Prueba del pronombre: «El profesor LA felicitó».',
        },
        {
          id: 'func-2',
          pregunta: 'En la frase «Elena es médica en el hospital central», ¿qué función sintáctica cumple el sustantivo «médica»?',
          opciones: [
            'Complemento Directo.',
            'Atributo del sujeto (con el verbo copulativo «es»).',
            'Complemento Indirecto.',
            'Complemento del Nombre.',
          ],
          correcta: 1,
          explicacion: '«Médica» funciona como Atributo: predica la profesión del sujeto «Elena» mediante el verbo copulativo «ser». Prueba: «Elena LO es».',
        },
        {
          id: 'func-3',
          pregunta: 'En «La puerta de madera crujió anoche», ¿qué función cumple «de madera»?',
          opciones: [
            'Complemento Circunstancial de Instrumento.',
            'Complemento del Nombre (especifica el material del núcleo «puerta»).',
            'Sujeto agente.',
            'Complemento Indirecto.',
          ],
          correcta: 1,
          explicacion: '«De madera» es un sintagma preposicional que funciona como Complemento del Nombre (CN), subordinado directamente al sustantivo «puerta».',
        },
      ],
    },
    {
      id: 'ej-8-errores',
      tipoNombre: '8. Corrección de errores frecuentes',
      instruccion: 'Detecta incorrecciones gramaticales habituales y selecciona la forma normativamente correcta.',
      preguntas: [
        {
          id: 'err-1',
          pregunta: 'Señala la frase gramaticalmente CORRECTA:',
          opciones: [
            'La problema de matemáticas es muy difícil.',
            'El problema de matemáticas es muy difícil.',
            'El problema de matemáticas es muy difícela.',
            'La problema de matemáticas es muy dificultosa.',
          ],
          correcta: 1,
          explicacion: '«Problema» es masculino de origen griego: debe llevar el artículo masculino «el» y concordar con determinantes masculinos.',
        },
        {
          id: 'err-2',
          pregunta: 'Señala la frase con la concordancia de «agua» CORRECTA:',
          opciones: [
            'La agua fría brota del manantial.',
            'El agua frío brota del manantial.',
            'El agua fría brota del manantial.',
            'Esta agua frío brota del manantial.',
          ],
          correcta: 2,
          explicacion: 'Se usa «el» en singular por eufonía ante «a-» tónica, pero el adjetivo mantiene estrictamente la concordancia femenina: «el agua fría».',
        },
        {
          id: 'err-3',
          pregunta: 'Señala la frase con el plural CORRECTO:',
          opciones: [
            'Los luneses voy al gimnasio con mis amigos.',
            'Los lunes voy al gimnasio con mis amigos.',
            'Los lunes voy a los gimnasios con mis amigues.',
            'El luneses voy al gimnasio con mis amigos.',
          ],
          correcta: 1,
          explicacion: 'Los días terminados en -s son invariables en plural: se dice «los lunes», nunca *los luneses.',
        },
      ],
    },
    {
      id: 'ej-9-analisis',
      tipoNombre: '9. Análisis morfosintáctico completo',
      instruccion: 'Analiza de manera integral los sustantivos de la oración modelo propuesta.',
      preguntas: [
        {
          id: 'ana-1',
          pregunta: 'En «Los estudiantes visitan el museo», ¿cuál es el análisis morfosintáctico exacto de «estudiantes»?',
          opciones: [
            'Sustantivo propio, femenino singular, atributo.',
            'Sustantivo común, concreto, masculino plural (género común determinado por «los»), función de Sujeto.',
            'Sustantivo colectivo, abstracto, neutro plural, función de Complemento Directo.',
            'Adjetivo sustantivado sin función sintáctica.',
          ],
          correcta: 1,
          explicacion: '«Estudiantes» es un sustantivo común, concreto, contable, individual, de género común (aquí masculino plural por «los») y actúa de Sujeto oracional.',
        },
        {
          id: 'ana-2',
          pregunta: 'En la misma oración («Los estudiantes visitan el museo»), ¿cuál es el análisis de «museo»?',
          opciones: [
            'Sustantivo común, abstracto, femenino singular, Sujeto.',
            'Sustantivo común, concreto, masculino singular, Complemento Directo.',
            'Sustantivo propio, colectivo, masculino plural, Complemento Circunstancial.',
            'Sustantivo compuesto, invariable, Atributo.',
          ],
          correcta: 1,
          explicacion: '«Museo» es un sustantivo común, concreto, individual, contable, masculino singular que funciona como Complemento Directo («Lo visitan»).',
        },
      ],
    },
  ],

  // ---------------------------------------------------------------------------
  // PROPIEDADES DE RETROCOMPATIBILIDAD CON TESTS EXISTENTES Y COMPONENTES
  // ---------------------------------------------------------------------------
  autoevaluacion: {
    principiante: [
      {
        id: 'sust-a1-1',
        tipo: 'qcm',
        pregunta: '¿Cuál de estas palabras es un sustantivo?',
        opciones: ['rápido', 'mesa', 'corre', 'muy'],
        correcta: 1,
        explicacion: '«Mesa» nombra un objeto material. «Rápido» es adjetivo, «corre» es verbo y «muy» es adverbio.',
      },
      {
        id: 'sust-a1-2',
        tipo: 'identificar',
        pregunta: '¿Cuál es un sustantivo propio?',
        opciones: ['ciudad', 'Madrid', 'niño', 'país'],
        correcta: 1,
        explicacion: '«Madrid» nombra un lugar concreto de manera individualizada y se escribe con mayúscula inicial obligatoria.',
      },
      {
        id: 'sust-a1-3',
        tipo: 'qcm',
        pregunta: '¿Cuál es un sustantivo abstracto?',
        opciones: ['libro', 'alegría', 'perro', 'silla'],
        correcta: 1,
        explicacion: 'La alegría es un sentimiento o emoción interior intangible: no se puede tocar ni medir como objeto físico.',
      },
    ],
    intermedio: [
      {
        id: 'sust-a2-1',
        tipo: 'qcm',
        pregunta: '¿Cuál es el plural correcto de «el pez» y «la vez»?',
        opciones: ['los pezes / las vezes', 'los peces / las veces', 'los pez / las vez', 'los pecis / las vecis'],
        correcta: 1,
        explicacion: 'Las palabras terminadas en -z forman el plural sustituyendo la z por c y añadiendo -es: peces y veces.',
      },
      {
        id: 'sust-a2-2',
        tipo: 'identificar',
        pregunta: 'En la frase «El agua clara brotaba del manantial», ¿cuál es el género gramatical de «agua»?',
        opciones: ['Masculino (porque lleva «el»)', 'Femenino (lleva «el» solo por eufonía fonética)', 'Neutro', 'Ambiguo'],
        correcta: 1,
        explicacion: '«Agua» es femenino. Lleva «el» únicamente para evitar la cacofonía fonética (*la-agua*), pero el adjetivo «clara» demuestra su género femenino real.',
      },
      {
        id: 'sust-a2-3',
        tipo: 'corregir',
        pregunta: 'Señala la frase gramaticalmente CORRECTA:',
        opciones: [
          'La tema de la clase fue muy interesante.',
          'El tema de la clase fue muy interesante.',
          'El tema de la clase fue muy interesanta.',
          'La tema de la clase fue muy interesanta.',
        ],
        correcta: 1,
        explicacion: '«Tema» es masculino de origen griego («el tema») e «interesante» es un adjetivo invariable en género.',
      },
    ],
    avanzado: [
      {
        id: 'sust-b1-1',
        tipo: 'analisis',
        pregunta: '¿Qué tipo de sustantivo es «enjambre» en «Un enjambre atacó al rebaño»?',
        opciones: [
          'Sustantivo común, concreto, colectivo y contable',
          'Sustantivo propio, abstracto y no contable',
          'Sustantivo individual e incontable',
          'Sustantivo heterónimo y epiceno',
        ],
        correcta: 0,
        explicacion: '«Enjambre» nombra en singular a un conjunto organizado de abejas: es común, concreto, colectivo y se puede contar (dos enjambres).',
      },
      {
        id: 'sust-b1-2',
        tipo: 'qcm',
        pregunta: '¿En cuál de estos pares el cambio de género altera radicalmente el significado del sustantivo?',
        opciones: [
          'el gato / la gata',
          'el cometa / la cometa',
          'el profesor / la profesora',
          'el niño / la niña',
        ],
        correcta: 1,
        explicacion: '«El cometa» es un cuerpo celeste del universo; «la cometa» es el juguete volante de papel o tela (en francés: cerf-volant).',
      },
    ],
  },

  // Ficha sintética descargable A4
  resumenDescargable: {
    titulo: 'Ficha de Síntesis: El Sustantivo',
    nivel: 'Niveles A1–B2',
    definicionClave: 'Palabra con género propio (masculino/femenino) y número (singular/plural) que nombra personas, animales, cosas, lugares, conceptos, sentimientos y fenómenos.',
    puntosClave: [
      'Núcleo indispensable del Sintagma Nominal (sujeto, objeto directo, atributo, término de preposición).',
      'Masculinos habituales: terminados en -o («el libro») y palabras de origen griego en -ma («el problema», «el tema», «el sistema», «el idioma»).',
      'Femeninos habituales: terminados en -a («la casa»), -ción, -sión, -dad, -tad, -tud, -umbre.',
      'Sustantivos femeninos con a- tónica inicial: llevan «el» en singular por eufonía, pero son estrictamente femeninos («el agua fría», «las aguas frías»).',
      'Plural: vocal átona + -s; consonante o vocal tónica + -es; terminados en -z cambian obligatoriamente a -ces (luz → luces).',
      'Palabras llanas en -s: invariables en plural (el lunes → los lunes ; el paraguas → los paraguas).',
    ],
    reglasDeOro: [
      'NUNCA digas «la problema», «la idioma» ni «el mano»: respeta su género etimológico.',
      'Recuerda que los días en -s no cambian en plural: «el martes» → «los martes».',
      'La concordancia de género y número entre sustantivo, determinante y adjetivo es INEGOCIABLE.',
      'Distingue siempre entre la clase de palabra (sustantivo) y su función en la frase (sujeto, CD, etc.).',
    ],
    ejemplosMemoria: [
      { esp: 'el problema complejo', fr: 'le problème complexe' },
      { esp: 'el agua clara / las aguas claras', fr: 'l\'eau claire / les eaux claires' },
      { esp: 'los lápices nuevos', fr: 'les nouveaux crayons' },
      { esp: 'un rebaño numeroso', fr: 'un troupeau nombreux' },
      { esp: 'la libertad fundamental', fr: 'la liberté fondamentale' },
      { esp: 'los lunes por la mañana', fr: 'les lundis matin' },
    ],
  },

  // Propiedades básicas para compatibilidad
  definicion: 'El sustantivo es la palabra que nombra personas, animales, cosas, lugares, ideas y sentimientos.',
  definicionFr: 'Le nom (substantif) est le mot qui désigne des personnes, des animaux, des objets, des lieux, des idées ou des sentiments.',
  truco: 'Truco mnemotécnico para principiantes: Aplica la «prueba del determinante». Si encaja de forma natural con «el», «la», «los» o «las», ¡es indiscutiblemente un sustantivo!',
  trucoFr: 'Astuce débutant : on peut presque toujours placer un article défini devant (« el », « la », « los », « las »).',
  explicacion: [
    'Los sustantivos tienen género intrínseco (masculino o femenino) y número (singular o plural).',
    'Regla general: las palabras terminadas en -o suelen ser masculinas («el libro») y las terminadas en -a suelen ser femeninas («la mesa»).',
    'Casi siempre van acompañados de un determinante: el libro, una casa, mis amigos.',
  ],
  explicacionFr: [
    'Les noms ont un genre intrinsèque (masculin ou féminin) et un nombre (singulier ou pluriel).',
    'Règle générale : les mots terminés en -o sont souvent masculins (« el libro ») et ceux en -a féminins (« la mesa »).',
    'Ils sont presque toujours introduits par un déterminant : le livre, une maison, mes amis.',
  ],
  ejemplos: ['casa', 'perro', 'María', 'libertad', 'ciudad', 'problema', 'agua', 'rebaño', 'sacapuntas'],
  frases: [
    { pre: 'La ', palabra: 'casa', post: ' es grande.', traduccionFr: 'La maison est grande.' },
    { pre: '', palabra: 'María', post: ' estudia en la universidad.', traduccionFr: 'María étudie à l\'université.' },
    { pre: 'El ', palabra: 'perro', post: ' duerme en el jardín.', traduccionFr: 'Le chien dort dans le jardin.' },
    { pre: 'La ', palabra: 'libertad', post: ' es un derecho fundamental.', traduccionFr: 'La liberté est un droit fondamental.' },
    { pre: 'El ', palabra: 'problema', post: ' tiene una solución clara.', traduccionFr: 'Le problème a une solution claire.' },
  ],
  tipos: [
    { nombre: 'Común', nombreFr: 'Nom commun', descripcion: 'Nombra a cualquier persona, animal o cosa de una clase.', descripcionFr: 'Désigne n\'importe quel être ou objet d\'une même classe.', ejemplos: ['niño', 'ciudad', 'gato'] },
    { nombre: 'Propio', nombreFr: 'Nom propre', descripcion: 'Nombra a un ser o lugar concreto con mayúscula inicial.', descripcionFr: 'Désigne un être ou lieu précis. Prend une majuscule.', ejemplos: ['Ana', 'Madrid', 'Marruecos'] },
    { nombre: 'Concreto', nombreFr: 'Concret', descripcion: 'Nombra algo que se puede percibir con los cinco sentidos.', descripcionFr: 'Désigne ce qui est perceptible par les sens.', ejemplos: ['mesa', 'agua', 'libro'] },
    { nombre: 'Abstracto', nombreFr: 'Abstrait', descripcion: 'Nombra ideas, sentimientos o conceptos no materiales.', descripcionFr: 'Désigne des idées ou sentiments intangibles.', ejemplos: ['alegría', 'libertad', 'miedo'] },
  ],
  tabla: {
    cabeceras: ['Género / Terminación', 'Singular', 'Plural'],
    filas: [
      ['Masculino (-o)', 'el libro', 'los libros'],
      ['Femenino (-a)', 'la mesa', 'las mesas'],
      ['Consonante', 'el profesor', 'los profesores'],
      ['Terminación -z → -ces', 'el lápiz', 'los lápices'],
      ['Palabras en -ma (griego)', 'el problema', 'los problemas'],
      ['Llana en -s', 'el lunes', 'los lunes'],
    ],
  },
  tablaTitulo: 'Formación del género y número en los sustantivos',
  errores: [
    { mal: 'la problema', bien: 'el problema', explicacion: '«Problema» es masculino de origen griego, aunque termina en -a (igual que el tema, el mapa, el idioma).', explicacionFr: '« Problema » est masculin d\'origine grecque (comme el tema, el mapa).' },
    { mal: 'la agua', bien: 'el agua', explicacion: 'Se usa «el» ante sustantivos femeninos que empiezan por «a-» tónica en singular para evitar la cacofonía («el agua fría» / «las aguas frías»).', explicacionFr: 'On utilise « el » par euphonie devant les noms féminins singuliers commençant par un « a » accentué.' },
    { mal: 'los lápizes', bien: 'los lápices', explicacion: 'Si el singular termina en -z, el plural cambia obligatoriamente a -ces según las normas ortográficas españolas.', explicacionFr: 'Si le singulier se termine par -z, le pluriel devient -ces.' },
  ],
  ejercicio: [
    { pregunta: '¿Cuál de estas palabras es un sustantivo?', opciones: ['rápido', 'mesa', 'corre', 'muy'], correcta: 1, explicacion: '«Mesa» nombra una cosa. «Rápido» es adjetivo, «corre» es verbo y «muy» es adverbio.' },
    { pregunta: '¿Cuál es un sustantivo propio?', opciones: ['ciudad', 'Madrid', 'niño', 'país'], correcta: 1, explicacion: '«Madrid» nombra un lugar concreto y se escribe con mayúscula.' },
    { pregunta: '¿Cuál es un sustantivo abstracto?', opciones: ['libro', 'alegría', 'perro', 'silla'], correcta: 1, explicacion: 'La alegría es un sentimiento: no se puede tocar.' },
  ],
}
