import { flushSync } from 'react-dom';
import type { NavigateFunction, NavigateOptions, To } from 'react-router';

/**
 * Triggers an SPA navigation wrapped in `document.startViewTransition()` when supported
 * and motion is not reduced, then routes focus to the new page's primary heading.
 */
export function navigateWithTransition(
  navigate: NavigateFunction,
  to: To,
  options?: NavigateOptions,
): void {
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  const focusMainHeading = () => {
    requestAnimationFrame(() => {
      const target = document.getElementById('main-heading') ?? document.getElementById('main-content');
      target?.focus({ preventScroll: false });
    });
  };

  if (typeof document === 'undefined' || !document.startViewTransition || prefersReduced) {
    navigate(to, options);
    focusMainHeading();
    return;
  }

  const transition = document.startViewTransition(() => {
    flushSync(() => {
      navigate(to, options);
    });
  });

  transition.finished.finally(() => {
    document.querySelectorAll<HTMLElement>('[data-vt-active]').forEach((el) => {
      el.style.viewTransitionName = '';
      el.removeAttribute('data-vt-active');
    });
    focusMainHeading();
  });
}
