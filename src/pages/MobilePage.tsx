import { useEffect } from 'react';
import { articlesMeta } from 'virtual:blog-manifest';
import { MaterialIcon } from '@/components/MaterialIcon';
import { TransitionLink } from '@/components/TransitionLink';
import { VisitCounter } from '@/components/VisitCounter';

export function MobilePage() {
  useEffect(() => {
    document.title = '快速视图 · Glowingstone';
  }, []);

  return (
    <div className="md-mobile-page">
      <div className="narrow-container">
        <header className="page-header">
          <h1 id="main-heading" tabIndex={-1} className="md-display-small page-title">
            Glowstone 萤石
          </h1>
          <span className="md-assist-chip secondary">快速阅读列表</span>
        </header>

        <div className="md-list-card">
          {articlesMeta.map((article, idx) => (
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
                  <h2 className="list-headline md-title-medium">
                    <TransitionLink
                      to={`/article/${encodeURIComponent(article.id)}`}
                      className="card-stretched-link"
                    >
                      {article.title}
                    </TransitionLink>
                  </h2>
                  <div className="list-supporting md-body-medium">
                    <span>{article.category}</span>
                    {article.aiGenerated ? (
                      <>
                        <span className="meta-dot" aria-hidden="true">·</span>
                        <span>AI 辅助</span>
                      </>
                    ) : null}
                    <span className="meta-dot" aria-hidden="true">·</span>
                    <span className="supporting-abstract">{article.abstract}</span>
                  </div>
                </div>
                <MaterialIcon name="chevron_right" className="list-trailing" />
              </article>
              {idx < articlesMeta.length - 1 ? (
                <div className="inset-divider-wrap">
                  <hr className="md-divider" />
                </div>
              ) : null}
            </div>
          ))}
        </div>

        <VisitCounter />
      </div>
    </div>
  );
}
