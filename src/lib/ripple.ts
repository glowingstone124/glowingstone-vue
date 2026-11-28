const RIPPLE_SELECTOR = [
  '.md-btn',
  '.md-fab',
  '.md-icon-btn',
  '.md-chip',
  '.md-segmented-btn',
  '.rail-indicator',
  '.drawer-item',
  '.md-list-item',
  '.md-card-interactive',
].join(', ');

let initialized = false;

export function initMaterialRipple(): () => void {
  if (initialized || typeof document === 'undefined') return () => {};
  initialized = true;

  const onPointerDown = (event: PointerEvent) => {
    if (event.button !== 0) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const eventTarget = event.target;
    if (!(eventTarget instanceof Element)) return;
    const target = eventTarget.closest<HTMLElement>(RIPPLE_SELECTOR);
    if (!target || (target as HTMLButtonElement).disabled) return;

    const rect = target.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const maxDim = Math.max(rect.width, rect.height);
    const size = maxDim * 2.1;
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;

    const wave = document.createElement('span');
    wave.className = 'md-ripple-wave';
    wave.style.width = `${size}px`;
    wave.style.height = `${size}px`;
    wave.style.left = `${x}px`;
    wave.style.top = `${y}px`;

    target.appendChild(wave);
    wave.addEventListener('animationend', () => wave.remove(), { once: true });
  };

  document.addEventListener('pointerdown', onPointerDown, { passive: true });
  return () => {
    document.removeEventListener('pointerdown', onPointerDown);
    initialized = false;
  };
}
