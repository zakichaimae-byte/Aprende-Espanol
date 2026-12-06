import React from 'react'
import { IMAGENES_CLASES, getImagenClase, IMAGEN_GLOBAL, IMAGEN_RESUMEN } from '../../assets/images/index.js'

export function GrammarIllustration({
  claseId,
  className = 'w-full h-full object-contain',
  alt = null,
}) {
  const item = getImagenClase(claseId)
  return (
    <img
      src={item.src}
      alt={alt || item.alt}
      className={className}
      loading="lazy"
    />
  )
}

export function SustantivoIllustration({ className = 'w-full h-full object-contain', alt }) {
  return <GrammarIllustration claseId="sustantivo" className={className} alt={alt} />
}

export function AdjetivoIllustration({ className = 'w-full h-full object-contain', alt }) {
  return <GrammarIllustration claseId="adjetivo" className={className} alt={alt} />
}

export function VerboIllustration({ className = 'w-full h-full object-contain', alt }) {
  return <GrammarIllustration claseId="verbo" className={className} alt={alt} />
}

export function AdverbioIllustration({ className = 'w-full h-full object-contain', alt }) {
  return <GrammarIllustration claseId="adverbio" className={className} alt={alt} />
}

export function PronombreIllustration({ className = 'w-full h-full object-contain', alt }) {
  return <GrammarIllustration claseId="pronombre" className={className} alt={alt} />
}

export function DeterminanteIllustration({ className = 'w-full h-full object-contain', alt }) {
  return <GrammarIllustration claseId="determinante" className={className} alt={alt} />
}

export function PreposicionIllustration({ className = 'w-full h-full object-contain', alt }) {
  return <GrammarIllustration claseId="preposicion" className={className} alt={alt} />
}

export function ConjuncionIllustration({ className = 'w-full h-full object-contain', alt }) {
  return <GrammarIllustration claseId="conjuncion" className={className} alt={alt} />
}

export function InterjeccionIllustration({ className = 'w-full h-full object-contain', alt }) {
  return <GrammarIllustration claseId="interjeccion" className={className} alt={alt} />
}

export const ILUSTRACIONES_CLASES = {
  sustantivo: SustantivoIllustration,
  adjetivo: AdjetivoIllustration,
  verbo: VerboIllustration,
  adverbio: AdverbioIllustration,
  pronombre: PronombreIllustration,
  determinante: DeterminanteIllustration,
  preposicion: PreposicionIllustration,
  conjuncion: ConjuncionIllustration,
  interjeccion: InterjeccionIllustration,
}

export function getIlustracion(claseId) {
  return ILUSTRACIONES_CLASES[claseId] || SustantivoIllustration
}

export { IMAGENES_CLASES, getImagenClase, IMAGEN_GLOBAL, IMAGEN_RESUMEN }
