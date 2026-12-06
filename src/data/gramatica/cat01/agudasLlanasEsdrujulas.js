// Cours 6 complet (Catégorie 01 — Fundamentos) : Las palabras agudas, llanas y esdrújulas.

export const CURSO_AGUDAS_LLANAS_ESDRUJULAS = {
  id: 'fund-06-agudas-llanas-esdrujulas',
  categoria: 'fundamentos',
  titulo: 'Las palabras agudas, llanas y esdrújulas',
  nivel: 'A1',
  duracion: '30 min',
  descripcion:
    'Domina la clasificación por la posición de la sílaba tónica (agudas, llanas, esdrújulas y sobresdrújulas) y acierta todas las tildes.',
  objetivos: [
    'Contar las sílabas desde el final para clasificar cualquier palabra.',
    'Aplicar las reglas exactas de acentuación gráfica (tilde) de cada grupo.',
    'Comprender la relación complementaria entre agudas y llanas.',
  ],
  introduccion: [
    '¿Por qué «café» lleva tilde, «casa» no la lleva y «música» la lleva siempre? La respuesta está en un sistema de cuatro grupos basado en contar las sílabas empezando POR EL FINAL de la palabra.',
    'Este sistema es una de las grandes maravillas del español: si sabes estas tres reglas básicas, no tendrás que memorizar palabra por palabra dónde va la tilde.',
  ],
  definicionEs:
    'Según la posición de la sílaba tónica contando desde el final, las palabras se clasifican en agudas (última), llanas o graves (penúltima), esdrújulas (antepenúltima) y sobresdrújulas (anterior a la antepenúltima).',
  definicionFr:
    'En partant de la fin du mot, on distingue les mots agudas (dernière syllabe), llanas/graves (avant-dernière), esdrújulas (antépénultième) et sobresdrújulas (avant l’antépénultième).',
  explicacionFr: [
    'Pour ne jamais vous tromper, comptez toujours de DROITE À GAUCHE : dernière syllabe = aguda ; 2e en partant de la fin = llana ; 3e = esdrújula ; 4e ou plus = sobresdrújula.',
    'Remarquez que les règles des agudas et des llanas sont parfaitement opposées ! En espagnol, la majorité des mots finissant par voyelle, -n ou -s ont naturellement l’accent sur l’avant-dernière syllabe (ex. « ca-sa », « li-bros », « ha-blan ») : on n’écrit donc la tilde que si ce rythme naturel est brisé.',
  ],
  reglas: [
    'AGUDAS (tónica en la última sílaba): llevan tilde si terminan en vocal, -n o -s (sofá, camión, además). Sin tilde si acaban en otra consonante (reloj, Madrid, comer).',
    'LLANAS o GRAVES (tónica en la penúltima sílaba): llevan tilde si NO terminan en vocal, -n o -s (árbol, lápiz, azúcar, fácil). Sin tilde si acaban en vocal, -n o -s (mesa, joven, libros).',
    'ESDRÚJULAS (tónica en la antepenúltima sílaba): llevan tilde SIEMPRE (música, sábado, médico, página).',
    'SOBRESDRÚJULAS (tónica antes de la antepenúltima): llevan tilde SIEMPRE (dímelo, cuéntamelo, fácilmente).',
  ],
  tablas: [
    {
      titulo: 'Cuadro completo de clasificación y tilde (regla SEGA)',
      conAudio: true,
      columnaAudio: 2,
      cabeceras: ['Clase', 'Posición desde el final', 'Con tilde', 'Sin tilde'],
      filas: [
        ['Aguda', '1.ª (última)', 'café, corazón, autobús', 'papel, hotel, hablar, reloj'],
        ['Llana / Grave', '2.ª (penúltima)', 'árbol, lápiz, difícil, carácter', 'casa, puerta, examen, hablan'],
        ['Esdrújula', '3.ª (antepenúltima)', 'sábado, música, teléfono, número', '(ninguna: todas llevan tilde)'],
        ['Sobresdrújula', '4.ª o anterior', 'explícamelo, repítemelo', '(ninguna: todas llevan tilde)'],
      ],
    },
  ],
  comparacion: {
    titulo: 'Por qué muchas palabras cambian la tilde al pasar al plural',
    texto: 'Al añadir «-es» para el plural cambia el número de sílabas y la terminación de la palabra:',
    puntos: [
      'camión (aguda en -n → con tilde) → camiones (llana en -s → pierde la tilde).',
      'examen (llana en -n → sin tilde) → exámenes (esdrújula → gana la tilde).',
      'carácter → caracteres (incluso cambia la sílaba tónica: ca-rac-TE-res).',
    ],
  },
  ejemplos: [
    { es: 'El sábado compré un lápiz y un cuaderno azul.', fr: 'Samedi j’ai acheté un crayon et un cahier bleu.' },
    { es: 'La música de este café es muy relajante.', fr: 'La musique de ce café est très relaxante.' },
    { es: 'Dímelo por teléfono antes del lunes.', fr: 'Dis-le-moi par téléphone avant lundi.' },
  ],
  errores: [
    { mal: '*arboles sin tilde / *examenes sin tilde', bien: 'árboles / exámenes', porque: 'Ambas son esdrújulas en plural y las esdrújulas llevan tilde siempre.' },
    { mal: '*canciónes con tilde', bien: 'canciones', porque: 'En plural «can-CIO-nes» es llana acabada en -s y no lleva tilde.' },
  ],
  ejerciciosFaciles: [
    { pregunta: '¿Qué tipo de palabra es «reloj» (re-LOJ)?', opciones: ['Aguda (sin tilde porque acaba en j)', 'Llana', 'Esdrújula'], correcta: 0, explicacion: 'La fuerza cae en la última sílaba y termina en consonante distinta de n/s.' },
    { pregunta: '¿Qué tipo de palabra es «sábado» (SÁ-ba-do)?', opciones: ['Esdrújula', 'Llana', 'Aguda'], correcta: 0, explicacion: 'El acento está en la antepenúltima sílaba: esdrújula con tilde.' },
  ],
  ejerciciosIntermedios: [
    { pregunta: '¿Por qué «fácil» lleva tilde?', opciones: ['Es llana terminada en «l» (ni vocal, ni n, ni s)', 'Es aguda', 'Es esdrújula'], correcta: 0, explicacion: 'FÁ-cil tiene la tónica en la penúltima sílaba y acaba en -l.' },
    { pregunta: 'Elige la pareja escrita correctamente:', opciones: ['joven / jóvenes', 'jóven / jovenes', 'joven / jovenes'], correcta: 0, explicacion: '«Joven» es llana en -n (sin tilde); «jóvenes» es esdrújula (con tilde).' },
  ],
  ejerciciosAvanzados: [
    { pregunta: '¿Qué tipo de palabra es «cuéntamelo» (CUÉN-ta-me-lo)?', opciones: ['Sobresdrújula (lleva tilde siempre)', 'Esdrújula', 'Aguda'], correcta: 0, explicacion: 'El acento recae en la cuarta sílaba desde el final: sobresdrújula.' },
  ],
  ejercicios: [
    { pregunta: '¿Cuál de estas palabras es llana con tilde?', opciones: ['azúcar', 'camión', 'médico'], correcta: 0, explicacion: 'A-ZÚ-car es llana acabada en -r, por lo que lleva tilde.' },
    { pregunta: '¿Cuándo llevan tilde las palabras agudas?', opciones: ['Cuando acaban en vocal, -n o -s', 'Cuando acaban en cualquier consonante', 'Nunca'], correcta: 0, explicacion: 'Las agudas se tildan si terminan en vocal, -n o -s.' },
  ],
  testFinal: [
    { pregunta: '¿Por qué «autobús» lleva tilde y «autobuses» no?', opciones: ['Autobús es aguda en -s; autobuses es llana en -s', 'Por ser palabra extranjera', 'Porque el plural elimina todas las tildes'], correcta: 0, explicacion: 'Au-to-BÚS (aguda en -s → tilde) frente a au-to-BU-ses (llana en -s → sin tilde).' },
  ],
  actividadOral: {
    instruccion: 'Exagera ligeramente la sílaba tónica al leer estas palabras para entrenar el ritmo.',
    palabras: [
      { es: 'ca-FÉ', fr: 'café' },
      { es: 'ÁR-bol', fr: 'arbre' },
      { es: 'te-LÉ-fo-no', fr: 'téléphone' },
      { es: 'DÍ-me-lo', fr: 'dis-le-moi' },
    ],
    frases: ['El miércoles por la mañana visitamos el jardín botánico.'],
  },
  resumen:
    'Cuenta desde el final: Agudas (última → tilde en vocal, n, s), Llanas (penúltima → tilde si NO es vocal, n, s), Esdrújulas y Sobresdrújulas (tilde SIEMPRE).',
  disponible: true,
}
