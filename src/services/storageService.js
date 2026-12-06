// Service centralisé d'accès sécurisé au stockage local (localStorage).
// Aucune donnée n'est envoyée vers un serveur externe.

export const STORAGE_KEYS = {
  PROGRESO: 'aprende-espanol:progreso',
  AUDIO_VELOCIDAD: 'aprende-espanol:audio-velocidad',
  FLASHCARDS_DOMINADAS: 'aprende-espanol:flashcards-dominadas',
}

export function leerStorage(clave, valorPorDefecto = null) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return valorPorDefecto
    const bruto = window.localStorage.getItem(clave)
    return bruto !== null ? JSON.parse(bruto) : valorPorDefecto
  } catch {
    return valorPorDefecto
  }
}

export function escribirStorage(clave, valor) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return false
    window.localStorage.setItem(clave, JSON.stringify(valor))
    return true
  } catch {
    return false
  }
}

export function fechaHoyISO() {
  const ahora = new Date()
  const y = ahora.getFullYear()
  const m = String(ahora.getMonth() + 1).padStart(2, '0')
  const d = String(ahora.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}
