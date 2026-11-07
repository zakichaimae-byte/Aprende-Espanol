import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'

export default function Layout() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <>
      <a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-amarillo focus:text-charbon focus:px-4 focus:py-2 focus:font-bold focus:shadow-md">
        Saltar al contenido
      </a>
      <Navbar />
      <main id="contenido"><Outlet /></main>
      <Footer />
    </>
  )
}
