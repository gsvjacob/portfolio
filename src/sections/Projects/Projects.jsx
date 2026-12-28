import { useState } from 'react'
import Container from '../../components/common/Container.jsx'
import Button from '../../components/common/Button.jsx'
import ProjectModal from '../../components/projects/ProjectModal.jsx'
import { projects } from '../../data/projects.js'
import './Projects.css'

function Projects() {
  const [category, setCategory] = useState('Todos')
  const [technology, setTechnology] = useState('Todos')
  const [selectedProject, setSelectedProject] = useState(null)
  const [expanded, setExpanded] = useState(false)

  const categories = ['Todos', ...new Set(projects.map((project) => project.category))]
  const technologies = [
    'Todos',
    ...new Set(projects.flatMap((project) => project.technologies)),
  ]

  const filteredProjects = projects
    .filter((project) =>
      (category === 'Todos' || project.category === category)
      && (technology === 'Todos' || project.technologies.includes(technology)),
    )
    .sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)))

  const visibleProjects =
    !expanded && filteredProjects.length > 6
      ? filteredProjects.slice(0, 6)
      : filteredProjects

  return (
    <section id="projetos" className="section" aria-labelledby="projects-title">
      <Container>
        <div className="section-heading">
          <span className="section-heading__eyebrow">Projetos</span>
          <h2 id="projects-title">Uma seleção da minha trajetória prática.</h2>
          <p>Projetos acadêmicos, estudos e aplicações desenvolvidas publicamente no GitHub.</p>
        </div>

        <div className="project-filters" aria-label="Filtros de projetos">
          <label>
            Categoria
            <select
              value={category}
              onChange={(event) => {
                setCategory(event.target.value)
                setExpanded(false)
              }}
            >
              {categories.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </label>
          <label>
            Tecnologia
            <select
              value={technology}
              onChange={(event) => {
                setTechnology(event.target.value)
                setExpanded(false)
              }}
            >
              {technologies.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </label>
        </div>

        {filteredProjects.length === 0 && (
          <p className="project-empty" role="status">
            Nenhum projeto corresponde aos filtros selecionados.
          </p>
        )}
        <p className="visually-hidden" role="status" aria-live="polite">
          {filteredProjects.length} projeto{filteredProjects.length === 1 ? '' : 's'} encontrado{filteredProjects.length === 1 ? '' : 's'}.
        </p>

        <div className="project-grid">
          {visibleProjects.map((project, index) => {
            const locked = !expanded && filteredProjects.length > 6 && index >= 4 && index < 6

            return (
            <article
              className={`project-card${locked ? ' project-card--locked' : ''}`}
              key={project.id}
              data-reveal
              aria-hidden={locked ? 'true' : undefined}
            >
              <button
                className="project-card__preview"
                type="button"
                aria-label={`Abrir detalhes de ${project.name}`}
                onClick={() => setSelectedProject(project)}
                disabled={locked}
              >
                <div className="project-card__preview-top">
                  <span className="project-card__status">{project.status}</span>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                </div>
                {project.featured && <span className="project-card__featured">Em destaque</span>}
                {project.image ? (
                  <img
                    className="project-card__image"
                    src={project.image}
                    alt={`Miniatura de ${project.name}`}
                    loading="lazy"
                  />
                ) : (
                  <div className="project-card__preview-mark" aria-hidden="true">
                    {project.name.slice(0, 2).toUpperCase()}
                  </div>
                )}
              </button>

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
                  <button
                    className="button button--primary"
                    type="button"
                    onClick={() => setSelectedProject(project)}
                  >
                    Ver detalhes
                  </button>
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
            )
          })}
        </div>
        {filteredProjects.length > 6 && (
          <div className="project-expand">
            <button
              className="button button--primary"
              type="button"
              aria-expanded={expanded}
              onClick={() => setExpanded((isExpanded) => !isExpanded)}
            >
              {expanded ? 'Ver menos' : 'Ver mais'}
            </button>
          </div>
        )}
      </Container>
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  )
}

export default Projects
