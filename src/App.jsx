import Header from './components/navigation/Header.jsx'
import Container from './components/common/Container.jsx'

function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="main-content" className="app-shell">
        <Container>
          <div className="stage-placeholder" aria-label="Estrutura inicial do portfólio">
            <span className="stage-placeholder__eyebrow">Portfólio pessoal</span>
            <h1>Gustavo Jacob</h1>
            <p>Base visual e estrutural preparada para as próximas etapas.</p>
          </div>
        </Container>
      </main>
    </>
  )
}

export default App
