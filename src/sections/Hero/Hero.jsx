import Container from '../../components/common/Container.jsx'
import Button from '../../components/common/Button.jsx'
import { useEffect, useState } from 'react'
import './Hero.css'

const phrases = [
  'Desenvolvedor Web e Aplicações Modernas',
  'Desenvolvedor de Sistemas',
  'Criador de Aplicações',
  'Entusiasta de Tecnologia',
]

function Hero() {
  const [writtenText, setWrittenText] = useState(phrases[0])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    let timeout
    let phraseIndex = 0
    let characterIndex = phrases[0].length
    let deleting = false

    const typeNextCharacter = () => {
      const currentPhrase = phrases[phraseIndex]

      if (!deleting) {
        if (characterIndex < currentPhrase.length) {
          characterIndex += 1
          setWrittenText(currentPhrase.slice(0, characterIndex))
          timeout = window.setTimeout(typeNextCharacter, 65)
        } else {
          deleting = true
          timeout = window.setTimeout(typeNextCharacter, 1450)
        }
        return
      }

      if (characterIndex > 0) {
        characterIndex -= 1
        setWrittenText(currentPhrase.slice(0, characterIndex))
        timeout = window.setTimeout(typeNextCharacter, 32)
        return
      }

      deleting = false
      phraseIndex = (phraseIndex + 1) % phrases.length
      characterIndex = 0
      timeout = window.setTimeout(typeNextCharacter, 250)
    }

    timeout = window.setTimeout(typeNextCharacter, 160)
    return () => window.clearTimeout(timeout)
  }, [])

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
            <span className="hero__typewriter">
              {writtenText}<span className="hero__cursor" aria-hidden="true">_</span>
            </span>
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
          <div className="hero__ticker-group">
            <span>HTML / CSS / JAVASCRIPT / REACT / JAVA / PYTHON / MYSQL / GITHUB /</span>
            <span>HTML / CSS / JAVASCRIPT / REACT / JAVA / PYTHON / MYSQL / GITHUB /</span>
          </div>
          <div className="hero__ticker-group">
            <span>HTML / CSS / JAVASCRIPT / REACT / JAVA / PYTHON / MYSQL / GITHUB /</span>
            <span>HTML / CSS / JAVASCRIPT / REACT / JAVA / PYTHON / MYSQL / GITHUB /</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
