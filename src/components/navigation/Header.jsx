import { useEffect, useState } from 'react'
import Container from '../common/Container.jsx'
import './Header.css'

const navigation = [
  { label: 'Início', href: '#inicio', id: 'inicio' },
  { label: 'Sobre', href: '#sobre', id: 'sobre' },
  { label: 'Projetos', href: '#projetos', id: 'projetos' },
  { label: 'Habilidades', href: '#habilidades', id: 'habilidades' },
  { label: 'Formação', href: '#formacao', id: 'formacao' },
  { label: 'Contato', href: '#contato', id: 'contato' },
]

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('inicio')

  useEffect(() => {
    if (!menuOpen) return

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [menuOpen])

  const handleNavigation = (id) => {
    setActiveSection(id)
    setMenuOpen(false)
  }

  return (
    <header className="site-header">
      <Container className="site-header__inner">
        <a
          className="brand"
          href="#inicio"
          aria-label="Gustavo Jacob - início"
          onClick={() => handleNavigation('inicio')}
        >
          <span className="brand__mark" aria-hidden="true">GJ</span>
          <span className="brand__name">Gustavo Jacob</span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
        >
          <span aria-hidden="true" />
          <span aria-hidden="true" />
          <span aria-hidden="true" />
        </button>

        <nav
          id="primary-navigation"
          className={`primary-navigation${menuOpen ? ' primary-navigation--open' : ''}`}
          aria-label="Navegação principal"
        >
          {navigation.map((item) => (
            <a
              key={item.id}
              className={activeSection === item.id ? 'primary-navigation__link primary-navigation__link--active' : 'primary-navigation__link'}
              href={item.href}
              aria-current={activeSection === item.id ? 'page' : undefined}
              onClick={() => handleNavigation(item.id)}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </Container>
    </header>
  )
}

export default Header
