import { Star } from 'lucide-react'

export default function Estrellas({ n, size = 20 }) {
  return (
    <span className="inline-flex gap-1" role="img" aria-label={`${n} de 3 estrellas`}>
      {[1, 2, 3].map((k) => (
        <Star
          key={k}
          size={size}
          className={`transition-colors ${k <= n ? 'text-amarillo fill-amarillo drop-shadow-sm' : 'text-charbon/20'}`}
        />
      ))}
    </span>
  )
}
