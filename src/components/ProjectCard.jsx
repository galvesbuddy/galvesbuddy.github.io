import { assetUrl } from '../data/portfolio.js';
import Icon from './Icon.jsx';

export default function ProjectCard({ project }) {
  return (
    <article className="project-card" aria-labelledby={`${project.id}-heading`}>
      <figure className="project-image">
        <a className="project-image-link project-image-frame" href={assetUrl(project.screenshot)} target="_blank" rel="noopener noreferrer" aria-label={`Enlarge ${project.name} screenshot (opens in a new tab)`}>
          <img src={assetUrl(project.screenshot)} alt={project.screenshotAlt} loading="lazy" width="1120" height="760" />
        </a>
        <figcaption className="image-caption">View full-size screenshot</figcaption>
      </figure>
      <div className="project-content">
        <p className="project-category"><Icon name="book" size={16} />{project.category}</p>
        <h3 id={`${project.id}-heading`}>{project.name}</h3>
        <p>{project.description}</p>
        <ul className="tag-list" aria-label="Project technologies">{project.technologies.map((technology) => <li key={technology}>{technology}</li>)}</ul>
        <ul className="project-features">{project.features.map((feature) => <li key={feature}><Icon name="check" size={16} /><span>{feature}</span></li>)}</ul>
        <div className="project-notes">{project.notes.map((note) => <span key={note}>{note}</span>)}</div>
        <div className="project-actions">
          <a className="source-link" href={project.github} target="_blank" rel="noopener noreferrer"><Icon name="github" size={18} />View source<span className="sr-only"> for {project.name} (opens in a new tab)</span></a>
          {project.demo && <a className="text-link" href={project.demo} target="_blank" rel="noopener noreferrer">Live demo<span className="sr-only"> (opens in a new tab)</span></a>}
        </div>
      </div>
    </article>
  );
}
