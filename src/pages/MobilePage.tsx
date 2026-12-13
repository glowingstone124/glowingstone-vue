import { useEffect } from 'react';
import { articlesMeta } from 'virtual:blog-manifest';
import { ArticleCard } from '@/components/ArticleCard';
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
            Glowingstone 发光石头
          </h1>
          <span className="md-assist-chip secondary">快速阅读列表</span>
        </header>

        <div className="articles-grid">
          {articlesMeta.map(article => (
            <ArticleCard key={article.id} article={article} headingLevel="h2" />
          ))}
        </div>

        <VisitCounter />
      </div>
    </div>
  );
}
