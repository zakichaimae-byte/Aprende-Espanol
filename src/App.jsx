import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Inicio from './pages/Inicio.jsx'
import Curso from './pages/Curso.jsx'
import Leccion from './pages/Leccion.jsx'
import Flashcards from './pages/Flashcards.jsx'
import Ejercicios from './pages/Ejercicios.jsx'
import Juegos from './pages/Juegos.jsx'
import Resumen from './pages/Resumen.jsx'
import Glosario from './pages/Glosario.jsx'
import Progreso from './pages/Progreso.jsx'
import SobreNosotros from './pages/SobreNosotros.jsx'
import NoEncontrada from './pages/NoEncontrada.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Inicio />} />
        <Route path="curso" element={<Curso />} />
        <Route path="curso/:id" element={<Leccion />} />
        <Route path="flashcards" element={<Flashcards />} />
        <Route path="ejercicios" element={<Ejercicios />} />
        <Route path="juegos" element={<Juegos />} />
        <Route path="resumen" element={<Resumen />} />
        <Route path="glosario" element={<Glosario />} />
        <Route path="sobre-nosotros" element={<SobreNosotros />} />
        <Route path="progreso" element={<Progreso />} />
        <Route path="*" element={<NoEncontrada />} />
      </Route>
    </Routes>
  )
}
