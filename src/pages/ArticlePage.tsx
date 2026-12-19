import { useEffect, useRef, useState } from 'react';
import { useParams } from 'react-router';
import { articleLoaders } from 'virtual:blog-articles';
import { renderSanitizedMarkdown, type TocHeading } from '@/lib/markdown';
import type { ArticleDocument } from '@/types/blog';
import { MaterialIcon } from '@/components/MaterialIcon';
import { TransitionLink } from '@/components/TransitionLink';
import { VisitCounter } from '@/components/VisitCounter';

interface LoadedArticleState {
  id: string;
  doc: ArticleDocument | null;
  headings: TocHeading[];
  error: string | null;
}

export function ArticlePage() {
  const { articleId } = useParams<{ articleId: string }>();
  const decodedId = articleId ? decodeURIComponent(articleId) : '';
  const loader = decodedId ? articleLoaders[decodedId] : undefined;

  const [state, setState] = useState<LoadedArticleState>({
    id: '',
    doc: null,
    headings: [],
    error: null,
  });

  const markdownRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  // Scroll-driven reading progress fallback only when native `animation-timeline: scroll()` is missing
  useEffect(() => {
    const supportsScrollTimeline =
      typeof CSS !== 'undefined' &&
      typeof CSS.supports === 'function' &&
      CSS.supports('animation-timeline: scroll()');

    if (supportsScrollTimeline) return;

    const updateProgress = () => {
      const bar = progressBarRef.current;
      if (!bar) return;
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      bar.style.transform = `scaleX(${ratio})`;
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    return () => window.removeEventListener('scroll', updateProgress);
  }, []);

  useEffect(() => {
    let active = true;

    if (!loader) {
      document.title = '文章不存在 · Glowingstone';
      return () => {
        active = false;
      };
    }

    void loader()
      .then(async (mod) => {
        if (!active) return;
        const loaded = mod.default;
        document.title = `${loaded.meta.title} · Glowingstone`;

        let tocHeadings: TocHeading[] = [];
        if (markdownRef.current) {
          const result = await renderSanitizedMarkdown(markdownRef.current, loaded.body, {
            enableCodeCopy: true,
          });
          tocHeadings = result.headings;
        }

        if (active) {
          setState({
            id: decodedId,
            doc: loaded,
            headings: tocHeadings,
            error: null,
          });
        }
      })
      .catch((err: unknown) => {
        if (!active) return;
        const message = err instanceof Error ? err.message : String(err);
        setState({
          id: decodedId,
          doc: null,
          headings: [],
          error: `未能成功加载文章内容: ${message}`,
        });
      });

    const container = markdownRef.current;
    return () => {
      active = false;
      if (container) {
        container.textContent = '';
      }
    };
  }, [decodedId, loader]);

  const currentDoc = state.id === decodedId ? state.doc : null;
  const currentHeadings = state.id === decodedId ? state.headings : [];
  const loadError = !loader
    ? `未找到文章 "${decodedId}"`
    : state.id === decodedId
      ? state.error
      : null;

  const scrollToTop = () => {
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  return (
    <div className={`md-article-page${currentDoc?.meta.readingFont === 'serif' ? ' md-article-page--serif' : ''}`}>
      {/* Decorative Reading Progress Bar driven by CSS Scroll Timeline (with JS fallback) */}
      <div className="reading-progress-track" aria-hidden="true">
        <div ref={progressBarRef} className="reading-progress-bar" />
      </div>

      <div className="narrow-container">
        <div className="article-top-nav">
          <TransitionLink to="/archive" className="md-btn md-btn--tonal back-btn">
            <MaterialIcon name="arrow_back" small />
            <span>全部文章</span>
          </TransitionLink>
          {decodedId ? <span className="md-assist-chip article-id-chip">{decodedId}</span> : null}
        </div>

        {loadError ? (
          <div className="empty-state md-card-tonal">
            <MaterialIcon name="error_outline" className="empty-icon" />
            <h1 id="main-heading" tabIndex={-1} className="md-headline-small">
              文章加载失败
            </h1>
            <p className="md-body-medium empty-desc">{loadError}</p>
            <TransitionLink to="/archive" className="md-btn md-btn--filled">
              返回文章归档
            </TransitionLink>
          </div>
        ) : (
          <>
            <header className="article-header">
              <div className="header-meta-row">
                <span className="md-assist-chip primary">{currentDoc?.meta.category ?? '技术'}</span>
                {currentDoc?.meta.date && <time className="md-assist-chip">{currentDoc.meta.date}</time>}
                {currentDoc?.meta.aiGenerated ? (
                  <span className="md-assist-chip tertiary">AI 辅助内容</span>
                ) : null}
              </div>

              <h1
                id="main-heading"
                tabIndex={-1}
                className="article-main-title md-display-small"
                style={{ viewTransitionName: 'article-title' }}
              >
                {currentDoc?.meta.title ?? '加载中...'}
              </h1>

              <div className="article-stats-bar md-body-small">
                <div className="stats-left">
                  <span className="author-label">
                    作者 <strong>{currentDoc?.meta.author ?? '发光石头'}</strong>
                  </span>
                  <span className="meta-dot" aria-hidden="true">·</span>
                  <span>{currentDoc?.meta.wordCount ?? 0} 字</span>
                  <span className="meta-dot" aria-hidden="true">·</span>
                  <span>约 {currentDoc?.meta.readingMinutes ?? 1} 分钟阅读</span>
                </div>

                <a
                  className="md-btn md-btn--text feedback-btn"
                  href="https://github.com/glowingstone124/glowingstone-vue/issues/new"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MaterialIcon name="forum" small />
                  在 GitHub 提交讨论
                </a>
              </div>

              {currentDoc?.meta.imagePath &&
              currentDoc.meta.imagePath !== 'none' &&
              currentDoc.meta.hasCustomCover ? (
                <div className="article-cover-banner">
                  <img
                    src={currentDoc.meta.imagePath}
                    alt={currentDoc.meta.title}
                    className="cover-banner-img"
                    width={860}
                    height={480}
                    fetchPriority="high"
                    loading="eager"
                    style={{ viewTransitionName: 'article-cover' }}
                  />
                </div>
              ) : null}
            </header>

            {currentHeadings.length >= 2 ? (
              <details className="article-toc">
                <summary className="article-toc-summary md-title-small">
                  <MaterialIcon name="toc" small />
                  <span>文章目录 ({currentHeadings.length})</span>
                </summary>
                <ul className="article-toc-list">
                  {currentHeadings.map((h) => (
                    <li key={h.id}>
                      <a
                        href={`#${h.id}`}
                        className={`article-toc-link${h.level === 3 ? ' level-3' : ''}`}
                      >
                        {h.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </details>
            ) : null}

            <article className="article-content-body">
              <div ref={markdownRef} className="md-markdown" />
            </article>

            <footer className="article-reader-footer">
              <TransitionLink to="/archive" className="md-btn md-btn--tonal">
                <MaterialIcon name="arrow_back" small />
                <span>返回所有文章</span>
              </TransitionLink>
              <button type="button" className="md-btn md-btn--filled" onClick={scrollToTop}>
                <MaterialIcon name="arrow_upward" small />
                <span>回到顶部</span>
              </button>
            </footer>
          </>
        )}

        <VisitCounter />
      </div>
    </div>
  );
}
