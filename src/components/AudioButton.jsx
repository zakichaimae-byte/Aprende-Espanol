import { Volume2, VolumeX, SlidersHorizontal, Square } from 'lucide-react'
import { useState } from 'react'

export default function AudioButton({
  texto,
  pronunciar,
  detener,
  estaReproduciendo,
  velocidad,
  cambiarVelocidad,
  VELOCIDADES,
  mostrarSelector = false,
  variant = 'icon', // 'icon' | 'pill' | 'chip'
  className = '',
  label = null,
  soportaAudio = true,
}) {
  const activo = estaReproduciendo?.(texto)
  const [menuAbierto, setMenuAbierto] = useState(false)

  const handleClick = (e) => {
    e.stopPropagation()
    if (!soportaAudio) return
    if (activo) {
      if (detener) {
        detener()
      } else if (pronunciar) {
        pronunciar(texto)
      }
    } else {
      pronunciar?.(texto)
    }
  }

  if (!soportaAudio) {
    return (
      <span
        title="Audio no compatible en este navegador"
        className={`inline-flex items-center opacity-40 cursor-not-allowed ${className}`}
      >
        <VolumeX size={15} />
      </span>
    )
  }

  return (
    <div className={`relative inline-flex items-center gap-1.5 ${className}`}>
      <button
        type="button"
        onClick={handleClick}
        aria-label={
          activo
            ? `Detener audio de ${texto}`
            : label || `Escuchar pronunciación de ${texto}`
        }
        title={
          activo
            ? `Detener audio («${texto}»)`
            : `Escuchar «${texto}» en español (${velocidad ?? 0.9}×)`
        }
        className={`group relative inline-flex items-center justify-center transition-all duration-200 active:scale-95 ${
          variant === 'pill'
            ? `gap-2 rounded-full px-3.5 py-1.5 text-xs font-bold shadow-sm ${
                activo
                  ? 'bg-rojo text-white ring-2 ring-rojo ring-offset-2'
                  : 'bg-crema text-charbon hover:bg-amarillo hover:text-charbon ring-1 ring-charbon/10'
              }`
            : variant === 'chip'
            ? `gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold ${
                activo
                  ? 'bg-rojo text-white'
                  : 'bg-crema/70 text-charbon/75 hover:bg-crema hover:text-rojo'
              }`
            : `h-8 w-8 rounded-full ${
                activo
                  ? 'bg-rojo text-white shadow-calida scale-105'
                  : 'bg-crema text-charbon/70 hover:bg-amarillo hover:text-charbon'
              }`
        }`}
      >
        {activo ? (
          <span className="flex items-center gap-0.5" aria-hidden="true">
            {/* Onde sonore animée */}
            <span
              className="h-3 w-0.5 animate-pulse rounded-full bg-current"
              style={{ animationDelay: '0ms' }}
            />
            <span
              className="h-4.5 w-0.5 animate-pulse rounded-full bg-current"
              style={{ animationDelay: '150ms' }}
            />
            <span
              className="h-2.5 w-0.5 animate-pulse rounded-full bg-current"
              style={{ animationDelay: '300ms' }}
            />
          </span>
        ) : (
          <Volume2 size={variant === 'pill' ? 14 : 15} aria-hidden="true" />
        )}

        {variant === 'pill' && (
          <span>{activo ? 'Detener' : label || 'Escuchar'}</span>
        )}
      </button>

      {/* Sélecteur de vitesse de lecture */}
      {mostrarSelector && VELOCIDADES && cambiarVelocidad && (
        <div className="relative">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              setMenuAbierto((v) => !v)
            }}
            title="Ajustar velocidad de voz"
            aria-label="Ajustar velocidad de voz"
            className="grid h-6 w-6 place-items-center rounded-full text-charbon/50 hover:bg-crema hover:text-charbon"
          >
            <SlidersHorizontal size={12} />
          </button>

          {menuAbierto && (
            <div
              className="absolute right-0 top-full z-30 mt-1 min-w-[140px] rounded-xl border border-charbon/10 bg-white p-1.5 shadow-elevada backdrop-blur-md"
              role="menu"
            >
              <p className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-charbon/50">
                Velocidad :
              </p>
              {VELOCIDADES.map((v) => (
                <button
                  key={v.valor}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    cambiarVelocidad(v.valor)
                    setMenuAbierto(false)
                  }}
                  className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
                    velocidad === v.valor
                      ? 'bg-rojo text-white font-bold'
                      : 'text-charbon/80 hover:bg-crema'
                  }`}
                >
                  <span>{v.label}</span>
                  {velocidad === v.valor && <span>✓</span>}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
