import Container from './Container.jsx'
import './Footer.css'

const CURRENT_YEAR = 2026

const links = [
  { label: 'Início', href: '#inicio' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Projetos', href: '#projetos' },
  { label: 'Contato', href: '#contato' },
]

function Footer() {
  return (
    <footer className="site-footer">
      <Container className="site-footer__inner">
        <p>Gustavo Jacob</p>
        <nav aria-label="Navegação do rodapé">
          {links.map((link) => (
            <a key={link.href} href={link.href}>{link.label}</a>
          ))}
        </nav>
        <div className="site-footer__meta">
          <a
            href="https://github.com/gsvjacob"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <span>© {CURRENT_YEAR}</span>
        </div>
      </Container>
    </footer>
  )
}

export default Footer
