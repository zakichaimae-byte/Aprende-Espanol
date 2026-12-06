import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Inicio from './pages/Inicio.jsx'
import Curso from './pages/Curso.jsx'
import GramaticaLeccion from './pages/GramaticaLeccion.jsx'
import Leccion from './pages/Leccion.jsx'
import Flashcards from './pages/Flashcards.jsx'
import Ejercicios from './pages/Ejercicios.jsx'
import Juegos from './pages/Juegos.jsx'
import Resumen from './pages/Resumen.jsx'
import Glosario from './pages/Glosario.jsx'
import Progreso from './pages/Progreso.jsx'
import SobreNosotros from './pages/SobreNosotros.jsx'
import Vocabulario from './pages/Vocabulario.jsx'
import Leer from './pages/Leer.jsx'
import Escuchar from './pages/Escuchar.jsx'
import Hablar from './pages/Hablar.jsx'
import Escribir from './pages/Escribir.jsx'
import Cultura from './pages/Cultura.jsx'
import Blog from './pages/Blog.jsx'
import NoEncontrada from './pages/NoEncontrada.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Inicio />} />
        <Route path="gramatica" element={<Curso />} />
        <Route path="gramatica/categoria/:catId" element={<Curso />} />
        <Route path="gramatica/leccion/:id" element={<GramaticaLeccion />} />
        <Route path="curso" element={<Curso />} />
        <Route path="curso/:id" element={<Leccion />} />
        <Route path="flashcards" element={<Flashcards />} />
        <Route path="ejercicios" element={<Ejercicios />} />
        <Route path="juegos" element={<Juegos />} />
        <Route path="resumen" element={<Resumen />} />
        <Route path="glosario" element={<Glosario />} />
        <Route path="sobre-nosotros" element={<SobreNosotros />} />
        <Route path="progreso" element={<Progreso />} />
        <Route path="vocabulario" element={<Vocabulario />} />
        <Route path="leer" element={<Leer />} />
        <Route path="escuchar" element={<Escuchar />} />
        <Route path="hablar" element={<Hablar />} />
        <Route path="escribir" element={<Escribir />} />
        <Route path="cultura" element={<Cultura />} />
        <Route path="cultura/:id" element={<Cultura />} />
        <Route path="blog" element={<Blog />} />
        <Route path="*" element={<NoEncontrada />} />
      </Route>
    </Routes>
  )
}
