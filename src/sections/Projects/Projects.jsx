import Container from '../../components/common/Container.jsx'
import Button from '../../components/common/Button.jsx'
import { projects } from '../../data/projects.js'
import './Projects.css'

function Projects() {
  return (
    <section id="projetos" className="section" aria-labelledby="projects-title">
      <Container>
        <div className="section-heading">
          <span className="section-heading__eyebrow">Projetos</span>
          <h2 id="projects-title">Uma seleção da minha trajetória prática.</h2>
          <p>Projetos acadêmicos, estudos e aplicações desenvolvidas publicamente no GitHub.</p>
        </div>

        <div className="project-grid">
          {projects.map((project, index) => (
            <article className="project-card" key={project.id}>
              <div className="project-card__preview" aria-label={`Prévia visual de ${project.name}`}>
                <div className="project-card__preview-top">
                  <span>{project.status}</span>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                </div>
                <div className="project-card__preview-mark" aria-hidden="true">
                  {project.name.slice(0, 2).toUpperCase()}
                </div>
              </div>

              <div className="project-card__body">
                <span className="project-card__category">{project.category}</span>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <ul className="project-card__tags" aria-label="Tecnologias">
                  {project.technologies.map((technology) => (
                    <li key={technology}>{technology}</li>
                  ))}
                </ul>
                <div className="project-card__actions">
                  <Button
                    href={project.repositoryUrl}
                    variant="secondary"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Repositório
                  </Button>
                  {project.demoUrl && (
                    <Button
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Ver projeto
                    </Button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default Projects
