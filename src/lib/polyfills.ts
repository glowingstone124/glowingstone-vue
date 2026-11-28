let polyfillsInitialized = false;

/**
 * Conditionally loads platform polyfills only when native browser support is missing.
 */
export function initConditionalPolyfills(): void {
  if (polyfillsInitialized || typeof window === 'undefined') return;
  polyfillsInitialized = true;

  if (!Object.hasOwn(HTMLElement.prototype, 'popover')) {
    void import('@oddbird/popover-polyfill');
  }
}
