import { ArticlePreview } from '@/components/ArticlePreview';
import { ArticleCard } from '@/components/ArticleCard';
import signatureSvg from '@/assets/me.svg';
import { Contributions, GithubIcon, profileUrl } from '@/components/Contributions';
import { useEffect, useMemo, useState } from 'react';
import { articlesMeta } from 'virtual:blog-manifest';
import { projects as initialProjects, withLiveStats } from '@/data/projects';
import type { OpenSourceProject } from '@/types/blog';
import { MaterialIcon } from '@/components/MaterialIcon';
import { ProjectCard } from '@/components/ProjectCard';
import { SpecsSection } from '@/components/SpecsSection';
import { TransitionLink } from '@/components/TransitionLink';
import { VisitCounter } from '@/components/VisitCounter';

export function HomePage() {
  const [signatureKey, setSignatureKey] = useState(0);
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

  const latestArticles = articlesMeta.slice(0, 6);
  const featuredProjects = useMemo(
    () => projectList.filter((project) => project.featured),
    [projectList],
  );

  return (
    <div className="md-home">
      <div className="page-container">
        <section className="intro" aria-labelledby="main-heading">
          <div className="intro-copy">
            <div className="hello">你好，我是</div>
            <h1 id="main-heading" tabIndex={-1}>发光石头<span>。</span></h1>
            <p>住在上海的开源开发者，专注于 JVM 与系统编程。<br />写代码之外，也弹吉他、拍照，记录生活。</p>
            <div className="intro-links">
              <a href={profileUrl} target="_blank" rel="noreferrer">
                <GithubIcon /> GitHub <MaterialIcon name="north_east" small />
              </a>
              <TransitionLink to="/about">更多关于我 <MaterialIcon name="arrow_forward" small /></TransitionLink>
            </div>
          </div>
          <button className="autograph" type="button" onClick={() => setSignatureKey(key => key + 1)}
            aria-label="重播 Glowingstone 手写签名动画">
            <picture>
              <source media="(prefers-reduced-motion: reduce)" srcSet={signatureSvg + '#still'} />
              <img key={signatureKey} src={`${signatureSvg}?replay=${signatureKey}`}
                alt="Glowingstone" width="480" height="125" />
            </picture>
          </button>
        </section>
        <Contributions />

        {latestArticles.length > 0 && (
          <section className="home-section" aria-labelledby="latest-articles-heading">
            <div className="section-header with-action">
              <h2 id="latest-articles-heading" className="md-headline-medium section-heading">
                最新文章
              </h2>
              <TransitionLink to="/archive" className="md-btn md-btn--text">
                查看全部 <MaterialIcon name="arrow_forward" small />
              </TransitionLink>
            </div>
            <ArticlePreview />
            <div className="articles-grid">
              {latestArticles.map(article => <ArticleCard key={article.id} article={article} />)}
            </div>
          </section>
        )}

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

        <section className="home-section">
          <SpecsSection />
        </section>

        <VisitCounter />
      </div>
    </div>
  );
}
