import Container from '../../components/common/Container.jsx'
import './About.css'

function About() {
  return (
    <section id="sobre" className="section section--surface" aria-labelledby="about-title">
      <Container>
        <div className="section-heading">
          <span className="section-heading__eyebrow">Sobre mim</span>
          <h2 id="about-title">Aprendizado aplicado em projetos reais.</h2>
        </div>

        <div className="about__grid" data-reveal>
          <div className="about__summary">
            <p>
              Técnico em Desenvolvimento de Sistemas pelo SENAI Botucatu, com foco em desenvolvimento web e construção de aplicações. Tenho interesse em desenvolver soluções funcionais, aplicando conhecimentos técnicos na prática.
            </p>
            <p>
              Minha experiência prática foi desenvolvida por meio de projetos acadêmicos e pessoais, envolvendo desenvolvimento front-end, integração com APIs, lógica de programação e modelagem de bancos de dados. Entre as tecnologias utilizadas estão HTML, CSS, JavaScript, React, Java, Python e MySQL.
            </p>
          </div>

          <div className="about__cards">
            <article className="about-card">
              <span className="about-card__number">01</span>
              <h3>Formação técnica</h3>
              <p>Desenvolvimento de Sistemas pelo SENAI, com prática em projetos de software.</p>
            </article>
            <article className="about-card">
              <span className="about-card__number">02</span>
              <h3>Primeira oportunidade</h3>
              <p>Busco iniciar minha carreira na área de tecnologia e contribuir com equipes de desenvolvimento.</p>
            </article>
            <article className="about-card">
              <span className="about-card__number">03</span>
              <h3>Evolução contínua</h3>
              <p>Valorizo organização, resolução de problemas, comunicação e aprendizado constante.</p>
            </article>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default About
