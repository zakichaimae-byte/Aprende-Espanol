export const PRON_10_INDEFINIDOS = {
  id: 'pron-10-indefinidos',
  categoria: 'pronombres',
  titulo: 'Los pronombres indefinidos',
  nivel: 'A2–B1',
  duracion: '25 min',
  descripcion: 'Alguien / nadie, algo / nada, alguno / ninguno y la regla obligatoria de la doble negación en español.',
  objetivos: [
    'Associer chaque pronom indéfini affirmatif à son exact opposé négatif (alguien ↔ nadie, algo ↔ nada, alguno ↔ ninguno).',
    'Appliquer sans faute la règle de la DOUBLE NÉGATION après le verbe (« No veo a nadie », « No tengo nada ») contre l’absence de « no » avant le verbe (« Nadie lo sabe »).',
    'Savoir utiliser l’apocope « algún / ningún » devant un nom masculin singulier (« algún día », « ningún problema ») et « nada » comme adverbe (« no es nada caro »).',
    'Ne jamais oublier le « a » personnel devant « alguien » et « nadie » en complément d’objet direct (« No conozco A nadie »).',
  ],
  introduccion: [
    'Comment dire « quelqu’un », « personne », « quelque chose », « rien » ou « aucun » en espagnol ? C’est le rôle des pronoms indéfinis (« los pronombres indefinidos »).',
    'Là où le français fait parfois des nœuds à ses propres apprenants, l’espagnol suit une mécanique mathématique très simple autour du verbe :',
    '• Si le mot négatif (nadie, nada, ninguno, nunca) est placé APRÈS le verbe, il faut OBLIGATOIREMENT mettre « NO » devant le verbe (« NO hay NADIE »). Mais si on le place AVANT le verbe, « NO » disparaît (« NADIE lo sabe »). Attention : en espagnol on n’utilise jamais « *No hay alguien » !',
  ],
  definicionEs:
    'Los pronombres indefinidos aluden de manera imprecisa, general o cuantitativamente indeterminada a personas, cosas o cantidades (alguien, nadie, algo, nada, alguno, ninguno, todo, otro...).',
  definicionFr:
    'Les pronoms indéfinis désignent de façon imprécise, générale ou indéterminée des personnes, des choses ou des quantités (quelqu’un, personne, quelque chose, rien, aucun, tout, autre...).',
  explicacionFr: [
    'Voici les deux grandes familles d’indéfinis à connaître parfaitement :',
    '1. Les invariables (toujours pronoms, jamais devant un nom) :',
    '   • PERSONNES : alguien (quelqu’un) ↔ nadie (personne). Ils prennent toujours le verbe au singulier (« ¿Alguien sabe la respuesta? »). Rappel crucial : en COD après le verbe, ils demandent la préposition « a » (« ¿Ves A alguien? — No veo A nadie »).',
    '   • CHOSES / IDÉES : algo (quelque chose) ↔ nada (rien). « ¿Quieres algo de beber? — No, gracias, no quiero nada ». Bonus : « nada » devant un adjectif veut dire « pas du tout » (« No es nada difícil »).',
    '2. Les variables (pronoms ou déterminants) :',
    '   • alguno / alguna / algunos / algunas (quelqu’un / quelques-uns / certains) ↔ ninguno / ninguna (aucun / aucune ; le pluriel « ningunos/-as » est rarissime !).',
    '   • Apocope devant un nom masculin singulier : alguno → algún (« algún día »), ninguno → ningún (« ningún problema »). En fin de phrase comme pronom, la forme reste complète : « No tengo ninguno » (jamais *No tengo ningún !).',
    '   • todo / toda / todos / todas (+ todo neutre = tout) · mucho/-a/-os/-as · poco/-a/-os/-as · otro/-a/-os/-as (attention : jamais *« un otro » en espagnol ! On dit directement « otro café »).',
  ],
  reglas: [
    'Personas (invariables): alguien (afirmativo/pregunta) ↔ nadie (negativo). Exigen «a» personal cuando son objeto directo: «No conozco a nadie aquí».',
    'Cosas (invariables): algo ↔ nada. Jamás se usa *«No tengo algo» ni *«No veo a alguien» en español estándar.',
    'Doble negación obligatoria cuando el negativo va DESPUÉS del verbo: «No hay nada en la nevera», «No vino nadie».',
    'Sin «no» cuando el negativo va DELANTE del verbo: «Nadie vino», «Nada me importa», «Ninguno llamó».',
    'Alguno y ninguno pierden la -o SOLO delante de un sustantivo masculino singular (algún amigo, ningún error), pero la conservan cuando sustituyen al nombre («¿Tienes libros? — No tengo ninguno»).',
    '¡Ojo! Nunca digas *«un otro»; en español «un autre» se dice simplemente «otro / otra».',
  ],
  tablas: [
    {
      titulo: 'Paires affirmatives vs négatives et règle de négation',
      conAudio: true,
      columnaAudio: 1,
      cabeceras: ['Catégorie', 'Affirmatif', 'Négatif (après verbe = NO...)', 'Négatif (avant verbe = sans NO)'],
      filas: [
        ['Persona (inv.)', 'alguien (¿Llamó alguien?)', 'No llamó nadie.', 'Nadie llamó.'],
        ['Cosa (inv.)', 'algo (¿Quieres algo?)', 'No quiero nada.', 'Nada cambió.'],
        ['Variable (masc.)', 'alguno / algún día', 'No tengo ningún problema / ninguno.', 'Ninguno de ellos vino.'],
        ['Variable (fem.)', 'alguna / algunas', 'No vi ninguna película ayer.', 'Ninguna de las dos sirve.'],
      ],
    },
  ],
  seccionesDetalladas: [
    {
      titulo: 'Trois subtilités fréquentes : « otro », « algo/nada + adjectif », « alguno = aucun » après le nom !',
      items: [
        {
          clave: '«Otro» sin «un» · «Algo / nada de» · «Alguno» pospuesto (= ninguno)',
          afi: '[ˈotɾo] / [ˈnaða ðe]',
          ejemploAudio: 'Dame otro vaso de agua; esto no es nada complicado.',
          explicacion: '1) « Un autre verre » = « otro vaso » (sans « un »). 2) Pour nuancer un adjectif : « algo caro » (un peu cher), « nada fácil » (pas facile du tout). 3) En style soutenu négatif, « alguno » placé APRÈS un nom veut dire « aucun » : « No tengo duda alguna » = « No tengo ninguna duda ».',
          ejemplos: [
            { es: '¿Nos trae otro café, por favor?', fr: 'Pouvez-vous nous apporter un autre café, s’il vous plaît ?' },
            { es: 'El ejercicio no es nada difícil si lees las reglas.', fr: 'L’exercice n’est pas difficile du tout si tu lis les règles.' },
          ],
        },
      ],
    },
  ],
  comparacion: {
    titulo: 'Attention : ne mélangez pas « nadie » (personne) et « nada » (rien) ni « ningún / ninguno » !',
    texto: 'Comme « nadie » et « nada » commencent tous deux par « nad- », il arrive souvent aux débutants de les inverser. De plus, en fin de phrase sans nom après lui, « ninguno » retrouve toujours son « -o » :',
    puntos: [
      'Nadie = personne (être humain) · Nada = rien (chose / idée).',
      '« ¿Tienes algún bolígrafo? — Lo siento, no tengo NINGUNO. » (pas *ningún en fin de phrase !).',
    ],
  },
  ejemplos: [
    { es: '¿Hay alguien en recepción? — No, ahora mismo no hay nadie.', fr: 'Y a-t-il quelqu’un à la réception ? — Non, en ce moment il n’y a personne.' },
    { es: 'Nadie entendió al principio, pero luego todos aprendieron la regla.', fr: 'Personne n’a compris au début, mais ensuite tout le monde a appris la règle.' },
    { es: '¿Buscas algo especial o solo miras los escaparates?', fr: 'Cherches-tu quelque chose de spécial ou regardes-tu seulement les vitrines ?' },
    { es: 'No encontramos ningún hotel libre en el centro y reservamos otro.', fr: 'Nous n’avons trouvé aucun hôtel libre dans le centre et nous en avons réservé un autre.' },
    { es: '¿Conoces a alguien en Buenos Aires? — No, no conozco a nadie todavía.', fr: 'Connais-tu quelqu’un à Buenos Aires ? — Non, je ne connais encore personne.' },
    { es: '¿Cuántos errores cometiste? — Ninguno, todo salió perfecto.', fr: 'Combien d’erreurs as-tu commises ? — Aucune, tout s’est passé parfaitement.' },
  ],
  errores: [
    {
      mal: 'No veo alguien en la sala / Veo a nadie en la sala.',
      bien: 'No veo a nadie en la sala / Nadie está en la sala.',
      porque: 'En frase negativa con verbo tras «no» se usa «nadie» (no «alguien»), con «a» personal por ser persona.',
    },
    {
      mal: 'Quiero un otro billete de tren, por favor.',
      bien: 'Quiero otro billete de tren, por favor.',
      porque: 'En español «otro» nunca puede ir precedido del artículo indefinido «un/una».',
    },
    {
      mal: '¿Tienes algún diccionario? — No, no tengo ningún.',
      bien: '¿Tienes algún diccionario? — No, no tengo ninguno.',
      porque: '«Ningún» solo pierde la «-o» delante de un sustantivo masculino singular; cuando funciona solo como pronombre conserva la forma completa «ninguno».',
    },
  ],
  ejerciciosFaciles: [
    {
      pregunta: 'Traduce «Je n’ai rien compris»:',
      opciones: ['No entendí nada.', 'No entendí algo.', 'Entendí nada.'],
      correcta: 0,
      explicacion: 'Tras «no» delante del verbo se emplea obligatoriamente el indefinido negativo «nada».',
    },
    {
      pregunta: 'Completa: «___ sabe exactamente a qué hora empezó la lluvia.» (= Personne ne sait)',
      opciones: ['Nadie', 'No nadie', 'Alguien no'],
      correcta: 0,
      explicacion: 'Cuando «nadie» va delante del verbo, no se añade «no».',
    },
    {
      pregunta: 'Completa: «No tengo ___ problema para explicártelo de nuevo.»',
      opciones: ['ningún', 'ninguno', 'algún'],
      correcta: 0,
      explicacion: 'Delante del sustantivo masculino singular «problema» en frase negativa se apocopa a «ningún».',
    },
    {
      pregunta: '¿Cómo se dice «une autre chaise» en español?',
      opciones: ['otra silla', 'una otra silla', 'otro silla'],
      correcta: 0,
      explicacion: '«Otro/-a» rechaza siempre el artículo «un/una» delante.',
    },
  ],
  ejerciciosIntermedios: [
    {
      pregunta: 'Completa el diálogo: «¿Invitaste a ___ de la oficina? — No, no invité a ___ todavía.»',
      opciones: ['alguien / nadie', 'algo / nada', 'alguien / alguien'],
      correcta: 0,
      explicacion: 'Personas = «alguien» en pregunta y «a nadie» tras «no».',
    },
    {
      pregunta: 'Elige la respuesta gramaticalmente correcta: «¿Traes algún libro español? — No, no traigo ___.»',
      opciones: ['ninguno', 'ningún', 'nada'],
      correcta: 0,
      explicacion: 'Como pronombre sin sustantivo después («ninguno» sustituye a libro), conserva la -o final.',
    },
    {
      pregunta: '¿Qué significa «Este examen no es nada fácil»?',
      opciones: ['Cet examen n’est pas facile du tout.', 'Cet examen est très facile.', 'Rien n’est dans cet examen.'],
      correcta: 0,
      explicacion: '«No + verbo + nada + adjetivo» equivale a «pas du tout».',
    },
    {
      pregunta: 'Señala la frase correcta con el «a» personal:',
      opciones: ['No escuché a nadie en el pasillo.', 'No escuché nadie en el pasillo.', 'Escuché nadie en el pasillo.'],
      correcta: 0,
      explicacion: '«Escuchar a una persona» lleva «a» también delante de «alguien» y «nadie».',
    },
  ],
  ejerciciosAvanzados: [
    {
      pregunta: 'Señala la frase correcta donde «alguno» equivale a «ninguno»:',
      opciones: [
        'No tenemos duda alguna sobre su honestidad.',
        'Alguno problema tenemos que resolver.',
        'No vino alguno estudiante hoy.',
      ],
      correcta: 0,
      explicacion: 'En oraciones negativas, colocar «alguno/-a» DESPUÉS del sustantivo refuerza la negación («aucun doute / sans doute aucun»).',
    },
    {
      pregunta: 'Completa sin duplicar errores: «Por más que buscó, no encontró ___ solución ni habló con ___ de los directores.»',
      opciones: ['ninguna / ninguno', 'ningún / ningún', 'alguna / nadie'],
      correcta: 0,
      explicacion: '«Ninguna» concuerda con «solución» (fem. sg.), y «ninguno» funciona como pronombre delante de «de los directores».',
    },
  ],
  ejercicios: [
    {
      pregunta: 'Traduce «Je n’ai rien compris»:',
      opciones: ['No entendí nada.', 'No entendí algo.', 'Entendí nada.'],
      correcta: 0,
      explicacion: 'Tras «no» delante del verbo se emplea obligatoriamente el indefinido negativo «nada».',
    },
    {
      pregunta: 'Completa: «No tengo ___ libro en la mochila.»',
      opciones: ['ningún', 'ninguno', 'algún'],
      correcta: 0,
      explicacion: 'Delante de sustantivo masculino singular en frase negativa se usa «ningún».',
    },
  ],
  testFinal: [
    {
      pregunta: '1. ¿Cuál es el opuesto negativo de «alguien»?',
      opciones: ['nadie', 'nada', 'ningún'],
      correcta: 0,
      explicacion: '«Alguien» (quelqu’un) ↔ «nadie» (personne).',
    },
    {
      pregunta: '2. Elige la única frase correcta:',
      opciones: ['No veo a nadie ni oigo nada.', 'No veo a alguien ni oigo algo.', 'Veo a nadie ni oigo nada.'],
      correcta: 0,
      explicacion: 'Doble negación obligatoria cuando el indefinido negativo sigue al verbo.',
    },
    {
      pregunta: '3. Corrige: «*Necesito un otro bolígrafo porque el mío no tiene tinta.»',
      opciones: ['Necesito otro bolígrafo porque el mío no tiene tinta.', 'Necesito alguno bolígrafo porque...', 'Necesito ningún bolígrafo porque...'],
      correcta: 0,
      explicacion: 'Nunca se pone «un» delante de «otro».',
    },
  ],
  actividadOral: {
    instruccion: 'Écoutez ces questions-réponses pour automatiser la double négation avec nadie, nada et ninguno.',
    palabras: [
      { es: '¿hay alguien? — no hay nadie', fr: 'y a-t-il quelqu’un ? — il n’y a personne' },
      { es: '¿quieres algo? — no quiero nada', fr: 'veux-tu quelque chose ? — je ne veux rien' },
      { es: 'ningún problema / no tengo ninguno', fr: 'aucun problème / je n’en ai aucun' },
      { es: 'otro día / otra vez', fr: 'un autre jour / une autre fois' },
    ],
    frases: [
      '¿Conoces a alguien aquí? — No, todavía no conozco a nadie.',
      'Nadie sabía qué hacer, pero todo salió muy bien al final.',
      'No es nada caro comer en ese restaurante del centro.',
    ],
  },
  resumen:
    'Alguien/nadie (personas) y algo/nada (cosas) son invariables. Si el indefinido negativo va tras el verbo exige «no» delante (No hay nadie), pero si abre la frase rechaza «no» (Nadie lo sabe). Recuerda: algún/ningún delante de masc. sg., pero alguno/ninguno solos, y nunca *«un otro».',
  disponible: true,
}
