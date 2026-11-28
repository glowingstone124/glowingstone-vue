import { useEffect, useMemo, useState } from 'react';
import { articlesMeta } from 'virtual:blog-manifest';
import { projects as initialProjects, withLiveStats } from '@/data/projects';
import type { OpenSourceProject } from '@/types/blog';
import { ArticleCard } from '@/components/ArticleCard';
import { JournalsSection } from '@/components/JournalsSection';
import { MaterialIcon } from '@/components/MaterialIcon';
import { ProjectCard } from '@/components/ProjectCard';
import { SpecsSection } from '@/components/SpecsSection';
import { TransitionLink } from '@/components/TransitionLink';
import { VisitCounter } from '@/components/VisitCounter';

export function HomePage() {
  const [projectList, setProjectList] = useState<OpenSourceProject[]>(initialProjects);

  useEffect(() => {
    document.title = 'Glowingstone';
    const controller = new AbortController();
    void withLiveStats(initialProjects, controller.signal).then((updated) => {
      if (!controller.signal.aborted) {
        setProjectList(updated);
      }
    });
    return () => controller.abort();
  }, []);

  const heroArticle = articlesMeta[0] ?? null;
  const gridArticles = useMemo(() => articlesMeta.slice(1, 4), []);
  const moreArticles = useMemo(() => articlesMeta.slice(4, 10), []);
  const featuredProjects = useMemo(
    () => projectList.filter((project) => project.featured),
    [projectList],
  );

  return (
    <div className="md-home">
      <div className="page-container">
        {/* 0. Material 3 Expressive Hero Banner */}
        <section className="home-section">
          <div className="welcome-banner md-card-primary">
            <svg className="welcome-motif" viewBox="0 0 400 300" aria-hidden="true">
              <circle cx="310" cy="60" r="110" fill="currentColor" opacity="0.08" />
              <circle cx="350" cy="210" r="90" fill="currentColor" opacity="0.06" />
              <circle cx="220" cy="240" r="56" fill="currentColor" opacity="0.05" />
            </svg>
            <div className="welcome-content">
              <h1 id="main-heading" tabIndex={-1} className="md-display-small welcome-title">
                Glowingstone
              </h1>
              <p className="md-body-large welcome-bio">
                JVM 虚拟机、系统级程序设计与开源探索。
              </p>
              <div className="welcome-actions">
                <TransitionLink to="/archive" className="md-btn md-btn--filled">
                  <MaterialIcon name="article" small />
                  <span>阅读文章</span>
                </TransitionLink>
                <TransitionLink to="/projects" className="md-btn md-btn--tonal">
                  <MaterialIcon name="code" small />
                  <span>开源项目</span>
                </TransitionLink>
              </div>
            </div>
          </div>
        </section>

        {/* 1. Hero Article (LCP Image prioritized) */}
        {heroArticle ? (
          <section className="home-section" aria-labelledby="latest-articles-heading">
            <div className="section-header">
              <h2 id="latest-articles-heading" className="md-headline-medium section-heading">
                最新文章
              </h2>
            </div>

            <article className="hero-card md-card-interactive md-state-layer">
              <div className="hero-media">
                {heroArticle.imagePath && heroArticle.imagePath !== 'none' ? (
                  <img
                    src={heroArticle.imagePath}
                    alt={heroArticle.title}
                    className="hero-img"
                    width={720}
                    height={420}
                    fetchPriority="high"
                    loading="eager"
                    decoding="async"
                  />
                ) : (
                  <div className="hero-img-fallback">
                    <span className="md-assist-chip">{heroArticle.category}</span>
                  </div>
                )}
              </div>

              <div className="hero-content">
                <div className="hero-meta-row">
                  <span className="md-assist-chip primary">{heroArticle.category}</span>
                  <span className="md-label-medium hero-date">{heroArticle.date}</span>
                </div>
                <h3 className="hero-title md-headline-small">
                  <TransitionLink
                    to={`/article/${encodeURIComponent(heroArticle.id)}`}
                    className="card-stretched-link"
                  >
                    {heroArticle.title}
                  </TransitionLink>
                </h3>
                <p className="hero-excerpt md-body-large">{heroArticle.abstract}</p>
                <div className="hero-footer">
                  <span className="md-label-large hero-cta" aria-hidden="true">
                    阅读全文
                    <MaterialIcon name="arrow_forward" small />
                  </span>
                </div>
              </div>
            </article>
          </section>
        ) : null}

        {/* 2. 3-Column Featured Articles */}
        {gridArticles.length > 0 ? (
          <section className="home-section" aria-labelledby="featured-articles-heading">
            <h2 id="featured-articles-heading" className="visually-hidden">
              精选文章
            </h2>
            <div className="feature-grid">
              {gridArticles.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>

            <div className="view-all-row">
              <TransitionLink to="/archive" className="md-btn md-btn--tonal">
                <span>查看全部</span>
                <MaterialIcon name="arrow_forward" small />
              </TransitionLink>
            </div>
          </section>
        ) : null}

        {/* 3. More Articles (M3 Two-Line List) */}
        {moreArticles.length > 0 ? (
          <section className="home-section below-fold-section" aria-labelledby="more-articles-heading">
            <div className="section-header">
              <h2 id="more-articles-heading" className="md-headline-medium section-heading">
                更多文章
              </h2>
            </div>

            <div className="md-list-card">
              {moreArticles.map((article, idx) => (
                <div key={article.id}>
                  <article className="md-list-item md-state-layer">
                    <div className="list-thumb">
                      <img
                        src={article.imagePath || '/default.jpg'}
                        alt=""
                        className="list-thumb-img"
                        width={56}
                        height={56}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>

                    <div className="list-text">
                      <h3 className="list-headline md-title-medium">
                        <TransitionLink
                          to={`/article/${encodeURIComponent(article.id)}`}
                          className="card-stretched-link"
                        >
                          {article.title}
                        </TransitionLink>
                      </h3>
                      <div className="list-supporting md-body-medium">
                        <span>{article.category}</span>
                        <span className="meta-dot" aria-hidden="true">·</span>
                        <span>{article.date}</span>
                        <span className="meta-dot" aria-hidden="true">·</span>
                        <span className="supporting-abstract">{article.abstract}</span>
                      </div>
                    </div>

                    <MaterialIcon name="chevron_right" className="list-trailing" />
                  </article>
                  {idx < moreArticles.length - 1 ? (
                    <div className="inset-divider-wrap">
                      <hr className="md-divider" />
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {/* 4. Open Source Projects */}
        <section className="home-section below-fold-section" aria-labelledby="home-projects-heading">
          <div className="section-header with-action">
            <h2 id="home-projects-heading" className="md-headline-medium section-heading">
              开源项目
            </h2>
            <TransitionLink to="/projects" className="md-btn md-btn--text">
              查看全部 ({projectList.length}) →
            </TransitionLink>
          </div>

          <div className="projects-grid">
            {featuredProjects.map((project) => (
              <ProjectCard key={`${project.owner}/${project.repo}`} project={project} />
            ))}
          </div>
        </section>

        {/* 5. Tech Specs & Profile */}
        <section className="home-section">
          <SpecsSection />
        </section>

        {/* 6. Journals / Quick Reads */}
        <section className="home-section">
          <JournalsSection />
        </section>

        <VisitCounter />
      </div>
    </div>
  );
}
