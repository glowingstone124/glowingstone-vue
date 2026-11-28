import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { useNavigate } from 'react-router';
import { galleryPhotos } from '@/data/gallery';
import { attachClosedByAnyFallback, closeTopLayerDialog, supportsTopLayerExit } from '@/lib/topLayer';
import { navigateWithTransition } from '@/lib/viewTransition';
import { MaterialIcon } from '@/components/MaterialIcon';
import { VisitCounter } from '@/components/VisitCounter';

export function GalleryPage() {
  const navigate = useNavigate();
  const warnDialogRef = useRef<HTMLDialogElement>(null);
  const lightboxDialogRef = useRef<HTMLDialogElement>(null);
  const warnTitleId = useId();

  const [showWarn, setShowWarn] = useState(true);
  const [loadedThumbs, setLoadedThumbs] = useState<Record<string, boolean>>({});
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [lightboxLoading, setLightboxLoading] = useState(false);

  useEffect(() => {
    document.title = '画廊 · Glowingstone';
  }, []);

  // Open/close bandwidth confirmation modal dialog natively via showModal()
  useEffect(() => {
    const dialog = warnDialogRef.current;
    if (!dialog) return;

    if (showWarn && !dialog.open) {
      dialog.removeAttribute('data-closing');
      dialog.showModal();
    } else if (!showWarn && dialog.open) {
      void closeTopLayerDialog(dialog);
    }
  }, [showWarn]);

  // Handle Escape/cancel on bandwidth warning dialog by safely returning home
  useEffect(() => {
    const dialog = warnDialogRef.current;
    if (!dialog) return;

    const onCancel = (e: Event) => {
      e.preventDefault();
      void closeTopLayerDialog(dialog).then(() => {
        navigateWithTransition(navigate, '/');
      });
    };

    dialog.addEventListener('cancel', onCancel);
    return () => dialog.removeEventListener('cancel', onCancel);
  }, [navigate]);

  const closeLightbox = useCallback(() => {
    const dialog = lightboxDialogRef.current;
    if (dialog?.open) {
      void closeTopLayerDialog(dialog);
    } else {
      setLightboxIndex(null);
      setLightboxLoading(false);
    }
  }, []);

  const prevPhoto = useCallback(() => {
    setLightboxLoading(true);
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + galleryPhotos.length) % galleryPhotos.length,
    );
  }, []);

  const nextPhoto = useCallback(() => {
    setLightboxLoading(true);
    setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % galleryPhotos.length));
  }, []);

  // Open/close lightbox native modal <dialog>
  useEffect(() => {
    const dialog = lightboxDialogRef.current;
    if (!dialog) return;

    if (lightboxIndex !== null && !dialog.open) {
      dialog.removeAttribute('data-closing');
      dialog.showModal();
    }
  }, [lightboxIndex]);

  useEffect(() => {
    const dialog = lightboxDialogRef.current;
    if (!dialog) return;

    const onDialogClose = () => {
      setLightboxIndex(null);
      setLightboxLoading(false);
    };

    const onCancel = (e: Event) => {
      if (!supportsTopLayerExit()) {
        e.preventDefault();
        void closeTopLayerDialog(dialog);
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (!dialog.open) return;
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prevPhoto();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        nextPhoto();
      }
    };

    const detachLightDismiss = attachClosedByAnyFallback(dialog, closeLightbox);

    dialog.addEventListener('close', onDialogClose);
    dialog.addEventListener('cancel', onCancel);
    dialog.addEventListener('keydown', onKeyDown);

    return () => {
      detachLightDismiss();
      dialog.removeEventListener('close', onDialogClose);
      dialog.removeEventListener('cancel', onCancel);
      dialog.removeEventListener('keydown', onKeyDown);
    };
  }, [closeLightbox, prevPhoto, nextPhoto]);

  const handleAbortToHome = () => {
    void closeTopLayerDialog(warnDialogRef.current).then(() => {
      navigateWithTransition(navigate, '/');
    });
  };

  const currentPhoto = lightboxIndex !== null ? galleryPhotos[lightboxIndex] : null;

  return (
    <div className="md-gallery-page">
      {/* Native Modal Dialog: Bandwidth Warning */}
      <dialog
        ref={warnDialogRef}
        className="md-dialog-surface"
        closedby="closerequest"
        aria-labelledby={warnTitleId}
      >
        <div className="warn-dialog-body">
          <div className="dialog-icon-box">
            <MaterialIcon name="photo_library" className="dialog-icon" />
          </div>
          <h1 id={warnTitleId} className="md-headline-small dialog-title">
            该页面含有大量图片
          </h1>
          <p className="md-body-medium dialog-desc">
            预估需要消耗 &gt;30MB 流量，请确认是否继续加载？
          </p>
          <div className="dialog-actions">
            <button
              type="button"
              className="md-btn md-btn--text"
              autoFocus
              onClick={handleAbortToHome}
            >
              返回首页
            </button>
            <button
              type="button"
              className="md-btn md-btn--filled"
              onClick={() => setShowWarn(false)}
            >
              继续浏览
            </button>
          </div>
        </div>
      </dialog>

      {/* Main Gallery Grid */}
      {!showWarn ? (
        <div className="page-container">
          <header className="page-header">
            <h1 id="main-heading" tabIndex={-1} className="md-display-small page-title">
              画廊
            </h1>
            <span className="md-assist-chip secondary">
              <MaterialIcon name="photo_library" small />
              {galleryPhotos.length} 张照片
            </span>
          </header>

          <div className="md-photo-grid">
            {galleryPhotos.map((photo, idx) => {
              const isLoaded = Boolean(loadedThumbs[photo.id]);
              return (
                <button
                  key={photo.id}
                  type="button"
                  className={`md-photo-card md-card-tonal interactive md-card-interactive md-state-layer${
                    photo.spanTwo ? ' span-2' : ''
                  }`}
                  onClick={() => {
                    setLightboxLoading(true);
                    setLightboxIndex(idx);
                  }}
                >
                  <div className="photo-media-box">
                    {!isLoaded ? <div className="photo-shimmer" aria-hidden="true" /> : null}
                    <img
                      src={photo.thumbnailUrl ?? photo.imageUrl}
                      alt={photo.description}
                      className={`photo-img${isLoaded ? ' loaded' : ''}`}
                      loading="lazy"
                      decoding="async"
                      onLoad={() => setLoadedThumbs((prev) => ({ ...prev, [photo.id]: true }))}
                      onError={() => setLoadedThumbs((prev) => ({ ...prev, [photo.id]: true }))}
                    />
                  </div>

                  <div className="photo-caption-bar">
                    <span className="md-assist-chip photo-date-chip">{photo.date}</span>
                    <span className="photo-caption md-body-large">{photo.description}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      ) : null}

      {/* Native Modal Lightbox Dialog */}
      <dialog
        ref={lightboxDialogRef}
        className="md-dialog-surface md-lightbox-modal"
        closedby="any"
        aria-label="图片预览"
      >
        {currentPhoto && lightboxIndex !== null ? (
          <div className="lightbox-shell">
            <div className="lightbox-topbar">
              <span className="md-assist-chip secondary">
                {lightboxIndex + 1} / {galleryPhotos.length}
              </span>
              <div className="lightbox-top-actions">
                <a
                  href={currentPhoto.imageUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="md-icon-btn tonal"
                  aria-label="在新标签页打开原图"
                >
                  <MaterialIcon name="open_in_new" />
                </a>
                <button
                  type="button"
                  className="md-icon-btn tonal"
                  aria-label="关闭预览"
                  autoFocus
                  onClick={closeLightbox}
                >
                  <MaterialIcon name="close" />
                </button>
              </div>
            </div>

            <div className="lightbox-stage">
              <button
                type="button"
                className="md-icon-btn tonal lb-nav-btn"
                aria-label="上一张"
                onClick={prevPhoto}
              >
                <MaterialIcon name="chevron_left" />
              </button>

              <div className="lightbox-image-wrap">
                {lightboxLoading ? (
                  <div className="lb-spinner" role="status" aria-label="加载原图中">
                    <MaterialIcon name="progress_activity" className="lb-spin-icon" />
                  </div>
                ) : null}
                <img
                  key={currentPhoto.imageUrl}
                  src={currentPhoto.imageUrl}
                  alt={currentPhoto.description}
                  className="lightbox-img"
                  onLoad={() => setLightboxLoading(false)}
                  onError={() => setLightboxLoading(false)}
                />
              </div>

              <button
                type="button"
                className="md-icon-btn tonal lb-nav-btn"
                aria-label="下一张"
                onClick={nextPhoto}
              >
                <MaterialIcon name="chevron_right" />
              </button>
            </div>

            <div className="lightbox-caption-bar">
              <span className="md-assist-chip">{currentPhoto.date}</span>
              <p className="md-body-large lb-desc">{currentPhoto.description}</p>
            </div>
          </div>
        ) : null}
      </dialog>

      <VisitCounter />
    </div>
  );
}
