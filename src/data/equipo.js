// Datos de la creadora, del equipo universitario y referencias académicas.

const BASE = import.meta.env.BASE_URL || '/'
const imgNosotros = (archivo) => (archivo ? `${BASE}images/nosotros/${encodeURIComponent(archivo)}` : null)

// Cambiar a `true` para volver a mostrar la sección «La creadora del proyecto» en /sobre-nosotros.
export const MOSTRAR_CREADORA = false

export const CREADORA = {
  nombre: 'Chaimae Zaki',
  rol: 'Fundadora y desarrolladora de Aprende Español',
  formacion: [
    'FST Tánger · Ingeniería del Desarrollo de Aplicaciones Informáticas',
    'ISITT Tánger · Máster en Ingeniería de Datos e Inteligencia Turística',
  ],
  archivoImagen: 'chaimae zaki.jfif',
  foto: imgNosotros('chaimae zaki.jfif'),
  altFoto: 'Foto de Chaimae Zaki, fundadora y desarrolladora de Aprende Español',
  parrafos: [
    'Soy Chaimae Zaki, graduada en Ciencias y Técnicas, con especialización en Ingeniería del Desarrollo de Aplicaciones Informáticas por la Facultad de Ciencias y Técnicas de Tánger (FST).',
    'Actualmente, curso un máster en Ingeniería de Datos e Inteligencia Turística en el Instituto Superior Internacional de Turismo de Tánger (ISITT).',
    'Mi formación en informática y mi interés por la tecnología, los idiomas y el turismo me han motivado a participar en la creación de Aprende Español.',
    'A través de este proyecto, busco combinar mis conocimientos tecnológicos con la innovación educativa para ofrecer una experiencia de aprendizaje interactiva, accesible y atractiva.',
    'Creo que la tecnología puede convertirse en una herramienta poderosa para facilitar el aprendizaje de idiomas y acercar a las personas a nuevas culturas.',
  ],
}

export const EQUIPO = [
  {
    nombre: 'Lucía Morales',
    rol: 'Coordinación Lingüística & Diseño Editorial',
    especialidad: 'Morfosintaxis · Sustantivos, adjetivos y determinantes',
    bio: 'Estudiante de filología y traducción. Apasionada por la didáctica de la lengua y la accesibilidad digital.',
    foto: null,
  },
  {
    nombre: 'Mateo Benítez',
    rol: 'Desarrollo Interactivo & Audio Pedagógico',
    especialidad: 'Fonética y dinámica verbal · Verbos, pronombres y adverbios',
    bio: 'Estudiante universitario de lingüística computacional enfocado en interfaces de aprendizaje autónomo.',
    foto: null,
  },
  {
    nombre: 'Elena Ramos',
    rol: 'Recursos Didácticos, Juegos & Evaluación',
    especialidad: 'Enlaces y nexos · Preposiciones, conjunciones e interjecciones',
    bio: 'Futura docente de Español como Lengua Extranjera (ELE). Creadora de las mecánicas lúdicas del proyecto.',
    foto: null,
  },
]

export const REFERENCIAS = [
  {
    nombre: 'Real Academia Española y ASALE',
    url: 'https://www.rae.es/',
    nota: 'Nueva gramática de la lengua española (2009) y Diccionario de la lengua española (DLE).',
  },
  {
    nombre: 'Centro Virtual Cervantes (Instituto Cervantes)',
    url: 'https://cvc.cervantes.es/',
    nota: 'Plan Curricular del Instituto Cervantes y materiales de referencia para los niveles A1–B2.',
  },
  {
    nombre: 'Fundación del Español Urgente (FundéuRAE)',
    url: 'https://www.fundeu.es/',
    nota: 'Recomendaciones prácticas sobre dudas normativas y ortografía contemporánea.',
  },
]
