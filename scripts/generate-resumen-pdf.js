import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// Minimal yet robust PDF 1.4 Builder in pure Node.js
class PDFDocument {
  constructor() {
    this.objects = []
    this.pages = []
    this.width = 595.28 // A4 width in pt
    this.height = 841.89 // A4 height in pt
  }

  addObject(content) {
    this.objects.push(content)
    return this.objects.length // 1-based object number
  }

  addPage(streamContent) {
    const pageObjNum = this.objects.length + 1
    this.pages.push(pageObjNum)
    this.objects.push(null) // placeholder for page obj
    const streamObjNum = this.addObject(streamContent)
    return { pageObjNum, streamObjNum }
  }

  // Convert Unicode string to Windows-1252 (WinAnsiEncoding) with PDF string escaping
  static escapeWinAnsi(str) {
    let out = ''
    for (let i = 0; i < str.length; i++) {
      const c = str.charCodeAt(i)
      if (c === 0x5C) { // \
        out += '\\\\'
      } else if (c === 0x28) { // (
        out += '\\('
      } else if (c === 0x29) { // )
        out += '\\)'
      } else if (c >= 32 && c <= 126) {
        out += str[i]
      } else {
        // Map common Spanish & French accents and symbols to Windows-1252 byte codes
        const map = {
          0xE1: 225, // á
          0xE9: 233, // é
          0xED: 237, // í
          0xF3: 243, // ó
          0xFA: 250, // ú
          0xF1: 241, // ñ
          0xD1: 209, // Ñ
          0xBF: 191, // ¿
          0xA1: 161, // ¡
          0xFC: 252, // ü
          0xDC: 220, // Ü
          0xC1: 193, // Á
          0xC9: 201, // É
          0xCD: 205, // Í
          0xD3: 211, // Ó
          0xDA: 218, // Ú
          0xE0: 224, // à
          0xE8: 232, // è
          0xEA: 234, // ê
          0xEB: 235, // ë
          0xE7: 231, // ç
          0xAB: 171, // «
          0xBB: 187, // »
          0x2014: 151, // — em-dash
          0x2013: 150, // – en-dash
          0x2022: 149, // • bullet
          0x2018: 145, // ‘
          0x2019: 146, // ’
          0x201C: 147, // “
          0x201D: 148, // ”
        }
        const b = map[c] || (c < 256 ? c : 63) // 63 = '?'
        out += '\\' + b.toString(8).padStart(3, '0')
      }
    }
    return out
  }

  build() {
    const font1Num = this.addObject(`<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>`)
    const font2Num = this.addObject(`<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>`)
    const font3Num = this.addObject(`<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Oblique /Encoding /WinAnsiEncoding >>`)

    const pagesObjNum = this.addObject(null) // placeholder

    const pageRefs = []
    // Fill page objects
    for (let i = 0; i < this.pages.length; i++) {
      const pageObjNum = this.pages[i]
      const streamObjNum = pageObjNum + 1
      pageRefs.push(`${pageObjNum} 0 R`)

      this.objects[pageObjNum - 1] = `<< /Type /Page /Parent ${pagesObjNum} 0 R /MediaBox [0 0 ${this.width} ${this.height}] /Resources << /Font << /F1 ${font1Num} 0 R /F2 ${font2Num} 0 R /F3 ${font3Num} 0 R >> >> /Contents ${streamObjNum} 0 R >>`
    }

    this.objects[pagesObjNum - 1] = `<< /Type /Pages /Kids [${pageRefs.join(' ')}] /Count ${this.pages.length} >>`

    const catalogNum = this.addObject(`<< /Type /Catalog /Pages ${pagesObjNum} 0 R >>`)

    // Format final PDF
    let out = '%PDF-1.4\n%\xE2\xE3\xCF\xD3\n'
    const offsets = []

    for (let i = 0; i < this.objects.length; i++) {
      offsets.push(Buffer.byteLength(out, 'latin1'))
      const objId = i + 1
      const content = this.objects[i]
      if (typeof content === 'string') {
        out += `${objId} 0 obj\n${content}\nendobj\n`
      } else if (content && content.stream) {
        // stream object
        const streamBytes = Buffer.from(content.stream, 'latin1')
        out += `${objId} 0 obj\n<< /Length ${streamBytes.length} >>\nstream\n`
        out += content.stream
        out += '\nendstream\nendobj\n'
      }
    }

    const xrefOffset = Buffer.byteLength(out, 'latin1')
    out += `xref\n0 ${this.objects.length + 1}\n`
    out += '0000000000 65535 f \n'
    for (let i = 0; i < offsets.length; i++) {
      out += String(offsets[i]).padStart(10, '0') + ' 00000 n \n'
    }

    out += `trailer\n<< /Size ${this.objects.length + 1} /Root ${catalogNum} 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`

    return Buffer.from(out, 'latin1')
  }
}

// Helper to write formatted PDF pages
class PageStream {
  constructor() {
    this.ops = []
  }

  rect(x, y, w, h, fillColor = null, strokeColor = null, lineWidth = 1) {
    this.ops.push('q')
    if (fillColor) {
      this.ops.push(`${fillColor[0]} ${fillColor[1]} ${fillColor[2]} rg`)
    }
    if (strokeColor) {
      this.ops.push(`${strokeColor[0]} ${strokeColor[1]} ${strokeColor[2]} RG`)
      this.ops.push(`${lineWidth} w`)
    }
    this.ops.push(`${x.toFixed(2)} ${y.toFixed(2)} ${w.toFixed(2)} ${h.toFixed(2)} re`)
    if (fillColor && strokeColor) {
      this.ops.push('B')
    } else if (fillColor) {
      this.ops.push('f')
    } else if (strokeColor) {
      this.ops.push('S')
    }
    this.ops.push('Q')
  }

  line(x1, y1, x2, y2, strokeColor = [0.2, 0.2, 0.2], lineWidth = 0.5) {
    this.ops.push('q')
    this.ops.push(`${strokeColor[0]} ${strokeColor[1]} ${strokeColor[2]} RG`)
    this.ops.push(`${lineWidth} w`)
    this.ops.push(`${x1.toFixed(2)} ${y1.toFixed(2)} m ${x2.toFixed(2)} ${y2.toFixed(2)} l S`)
    this.ops.push('Q')
  }

  text(str, x, y, font = 'F1', size = 10, color = [0.15, 0.15, 0.15]) {
    const escaped = PDFDocument.escapeWinAnsi(str)
    this.ops.push('q')
    this.ops.push(`${color[0]} ${color[1]} ${color[2]} rg`)
    this.ops.push('BT')
    this.ops.push(`/${font} ${size} Tf`)
    this.ops.push(`${x.toFixed(2)} ${y.toFixed(2)} Td`)
    this.ops.push(`(${escaped}) Tj`)
    this.ops.push('ET')
    this.ops.push('Q')
  }

  getContent() {
    return { stream: this.ops.join('\n') }
  }
}

// Generate the 3-page complete synthesis PDF
export function generateResumenPdf() {
  const pdf = new PDFDocument()

  const C_ROJO = [0.56, 0.09, 0.13] // #8F1721
  const C_AMARILLO = [0.96, 0.77, 0.26] // #F4C542
  const C_CREMA = [0.97, 0.96, 0.93] // #F7F5EE
  const C_CHARBON = [0.16, 0.17, 0.16] // #292B2A
  const C_OLIVA = [0.16, 0.43, 0.33] // #2A6E53
  const C_GRIS_CLARO = [0.92, 0.92, 0.92]
  const C_WHITE = [1, 1, 1]

  const drawHeader = (page, pageNum, totalPages) => {
    // Red top banner
    page.rect(0, 815, 595.28, 27, C_ROJO)
    page.rect(0, 811, 595.28, 4, C_AMARILLO)
    page.text('APRENDE ESPAÑOL · PLATAFORMA DIDÁCTICA UNIVERSITARIA', 36, 825, 'F2', 9, C_WHITE)
    page.text(`CURSO DE GRAMÁTICA ESPAÑOLA · NIVEL A1-B2`, 360, 825, 'F1', 8, [0.95, 0.95, 0.95])

    // Title Block
    page.rect(36, 750, 523.28, 52, C_CREMA, [0.8, 0.8, 0.8], 1)
    page.rect(36, 750, 6, 52, C_ROJO)
    page.text('EL SUSTANTIVO — RESUMEN COMPLETO DE ESTUDIO', 52, 782, 'F2', 15, C_ROJO)
    page.text('Ficha sintética y práctica para revisión de exámenes · Cuaderno de Gramática', 52, 764, 'F3', 9.5, [0.35, 0.35, 0.35])

    // Footer
    page.line(36, 35, 559.28, 35, [0.75, 0.75, 0.75], 0.5)
    page.text('Aprende Español · www.aprendeespanol.es · Basado en la Nueva Gramática de la RAE', 36, 23, 'F1', 8, [0.45, 0.45, 0.45])
    page.text(`Página ${pageNum} de ${totalPages}`, 505, 23, 'F2', 8, C_ROJO)
  }

  // ==========================================
  // PÁGINA 1
  // ==========================================
  {
    const p1 = new PageStream()
    drawHeader(p1, 1, 3)

    let y = 730

    // 1. DÉFINITION
    p1.rect(36, y - 5, 523.28, 18, C_ROJO)
    p1.text('1. ¿QUÉ ES EL SUSTANTIVO? (DEFINICIÓN Y ROL)', 42, y, 'F2', 10, C_WHITE)
    y -= 18

    p1.rect(36, y - 52, 523.28, 52, [0.99, 0.99, 0.99], [0.85, 0.85, 0.85], 0.5)
    p1.text('• Definición esencial: Es la clase de palabras con género propio (masculino o femenino) y flexión de número', 42, y - 12, 'F1', 8.5, C_CHARBON)
    p1.text('  (singular o plural) que nombra seres, objetos, lugares, ideas, sentimientos o procesos de la realidad.', 42, y - 22, 'F1', 8.5, C_CHARBON)
    p1.text('• Rol sintáctico: Funciona como NÚCLEO del Sintagma Nominal (SN) y eje del sujeto oracional.', 42, y - 34, 'F2', 8.5, C_ROJO)
    p1.text('• Prueba del sustantivo: Admite determinantes («el», «la», «un», «dos»). Ej.: el estudiante, la felicidad.', 42, y - 46, 'F3', 8.5, [0.3, 0.3, 0.3])
    y -= 62

    // 2. CLASIFICACIÓN
    p1.rect(36, y - 5, 523.28, 18, C_ROJO)
    p1.text('2. CLASIFICACIÓN DEL SUSTANTIVO (TABLA COMPARATIVA)', 42, y, 'F2', 10, C_WHITE)
    y -= 18

    // Table Header
    p1.rect(36, y - 16, 523.28, 16, C_CHARBON)
    p1.text('Categoría', 42, y - 12, 'F2', 8, C_WHITE)
    p1.text('Definición simplificada', 125, y - 12, 'F2', 8, C_WHITE)
    p1.text('Ejemplos modelo (Español / Francés)', 340, y - 12, 'F2', 8, C_WHITE)
    y -= 16

    const clases = [
      ['Común / Propio', 'Común: seres de una clase. Propio: individualiza (mayúscula).', 'ciudad / Madrid; país / Marruecos; persona / María'],
      ['Concreto / Abstracto', 'Concreto: perceptible por los sentidos. Abstracto: ideas/afectos.', 'mesa, árbol, agua (eau) / libertad, amor, paz (paix)'],
      ['Individual / Colectivo', 'Individual: 1 ser. Colectivo: conjunto homogéneo en singular.', 'abeja / enjambre; oveja / rebaño; árbol / bosque'],
      ['Contable / Incontable', 'Contable: se aísla con números. Incontable: materia/masa.', 'manzana, libro / leche, arroz, agua, dinero'],
      ['Simple / Compuesto', 'Simple: 1 lexema. Compuesto: unión de 2 raíces.', 'pan, sol, lápiz / paraguas, sacapuntas, abrelatas'],
      ['Primitivo / Derivado', 'Primitivo: origen. Derivado: incorpora prefijos o sufijos.', 'flor / florero, florista; libro / librería, librero'],
    ]

    clases.forEach((c, idx) => {
      const bg = idx % 2 === 0 ? C_WHITE : C_CREMA
      p1.rect(36, y - 18, 523.28, 18, bg, [0.85, 0.85, 0.85], 0.5)
      p1.text(c[0], 42, y - 13, 'F2', 7.5, C_ROJO)
      p1.text(c[1], 125, y - 13, 'F1', 7.5, C_CHARBON)
      p1.text(c[2], 340, y - 13, 'F3', 7.2, [0.2, 0.2, 0.2])
      y -= 18
    })

    p1.rect(36, y - 18, 523.28, 18, [0.95, 0.97, 0.95], C_OLIVA, 0.5)
    p1.text('★ NOTA MULTI-CATEGORÍA: Un mismo nombre pertenece a varias categorías simultáneas. «Perro» es común, concreto,', 42, y - 8, 'F2', 7.2, C_OLIVA)
    p1.text('   individual, contable, simple y primitivo.', 42, y - 16, 'F1', 7.2, C_OLIVA)
    y -= 26

    // 3. GÉNERO
    p1.rect(36, y - 5, 523.28, 18, C_ROJO)
    p1.text('3. EL GÉNERO DE LOS SUSTANTIVOS (MASCULINO Y FEMENINO)', 42, y, 'F2', 10, C_WHITE)
    y -= 18

    p1.rect(36, y - 82, 523.28, 82, C_WHITE, [0.85, 0.85, 0.85], 0.5)
    p1.text('• Reglas generales: MASCULINO: casi todos en -o («el libro»), días («el martes»), números («el tres»).', 42, y - 12, 'F1', 8, C_CHARBON)
    p1.text('  FEMENINO: terminados en -a («la casa»), y sistemáticamente en -ción, -sión, -dad, -tad, -tud, -umbre.', 42, y - 23, 'F1', 8, C_CHARBON)
    p1.text('• Género común: Misma forma; el artículo indica el sexo: el / la estudiante, el / la periodista, el / la artista.', 42, y - 35, 'F2', 8, C_ROJO)
    p1.text('• Nombres epicenos: Mismo género gramatical para ambos sexos: la persona, la víctima, el personaje, la jirafa.', 42, y - 47, 'F1', 8, C_CHARBON)
    p1.text('  Para precisar el sexo en animales epicenos se añade «macho» o «hembra»: la jirafa macho / la jirafa hembra.', 42, y - 57, 'F3', 7.5, [0.35, 0.35, 0.35])
    p1.text('• Heterónimos (distinta raíz): hombre / mujer, toro / vaca, caballo / yegua, padre / madre, yerno / nuera.', 42, y - 69, 'F2', 8, C_CHARBON)
    p1.text('• Sufijos especiales de femenino: rey / reina, actor / actriz, príncipe / princesa, poeta / poetisa, héroe / heroína.', 42, y - 79, 'F1', 8, C_CHARBON)

    pdf.addPage(p1.getContent())
  }

  // ==========================================
  // PÁGINA 2
  // ==========================================
  {
    const p2 = new PageStream()
    drawHeader(p2, 2, 3)

    let y = 730

    // 4. EXCEPTIONS DE GÈNE
    p2.rect(36, y - 5, 523.28, 18, C_ROJO)
    p2.text('4. EXCEPTIONS CRUCIALES DE GÉNERO Y FALSOS AMIGOS (¡CUIDADO!)', 42, y, 'F2', 10, C_WHITE)
    y -= 18

    // Table Header
    p2.rect(36, y - 16, 523.28, 16, C_CHARBON)
    p2.text('Caso especial', 42, y - 12, 'F2', 8, C_WHITE)
    p2.text('Sustantivo español', 150, y - 12, 'F2', 8, C_WHITE)
    p2.text('Traducción y explicación', 280, y - 12, 'F2', 8, C_WHITE)
    y -= 16

    const excepciones = [
      ['Griegos en -ma (Masculinos)', 'el problema, el tema, el sistema', 'Orig. griego neutro en -ma -> siempre masculinos en español.'],
      ['Griegos en -ma / -ta (Masc.)', 'el idioma, el clima, el planeta', 'Son masculinos: «el idioma español», «el planeta Tierra».'],
      ['Terminación en -a masculina', 'el mapa, el día, el sofá', 'Falsos amigos: terminan en -a pero son rigurosamente masculinos.'],
      ['Terminación en -o femenina', 'la mano, la foto, la moto', '«Foto» y «moto» son apócopes de fotografía y motocicleta.'],
      ['Cambio de significado', 'el cometa / la cometa', 'el cometa (astro celeste) vs. la cometa (juguete que vuela).'],
      ['Cambio de significado', 'el cura / la cura', 'el cura (sacerdote) vs. la cura (sanación médica).'],
      ['Cambio de significado', 'el orden / la orden', 'el orden (organización) vs. la orden (mandato, instrucción).'],
    ]

    excepciones.forEach((c, idx) => {
      const bg = idx % 2 === 0 ? C_WHITE : C_CREMA
      p2.rect(36, y - 16, 523.28, 16, bg, [0.85, 0.85, 0.85], 0.5)
      p2.text(c[0], 42, y - 11, 'F2', 7.5, C_ROJO)
      p2.text(c[1], 150, y - 11, 'F2', 7.5, C_CHARBON)
      p2.text(c[2], 280, y - 11, 'F1', 7.2, [0.25, 0.25, 0.25])
      y -= 16
    })
    y -= 10

    // 5. PARTICULARITÉ DE « EL AGUA »
    p2.rect(36, y - 5, 523.28, 18, C_AMARILLO)
    p2.text('5. LA PARTICULARIDAD DE «EL AGUA» Y SUSTANTIVOS CON «A-» TÓNICA', 42, y, 'F2', 10, C_CHARBON)
    y -= 18

    p2.rect(36, y - 62, 523.28, 62, C_CREMA, [0.8, 0.8, 0.8], 0.5)
    p2.text('• Regla de eufonía: Delante de sustantivos FEMENINOS que empiezan por «a-» o «ha-» TÓNICA (acentuada en la 1ª sílaba),', 42, y - 12, 'F1', 8, C_CHARBON)
    p2.text('  se usa en singular el artículo «el» o «un» para evitar la cacofonía fonética: el agua, el águila, el hacha, el alma.', 42, y - 22, 'F2', 8, C_ROJO)
    p2.text('• ¡El sustantivo SIGUE SIENDO FEMENINO!: El adjetivo va SIEMPRE en femenino -> «el agua fría», «el agua limpia».', 42, y - 34, 'F2', 8, C_OLIVA)
    p2.text('• En plural se usa «las»: «las aguas limpias», «las águilas veloces». Con cuantificadores: «mucha agua» (no mucho).', 42, y - 46, 'F1', 8, C_CHARBON)
    p2.text('• Excepciones: Nombres de letras («la a», «la hache»), adjetivos y nombres propios de mujer («la Ana»).', 42, y - 56, 'F3', 7.5, [0.4, 0.4, 0.4])
    y -= 72

    // 6. FORMATION DU PLURIEL
    p2.rect(36, y - 5, 523.28, 18, C_ROJO)
    p2.text('6. EL NÚMERO DE LOS SUSTANTIVOS (SINGULAR Y PLURAL)', 42, y, 'F2', 10, C_WHITE)
    y -= 18

    // Table Header
    p2.rect(36, y - 16, 523.28, 16, C_CHARBON)
    p2.text('Terminación en singular', 42, y - 12, 'F2', 8, C_WHITE)
    p2.text('Regla aplicada', 170, y - 12, 'F2', 8, C_WHITE)
    p2.text('Ejemplos modelo', 300, y - 12, 'F2', 8, C_WHITE)
    y -= 16

    const plurales = [
      ['Vocal átona (-a, -e, -o, -i, -u)', 'Añade -s', 'casa -> casas; coche -> coches; libro -> libros; taxi -> taxis'],
      ['Consonante (d, l, r, n, j, s*, z*)', 'Añade -es', 'árbol -> árboles; pared -> paredes; reloj -> relojes; león -> leones'],
      ['Terminados en -z (*cambio ortográfico)', 'Sustituye -z por -ces', 'luz -> luces; pez -> peces; lápiz -> lápices; voz -> voces'],
      ['Vocales tónicas (-í, -ú)', 'Admite -es (culto) o -s', 'rubí -> rubíes (rubís); tabú -> tabúes; bambú -> bambúes'],
      ['Vocales tónicas (-á, -é, -ó)', 'Añade -s', 'sofá -> sofás; café -> cafés; dominó -> dominós'],
      ['Palabras llanas / esdrújulas en -s / -x', 'Invariable (cambia artículo)', 'el lunes -> los lunes; el paraguas -> los paraguas; la crisis -> las crisis'],
      ['Singularia / Pluralia tantum', 'Uso solo en singular o plural', 'Solo singular: el caos, la sed, el sur. Solo plural: las tijeras, las gafas'],
    ]

    plurales.forEach((c, idx) => {
      const bg = idx % 2 === 0 ? C_WHITE : C_CREMA
      p2.rect(36, y - 16, 523.28, 16, bg, [0.85, 0.85, 0.85], 0.5)
      p2.text(c[0], 42, y - 11, 'F2', 7.5, C_CHARBON)
      p2.text(c[1], 170, y - 11, 'F2', 7.5, C_ROJO)
      p2.text(c[2], 300, y - 11, 'F3', 7.2, [0.2, 0.2, 0.2])
      y -= 16
    })

    pdf.addPage(p2.getContent())
  }

  // ==========================================
  // PÁGINA 3
  // ==========================================
  {
    const p3 = new PageStream()
    drawHeader(p3, 3, 3)

    let y = 730

    // 7. FONCTIONS SYNTAXIQUES
    p3.rect(36, y - 5, 523.28, 18, C_ROJO)
    p3.text('7. FUNCIONES SINTÁCTICAS DEL SUSTANTIVO EN LA ORACIÓN', 42, y, 'F2', 10, C_WHITE)
    y -= 18

    // Table Header
    p3.rect(36, y - 16, 523.28, 16, C_CHARBON)
    p3.text('Función sintáctica', 42, y - 12, 'F2', 8, C_WHITE)
    p3.text('Pregunta guía', 150, y - 12, 'F2', 8, C_WHITE)
    p3.text('Ejemplo con sustantivo destacado y análisis', 260, y - 12, 'F2', 8, C_WHITE)
    y -= 16

    const funciones = [
      ['Sujeto', '¿Quién realiza/padece la acción?', '«Los estudiantes escuchan.» (estudiantes = sujeto activo)'],
      ['Complemento Directo (CD)', '¿Qué cosa? / ¿A quién? (+a)', '«La niña lee un libro.» (un libro = CD; sustituible por «lo lee»)'],
      ['Complemento Indirecto (CI)', '¿A quién? / ¿Para quién?', '«Compré un regalo a mi madre.» (a mi madre = CI)'],
      ['Atributo (verbos copulativos)', '¿Qué / cómo es? (ser, estar, parecer)', '«Su padre es profesor.» (profesor = atributo del sujeto)'],
      ['Comp. Circunstancial (CC)', '¿Dónde? ¿Cuándo? ¿Cómo?', '«Viajamos a Madrid en tren.» (Madrid = CC Lugar; tren = CC Modo)'],
      ['Complemento del Nombre (CN)', '¿De qué / de quién?', '«La puerta de madera se abrió.» (de madera = CN de puerta)'],
    ]

    funciones.forEach((c, idx) => {
      const bg = idx % 2 === 0 ? C_WHITE : C_CREMA
      p3.rect(36, y - 16, 523.28, 16, bg, [0.85, 0.85, 0.85], 0.5)
      p3.text(c[0], 42, y - 11, 'F2', 7.5, C_ROJO)
      p3.text(c[1], 150, y - 11, 'F1', 7.5, C_CHARBON)
      p3.text(c[2], 260, y - 11, 'F3', 7.2, [0.2, 0.2, 0.2])
      y -= 16
    })

    p3.rect(36, y - 14, 523.28, 14, [0.98, 0.95, 0.95], C_ROJO, 0.5)
    p3.text('¡DISTINCIÓN CLAVE!: La CLASE gramatical es qué es la palabra (sustantivo); la FUNCIÓN es qué papel hace en la frase (sujeto, CD).', 42, y - 10, 'F2', 7, C_ROJO)
    y -= 22

    // 8. ACCORD DANS LE GROUPE NOMINAL
    p3.rect(36, y - 5, 523.28, 18, C_ROJO)
    p3.text('8. EL SUSTANTIVO Y SUS ACOMPAÑANTES: REGLAS DE CONCORDANCIA', 42, y, 'F2', 10, C_WHITE)
    y -= 18

    p3.rect(36, y - 36, 523.28, 36, C_WHITE, [0.85, 0.85, 0.85], 0.5)
    p3.text('• Fórmula del Sintagma Nominal: [DETERMINANTE] + NÚCLEO (SUSTANTIVO) + [ADJETIVO / COMPLEMENTO]', 42, y - 11, 'F2', 8, C_CHARBON)
    p3.text('• Concordancia obligatoria: El determinante y el adjetivo concuerdan en GÉNERO y NÚMERO con el sustantivo al que modifican.', 42, y - 22, 'F1', 8, C_ROJO)
    p3.text('  Ejemplos: el libro interesante | la casa blanca | los estudiantes franceses | las flores rojas y perfumadas.', 42, y - 32, 'F3', 8, C_CHARBON)
    y -= 46

    // 9. TABLEAU DES ERREURS FRÉQUENTES
    p3.rect(36, y - 5, 523.28, 18, C_ROJO)
    p3.text('9. ERRORES FRECUENTES Y CONFUSIONES DE PRINCIPIANTES', 42, y, 'F2', 10, C_WHITE)
    y -= 18

    // Table Header
    p3.rect(36, y - 16, 523.28, 16, C_CHARBON)
    p3.text('Error típico (Incorrecto)', 42, y - 12, 'F2', 8, C_WHITE)
    p3.text('Forma correcta', 170, y - 12, 'F2', 8, C_WHITE)
    p3.text('Explicación gramatical', 280, y - 12, 'F2', 8, C_WHITE)
    y -= 16

    const errores = [
      ['*La problema es grave', 'El problema es grave', '«Problema» es masculino de origen griego.'],
      ['*El mano derecha', 'La mano derecha', '«Mano» es femenino a pesar de terminar en -o.'],
      ['*El agua caliente es limpio', 'El agua caliente es limpia', '«Agua» es femenino: exige adjetivo femenino.'],
      ['*Los lápizes nuevos', 'Los lápices nuevos', 'Ortografía española: la z ante e pasa a c.'],
      ['*Los luneses descanso', 'Los lunes descanso', 'Los días en -s no cambian en plural.'],
      ['*Las estudiante estudian', 'Las estudiantes estudian', 'El plural del sustantivo debe concordar con el artículo.'],
      ['*Los casas grandes', 'Las casas grandes', 'Error de concordancia de género con el artículo femenino.'],
    ]

    errores.forEach((c, idx) => {
      const bg = idx % 2 === 0 ? C_WHITE : C_CREMA
      p3.rect(36, y - 15, 523.28, 15, bg, [0.85, 0.85, 0.85], 0.5)
      p3.text(c[0], 42, y - 11, 'F2', 7.5, [0.8, 0.1, 0.1])
      p3.text(c[1], 170, y - 11, 'F2', 7.5, C_OLIVA)
      p3.text(c[2], 280, y - 11, 'F1', 7.2, [0.25, 0.25, 0.25])
      y -= 15
    })
    y -= 10

    // 10. EJEMPLOS MODELO
    p3.rect(36, y - 28, 523.28, 28, C_CREMA, C_AMARILLO, 1)
    p3.text('★ EJEMPLOS MODELO PARA EXAMEN:', 42, y - 10, 'F2', 8, C_ROJO)
    p3.text('1. «La niña lee un libro.» -> niña: sustantivo común, femenino singular (sujeto); libro: común, masculino singular (CD).', 42, y - 19, 'F1', 7.5, C_CHARBON)
    p3.text('2. «El agua fresca sació la sed del rebaño.» -> agua: incontable femenino; sed: singularia tantum; rebaño: colectivo.', 42, y - 27, 'F1', 7.5, C_CHARBON)

    pdf.addPage(p3.getContent())
  }

  const buf = pdf.build()
  const outDir = path.resolve(__dirname, '../public/documentos/resumenes')
  if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true })
  }
  const outFile = path.join(outDir, 'Resumen_El_Sustantivo.pdf')
  fs.writeFileSync(outFile, buf)
  console.log(`PDF Sustantivo generado con éxito en: ${outFile} (${buf.length} bytes)`)
}

// Generate the 3-page complete synthesis PDF for EL VERBO
export function generateResumenVerboPdf() {
  const pdf = new PDFDocument()

  const C_ROJO = [0.56, 0.09, 0.13] // #8F1721
  const C_AMARILLO = [0.96, 0.77, 0.26] // #F4C542
  const C_CREMA = [0.97, 0.96, 0.93] // #F7F5EE
  const C_CHARBON = [0.16, 0.17, 0.16] // #292B2A
  const C_OLIVA = [0.16, 0.43, 0.33] // #2A6E53
  const C_TERRACOTTA = [0.85, 0.47, 0.32] // #D97952
  const C_WHITE = [1, 1, 1]

  const drawHeader = (page, pageNum, totalPages) => {
    // Top banner
    page.rect(0, 810, 595.28, 31.89, C_ROJO)
    page.text('APRENDE ESPAÑOL  |  FICHA DE SÍNTESIS ACADÉMICA · GRAMÁTICA Y CONJUGACIÓN', 36, 822, 'F2', 8.5, C_WHITE)
    page.text(`Página ${pageNum} de ${totalPages}`, 510, 822, 'F2', 8.5, C_WHITE)

    // Header box
    page.rect(36, 755, 523.28, 45, C_CREMA, C_CHARBON, 0.8)
    page.text('LECCIÓN 3: EL VERBO — GUÍA INTEGRAL DE CONJUGACIÓN Y SISTEMA TEMPORAL', 46, 782, 'F2', 11.5, C_ROJO)
    page.text('Nueva Gramática de la Lengua Española (RAE y ASALE) · Niveles A1–B2 · Tres conjugaciones, modos y tiempos', 46, 767, 'F1', 8, [0.3, 0.3, 0.3])
    page.line(36, 750, 559.28, 750, C_ROJO, 1.2)
  }

  // ==========================================
  // PÁGINA 1 : FUNDAMENTOS, ESTRUCTURA, CONJUGACIONES Y MODOS
  // ==========================================
  {
    const p1 = new PageStream()
    drawHeader(p1, 1, 3)

    let y = 732

    // 1. DEFINICIÓN Y ESTRUCTURA BIMEMBRANAL
    p1.rect(36, y - 5, 523.28, 18, C_ROJO)
    p1.text('1. DEFINICIÓN ESENCIAL Y ESTRUCTURA MORFOLÓGICA DEL VERBO', 42, y, 'F2', 10, C_WHITE)
    y -= 18

    p1.rect(36, y - 36, 523.28, 36, C_WHITE, [0.85, 0.85, 0.85], 0.5)
    p1.text('• Definición (RAE): Palabra variable y núcleo del predicado que expresa acción, proceso, estado o cambio flexionado en TMA y PN.', 42, y - 11, 'F1', 8, C_CHARBON)
    p1.text('• Estructura bimembranal: RAÍZ LÉXICA (significado base) + VOCAL TEMÁTICA (grupo) + DESINENCIA (TMA: tiempo/modo/aspecto; PN: persona/número).', 42, y - 22, 'F1', 8, C_ROJO)
    p1.text('  Ejemplo desglosado: cant- (raíz) + -á- (vocal temática 1ª conj.) + -ba- (tiempo imperfecto indicativo) + -mos (1ª persona plural).', 42, y - 32, 'F3', 7.8, C_CHARBON)
    y -= 44

    // 2. LAS TRES CONJUGACIONES CANÓNICAS (-AR, -ER, -IR)
    p1.rect(36, y - 5, 523.28, 18, C_ROJO)
    p1.text('2. LAS TRES CONJUGACIONES CANÓNICAS Y FORMAS NO PERSONALES', 42, y, 'F2', 10, C_WHITE)
    y -= 18

    // Table Header
    p1.rect(36, y - 16, 523.28, 16, C_CHARBON)
    p1.text('Conjugación', 42, y - 12, 'F2', 8, C_WHITE)
    p1.text('Vocal Temática', 130, y - 12, 'F2', 8, C_WHITE)
    p1.text('Características principales', 220, y - 12, 'F2', 8, C_WHITE)
    p1.text('Verbos modelo de alta frecuencia', 390, y - 12, 'F2', 8, C_WHITE)
    y -= 16

    const conjugaciones = [
      ['1ª Conj. (-AR)', '-a-', 'Grupo más numeroso (>80%). Productivo (nuevos verbos). Regularidad.', 'hablar, cantar, estudiar, viajar, amar'],
      ['2ª Conj. (-ER)', '-e-', 'Alta frecuencia comunicativa diaria. Cambios vocálicos frecuentes.', 'comer, beber, aprender, leer, vender'],
      ['3ª Conj. (-IR)', '-i-', 'Comparte desinencias con -er (salvo -imos, -ís). Debilitamiento e->i.', 'vivir, escribir, abrir, pedir, dormir'],
    ]

    conjugaciones.forEach((c, idx) => {
      const bg = idx % 2 === 0 ? C_WHITE : C_CREMA
      p1.rect(36, y - 16, 523.28, 16, bg, [0.85, 0.85, 0.85], 0.5)
      p1.text(c[0], 42, y - 11, 'F2', 8, C_ROJO)
      p1.text(c[1], 130, y - 11, 'F2', 8, C_CHARBON)
      p1.text(c[2], 220, y - 11, 'F1', 7.5, C_CHARBON)
      p1.text(c[3], 390, y - 11, 'F3', 7.5, [0.2, 0.2, 0.2])
      y -= 16
    })

    // Formas no personales
    p1.rect(36, y - 20, 523.28, 20, [0.98, 0.96, 0.9], [0.9, 0.8, 0.5], 0.5)
    p1.text('Formas no personales: INFINITIVO (-ar/-er/-ir, valor nominal) | GERUNDIO (-ando/-iendo, valor durativo) | PARTICIPIO (-ado/-ido, compuesto/adjetival).', 42, y - 13, 'F2', 7.5, C_CHARBON)
    y -= 28

    // 3. PRONOMBRES PERSONALES Y EL FENÓMENO PRO-DROP
    p1.rect(36, y - 5, 523.28, 18, C_ROJO)
    p1.text('3. LOS PRONOMBRES PERSONALES Y LA OMISIÓN DEL SUJETO («PRO-DROP»)', 42, y, 'F2', 10, C_WHITE)
    y -= 18

    p1.rect(36, y - 38, 523.28, 38, C_WHITE, [0.85, 0.85, 0.85], 0.5)
    p1.text('• Pronombres: yo, tú (vos en voseo), usted (formal 3ª sing.), él/ella, nosotros/nosotras, vosotros/vosotras (España), ustedes (universal Am. Lat.), ellos/ellas.', 42, y - 11, 'F1', 7.8, C_CHARBON)
    p1.text('• Regla Pro-drop: En español el pronombre suele OMITIRSE porque la desinencia ya indica la persona («Vivo en Madrid» y no *«Yo vivo en Madrid»).', 42, y - 22, 'F2', 7.8, C_ROJO)
    p1.text('• Excepción: Se expresa solo para enfatizar («Yo no lo hice»), contrastar («Él come pero yo no») o evitar ambigüedad en 1ª/3ª sing. (ej. imperfecto: cantaba).', 42, y - 33, 'F1', 7.5, C_CHARBON)
    y -= 46

    // 4. LOS TRES MODOS GRAMATICALES
    p1.rect(36, y - 5, 523.28, 18, C_ROJO)
    p1.text('4. LOS TRES MODOS VERBALES: INDICATIVO, SUBJUNTIVO E IMPERATIVO', 42, y, 'F2', 10, C_WHITE)
    y -= 18

    p1.rect(36, y - 48, 523.28, 48, C_CREMA, [0.85, 0.85, 0.85], 0.5)
    p1.text('1. MODO INDICATIVO: Hechos reales, objetivos, ciertos o constatados en el tiempo. Ej: «Hoy llueve», «Ayer comí paella», «Mañana saldremos».', 42, y - 12, 'F1', 7.8, C_CHARBON)
    p1.text('2. MODO SUBJUNTIVO: Mundo de lo subjetivo, deseos, dudas, hipótesis, emociones o mandatos negativos. Ej: «Espero que vengas», «Dudo que sea verdad», «¡No hables!».', 42, y - 25, 'F1', 7.8, C_ROJO)
    p1.text('3. MODO IMPERATIVO: Órdenes directas, ruegos y consejos afirmativos al interlocutor. Ej: «¡Escucha!», «Pase usted», «Abrid los libros».', 42, y - 38, 'F1', 7.8, C_OLIVA)
    y -= 56

    // 5. SISTEMA DE TIEMPOS Y REGLA DE INVARIABILIDAD CON HABER
    p1.rect(36, y - 5, 523.28, 18, C_ROJO)
    p1.text('5. TIEMPOS SIMPLES Y COMPUESTOS (REGLA DE ORO DE LA RAE CON HABER)', 42, y, 'F2', 10, C_WHITE)
    y -= 18

    p1.rect(36, y - 40, 523.28, 40, [0.99, 0.94, 0.94], C_ROJO, 0.8)
    p1.text('¡REGLA FUNDAMENTAL DE LA RAE!: En los tiempos compuestos con el auxiliar HABER, el participio es 100% INVARIABLE en español.', 42, y - 12, 'F2', 8.2, C_ROJO)
    p1.text('A diferencia del francés o italiano, NUNCA concuerda en género ni número: «Ellas han comido» (jamás *comidas), «Las fotos que he visto» (jamás *vistas).', 42, y - 24, 'F1', 7.8, C_CHARBON)
    p1.text('Tiempos compuestos clave: Pretérito Perfecto Compuesto (he cantado), Pluscuamperfecto (había cantado), Futuro Compuesto (habré cantado).', 42, y - 35, 'F3', 7.5, C_CHARBON)

    pdf.addPage(p1.getContent())
  }

  // ==========================================
  // PÁGINA 2 : VERBOS REGULARES, IRREGULARES Y PRETÉRITOS FUERTES
  // ==========================================
  {
    const p2 = new PageStream()
    drawHeader(p2, 2, 3)

    let y = 732

    // 6. PARADIGMAS COMPLETOS DE VERBOS REGULARES
    p2.rect(36, y - 5, 523.28, 18, C_ROJO)
    p2.text('6. PARADIGMAS MODELO DE VERBOS REGULARES (PRESENTE, INDEFINIDO E IMPERFECTO)', 42, y, 'F2', 10, C_WHITE)
    y -= 18

    // Table Header
    p2.rect(36, y - 16, 523.28, 16, C_CHARBON)
    p2.text('Persona', 42, y - 12, 'F2', 7.5, C_WHITE)
    p2.text('Hablar (Pres)', 100, y - 12, 'F2', 7.5, C_WHITE)
    p2.text('Hablar (Indef)', 175, y - 12, 'F2', 7.5, C_WHITE)
    p2.text('Comer (Pres)', 250, y - 12, 'F2', 7.5, C_WHITE)
    p2.text('Comer (Indef)', 325, y - 12, 'F2', 7.5, C_WHITE)
    p2.text('Vivir (Pres)', 400, y - 12, 'F2', 7.5, C_WHITE)
    p2.text('Vivir (Imperf)', 475, y - 12, 'F2', 7.5, C_WHITE)
    y -= 16

    const regulares = [
      ['yo', 'habl-o', 'habl-é', 'com-o', 'com-í', 'viv-o', 'viv-ía'],
      ['tú', 'habl-as', 'habl-aste', 'com-es', 'com-iste', 'viv-es', 'viv-ías'],
      ['él/ella', 'habl-a', 'habl-ó', 'com-e', 'com-ió', 'viv-e', 'viv-ía'],
      ['nosotros', 'habl-amos', 'habl-amos', 'com-emos', 'com-imos', 'viv-imos', 'viv-íamos'],
      ['vosotros', 'habl-áis', 'habl-asteis', 'com-éis', 'com-isteis', 'viv-ís', 'viv-íais'],
      ['ellos/ellas', 'habl-an', 'habl-aron', 'com-en', 'com-ieron', 'viv-en', 'viv-ían'],
    ]

    regulares.forEach((r, idx) => {
      const bg = idx % 2 === 0 ? C_WHITE : C_CREMA
      p2.rect(36, y - 15, 523.28, 15, bg, [0.85, 0.85, 0.85], 0.5)
      p2.text(r[0], 42, y - 11, 'F2', 7.5, C_CHARBON)
      p2.text(r[1], 100, y - 11, 'F1', 7.5, C_ROJO)
      p2.text(r[2], 175, y - 11, 'F1', 7.5, C_CHARBON)
      p2.text(r[3], 250, y - 11, 'F1', 7.5, C_ROJO)
      p2.text(r[4], 325, y - 11, 'F1', 7.5, C_CHARBON)
      p2.text(r[5], 400, y - 11, 'F1', 7.5, C_ROJO)
      p2.text(r[6], 475, y - 11, 'F1', 7.5, C_CHARBON)
      y -= 15
    })
    y -= 10

    // 7. VERBOS CON ALTERNANCIA VOCÁLICA (DIPTONGACIÓN Y DEBILITAMIENTO)
    p2.rect(36, y - 5, 523.28, 18, C_ROJO)
    p2.text('7. ALTERNANCIAS VOCÁLICAS (DIPTONGACIÓN) EN PRESENTE DE INDICATIVO', 42, y, 'F2', 10, C_WHITE)
    y -= 18

    p2.rect(36, y - 20, 523.28, 20, [0.99, 0.95, 0.9], C_TERRACOTTA, 0.8)
    p2.text('¡REGLA INFALIBLE!: «Nosotros» y «Vosotros» NUNCA diptongan (ej. pensamos, dormimos) porque el acento recae en la terminación desinencial.', 42, y - 13, 'F2', 7.8, C_ROJO)
    y -= 26

    // Table Header
    p2.rect(36, y - 16, 523.28, 16, C_CHARBON)
    p2.text('Tipo de cambio', 42, y - 12, 'F2', 8, C_WHITE)
    p2.text('Verbos modelo', 160, y - 12, 'F2', 8, C_WHITE)
    p2.text('Ejemplo conjugado completo (Presente)', 320, y - 12, 'F2', 8, C_WHITE)
    y -= 16

    const diptongos = [
      ['e -> ie', 'pensar, querer, cerrar, entender, empezar', 'pienso, piensas, piensa, pensamos, pensáis, piensan'],
      ['o -> ue', 'dormir, volver, poder, contar, soñar', 'duermo, duermes, duerme, dormimos, dormís, duermen'],
      ['u -> ue (único)', 'jugar (juego con u)', 'juego, juegas, juega, jugamos, jugáis, juegan'],
      ['e -> i (debilitamiento)', 'pedir, servir, repetir, seguir, vestir', 'pido, pides, pide, pedimos, pedís, piden'],
    ]

    diptongos.forEach((d, idx) => {
      const bg = idx % 2 === 0 ? C_WHITE : C_CREMA
      p2.rect(36, y - 16, 523.28, 16, bg, [0.85, 0.85, 0.85], 0.5)
      p2.text(d[0], 42, y - 11, 'F2', 8, C_ROJO)
      p2.text(d[1], 160, y - 11, 'F1', 7.5, C_CHARBON)
      p2.text(d[2], 320, y - 11, 'F3', 7.2, [0.2, 0.2, 0.2])
      y -= 16
    })
    y -= 10

    // 8. 1ª PERSONA EN -GO Y -ZCO
    p2.rect(36, y - 5, 523.28, 18, C_ROJO)
    p2.text('8. VERBOS CON PRIMERA PERSONA IRREGULAR EN PRESENTE (-GO, -ZCO)', 42, y, 'F2', 10, C_WHITE)
    y -= 18

    p2.rect(36, y - 36, 523.28, 36, C_WHITE, [0.85, 0.85, 0.85], 0.5)
    p2.text('• Irregulares en -GO: hacer -> hago | poner -> pongo | salir -> salgo | valer -> valgo | caer -> caigo | traer -> traigo.', 42, y - 11, 'F2', 7.8, C_CHARBON)
    p2.text('• Diptongo + -GO: tener -> tengo (tú tienes) | venir -> vengo (tú vienes) | decir -> digo (tú dices).', 42, y - 22, 'F2', 7.8, C_ROJO)
    p2.text('• Irregulares en -ZCO: conocer -> conozco | traducir -> traduzco | conducir -> conduzco | parecer -> parezco | saber -> sé | dar -> doy | ver -> veo.', 42, y - 32, 'F1', 7.5, C_CHARBON)
    y -= 44

    // 9. PRETÉRITOS FUERTES Y PARTICIPIOS IRREGULARES
    p2.rect(36, y - 5, 523.28, 18, C_ROJO)
    p2.text('9. PRETÉRITOS FUERTES (INDEFINIDO) Y PARTICIPIOS IRREGULARES', 42, y, 'F2', 10, C_WHITE)
    y -= 18

    p2.rect(36, y - 50, 523.28, 50, C_CREMA, [0.85, 0.85, 0.85], 0.5)
    p2.text('• Pretéritos fuertes: Tienen raíz especial con acento en la raíz y desinencias atónicas (-e, -iste, -o, -imos, -isteis, -ieron). No llevan tilde.', 42, y - 12, 'F2', 7.8, C_CHARBON)
    p2.text('  - Raíz en -uv-: tener -> tuve, estuv- (estuve), anduv- (anduve) | Raíz en -u-: poner -> puse, pud- (pude), sup- (supe), hub- (hube).', 42, y - 24, 'F1', 7.5, C_CHARBON)
    p2.text('  - Raíz en -i-: hacer -> hice (hizo con z), quis- (quise), vin- (vine) | Raíz en -j- (con -eron sin i): decir -> dije, dijeron; traer -> traje, trajeron.', 42, y - 36, 'F1', 7.5, C_ROJO)
    p2.text('• Participios irregulares: abrir -> abierto | escribir -> escrito | hacer -> hecho | decir -> dicho | poner -> puesto | ver -> visto | volver -> vuelto.', 42, y - 47, 'F2', 7.5, C_OLIVA)

    pdf.addPage(p2.getContent())
  }

  // ==========================================
  // PÁGINA 3 : SER/ESTAR/HABER, PERÍFRASIS, PASIVA Y TIEMPOS DEL PASADO
  // ==========================================
  {
    const p3 = new PageStream()
    drawHeader(p3, 3, 3)

    let y = 732

    // 10. LA GRAN DISTINCIÓN: SER VS ESTAR VS HABER
    p3.rect(36, y - 5, 523.28, 18, C_ROJO)
    p3.text('10. LA GRAN DISTINCIÓN: SER, ESTAR Y HABER (REGLAS ACADÉMICAS)', 42, y, 'F2', 10, C_WHITE)
    y -= 18

    // Table Header
    p3.rect(36, y - 16, 523.28, 16, C_CHARBON)
    p3.text('Verbo', 42, y - 12, 'F2', 8, C_WHITE)
    p3.text('Criterio semántico y usos exclusivos', 110, y - 12, 'F2', 8, C_WHITE)
    p3.text('Ejemplos modelo', 360, y - 12, 'F2', 8, C_WHITE)
    y -= 16

    const serEstar = [
      ['SER', 'Identidad, profesión, origen, nacionalidad, materia, hora, fecha, cualidad inherente y LOCALIZACIÓN DE EVENTOS (el concierto es aquí).', 'Soy María. Es médico. Es de madera. La fiesta es en mi casa.'],
      ['ESTAR', 'Estados físicos y anímicos transitorios, localización de cosas/personas, acciones en desarrollo con gerundio (estar comiendo).', 'Estoy cansado. Las llaves están aquí. Estamos estudiando.'],
      ['HABER', 'Existencia impersonal (forma HAY en presente). Se usa con artículos indeterminados (un, una) o sin artículo.', 'Hay una farmacia cerca. Había muchas personas.'],
    ]

    serEstar.forEach((s, idx) => {
      const bg = idx % 2 === 0 ? C_WHITE : C_CREMA
      p3.rect(36, y - 18, 523.28, 18, bg, [0.85, 0.85, 0.85], 0.5)
      p3.text(s[0], 42, y - 12, 'F2', 8, C_ROJO)
      p3.text(s[1], 110, y - 12, 'F1', 7.3, C_CHARBON)
      p3.text(s[2], 360, y - 12, 'F3', 7.3, [0.2, 0.2, 0.2])
      y -= 18
    })

    // Adjetivos con cambio de sentido
    p3.rect(36, y - 16, 523.28, 16, [0.99, 0.95, 0.9], C_AMARILLO, 0.8)
    p3.text('Cambio de significado: ser listo (=inteligente) vs estar listo (=preparado) | ser rico (=adinerado) vs estar rico (=delicioso) | ser bueno vs estar bueno.', 42, y - 11, 'F2', 7.5, C_CHARBON)
    y -= 24

    // 11. PERÍFRASIS VERBALES Y CONSTRUCCIONES CON SE
    p3.rect(36, y - 5, 523.28, 18, C_ROJO)
    p3.text('11. PERÍFRASIS VERBALES INDISPENSABLES Y CONSTRUCCIONES CON «SE»', 42, y, 'F2', 10, C_WHITE)
    y -= 18

    p3.rect(36, y - 40, 523.28, 40, C_WHITE, [0.85, 0.85, 0.85], 0.5)
    p3.text('• Perífrasis: IR A + inf. (futuro: «Voy a estudiar») | TENER QUE + inf. (obligación personal: «Tengo que salir») | HAY QUE + inf. (obligación impersonal)', 42, y - 11, 'F1', 7.8, C_CHARBON)
    p3.text('  ACABAR DE + inf. (recién terminado: «Acabo de comer») | VOLVER A + inf. (reiteración: «Vuelvo a leer») | ESTAR + gerundio (desarrollo: «Estoy leyendo»).', 42, y - 22, 'F1', 7.8, C_ROJO)
    p3.text('• Voz pasiva y SE: Pasiva refleja con SE concuerda con el objeto: «Se vende piso» (sing.) / «Se venden pisos» (plur.). Impersonal: «Se vive bien aquí».', 42, y - 33, 'F2', 7.8, C_OLIVA)
    y -= 48

    // 12. GUÍA DE LOS TIEMPOS DEL PASADO
    p3.rect(36, y - 5, 523.28, 18, C_ROJO)
    p3.text('12. CONTRASTE MAESTRO DE LOS CUATRO TIEMPOS DEL PASADO CON MARCADORES', 42, y, 'F2', 10, C_WHITE)
    y -= 18

    // Table Header
    p3.rect(36, y - 16, 523.28, 16, C_CHARBON)
    p3.text('Tiempo del Pasado', 42, y - 12, 'F2', 7.8, C_WHITE)
    p3.text('Valor aspectual', 160, y - 12, 'F2', 7.8, C_WHITE)
    p3.text('Marcadores temporales típicos obligatorios', 340, y - 12, 'F2', 7.8, C_WHITE)
    y -= 16

    const pasados = [
      ['Pret. Indefinido (comí)', 'Acción puntual y cerrada en un tiempo pasado concluido.', 'ayer, anoche, el año pasado, en 1998, hace tres días'],
      ['Pret. Imperfecto (comía)', 'Descripción del contexto, hábitos pasados o acciones en curso.', 'siempre, todos los días, mientras, antes, de niño'],
      ['Pret. Perfecto (he comido)', 'Acción concluida en un período aún abierto que incluye el hoy.', 'hoy, esta semana, este año, nunca, ya, últimamente'],
      ['Pluscuamperfecto (había comido)', 'El pasado del pasado: acción anterior a otra acción pasada.', 'cuando llegué el tren ya había salido, todavía no'],
    ]

    pasados.forEach((p, idx) => {
      const bg = idx % 2 === 0 ? C_WHITE : C_CREMA
      p3.rect(36, y - 16, 523.28, 16, bg, [0.85, 0.85, 0.85], 0.5)
      p3.text(p[0], 42, y - 11, 'F2', 7.5, C_ROJO)
      p3.text(p[1], 160, y - 11, 'F1', 7.3, C_CHARBON)
      p3.text(p[2], 340, y - 11, 'F3', 7.2, [0.2, 0.2, 0.2])
      y -= 16
    })
    y -= 10

    // 13. ERRORES FRECUENTES
    p3.rect(36, y - 5, 523.28, 18, C_ROJO)
    p3.text('13. ERRORES FRECUENTES Y TRAMPAS A EVITAR', 42, y, 'F2', 10, C_WHITE)
    y -= 18

    // Table Header
    p3.rect(36, y - 16, 523.28, 16, C_CHARBON)
    p3.text('Error frecuente (Incorrecto)', 42, y - 12, 'F2', 8, C_WHITE)
    p3.text('Forma correcta', 180, y - 12, 'F2', 8, C_WHITE)
    p3.text('Explicación y norma académica RAE', 310, y - 12, 'F2', 8, C_WHITE)
    y -= 16

    const errores = [
      ['*Yo soy cansado', 'Yo estoy cansado', 'Estado físico temporal transitorio: exige ESTAR.'],
      ['*Ellas han llegadas tarde', 'Ellas han llegado tarde', 'Participio tras haber es 100% invariable.'],
      ['*Yo sabo la lección', 'Yo sé la lección', '1ª persona de saber irregular con tilde: sé.'],
      ['*El concierto está en Madrid', 'El concierto es en Madrid', 'Eventos y celebraciones se localizan con SER.'],
      ['*Habían muchas personas', 'Había muchas personas', 'Haber impersonal siempre en singular.'],
    ]

    errores.forEach((e, idx) => {
      const bg = idx % 2 === 0 ? C_WHITE : C_CREMA
      p3.rect(36, y - 15, 523.28, 15, bg, [0.85, 0.85, 0.85], 0.5)
      p3.text(e[0], 42, y - 11, 'F2', 7.5, [0.8, 0.1, 0.1])
      p3.text(e[1], 180, y - 11, 'F2', 7.5, C_OLIVA)
      p3.text(e[2], 310, y - 11, 'F1', 7.2, [0.25, 0.25, 0.25])
      y -= 15
    })

    pdf.addPage(p3.getContent())
  }

  const buf = pdf.build()
  const outDir = path.resolve(__dirname, '../public/documentos/resumenes')
  if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true })
  }
  const outFile = path.join(outDir, 'Resumen_El_Verbo.pdf')
  fs.writeFileSync(outFile, buf)
  console.log(`PDF Verbo generado con éxito en: ${outFile} (${buf.length} bytes)`)
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  generateResumenPdf()
  generateResumenVerboPdf()
}
