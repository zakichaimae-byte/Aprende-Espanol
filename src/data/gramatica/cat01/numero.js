// Cours 8 complet (Catégorie 01 — Fundamentos) : El número: singular y plural.

export const CURSO_NUMERO = {
  id: 'fund-08-numero',
  categoria: 'fundamentos',
  titulo: 'El número: singular y plural',
  nivel: 'A1',
  duracion: '25 min',
  descripcion:
    'Reglas completas del singular y el plural: -s, -es, cambio -z → -ces, palabras invariables, plurales masculinos inclusivos y cambios de tilde.',
  objetivos: [
    'Formar el plural de cualquier sustantivo o adjetivo terminado en vocal, consonante o -z.',
    'Reconocer palabras que no cambian en plural (el lunes / los lunes, la crisis / las crisis).',
    'Pronunciar siempre la -s o -es final, a diferencia del francés.',
  ],
  introduccion: [
    'Mientras que en francés la «-s» del plural suele ser muda a la hora de hablar (« les livres » = [le livr]), en español el plural se escribe Y se pronuncia siempre con total claridad (« los libros » = [los ˈliβɾos]).',
    'Además de añadir «-s» o «-es», algunas palabras modifican su ortografía (como el cambio de -z a -ces) o su acento gráfico al pasar al plural.',
  ],
  definicionEs:
    'El número es la categoría gramatical que expresa si un sustantivo, pronombre, determinante o adjetivo designa a un único elemento (singular) o a dos o más (plural).',
  definicionFr:
    'Le nombre grammatical indique si un mot désigne un seul élément (singulier) ou plusieurs (pluriel) ; en espagnol le pluriel se prononce toujours.',
  explicacionFr: [
    'Trois règles suffisent pour 99 % des mots : 1) Terminé par une voyelle non accentuée (ou á, é, ó) → on ajoute « -s » (casa → casas ; café → cafés). 2) Terminé par une consonne ou -y → on ajoute « -es » (ciudad → ciudades ; ley → leyes). 3) Terminé par « -z » → le z devient « c » avant -es (lápiz → lápices).',
    'Particularité culturelle et grammaticale utile : le masculin pluriel peut désigner un couple ou un groupe mixte (« mis padres » = mes parents = mon père et ma mère ; « los hermanos » = les frères et sœurs).',
  ],
  reglas: [
    'Vocal átona + -s: casa → casas, estudiante → estudiantes, taxi → taxis.',
    'Vocal tónica -á, -é, -ó + -s: sofá → sofás, café → cafés, dominó → dominós.',
    'Vocal tónica -í, -ú: admite -es (más formal) o -s: esquí → esquíes / esquís, menú → menús.',
    'Consonante (l, n, r, d, j, s aguda) o -y + -es: papel → papeles, autobús → autobuses, rey → reyes.',
    'Terminados en -z: cambian a -ces (vez → veces, luz → luces, pez → peces).',
    'Terminados en -s o -x con palabra llana o esdrújula: quedan invariables y solo cambia el artículo (el lunes → los lunes, el tórax → los tórax).',
  ],
  tablas: [
    {
      titulo: 'Resumen completo de formación del plural',
      conAudio: true,
      columnaAudio: 2,
      cabeceras: ['Terminación singular', 'Regla', 'Singular → Plural', 'Traducción FR'],
      filas: [
        ['Vocal átona (a, e, o, i, u)', '+ -s', 'libro → libros / calle → calles', 'livre(s) / rue(s)'],
        ['Consonante (-l, -n, -r, -d, -j)', '+ -es', 'árbol → árboles / ciudad → ciudades', 'arbre(s) / ville(s)'],
        ['-z', '-z → -ces', 'lápiz → lápices / voz → voces', 'crayon(s) / voix'],
        ['-y (precedida de vocal)', '+ -es', 'rey → reyes / ley → leyes', 'roi(s) / loi(s)'],
        ['-s (palabra llana/esdrújula)', 'Invariable', 'el martes → los martes / la crisis → las crisis', 'le(s) mardi(s) / la(les) crise(s)'],
        ['-s (palabra aguda)', '+ -es (pierde tilde)', 'el autobús → los autobuses / el país → los países', 'l’/les autobus / le(s) pays'],
      ],
    },
  ],
  comparacion: {
    titulo: 'Masculinos inclusivos en plural y palabras siempre plurales',
    texto: 'Dos usos muy frecuentes en la vida cotidiana:',
    puntos: [
      'Masculino plural mixto: los padres (père et mère), los abuelos (grand-père et grand-mère), los hijos (enfants), los reyes (roi et reine).',
      'Palabras usadas habitualmente en plural (como en francés): las gafas (les lunettes), las vacaciones (les vacances), las tijeras (les ciseaux).',
    ],
  },
  ejemplos: [
    { es: 'Mis padres trabajan todos los lunes y miércoles.', fr: 'Mes parents travaillent tous les lundis et mercredis.' },
    { es: 'Las ciudades tienen muchos autobuses y trenes rápidos.', fr: 'Les villes ont beaucoup de bus et de trains rapides.' },
    { es: 'Hay muchas luces azules en la plaza.', fr: 'Il y a beaucoup de lumières bleues sur la place.' },
  ],
  errores: [
    { mal: '*lápizes / *vezes', bien: 'lápices / veces', porque: 'Ante «e» e «i» el español escribe «c», nunca «z».' },
    { mal: '*los vierneses / *las crisises', bien: 'los viernes / las crisis', porque: 'Las palabras llanas o esdrújulas acabadas en -s no añaden -es.' },
    { mal: '*régimenes (con acento mal colocado)', bien: 'regímenes', porque: '«Régimen» y «carácter» desplazan su sílaba tónica al pasar al plural (regímenes, caracteres).' },
  ],
  ejerciciosFaciles: [
    { pregunta: '¿Cuál es el plural de «hotel»?', opciones: ['hoteles', 'hotels', 'hoteleses'], correcta: 0, explicacion: 'Al terminar en consonante (-l), se añade -es: hoteles.' },
    { pregunta: '¿Cuál es el plural de «café»?', opciones: ['cafés', 'cafees', 'cafeces'], correcta: 0, explicacion: 'Las palabras acabadas en -é tónica añaden simplemente -s: cafés.' },
  ],
  ejerciciosIntermedios: [
    { pregunta: '¿Cuál es el plural correcto de «vez»?', opciones: ['veces', 'vezes', 'vezs'], correcta: 0, explicacion: 'Toda palabra acabada en -z cambia a -ces en plural.' },
    { pregunta: '¿Cuál es el plural de «el jueves»?', opciones: ['los jueves', 'los jueveses', 'los jueve'], correcta: 0, explicacion: 'Al ser llana terminada en -s, queda invariable y cambia el artículo.' },
  ],
  ejerciciosAvanzados: [
    { pregunta: '¿Cuál es el plural correcto de «carácter» y «régimen»?', opciones: ['caracteres / regímenes', 'carácteres / régimenes', 'caracters / regímens'], correcta: 0, explicacion: 'Ambas desplazan su acento tónico en plural: ca-rac-TE-res y re-GÍ-me-nes.' },
  ],
  ejercicios: [
    { pregunta: '¿Cuál es el plural de «pez»?', opciones: ['peces', 'pezes', 'pezs'], correcta: 0, explicacion: 'La -z cambia a -ces: peces.' },
    { pregunta: '¿Qué significa «mis abuelos»?', opciones: ['Mi abuelo y mi abuela', 'Solo dos abuelos varones', 'Mis tíos'], correcta: 0, explicacion: 'El masculino plural incluye a ambos géneros en términos de parentesco.' },
  ],
  testFinal: [
    { pregunta: 'Elige la frase 100% correcta en plural:', opciones: ['Los países de América tienen muchas ciudades y leyes.', 'Los paíseses de América tienen muchas ciudads y leis.'], correcta: 0, explicacion: 'país→países (aguda con hiato), ciudad→ciudades (+es), ley→leyes (+es).' },
  ],
  actividadOral: {
    instruccion: 'Lee singular y plural pronunciando claramente la -s o -es final sin omitirla.',
    palabras: [
      { es: 'la luz → las luces', fr: 'la lumière → les lumières' },
      { es: 'el autobús → los autobuses', fr: 'le bus → les bus' },
      { es: 'el lunes → los lunes', fr: 'le lundi → les lundis' },
      { es: 'la ley → las leyes', fr: 'la loi → les lois' },
    ],
    frases: ['Todos los viernes compro flores y lápices de colores.'],
  },
  resumen:
    'Vocal + -s; consonante o -y + -es; -z → -ces; llanas/esdrújulas acabadas en -s invariables (los lunes). Pronuncia siempre el final del plural.',
  disponible: true,
}
