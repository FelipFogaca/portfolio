import "./Projects.css";

export default function Projects({ projects }) {
  return (
    <div className="projects">
      {projects.map((project) => (
        <article className="project-card" key={project.id}>
          <img
            className="project-card__image"
            src={project.image}
            alt={`Prévia do projeto ${project.title}`}
            loading="lazy"
          />

          {project.title && (
            <h3 className="project-card__title">{project.title}</h3>
          )}

          <p className="project-card__description">{project.description}</p>

          <a
            className="project-card__button"
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
          >
            Conferir
          </a>
        </article>
      ))}
    </div>
  );
}
