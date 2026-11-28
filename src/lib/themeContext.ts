import { createContext, useContext } from 'react';

export type ThemePaletteId = 'lavender' | 'sage' | 'ocean' | 'terracotta';
export type ThemeMode = 'system' | 'light' | 'dark';

export interface PaletteOption {
  id: ThemePaletteId;
  label: string;
  swatch: string;
}

export const MD_PALETTES: readonly PaletteOption[] = [
  { id: 'lavender', label: '紫罗兰', swatch: '#6750A4' },
  { id: 'sage', label: '鼠尾草', swatch: '#386A20' },
  { id: 'ocean', label: '海洋青', swatch: '#006874' },
  { id: 'terracotta', label: '陶土红', swatch: '#9C4146' },
] as const;

export interface MaterialThemeContextValue {
  palettes: readonly PaletteOption[];
  palette: ThemePaletteId;
  mode: ThemeMode;
  systemDark: boolean;
  effectiveDark: boolean;
  setPalette: (paletteId: ThemePaletteId) => void;
  setMode: (mode: ThemeMode) => void;
  toggleMode: () => void;
}

export const MaterialThemeContext = createContext<MaterialThemeContextValue | null>(null);

export function useMaterialTheme(): MaterialThemeContextValue {
  const ctx = useContext(MaterialThemeContext);
  if (!ctx) {
    throw new Error('useMaterialTheme must be used within MaterialThemeProvider');
  }
  return ctx;
}
