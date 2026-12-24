import { useEffect, useRef, useState } from 'react'
import './ProjectModal.css'

function ProjectModal({ project, onClose }) {
  const dialogRef = useRef(null)
  const openerRef = useRef(document.activeElement)
  const [showPreview, setShowPreview] = useState(false)

  useEffect(() => {
    const dialog = dialogRef.current
    if (dialog && !dialog.open) dialog.showModal()

    const opener = openerRef.current
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = previousOverflow
      if (opener instanceof HTMLElement) opener.focus()
    }
  }, [])

  const closeModal = () => {
    dialogRef.current?.close()
    onClose()
  }

  return (
    <dialog
      ref={dialogRef}
      className="project-modal"
      aria-labelledby="project-modal-title"
      onCancel={(event) => {
        event.preventDefault()
        closeModal()
      }}
      onClose={onClose}
    >
      <div className="project-modal__header">
        <div>
          <span className="project-modal__category">{project.category}</span>
          <h2 id="project-modal-title">{project.name}</h2>
        </div>
        <button
          className="project-modal__close"
          type="button"
          aria-label="Fechar detalhes do projeto"
          onClick={closeModal}
        >
          ×
        </button>
      </div>

      <div className="project-modal__content">
        {showPreview && project.previewEnabled && project.demoUrl ? (
          <div className="project-modal__preview">
            <div className="project-modal__preview-bar">
              <button type="button" onClick={() => setShowPreview(false)}>
                ← Retornar aos detalhes
              </button>
            </div>
            <iframe
              src={project.demoUrl}
              title={`Prévia de ${project.name}`}
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              sandbox="allow-scripts allow-same-origin"
            />
          </div>
        ) : (
          <>
            <section aria-labelledby="project-objective-title">
              <h3 id="project-objective-title">Objetivo</h3>
              <p>{project.objective || project.description}</p>
            </section>

            {project.features?.length > 0 && (
              <section aria-labelledby="project-features-title">
                <h3 id="project-features-title">Funcionalidades</h3>
                <ul>
                  {project.features.map((feature) => <li key={feature}>{feature}</li>)}
                </ul>
              </section>
            )}

            <section aria-labelledby="project-technologies-title">
              <h3 id="project-technologies-title">Tecnologias</h3>
              <ul className="project-modal__technologies">
                {project.technologies.map((technology) => (
                  <li key={technology}>{technology}</li>
                ))}
              </ul>
            </section>

            {project.gallery?.length > 0 && (
              <section aria-label="Galeria de imagens">
                {project.gallery.map((image, index) => (
                  <img key={image} src={image} alt={`Captura ${index + 1} de ${project.name}`} loading="lazy" />
                ))}
              </section>
            )}
          </>
        )}
      </div>

      <div className="project-modal__footer">
        {project.previewEnabled && project.demoUrl && !showPreview && (
          <button className="button button--secondary" type="button" onClick={() => setShowPreview(true)}>
            Ver ao vivo
          </button>
        )}
        <a
          className="button button--secondary"
          href={project.repositoryUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Repositório
        </a>
        {project.demoUrl && (
          <a
            className="button button--primary"
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Abrir demonstração
          </a>
        )}
      </div>
    </dialog>
  )
}

export default ProjectModal
