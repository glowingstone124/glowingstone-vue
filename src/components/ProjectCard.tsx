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
    <article className="project-card md-card-tonal interactive md-card-interactive md-state-layer">
      <div className="project-top">
        <div className="repo-identity">
          <MaterialIcon name="folder_code" className="repo-icon" />
          <div className="repo-title-wrap">
            <span className="repo-owner md-body-small">{project.owner} /</span>
            <HeadingTag className="repo-name md-title-large">{project.repo}</HeadingTag>
          </div>
        </div>

        <div className="badge-cluster">
          {project.archived ? <span className="md-assist-chip">已归档</span> : null}
          <span
            className={`md-assist-chip role-chip ${
              project.role === 'Founder' ? 'primary' : 'tertiary'
            }`}
          >
            <MaterialIcon
              name={project.role === 'Founder' ? 'flag' : 'handshake'}
              small
              filled
            />
            <span>
              {project.roleLabel} · {project.role}
            </span>
          </span>
        </div>
      </div>

      <p className="project-desc md-body-medium">{project.descriptionZh}</p>
      {project.description ? (
        <p className="project-desc-en md-body-small">{project.description}</p>
      ) : null}

      {project.tags.length > 0 ? (
        <div className="project-tags">
          {project.tags.map((tag) => (
            <span key={tag} className="project-tag md-label-small">
              {tag}
            </span>
          ))}
        </div>
      ) : null}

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

        <div className="project-actions">
          {project.homepage ? (
            <a
              href={project.homepage}
              target="_blank"
              rel="noopener noreferrer"
              className="md-btn md-btn--text project-btn"
            >
              <MaterialIcon
                name={project.homepageLabel === '文档' ? 'menu_book' : 'public'}
                small
              />
              {project.homepageLabel ?? '访问'}
            </a>
          ) : null}
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="md-btn md-btn--filled project-btn"
          >
            <MaterialIcon name="open_in_new" small />
            GitHub
          </a>
        </div>
      </div>
    </article>
  );
}
