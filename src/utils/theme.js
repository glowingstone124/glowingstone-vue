import { ref } from 'vue';

export const MD_PALETTES = [
  { id: 'lavender', label: '紫罗兰', swatch: '#6750A4' },
  { id: 'sage', label: '鼠尾草', swatch: '#386A20' },
  { id: 'ocean', label: '海洋青', swatch: '#006874' },
  { id: 'terracotta', label: '陶土红', swatch: '#9C4146' },
];

const PALETTE_KEY = 'glowingstone_md_palette';
const MODE_KEY = 'glowingstone_md_mode';

const validPalettes = new Set(MD_PALETTES.map((p) => p.id));
const validModes = new Set(['system', 'light', 'dark']);

const currentPalette = ref('lavender');
const currentMode = ref('system');

function readStorage(key, fallback, allowed) {
  try {
    const val = window.localStorage.getItem(key);
    if (val && allowed.has(val)) return val;
  } catch (e) {
    // ignore storage errors
  }
  return fallback;
}

function writeStorage(key, value) {
  try {
    window.localStorage.setItem(key, value);
  } catch (e) {
    // ignore storage errors
  }
}

function applyThemeAttributes() {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.setAttribute('data-md-palette', currentPalette.value);
  if (currentMode.value === 'light' || currentMode.value === 'dark') {
    root.setAttribute('data-md-mode', currentMode.value);
  } else {
    root.removeAttribute('data-md-mode');
  }
}

export function initMaterialTheme() {
  currentPalette.value = readStorage(PALETTE_KEY, 'lavender', validPalettes);
  currentMode.value = readStorage(MODE_KEY, 'system', validModes);
  applyThemeAttributes();
}

export function useMaterialTheme() {
  const setPalette = (paletteId) => {
    if (!validPalettes.has(paletteId)) return;
    currentPalette.value = paletteId;
    writeStorage(PALETTE_KEY, paletteId);
    applyThemeAttributes();
  };

  const setMode = (mode) => {
    if (!validModes.has(mode)) return;
    currentMode.value = mode;
    writeStorage(MODE_KEY, mode);
    applyThemeAttributes();
  };

  const isEffectiveDark = () => {
    if (currentMode.value === 'dark') return true;
    if (currentMode.value === 'light') return false;
    return typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-color-scheme: dark)').matches;
  };

  const toggleMode = () => {
    setMode(isEffectiveDark() ? 'light' : 'dark');
  };

  return {
    palettes: MD_PALETTES,
    currentPalette,
    currentMode,
    setPalette,
    setMode,
    toggleMode,
    isEffectiveDark,
  };
}
