import { useEffect, useState } from 'react'
import { BrowserRouter, Link, NavLink, Outlet, Route, Routes, useLocation } from 'react-router'
import { FiMenu, FiX } from 'react-icons/fi'
import HomePage from './features/home/HomePage.jsx'
import AboutPage from './features/about/AboutPage.jsx'
import ExperiencePage from './features/experience/ExperiencePage.jsx'
import ProjectsPage from './features/projects/ProjectsPage.jsx'

import './App.css'

const navigation = [
  { to: '/', label: 'Início', end: true },
  { to: '/sobre', label: 'Sobre' },
  { to: '/experiencia', label: 'Experiência' },
  { to: '/projetos', label: 'Projetos' },
]

function PortfolioLayout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [location.pathname])

  return (
    <div className="portfolio-shell">
      <header className="site-header">
        <Link className="wordmark" to="/" aria-label="Luiz Felipe, página inicial">Luiz Felipe Loro Piva<span>.</span></Link>
        <button
          className="mobile-menu-toggle"
          type="button"
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>
        <nav className={menuOpen ? 'site-nav is-open' : 'site-nav'} aria-label="Navegação principal">
          {navigation.map(({ to, label, end }) => (
            <NavLink key={to} to={to} end={end} onClick={() => setMenuOpen(false)} className={({ isActive }) => isActive ? 'active' : ''}>
              {label}
            </NavLink>
          ))}
        </nav>
      </header>
      <main className="route-content"><Outlet /></main>
      <footer className="site-footer">
        <span>© 2026 Luiz Felipe</span>
      </footer>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<PortfolioLayout />}>
          <Route index element={<HomePage />} />
          <Route path="sobre" element={<AboutPage />} />
          <Route path="experiencia" element={<ExperiencePage />} />
          <Route path="projetos" element={<ProjectsPage />} />
          <Route path="*" element={<HomePage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
