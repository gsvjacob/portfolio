import Container from '../../components/common/Container.jsx'
import Button from '../../components/common/Button.jsx'
import './Contact.css'

function Contact() {
  return (
    <section id="contato" className="section section--surface" aria-labelledby="contact-title">
      <Container>
        <div className="contact-panel" data-reveal>
          <div className="section-heading">
            <span className="section-heading__eyebrow">Contato</span>
            <h2 id="contact-title">Vamos conversar sobre tecnologia.</h2>
            <p>Disponível para contatos profissionais, oportunidades e projetos colaborativos.</p>
          </div>

          <div className="contact-actions">
            <Button href="mailto:gustavojacobbgp@gmail.com">
              Enviar e-mail
            </Button>
            <Button
              href="https://github.com/gsvjacob"
              variant="secondary"
              target="_blank"
              rel="noopener noreferrer"
            >
              Visitar GitHub
            </Button>
          </div>

          <address className="contact-details">
            <a href="mailto:gustavojacobbgp@gmail.com">
              gustavojacobbgp@gmail.com
            </a>
            <span>Botucatu - SP</span>
          </address>
        </div>
      </Container>
    </section>
  )
}

export default Contact
