// Servicio de reconocimiento de voz nativo del navegador (Web Speech API).
// No realiza análisis fonético de audio: compara únicamente la transcripción devuelta por el navegador.
import { normalizar } from '../utils/texto.js'

export function obtenerSpeechRecognition() {
  if (typeof window === 'undefined') return null
  return window.SpeechRecognition || window.webkitSpeechRecognition || null
}

export function soportaReconocimientoVoz() {
  return Boolean(obtenerSpeechRecognition())
}

export function mensajeErrorVoz(codigoError) {
  switch (codigoError) {
    case 'not-allowed':
    case 'service-not-allowed':
      return 'Permiso de micrófono denegado. Autoriza el acceso en tu navegador para usar el reconocimiento de voz.'
    case 'no-speech':
      return 'No se detectó voz. Acércate al micrófono e inténtalo de nuevo.'
    case 'audio-capture':
      return 'No se encontró ningún micrófono disponible en este dispositivo.'
    case 'network':
      return 'Error de red durante el reconocimiento de voz del navegador.'
    default:
      return 'No se pudo completar el reconocimiento de voz. Puedes volver a intentarlo o usar la práctica guiada.'
  }
}

export function compararTranscripcion(fraseEsperada, transcripcion) {
  const limpiar = (txt) =>
    normalizar(String(txt || ''))
      .replace(/[¡!¿?.,;:«»"']/g, ' ')
      .split(/\s+/)
      .filter(Boolean)

  const palabrasEsperadas = limpiar(fraseEsperada)
  const palabrasDichas = limpiar(transcripcion)

  if (palabrasEsperadas.length === 0) {
    return { porcentaje: 0, coincidencias: 0, total: 0, faltantes: [] }
  }

  const setDichas = new Set(palabrasDichas)
  const coincidencias = palabrasEsperadas.filter((p) => setDichas.has(p)).length
  const faltantes = palabrasEsperadas.filter((p) => !setDichas.has(p))
  const porcentaje = Math.round((coincidencias / palabrasEsperadas.length) * 100)

  return {
    porcentaje,
    coincidencias,
    total: palabrasEsperadas.length,
    faltantes,
  }
}
