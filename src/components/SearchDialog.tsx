import { useEffect, useId, useMemo, useRef, useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router';
import { articlesMeta } from 'virtual:blog-manifest';
import { attachClosedByAnyFallback, closeTopLayerDialog, supportsTopLayerExit } from '@/lib/topLayer';
import { navigateWithTransition } from '@/lib/viewTransition';
import { MaterialIcon } from './MaterialIcon';
import { TransitionLink } from './TransitionLink';

interface SearchDialogProps {
  open: boolean;
  onClose: () => void;
}

export function SearchDialog({ open, onClose }: SearchDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const titleId = useId();
  const inputId = useId();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.removeAttribute('data-closing');
      dialog.showModal();
      requestAnimationFrame(() => inputRef.current?.focus());
    } else if (!open && dialog.open) {
      void closeTopLayerDialog(dialog);
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const onDialogClose = () => {
      onClose();
    };

    const onCancel = (e: Event) => {
      if (!supportsTopLayerExit()) {
        e.preventDefault();
        void closeTopLayerDialog(dialog);
      }
    };

    const detachLightDismiss = attachClosedByAnyFallback(dialog, () => {
      void closeTopLayerDialog(dialog);
    });

    dialog.addEventListener('close', onDialogClose);
    dialog.addEventListener('cancel', onCancel);

    return () => {
      detachLightDismiss();
      dialog.removeEventListener('close', onDialogClose);
      dialog.removeEventListener('cancel', onCancel);
    };
  }, [onClose]);

  const matchedArticles = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return [];
    return articlesMeta
      .filter(
        (article) =>
          article.title.toLowerCase().includes(trimmed) ||
          article.abstract.toLowerCase().includes(trimmed) ||
          article.id.toLowerCase().includes(trimmed) ||
          article.category.toLowerCase().includes(trimmed),
      )
      .slice(0, 6);
  }, [query]);

  const handleClose = () => {
    void closeTopLayerDialog(dialogRef.current);
  };

  const handleCloseImmediate = () => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.removeAttribute('data-closing');
      dialog.close();
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    handleCloseImmediate();
    navigateWithTransition(navigate, `/archive?q=${encodeURIComponent(trimmed)}`);
  };

  return (
    <dialog
      ref={dialogRef}
      className="md-dialog-surface md-search-modal"
      closedby="any"
      aria-labelledby={titleId}
    >
      <div className="search-modal-head">
        <h1 id={titleId} className="md-title-medium">
          搜索文章
        </h1>
        <button
          type="button"
          className="md-icon-btn"
          aria-label="关闭搜索"
          onClick={handleClose}
        >
          <MaterialIcon name="close" />
        </button>
      </div>

      <search>
        <form onSubmit={handleSubmit}>
          <label htmlFor={inputId} className="visually-hidden">
            搜索文章标题、摘要或关键词
          </label>
          <div className="md-search-bar modal-search-bar">
            <MaterialIcon name="search" />
            <input
              ref={inputRef}
              id={inputId}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜索文章标题、摘要或关键词..."
              autoFocus
            />
            {query ? (
              <button
                type="button"
                className="md-icon-btn"
                aria-label="清空搜索词"
                onClick={() => {
                  setQuery('');
                  inputRef.current?.focus();
                }}
              >
                <MaterialIcon name="close" small />
              </button>
            ) : null}
          </div>
        </form>
      </search>

      {matchedArticles.length > 0 ? (
        <div className="search-results-preview" aria-label="即时搜索结果">
          {matchedArticles.map((article) => (
            <TransitionLink
              key={article.id}
              to={`/article/${encodeURIComponent(article.id)}`}
              className="search-result-item"
              onBeforeNavigate={handleCloseImmediate}
            >
              <span className="search-result-title md-body-medium">{article.title}</span>
              <span className="search-result-meta md-label-small">{article.category}</span>
            </TransitionLink>
          ))}
        </div>
      ) : null}

      <div className="search-hint md-body-small">
        按 Enter 跳转到归档页查看全部匹配，按 Esc 或点击外部关闭（快捷键 Ctrl/⌘ + K）
      </div>
    </dialog>
  );
}
