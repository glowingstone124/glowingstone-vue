import type { MouseEvent } from 'react';
import { Link, useNavigate, type LinkProps } from 'react-router';
import { navigateWithTransition } from '@/lib/viewTransition';

interface TransitionLinkProps extends LinkProps {
  onBeforeNavigate?: () => void;
}

/**
 * React Router `<Link>` enhanced with native `document.startViewTransition()`
 * and accessible focus routing on destination views.
 */
export function TransitionLink({
  to,
  onClick,
  onBeforeNavigate,
  replace,
  state,
  preventScrollReset,
  target,
  ...rest
}: TransitionLinkProps) {
  const navigate = useNavigate();

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (
      e.defaultPrevented ||
      e.button !== 0 ||
      target === '_blank' ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey
    ) {
      return;
    }

    e.preventDefault();
    onBeforeNavigate?.();
    navigateWithTransition(navigate, to, { replace, state, preventScrollReset });
  };

  return (
    <Link
      to={to}
      target={target}
      replace={replace}
      state={state}
      preventScrollReset={preventScrollReset}
      onClick={handleClick}
      {...rest}
    />
  );
}
