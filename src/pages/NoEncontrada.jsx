import { Link } from 'react-router-dom'
import { ArrowLeft, Compass } from 'lucide-react'

export default function NoEncontrada() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
      <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-rojo/10 text-rojo">
        <Compass size={32} />
      </span>
      <h1 className="mt-6 font-display text-4xl font-extrabold text-charbon sm:text-5xl">
        Página no encontrada
      </h1>
      <p className="mt-3 text-base text-charbon/75 sm:text-lg">
        La dirección solicitada no existe o ha cambiado de lugar. Vuelve al inicio para continuar con tu aprendizaje.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex items-center gap-2 rounded-xl bg-rojo px-7 py-3.5 text-base font-bold text-white shadow-calida transition-all hover:bg-[#72111A] active:scale-95"
      >
        <ArrowLeft size={18} />
        <span>Ir al inicio</span>
      </Link>
    </div>
  )
}
