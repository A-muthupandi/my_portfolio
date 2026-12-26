import Image from 'next/image';
import type { FeaturedProject } from '@/types/portfolio';

export function ProjectCard({ project, index }: { project: FeaturedProject; index: number }) {
  return <article className={`project-card project-card-${project.fallbackMotif}`}>
    <div className="project-preview">
      {project.images[0] ? <Image className="project-image" src={project.images[0].src} alt={project.images[0].alt} fill sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 34vw" /> : <div className="project-preview-fallback" aria-hidden="true"><span>{project.title}</span></div>}
      <span className="preview-index" aria-hidden="true">0{index + 1} / 03</span>
    </div>
    <div className="project-copy">
      <div className="project-meta"><span>{project.category}</span><span>{project.stackPending ? 'Details updating' : `${project.stackLabel ? `${project.stackLabel} · ` : ''}${project.stack.slice(0, 3).join(' · ')}`}</span></div>
      <h3>{project.title}<span aria-hidden="true">↗</span></h3>
      <p>{project.summary}</p>
      <div className="project-tags">{project.highlights.map((highlight) => <span key={highlight}>{highlight}</span>)}</div>
      <div className="project-actions">
        {project.liveUrl ? <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">Live preview ↗</a> : <span>{project.detailsId ? 'Project concept' : 'Preview coming soon'}</span>}
        {project.repoUrl ? <a href={project.repoUrl} target="_blank" rel="noopener noreferrer">Source ↗</a> : null}
        {project.detailsId ? <a href={`#${project.detailsId}`}>View details <span aria-hidden="true">↘</span></a> : null}
      </div>
    </div>
  </article>;
}
