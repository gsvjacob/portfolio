import Container from '../../components/common/Container.jsx'
import { skills } from '../../data/skills.js'
import './Skills.css'

function Skills() {
  return (
    <section id="habilidades" className="section section--surface" aria-labelledby="skills-title">
      <Container>
        <div className="section-heading">
          <span className="section-heading__eyebrow">Habilidades</span>
          <h2 id="skills-title">Tecnologias presentes na minha trajetória.</h2>
          <p>As tecnologias são apresentadas por área, sem porcentagens ou níveis arbitrários.</p>
        </div>

        <div className="skills-grid">
          {skills.map((group, groupIndex) => (
            <article className="skills-card" key={group.category} data-reveal>
              <span className="skills-card__number">{String(groupIndex + 1).padStart(2, '0')}</span>
              <h3>{group.category}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>
                    <span aria-hidden="true">&lt;/&gt;</span>
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="soft-skills" aria-label="Habilidades interpessoais">
          <span>Aprendizado contínuo</span>
          <span>Organização</span>
          <span>Resolução de problemas</span>
          <span>Trabalho em equipe</span>
          <span>Comunicação</span>
          <span>Produtividade</span>
        </div>
      </Container>
    </section>
  )
}

export default Skills
