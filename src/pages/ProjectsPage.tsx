import { useEffect, useId, useMemo, useState } from 'react';
import { projects as initialProjects, withLiveStats } from '@/data/projects';
import type { OpenSourceProject } from '@/types/blog';
import { MaterialIcon } from '@/components/MaterialIcon';
import { ProjectCard } from '@/components/ProjectCard';
import { VisitCounter } from '@/components/VisitCounter';

type RoleFilter = 'all' | 'Founder' | 'Contributor';

const ROLE_TABS: ReadonlyArray<{ value: RoleFilter; label: string }> = [
  { value: 'all', label: '全部' },
  { value: 'Founder', label: '发起' },
  { value: 'Contributor', label: '参与' },
] as const;

export function ProjectsPage() {
  const [projectList, setProjectList] = useState<OpenSourceProject[]>(initialProjects);
  const [selectedRole, setSelectedRole] = useState<RoleFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const searchInputId = useId();

  useEffect(() => {
    document.title = '开源项目 · Glowingstone';
    const controller = new AbortController();
    void withLiveStats(initialProjects, controller.signal).then((updated) => {
      if (!controller.signal.aborted) {
        setProjectList(updated);
      }
    });
    return () => controller.abort();
  }, []);

  const getCount = (role: RoleFilter) => {
    if (role === 'all') return projectList.length;
    return projectList.filter((p) => p.role === role).length;
  };

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return projectList.filter((p) => {
      const matchesRole = selectedRole === 'all' || p.role === selectedRole;
      if (!matchesRole) return false;
      if (!q) return true;

      const haystack = [
        p.owner,
        p.repo,
        p.descriptionZh,
        p.description,
        p.language,
        ...p.tags,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [projectList, selectedRole, searchQuery]);

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedRole('all');
  };

  return (
    <div className="md-projects-page">
      <div className="page-container">
        <header className="page-header">
          <h1 id="main-heading" tabIndex={-1} className="md-display-small page-title">
            开源项目
          </h1>
          <span className="md-assist-chip secondary" aria-live="polite">
            <MaterialIcon name="code" small />
            共 {filteredProjects.length} 个
          </span>
        </header>

        <div className="controls-bar">
          <search>
            <label htmlFor={searchInputId} className="visually-hidden">
              搜索项目名称、简介、语言或标签
            </label>
            <div className="md-search-bar projects-search-bar">
              <MaterialIcon name="search" />
              <input
                id={searchInputId}
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="搜索项目名称、简介、语言或标签..."
              />
              {searchQuery ? (
                <button
                  type="button"
                  className="md-icon-btn"
                  aria-label="清除搜索"
                  onClick={() => setSearchQuery('')}
                >
                  <MaterialIcon name="close" small />
                </button>
              ) : null}
            </div>
          </search>

          <div className="md-segmented-group" role="group" aria-label="按参与角色筛选">
            {ROLE_TABS.map((tab) => {
              const selected = selectedRole === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  className={`md-segmented-btn${selected ? ' selected' : ''}`}
                  aria-pressed={selected}
                  onClick={() => setSelectedRole(tab.value)}
                >
                  {selected ? <MaterialIcon name="check" small /> : null}
                  <span>{tab.label}</span>
                  <span className="seg-count">{getCount(tab.value)}</span>
                </button>
              );
            })}
          </div>
        </div>

        {filteredProjects.length > 0 ? (
          <div className="projects-grid">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={`${project.owner}/${project.repo}`}
                project={project}
                headingLevel="h2"
              />
            ))}
          </div>
        ) : (
          <div className="empty-state md-card-tonal">
            <MaterialIcon name="search_off" className="empty-icon" />
            <h2 className="md-title-large">未找到匹配的项目</h2>
            <p className="md-body-medium empty-desc">
              没有找到与 &ldquo;{searchQuery}&rdquo; 相关的开源项目，请尝试其他关键词或重置筛选条件。
            </p>
            <button type="button" className="md-btn md-btn--filled" onClick={resetFilters}>
              <MaterialIcon name="refresh" small />
              重置筛选
            </button>
          </div>
        )}

        <VisitCounter />
      </div>
    </div>
  );
}
