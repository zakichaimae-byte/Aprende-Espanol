// Normaliza un texto para buscar sin tener en cuenta tildes ni mayúsculas.
export const normalizar = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
