import { render, screen, fireEvent } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { MaterialThemeProvider } from '@/lib/theme';
import { useMaterialTheme } from '@/lib/themeContext';

function ThemeProbe() {
  const { palette, mode, effectiveDark, setPalette, setMode, toggleMode } = useMaterialTheme();
  return (
    <div>
      <span data-testid="palette">{palette}</span>
      <span data-testid="mode">{mode}</span>
      <span data-testid="effective-dark">{String(effectiveDark)}</span>
      <button type="button" onClick={() => setPalette('ocean')}>
        Ocean
      </button>
      <button type="button" onClick={() => setMode('dark')}>
        Dark
      </button>
      <button type="button" onClick={() => setMode('system')}>
        System
      </button>
      <button type="button" onClick={toggleMode}>
        Toggle
      </button>
    </div>
  );
}

describe('MaterialThemeProvider', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.removeAttribute('data-md-mode');
    document.documentElement.removeAttribute('data-md-palette');
    document.head.innerHTML = '<meta name="color-scheme" content="light dark">';
  });

  it('tracks system default without pinning localStorage and updates meta color-scheme on toggle', () => {
    render(
      <MaterialThemeProvider>
        <ThemeProbe />
      </MaterialThemeProvider>,
    );

    expect(screen.getByTestId('palette')).toHaveTextContent('lavender');
    expect(screen.getByTestId('mode')).toHaveTextContent('system');
    expect(localStorage.getItem('glowingstone_md_mode')).toBeNull();

    // First toggle moves away from light OS default -> dark pinned
    fireEvent.click(screen.getByRole('button', { name: 'Toggle' }));
    expect(screen.getByTestId('mode')).toHaveTextContent('dark');
    expect(localStorage.getItem('glowingstone_md_mode')).toBe('dark');
    expect(document.querySelector('meta[name="color-scheme"]')).toHaveAttribute('content', 'dark');

    // Second toggle targets light (matches OS default) -> removes override back to system
    fireEvent.click(screen.getByRole('button', { name: 'Toggle' }));
    expect(screen.getByTestId('mode')).toHaveTextContent('system');
    expect(localStorage.getItem('glowingstone_md_mode')).toBeNull();
    expect(document.querySelector('meta[name="color-scheme"]')).toHaveAttribute(
      'content',
      'light dark',
    );
  });

  it('persists palette switches cleanly', () => {
    render(
      <MaterialThemeProvider>
        <ThemeProbe />
      </MaterialThemeProvider>,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Ocean' }));
    expect(screen.getByTestId('palette')).toHaveTextContent('ocean');
    expect(document.documentElement).toHaveAttribute('data-md-palette', 'ocean');
    expect(localStorage.getItem('glowingstone_md_palette')).toBe('ocean');
  });
});
