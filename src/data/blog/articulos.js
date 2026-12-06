// Artículos estáticos del blog (sin base de datos ni backend).
// Para publicar un nuevo artículo: añadir un objeto al array y hacer commit + push en GitHub.

const BASE = import.meta.env.BASE_URL || '/'

export const CATEGORIAS_BLOG = [
  'Gramática',
  'Vocabulario',
  'Aprendizaje',
  'Turismo',
  'Tecnología',
  'Data',
  'Cultura',
  'Consejos',
]

export const ARTICULOS_BLOG = [
  {
    slug: 'guia-practica-ser-y-estar',
    titulo: 'Ser y Estar: cómo dejar de dudar de una vez por todas',
    fecha: '2026-11-20',
    categoria: 'Gramática',
    nivel: 'A2',
    tiempoLectura: '4 min',
    imagen: `${BASE}images/${encodeURIComponent('El Verbo.png')}`,
    descripcion: 'Una explicación clara con ejemplos cotidianos y trucos visuales para elegir siempre entre ser y estar.',
    tags: ['verbos', 'gramática', 'principiantes'],
    contenido: `## ¿Por qué existen dos verbos para «être» en español?

En francés utilizamos un solo verbo (*être*), mientras que en español distinguimos entre **ser** (identidad, características esenciales, profesión, origen) y **estar** (ubicación en el espacio, estado físico o emocional, resultado de una acción).

### Regla de oro para recordar

- **SER** define *qué o quién es* algo: «Madrid es la capital de España», «Sofía es ingeniera de datos».
- **ESTAR** sitúa *dónde está* o *cómo se encuentra*: «El museo está cerca de la plaza», «Hoy estamos muy contentos».

### Cuidado con los adjetivos que cambian de sentido

Algunos adjetivos cambian completamente de significado según el verbo:
- **Ser listo** (être intelligent) vs **Estar listo** (être prêt).
- **Ser aburrido** (être ennuyeux) vs **Estar aburrido** (s’ennuyer).`,
  },
  {
    slug: 'espanol-para-recepcion-hotelera',
    titulo: '10 frases imprescindibles para trabajar en recepción de hotel',
    fecha: '2026-11-18',
    categoria: 'Turismo',
    nivel: 'A2',
    tiempoLectura: '3 min',
    imagen: `${BASE}images/cultura/${encodeURIComponent('madrid.webp')}`,
    descripcion: 'Fórmulas reales de cortesía para dar la bienvenida, gestionar el registro y atender peticiones de huéspedes.',
    tags: ['hotelería', 'turismo', 'profesional'],
    contenido: `## La primera impresión marca la estancia

En el sector hotelero, dominar el registro formal (*usted*) transmite profesionalidad y cercanía desde el primer saludo.

### Frases clave en recepción

1. **«¡Bienvenido! ¿Tiene reserva a su nombre?»** — Saludo inicial amable.
2. **«¿Me permite su documento de identidad o pasaporte?»** — Petición cortés para el registro.
3. **«Su habitación está en la tercera planta, con vistas al jardín.»** — Información clara de ubicación.
4. **«Siento mucho las molestias, lo solucionamos en seguida.»** — Respuesta empática ante una incidencia.`,
  },
  {
    slug: 'analitica-de-datos-en-destinos-turisticos',
    titulo: 'Cómo la ciencia de datos transforma la gestión de destinos turísticos',
    fecha: '2026-11-15',
    categoria: 'Data',
    nivel: 'B2',
    tiempoLectura: '5 min',
    imagen: `${BASE}images/cultura/${encodeURIComponent('Buenos Aires.jpg')}`,
    descripcion: 'Del RevPAR al análisis de sentimiento en reseñas: vocabulario y casos reales de Data aplicada al turismo.',
    tags: ['data', 'turismo', 'analítica'],
    contenido: `## Del dato bruto a la decisión estratégica

Los destinos turísticos inteligentes combinan estadísticas de pernoctaciones, datos de reservas y opiniones en línea para equilibrar la demanda durante todo el año.

### Indicadores esenciales en español

- **Tasa de ocupación:** porcentaje de habitaciones ocupadas sobre el total disponible.
- **ADR (Tarifa Media Diaria):** precio medio pagado por habitación vendida.
- **RevPAR:** ingreso por habitación disponible, que integra precio y ocupación.
- **Análisis de sentimiento:** clasificación automática de reseñas positivas, neutras o negativas mediante procesamiento del lenguaje natural.`,
  },
  {
    slug: 'vocabulario-clave-ia-y-desarrollo-web',
    titulo: 'Vocabulario esencial de programación e IA en español',
    fecha: '2026-11-10',
    categoria: 'Tecnología',
    nivel: 'B1',
    tiempoLectura: '4 min',
    imagen: `${BASE}images/${encodeURIComponent('El Sustantivo.png')}`,
    descripcion: 'Aprende a hablar de código fuente, consultas SQL, modelos predictivos y ciberseguridad con naturalidad.',
    tags: ['tecnología', 'programación', 'IA'],
    contenido: `## Hablar de tecnología sin abusar de anglicismos

Aunque el inglés domina el sector técnico, los equipos hispanohablantes utilizan términos precisos en español en reuniones y documentación.

### Términos frecuentes

- **Código fuente** (code source) y **depurar un error** (déboguer).
- **Cuadro de mando** (dashboard) y **limpieza de datos** (data cleaning).
- **Aprendizaje supervisado** (supervised learning) y **sobreajuste** (overfitting).
- **Autenticación en dos pasos** (2FA) y **almacenamiento en la nube** (cloud storage).`,
  },
  {
    slug: 'tradiciones-del-dia-de-muertos-mexico',
    titulo: 'El Día de Muertos en México: historia, símbolos y vocabulario',
    fecha: '2026-11-05',
    categoria: 'Cultura',
    nivel: 'B1',
    tiempoLectura: '4 min',
    imagen: `${BASE}images/cultura/${encodeURIComponent('Ciudad de México.webp')}`,
    descripcion: 'Descubre el significado del altar, la flor de cempasúchil y el papel picado en una de las tradiciones más célebres del mundo hispano.',
    tags: ['méxico', 'cultura', 'tradiciones'],
    contenido: `## Una celebración de memoria y color

Declarado Patrimonio Cultural Inmaterial de la Humanidad por la UNESCO, el Día de Muertos (1 y 2 de noviembre) celebra la memoria de los seres queridos con alegría y respeto.

### Elementos del altar tradicional

- **La flor de cempasúchil:** sus pétalos naranjas guían el camino con su color y aroma.
- **El papel picado:** banderines de colores recortados a mano que representan el viento.
- **El pan de muerto:** pan dulce tradicional compartido en familia.`,
  },
  {
    slug: 'como-organizar-tu-rutina-de-espanol',
    titulo: 'Cómo progresar en español dedicando solo 15 minutos al día',
    fecha: '2026-11-01',
    categoria: 'Consejos',
    nivel: 'A1',
    tiempoLectura: '3 min',
    imagen: `${BASE}images/${encodeURIComponent('El Adverbio.png')}`,
    descripcion: 'Método práctico para combinar gramática, escucha activa y tarjetas de repetición sin saturarte.',
    tags: ['aprendizaje', 'hábitos', 'consejos'],
    contenido: `## La constancia supera a la intensidad

Es mucho más eficaz practicar **quince minutos cada día** que estudiar tres horas una sola vez al mes.

### Rutina recomendada en Aprende Español

1. **5 minutos en Inicio:** revisa la *Palabra del día* y responde al *Reto del día*.
2. **5 minutos en Vocabulario o Flashcards:** repasa 5 términos nuevos en voz alta.
3. **5 minutos en Escuchar o Leer:** escucha un diálogo breve a velocidad 0.9× antes de mirar la transcripción.`,
  },
]
