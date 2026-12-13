import { ArticlePreview } from '@/components/ArticlePreview';
import { useEffect, useId, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router';
import { articlesMeta } from 'virtual:blog-manifest';
import type { ArticleCategory } from '@/types/blog';
import { ArticleCard } from '@/components/ArticleCard';
import { MaterialIcon } from '@/components/MaterialIcon';
import { VisitCounter } from '@/components/VisitCounter';

type CategoryFilter = '全部' | ArticleCategory;
type SortMode = 'default' | 'words-desc' | 'words-asc';

const CATEGORIES: readonly CategoryFilter[] = ['全部', '技术', '闲聊', '时事', '文章/小说'] as const;

export function ArchivePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const searchInputId = useId();
  const [sortMode, setSortMode] = useState<SortMode>('default');

  const searchQuery = searchParams.get('q') ?? '';
  const rawCategory = searchParams.get('category') as CategoryFilter | null;
  const selectedCategory: CategoryFilter =
    rawCategory && CATEGORIES.includes(rawCategory) ? rawCategory : '全部';

  useEffect(() => {
    document.title = '文章归档 · Glowingstone';
  }, []);

  const updateUrlParams = (nextQ: string, nextCat: CategoryFilter) => {
    const next = new URLSearchParams();
    if (nextQ) next.set('q', nextQ);
    if (nextCat !== '全部') next.set('category', nextCat);
    setSearchParams(next, { replace: true });
  };

  const getCategoryCount = (cat: CategoryFilter): number => {
    if (cat === '全部') return articlesMeta.length;
    return articlesMeta.filter((a) => a.category === cat).length;
  };

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = articlesMeta.filter((article) => {
      const matchesCat = selectedCategory === '全部' || article.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        article.title.toLowerCase().includes(q) ||
        article.abstract.toLowerCase().includes(q) ||
        article.id.toLowerCase().includes(q)
      );
    });

    if (sortMode === 'words-desc') {
      return [...list].sort((a, b) => b.wordCount - a.wordCount);
    }
    if (sortMode === 'words-asc') {
      return [...list].sort((a, b) => a.wordCount - b.wordCount);
    }
    return list;
  }, [searchQuery, selectedCategory, sortMode]);

  const handleResetFilters = () => {
    setSortMode('default');
    setSearchParams({}, { replace: true });
  };

  return (
    <div className="md-archive-page">
      <div className="page-container">
        <header className="page-header">
          <h1 id="main-heading" tabIndex={-1} className="md-display-small page-title">
            文章归档
          </h1>
          <span className="md-assist-chip secondary" aria-live="polite">
            <MaterialIcon name="library_books" small />
            共 {filteredArticles.length} 篇
          </span>
        </header>

        <div className="filter-bar">
          <search>
            <label htmlFor={searchInputId} className="visually-hidden">
              搜索文章标题、摘要或关键词
            </label>
            <div className="md-search-bar archive-search-bar">
              <MaterialIcon name="search" />
              <input
                id={searchInputId}
                type="search"
                value={searchQuery}
                onChange={(e) => updateUrlParams(e.target.value, selectedCategory)}
                placeholder="搜索文章标题、摘要或关键词..."
              />
              {searchQuery ? (
                <button
                  type="button"
                  className="md-icon-btn"
                  aria-label="清除搜索"
                  onClick={() => updateUrlParams('', selectedCategory)}
                >
                  <MaterialIcon name="close" small />
                </button>
              ) : null}
            </div>
          </search>

          <div className="archive-filter-row">
            <div className="category-chips" role="group" aria-label="按分类筛选">
              {CATEGORIES.map((cat) => {
                const selected = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    className={`md-chip${selected ? ' selected' : ''}`}
                    aria-pressed={selected}
                    onClick={() => updateUrlParams(searchQuery, cat)}
                  >
                    <span>{cat}</span>
                    <span className="cat-count">{getCategoryCount(cat)}</span>
                  </button>
                );
              })}
            </div>

            <div className="md-segmented-group" role="group" aria-label="排序方式">
              <button
                type="button"
                className={`md-segmented-btn${sortMode === 'default' ? ' selected' : ''}`}
                aria-pressed={sortMode === 'default'}
                onClick={() => setSortMode('default')}
              >
                最新发布
              </button>
              <button
                type="button"
                className={`md-segmented-btn${sortMode === 'words-desc' ? ' selected' : ''}`}
                aria-pressed={sortMode === 'words-desc'}
                onClick={() => setSortMode('words-desc')}
              >
                字数↓
              </button>
              <button
                type="button"
                className={`md-segmented-btn${sortMode === 'words-asc' ? ' selected' : ''}`}
                aria-pressed={sortMode === 'words-asc'}
                onClick={() => setSortMode('words-asc')}
              >
                字数↑
              </button>
            </div>
          </div>
        </div>

        {!searchQuery && selectedCategory === '全部' && sortMode === 'default' && <ArticlePreview />}
        {filteredArticles.length > 0 ? (
          <div className="articles-grid">
            {filteredArticles.map((article) => (
              <ArticleCard key={article.id} article={article} headingLevel="h2" />
            ))}
          </div>
        ) : (
          <div className="empty-state md-card-tonal">
            <MaterialIcon name="search_off" className="empty-icon" />
            <h2 className="md-title-large">未找到匹配的内容</h2>
            <p className="md-body-medium empty-desc">
              没有找到与 &ldquo;{searchQuery}&rdquo; 相关的文章，建议尝试其他关键词或更换分类。
            </p>
            <button type="button" className="md-btn md-btn--filled" onClick={handleResetFilters}>
              <MaterialIcon name="refresh" small />
              重置筛选条件
            </button>
          </div>
        )}

        <VisitCounter />
      </div>
    </div>
  );
}
