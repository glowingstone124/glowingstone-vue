import {
  forwardRef,
  useCallback,
  useEffect,
  useId,
  useImperativeHandle,
  useRef,
  useState,
  type FormEvent,
} from 'react';
import { NavLink, useNavigate } from 'react-router';
import { navigateWithTransition } from '@/lib/viewTransition';
import { MaterialIcon } from './MaterialIcon';

export interface NavDestination {
  path: string;
  name: string;
  icon: string;
}

export interface MobileNavDrawerHandle {
  open: () => void;
  close: () => void;
}

interface MobileNavDrawerProps {
  id: string;
  navItems: readonly NavDestination[];
  onExpandedChange: (expanded: boolean) => void;
}

export const MobileNavDrawer = forwardRef<MobileNavDrawerHandle, MobileNavDrawerProps>(
  function MobileNavDrawer({ id, navItems, onExpandedChange }, ref) {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const scrollerRef = useRef<HTMLDivElement>(null);
    const sheetRef = useRef<HTMLElement>(null);
    const searchInputId = useId();
    const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = useState('');

    const closeDrawer = useCallback(() => {
      const dialog = dialogRef.current;
      const scroller = scrollerRef.current;
      if (!dialog?.open) return;

      if (!scroller || scroller.offsetWidth === 0 || typeof IntersectionObserver === 'undefined') {
        dialog.close();
        onExpandedChange(false);
        return;
      }

      scroller.scrollTo({ left: scroller.offsetWidth, behavior: 'auto' });
    }, [onExpandedChange]);

    const openDrawer = useCallback(async () => {
      const dialog = dialogRef.current;
      const scroller = scrollerRef.current;
      if (!dialog || dialog.open) return;

      dialog.showModal();
      if (scroller) {
        const supportsInitialTarget =
          typeof CSS !== 'undefined' &&
          typeof CSS.supports === 'function' &&
          CSS.supports('scroll-initial-target', 'nearest');

        if (!supportsInitialTarget) {
          scroller.scrollTo({ left: scroller.offsetWidth, behavior: 'instant' });
          await new Promise<void>((resolve) =>
            requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
          );
        }
        scroller.scrollTo({ left: 0, behavior: 'auto' });
      }
      onExpandedChange(true);
    }, [onExpandedChange]);

    useImperativeHandle(
      ref,
      () => ({
        open: () => {
          void openDrawer();
        },
        close: closeDrawer,
      }),
      [openDrawer, closeDrawer],
    );

    useEffect(() => {
      const dialog = dialogRef.current;
      const scroller = scrollerRef.current;
      const sheet = sheetRef.current;
      if (!dialog || !scroller || !sheet) return;

      let observer: IntersectionObserver | undefined;
      if (typeof IntersectionObserver !== 'undefined') {
        const visibleThreshold = 1 / Math.max(1, window.innerWidth);
        observer = new IntersectionObserver(
          (entries) => {
            const entry = entries[entries.length - 1];
            if (!entry) return;
            if (entry.intersectionRatio < visibleThreshold && dialog.open) {
              dialog.close();
              onExpandedChange(false);
            }
            if (entry.intersectionRatio === 1) {
              onExpandedChange(true);
            }
          },
          { root: dialog, threshold: [visibleThreshold, 1] },
        );
        observer.observe(sheet);
      }

      const supportsScrollTimeline =
        typeof CSS !== 'undefined' &&
        typeof CSS.supports === 'function' &&
        CSS.supports('animation-timeline: scroll()');

      const onScroll = () => {
        const width = sheet.offsetWidth || 1;
        const ratio = Math.min(1, Math.max(0, 1 - scroller.scrollLeft / width));
        dialog.style.setProperty('--drawer-backdrop', String(ratio));
      };

      if (!supportsScrollTimeline) {
        scroller.addEventListener('scroll', onScroll, { passive: true });
      }

      const onBackdropClick = (e: globalThis.MouseEvent) => {
        if (!sheet.contains(e.target as Node)) {
          closeDrawer();
        }
      };

      const onCancel = (e: Event) => {
        if (e.cancelable) {
          e.preventDefault();
          closeDrawer();
        }
      };

      const onClose = () => {
        onExpandedChange(false);
      };

      dialog.addEventListener('click', onBackdropClick);
      dialog.addEventListener('cancel', onCancel);
      dialog.addEventListener('close', onClose);

      return () => {
        observer?.disconnect();
        if (!supportsScrollTimeline) {
          scroller.removeEventListener('scroll', onScroll);
        }
        dialog.removeEventListener('click', onBackdropClick);
        dialog.removeEventListener('cancel', onCancel);
        dialog.removeEventListener('close', onClose);
      };
    }, [closeDrawer, onExpandedChange]);

    const closeImmediate = () => {
      const dialog = dialogRef.current;
      if (dialog?.open) {
        dialog.close();
      }
      onExpandedChange(false);
    };

    const handleSearchSubmit = (e: FormEvent) => {
      e.preventDefault();
      const trimmed = searchQuery.trim();
      if (!trimmed) return;
      closeImmediate();
      navigateWithTransition(navigate, `/archive?q=${encodeURIComponent(trimmed)}`);
    };

    return (
      <dialog
        id={id}
        ref={dialogRef}
        className="md-drawer-dialog"
        aria-label="移动端导航"
      >
        <div ref={scrollerRef} className="md-drawer-scroller">
          <nav ref={sheetRef} className="md-drawer-sheet" aria-label="移动端主导航">
            <div className="drawer-header">
              <div className="drawer-brand">
                <img
                  src="https://avatars.githubusercontent.com/u/163746181"
                  alt=""
                  className="drawer-avatar"
                  width={40}
                  height={40}
                />
                <span className="md-title-large drawer-name">Glowingstone</span>
              </div>
              <button
                type="button"
                className="md-icon-btn"
                aria-label="关闭导航菜单"
                autoFocus
                onClick={closeDrawer}
              >
                <MaterialIcon name="close" />
              </button>
            </div>

            <div className="drawer-search-wrap">
              <search>
                <form onSubmit={handleSearchSubmit}>
                  <label htmlFor={searchInputId} className="visually-hidden">
                    搜索文章
                  </label>
                  <div className="md-search-bar drawer-search-bar">
                    <MaterialIcon name="search" small />
                    <input
                      id={searchInputId}
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="搜索文章..."
                    />
                  </div>
                </form>
              </search>
            </div>

            <hr className="md-divider" />

            <ul className="drawer-list">
              {navItems.map((item) => (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    end={item.path === '/'}
                    className="drawer-item md-state-layer"
                    onClick={(e) => {
                      e.preventDefault();
                      closeImmediate();
                      navigateWithTransition(navigate, item.path);
                    }}
                  >
                    {({ isActive }) => (
                      <>
                        <MaterialIcon name={item.icon} filled={isActive} />
                        <span className="md-label-large">{item.name}</span>
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </dialog>
    );
  },
);
