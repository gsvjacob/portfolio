import Container from '../../components/common/Container.jsx'
import { education } from '../../data/education.js'
import './Education.css'

function Education() {
  return (
    <section id="formacao" className="section" aria-labelledby="education-title">
      <Container>
        <div className="section-heading">
          <span className="section-heading__eyebrow">Formação</span>
          <h2 id="education-title">Aprendizado acadêmico e qualificações.</h2>
        </div>

        <div className="timeline">
          {education.map((item) => (
            <article className="timeline-item" key={item.id} data-reveal>
              <div className="timeline-item__marker" aria-hidden="true" />
              <div className="timeline-item__content">
                {item.period && <span className="timeline-item__period">{item.period}</span>}
                <h3>{item.name}</h3>
                {item.institution && <p className="timeline-item__institution">{item.institution}</p>}
                {item.description && <p>{item.description}</p>}
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default Education
