import { useRef, type CSSProperties } from 'react';
import type { ArticleCategory, ArticleMeta } from '@/types/blog';
import { MaterialIcon } from './MaterialIcon';
import { TransitionLink } from './TransitionLink';

interface ArticleCardProps {
  article: ArticleMeta;
  headingLevel?: 'h2' | 'h3';
}

function getCategoryGradient(category: ArticleCategory): CSSProperties {
  if (category === '技术') {
    return { background: 'linear-gradient(135deg, #4F378B 0%, #6750A4 100%)' };
  }
  if (category === '时事') {
    return { background: 'linear-gradient(135deg, #4A4458 0%, #625B71 100%)' };
  }
  if (category === '闲聊') {
    return { background: 'linear-gradient(135deg, #633B48 0%, #7D5260 100%)' };
  }
  return { background: 'linear-gradient(135deg, #6750A4 0%, #7D5260 100%)' };
}

export function ArticleCard({ article, headingLevel = 'h3' }: ArticleCardProps) {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const mediaRef = useRef<HTMLImageElement>(null);
  const HeadingTag = headingLevel;

  const handlePrepareTransition = () => {
    if (titleRef.current) {
      titleRef.current.style.viewTransitionName = 'article-title';
      titleRef.current.setAttribute('data-vt-active', 'true');
    }
    if (mediaRef.current) {
      mediaRef.current.style.viewTransitionName = 'article-cover';
      mediaRef.current.setAttribute('data-vt-active', 'true');
    }
  };

  return (
    <div className="md-article-card-wrap">
      <article className="md-article-card md-card-tonal interactive md-card-interactive md-state-layer">
        <div className="card-media">
          {article.imagePath && article.imagePath !== 'none' ? (
            <img
              ref={mediaRef}
              src={article.imagePath}
              alt={article.title}
              className="card-img"
              width={640}
              height={360}
              loading="lazy"
              decoding="async"
            />
          ) : (
            <div className="card-placeholder" style={getCategoryGradient(article.category)}>
              <span className="md-assist-chip">{article.category || '文章'}</span>
            </div>
          )}
        </div>

        <div className="card-content">
          <div className="card-meta">
            <span className="md-assist-chip">{article.category || '文章'}</span>
            {article.date ? <span className="md-label-small card-date">{article.date}</span> : null}
          </div>

          <HeadingTag ref={titleRef} className="card-title md-title-large">
            <TransitionLink
              to={`/article/${encodeURIComponent(article.id)}`}
              className="card-stretched-link"
              onBeforeNavigate={handlePrepareTransition}
            >
              {article.title}
            </TransitionLink>
          </HeadingTag>

          <p className="card-abstract md-body-medium">{article.abstract}</p>

          <div className="card-footer">
            <span className="read-more-link md-label-large" aria-hidden="true">
              阅读全文
              <MaterialIcon name="arrow_forward" small className="arrow-icon" />
            </span>
            {article.aiGenerated ? (
              <span className="md-assist-chip tertiary" aria-label="包含 AI 辅助内容">
                AI 辅助
              </span>
            ) : null}
          </div>
        </div>
      </article>
    </div>
  );
}
