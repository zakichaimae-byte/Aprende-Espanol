import { useEffect, useState } from 'react'

// Sauvegarde locale (navigateur uniquement). Utilisé à partir de l'étape 6 (progression).
export function useLocalStorage(clave, valorInicial) {
  const [valor, setValor] = useState(() => {
    try {
      const guardado = window.localStorage.getItem(clave)
      return guardado !== null ? JSON.parse(guardado) : valorInicial
    } catch {
      return valorInicial
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(clave, JSON.stringify(valor))
    } catch {
      /* stockage indisponible : on ignore */
    }
  }, [clave, valor])

  return [valor, setValor]
}
