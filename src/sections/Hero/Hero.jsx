import Container from '../../components/common/Container.jsx'
import Button from '../../components/common/Button.jsx'
import './Hero.css'

function Hero() {
  return (
    <section id="inicio" className="hero section" aria-labelledby="hero-title">
      <Container className="hero__grid">
        <div className="hero__content" data-reveal>
          <p className="hero__eyebrow">
            <span aria-hidden="true" />
            Desenvolvimento de software
          </p>
          <h1 id="hero-title">
            Gustavo Jacob
            <span>Desenvolvimento web e aplicações modernas.</span>
          </h1>
          <p className="hero__intro">
            Estudante de Desenvolvimento de Sistemas pelo SENAI Botucatu,
            buscando evoluir por meio de projetos práticos e aprendizado contínuo.
          </p>
          <div className="hero__actions">
            <Button href="#projetos">Explorar projetos</Button>
            <Button
              href="https://github.com/gsvjacob"
              variant="secondary"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </Button>
          </div>
        </div>

        <div className="hero__visual" aria-hidden="true" data-reveal>
          <div className="hero__panel">
            <div className="hero__panel-bar">
              <span />
              <span />
              <span />
            </div>
            <div className="hero__code">
              <p><b>01</b><span>const</span> developer = {'{'}</p>
              <p><b>02</b>&nbsp;&nbsp;name: <em>"Gustavo Jacob"</em>,</p>
              <p><b>03</b>&nbsp;&nbsp;focus: <em>"development"</em>,</p>
              <p><b>04</b>&nbsp;&nbsp;learning: <em>true</em></p>
              <p><b>05</b>{'}'};</p>
            </div>
          </div>
          <div className="hero__tag hero__tag--top">React</div>
          <div className="hero__tag hero__tag--bottom">JavaScript</div>
        </div>
      </Container>
      <div className="hero__ticker" aria-hidden="true">
        <div className="hero__ticker-track">
          HTML / CSS / JAVASCRIPT / REACT / JAVA / PYTHON / MYSQL / GITHUB / &nbsp;
          HTML / CSS / JAVASCRIPT / REACT / JAVA / PYTHON / MYSQL / GITHUB / &nbsp;
        </div>
      </div>
    </section>
  )
}

export default Hero
