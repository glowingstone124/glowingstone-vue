import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import {
  MD_PALETTES,
  MaterialThemeContext,
  type MaterialThemeContextValue,
  type ThemeMode,
  type ThemePaletteId,
} from './themeContext';

const PALETTE_KEY = 'glowingstone_md_palette';
const MODE_KEY = 'glowingstone_md_mode';

const validPalettes = new Set<ThemePaletteId>(MD_PALETTES.map((p) => p.id));
const validModes = new Set<ThemeMode>(['system', 'light', 'dark']);

function readPaletteStorage(): ThemePaletteId {
  try {
    const val = window.localStorage.getItem(PALETTE_KEY) as ThemePaletteId | null;
    if (val && validPalettes.has(val)) return val;
  } catch {
    // ignore storage errors
  }
  return 'lavender';
}

function readModeStorage(): ThemeMode {
  try {
    const val = window.localStorage.getItem(MODE_KEY) as ThemeMode | null;
    if (val && validModes.has(val) && val !== 'system') return val;
  } catch {
    // ignore storage errors
  }
  return 'system';
}

function writeStorage(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // ignore storage errors
  }
}

function removeStorage(key: string): void {
  try {
    window.localStorage.removeItem(key);
  } catch {
    // ignore storage errors
  }
}

function getSystemPrefersDark(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

function applyThemeToDocument(palette: ThemePaletteId, mode: ThemeMode): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.setAttribute('data-md-palette', palette);

  const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  if (mode === 'light' || mode === 'dark') {
    root.setAttribute('data-md-mode', mode);
    if (meta) meta.content = mode;
  } else {
    root.removeAttribute('data-md-mode');
    if (meta) meta.content = 'light dark';
  }
}

export function MaterialThemeProvider({ children }: { children: ReactNode }) {
  const [palette, setPaletteState] = useState<ThemePaletteId>(() => readPaletteStorage());
  const [mode, setModeState] = useState<ThemeMode>(() => readModeStorage());
  const [systemDark, setSystemDark] = useState<boolean>(() => getSystemPrefersDark());

  useEffect(() => {
    applyThemeToDocument(palette, mode);
  }, [palette, mode]);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onMediaChange = (e: MediaQueryListEvent) => {
      setSystemDark(e.matches);
    };
    mq.addEventListener('change', onMediaChange);

    const onStorage = (e: StorageEvent) => {
      if (e.key === MODE_KEY) {
        setModeState(readModeStorage());
      } else if (e.key === PALETTE_KEY) {
        setPaletteState(readPaletteStorage());
      }
    };
    window.addEventListener('storage', onStorage);

    return () => {
      mq.removeEventListener('change', onMediaChange);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  const effectiveDark = mode === 'dark' || (mode === 'system' && systemDark);

  const setPalette = useCallback((paletteId: ThemePaletteId) => {
    if (!validPalettes.has(paletteId)) return;
    setPaletteState(paletteId);
    writeStorage(PALETTE_KEY, paletteId);
  }, []);

  const setMode = useCallback((nextMode: ThemeMode) => {
    if (!validModes.has(nextMode)) return;
    setModeState(nextMode);
    if (nextMode === 'system') {
      removeStorage(MODE_KEY);
    } else {
      writeStorage(MODE_KEY, nextMode);
    }
  }, []);

  const toggleMode = useCallback(() => {
    const targetScheme: 'light' | 'dark' = effectiveDark ? 'light' : 'dark';
    const currentSystemScheme: 'light' | 'dark' = getSystemPrefersDark() ? 'dark' : 'light';
    if (targetScheme === currentSystemScheme) {
      setMode('system');
    } else {
      setMode(targetScheme);
    }
  }, [effectiveDark, setMode]);

  const value = useMemo<MaterialThemeContextValue>(
    () => ({
      palettes: MD_PALETTES,
      palette,
      mode,
      systemDark,
      effectiveDark,
      setPalette,
      setMode,
      toggleMode,
    }),
    [palette, mode, systemDark, effectiveDark, setPalette, setMode, toggleMode],
  );

  return <MaterialThemeContext.Provider value={value}>{children}</MaterialThemeContext.Provider>;
}
