import { useRef } from 'react';
import type { ArticleMeta } from '@/types/blog';
import author from '@/assets/author.jpg';
import { TransitionLink } from './TransitionLink';

interface ArticleCardProps {
  article: ArticleMeta;
  headingLevel?: 'h2' | 'h3';
}

export function ArticleCard({ article, headingLevel: Heading = 'h3' }: ArticleCardProps) {
  const title = useRef<HTMLHeadingElement>(null);
  return (
    <article className="story-card">
      <div className="card-meta">
        {article.date && <time className="card-date">{article.date}</time>}
        <span>{article.category}</span>
        {article.aiGenerated && <span>AI 辅助</span>}
      </div>
      <Heading ref={title} className="card-title">
        <TransitionLink
          to={`/article/${encodeURIComponent(article.id)}`}
          className="card-stretched-link"
          onBeforeNavigate={() => {
            if (!title.current) return;
            title.current.style.viewTransitionName = 'article-title';
            title.current.dataset.vtActive = 'true';
          }}
        >
          {article.title}
        </TransitionLink>
      </Heading>
      <p className="card-abstract">{article.abstract}</p>
      <footer className="byline">
        {article.author === '发光石头' && <img src={author} width="22" height="22" alt="" />}
        {article.author}
      </footer>
    </article>
  );
}
