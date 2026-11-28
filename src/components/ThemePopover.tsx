import { useId } from 'react';
import { useMaterialTheme, type ThemeMode } from '@/lib/themeContext';
import { MaterialIcon } from './MaterialIcon';

interface ThemePopoverProps {
  buttonLabel?: string;
}

/**
 * Button-revealing-a-button-group popover built with native `[popover="auto"]`,
 * implicit `popoverTarget` anchoring, and CSS Anchor Positioning (`position-area`).
 */
export function ThemePopover({ buttonLabel = '切换主题配色与显示模式' }: ThemePopoverProps) {
  const popoverId = useId();
  const { palettes, palette, mode, systemDark, setPalette, setMode } = useMaterialTheme();

  const systemDetail = systemDark ? '当前深色' : '当前浅色';
  const modeOptions: Array<{ value: ThemeMode; label: string }> = [
    { value: 'system', label: `系统 (${systemDetail})` },
    { value: 'light', label: '浅色' },
    { value: 'dark', label: '深色' },
  ];

  return (
    <>
      <button
        type="button"
        className="md-icon-btn"
        popoverTarget={popoverId}
        popoverTargetAction="toggle"
        aria-label={buttonLabel}
      >
        <MaterialIcon name="palette" />
      </button>

      <div id={popoverId} popover="auto" className="md-palette-popover">
        <div>
          <div className="palette-section-title md-label-large">Material You 配色</div>
          <div className="palette-swatch-list">
            {palettes.map((pal) => {
              const selected = palette === pal.id;
              return (
                <button
                  key={pal.id}
                  type="button"
                  className={`md-chip palette-chip${selected ? ' selected' : ''}`}
                  aria-pressed={selected}
                  onClick={() => setPalette(pal.id)}
                >
                  <span
                    className="swatch-dot"
                    style={{ backgroundColor: pal.swatch }}
                    aria-hidden="true"
                  />
                  <span>{pal.label}</span>
                  {selected ? <MaterialIcon name="check" small /> : null}
                </button>
              );
            })}
          </div>
        </div>

        <hr className="md-divider" />

        <div>
          <div className="palette-section-title md-label-large">显示模式</div>
          <div className="md-segmented-group mode-segmented" role="group" aria-label="显示模式">
            {modeOptions.map((opt) => {
              const selected = mode === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  className={`md-segmented-btn${selected ? ' selected' : ''}`}
                  aria-pressed={selected}
                  onClick={() => setMode(opt.value)}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}
