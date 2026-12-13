import type { OpenSourceProject } from '@/types/blog';
import { MaterialIcon } from './MaterialIcon';

interface ProjectCardProps {
  project: OpenSourceProject;
  headingLevel?: 'h2' | 'h3';
}

const LANGUAGE_COLOR_MAP: Record<string, string> = {
  Java: '#b07219',
  C: '#555555',
  Kotlin: '#A97BFF',
  Rust: '#dea584',
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  Vue: '#41b883',
  Go: '#00ADD8',
  HTML: '#e34c26',
};

export function ProjectCard({ project, headingLevel = 'h3' }: ProjectCardProps) {
  const langColor = LANGUAGE_COLOR_MAP[project.language] ?? '#607d8b';
  const HeadingTag = headingLevel;

  return (
    <article className="project-card">
      <div className="card-meta">
        <span>{project.owner}</span>
        <span>{project.roleLabel}</span>
        {project.archived && <span>已归档</span>}
      </div>
      <HeadingTag className="card-title">
        <a href={project.url} target="_blank" rel="noreferrer">
          {project.repo}
        </a>
      </HeadingTag>
      <p className="card-abstract">{project.descriptionZh || project.description}</p>
      {project.description && project.descriptionZh && <p className="project-translation">{project.description}</p>}
      <div className="project-tags">{project.tags.join(' · ')}</div>

      <div className="project-bottom">
        <div className="project-meta md-label-medium">
          {project.language ? (
            <span className="meta-item">
              <span className="lang-dot" style={{ backgroundColor: langColor }} aria-hidden="true" />
              {project.language}
            </span>
          ) : null}
          <span className="meta-item" aria-label={`Stars: ${project.stars}`}>
            <MaterialIcon name="star" small />
            {project.stars}
          </span>
          <span className="meta-item" aria-label={`Forks: ${project.forks}`}>
            <MaterialIcon name="fork_right" small />
            {project.forks}
          </span>
        </div>

        {project.homepage && (
          <a href={project.homepage} target="_blank" rel="noreferrer" className="project-btn">
            {project.homepageLabel ?? '访问'} ↗
          </a>
        )}
      </div>
    </article>
  );
}
