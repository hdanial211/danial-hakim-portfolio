import {
  Activity,
  Check,
  Contrast,
  Eye,
  LayoutGrid,
  Minus,
  Moon,
  Plus,
  RotateCcw,
  Search,
  Sliders,
  Sun,
} from 'lucide-react';
import { DensityMode, useHciSettings } from '../context/HciSettingsContext';
import { useToast } from '../context/ToastContext';

interface SettingsPageProps {
  onOpenPalette: () => void;
}

const FONT_PRESETS = [
  { label: '90% Compact', value: 0.9 },
  { label: '100% Default', value: 1 },
  { label: '110% Large', value: 1.1 },
  { label: '120% Max', value: 1.2 },
];

const DENSITY_OPTIONS: { id: DensityMode; label: string; hint: string }[] = [
  { id: 'compact', label: 'Compact', hint: 'Tighter spacing' },
  { id: 'comfortable', label: 'Comfortable', hint: 'Editorial default' },
  { id: 'spacious', label: 'Spacious', hint: 'Generous breathing room' },
];

export function SettingsPage({ onOpenPalette }: SettingsPageProps) {
  const {
    theme,
    setTheme,
    fontScale,
    setFontScale,
    density,
    setDensity,
    reducedMotion,
    setReducedMotion,
    highContrast,
    setHighContrast,
    resetDefaults,
  } = useHciSettings();
  const { showToast } = useToast();

  const scalePct = Math.round(fontScale * 100);
  const isDefault =
    theme === 'light' &&
    Math.abs(fontScale - 1) < 0.005 &&
    density === 'comfortable' &&
    !reducedMotion &&
    !highContrast;

  const handleReset = () => {
    resetDefaults();
    showToast('Display & interface settings reset to defaults');
  };

  return (
    <div>
      <section>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            flexWrap: 'wrap',
            gap: '1.25rem',
          }}
        >
          <div>
            <div className="index-label">
              <Sliders size={13} /> Preferences &amp; Display
            </div>
            <h1 className="page-title">
              Interface{' '}
              <span style={{ fontStyle: 'italic', color: 'var(--accent-primary)' }}>Settings</span>
            </h1>
            <p className="lead-copy">
              Customize theme contrast, reading scale, spacing density, and motion preferences live
              across every page. Changes save automatically in your browser.
            </p>
          </div>

          <button
            type="button"
            className="btn-pill btn-secondary"
            onClick={handleReset}
            disabled={isDefault}
            style={{ opacity: isDefault ? 0.55 : 1, cursor: isDefault ? 'default' : 'pointer' }}
          >
            <RotateCcw size={15} /> {isDefault ? 'Using Defaults' : 'Reset to Defaults'}
          </button>
        </div>
      </section>

      {/* Clean Swiss Editorial Settings Ledger */}
      <section className="rule-section">
        <div className="ledger-list">
          {/* Appearance Theme */}
          <div className="ledger-row" style={{ alignItems: 'center' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, fontSize: '1rem' }}>
                {theme === 'light' ? <Sun size={17} color="var(--accent-primary)" /> : <Moon size={17} color="var(--accent-primary)" />}
                <span>Appearance Mode</span>
              </div>
              <p style={{ margin: '0.3rem 0 0', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                Switch between Daylight Editorial Paper and Obsidian Night.
              </p>
              <div className="mono" style={{ marginTop: '0.4rem', fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                Active contrast: {theme === 'light' ? '16.2:1 (AAA)' : '18.2:1 (AAA)'}
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', justifyContent: 'flex-start' }}>
              <button
                type="button"
                aria-pressed={theme === 'light'}
                className={`btn-pill ${theme === 'light' ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => {
                  setTheme('light');
                  showToast('Appearance switched to Daylight');
                }}
              >
                <Sun size={15} /> Daylight {theme === 'light' && <Check size={14} />}
              </button>
              <button
                type="button"
                aria-pressed={theme === 'dark'}
                className={`btn-pill ${theme === 'dark' ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => {
                  setTheme('dark');
                  showToast('Appearance switched to Obsidian');
                }}
              >
                <Moon size={15} /> Obsidian {theme === 'dark' && <Check size={14} />}
              </button>
            </div>
          </div>

          {/* Border Contrast */}
          <div className="ledger-row" style={{ alignItems: 'center' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, fontSize: '1rem' }}>
                <Contrast size={17} color="var(--accent-primary)" />
                <span>High-Contrast Borders</span>
              </div>
              <p style={{ margin: '0.3rem 0 0', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                Sharpens dividers, card frames, and control outlines for high glare environments.
              </p>
            </div>

            <div>
              <button
                type="button"
                aria-pressed={highContrast}
                className={`btn-pill ${highContrast ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => {
                  const next = !highContrast;
                  setHighContrast(next);
                  showToast(`High-contrast borders ${next ? 'enabled' : 'disabled'}`);
                }}
              >
                {highContrast ? 'High Contrast: On' : 'Standard Borders'}
              </button>
            </div>
          </div>

          {/* Typography Scale */}
          <div className="ledger-row" style={{ alignItems: 'center' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, fontSize: '1rem' }}>
                <Eye size={17} color="var(--accent-primary)" />
                <span>Reading Size</span>
                <span className="mono num-tabular" style={{ fontSize: '0.84rem', color: 'var(--accent-primary)', marginLeft: '0.25rem' }}>
                  {scalePct}%
                </span>
              </div>
              <p style={{ margin: '0.3rem 0 0', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                Scales root typography proportionally across headings, body text, and metadata.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                {FONT_PRESETS.map((preset) => {
                  const active = Math.abs(fontScale - preset.value) < 0.015;
                  return (
                    <button
                      key={preset.label}
                      type="button"
                      aria-pressed={active}
                      className={`btn-pill ${active ? 'btn-primary' : 'btn-secondary'}`}
                      style={{ padding: '0.34rem 0.8rem', minBlockSize: '34px', fontSize: '0.76rem' }}
                      onClick={() => setFontScale(preset.value)}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', maxWidth: '340px' }}>
                <button
                  type="button"
                  className="btn-circle btn-circle-sm btn-icon"
                  onClick={() => setFontScale(fontScale - 0.04)}
                  aria-label="Decrease reading size"
                >
                  <Minus size={14} />
                </button>
                <input
                  type="range"
                  min={0.88}
                  max={1.2}
                  step={0.02}
                  value={fontScale}
                  onChange={(e) => setFontScale(parseFloat(e.target.value))}
                  style={{ flex: 1, accentColor: 'var(--accent-primary)' }}
                  aria-label="Reading size percentage slider"
                />
                <button
                  type="button"
                  className="btn-circle btn-circle-sm btn-icon"
                  onClick={() => setFontScale(fontScale + 0.04)}
                  aria-label="Increase reading size"
                >
                  <Plus size={14} />
                </button>
              </div>
            </div>
          </div>

          {/* Layout Spacing Density */}
          <div className="ledger-row" style={{ alignItems: 'center' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, fontSize: '1rem' }}>
                <LayoutGrid size={17} color="var(--accent-primary)" />
                <span>Layout Spacing</span>
              </div>
              <p style={{ margin: '0.3rem 0 0', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                Adjusts vertical rhythm, section spacing, and container padding ({DENSITY_OPTIONS.find((d) => d.id === density)?.hint}).
              </p>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {DENSITY_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={density === opt.id}
                  className={`btn-pill ${density === opt.id ? 'btn-primary' : 'btn-secondary'}`}
                  onClick={() => {
                    setDensity(opt.id);
                    showToast(`Spacing density set to ${opt.label}`);
                  }}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Reduce Motion */}
          <div className="ledger-row" style={{ alignItems: 'center' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, fontSize: '1rem' }}>
                <Activity size={17} color="var(--accent-primary)" />
                <span>Motion &amp; Animations</span>
              </div>
              <p style={{ margin: '0.3rem 0 0', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                Freezes spatial portrait parallax, live terminal typing stream, and 3D flip transitions.
              </p>
            </div>

            <div>
              <button
                type="button"
                aria-pressed={reducedMotion}
                className={`btn-pill ${reducedMotion ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => {
                  const next = !reducedMotion;
                  setReducedMotion(next);
                  showToast(next ? 'Reduced motion enabled' : 'Standard motion restored');
                }}
              >
                {reducedMotion ? 'Reduced Motion: On' : 'Standard Motion'}
              </button>
            </div>
          </div>

          {/* Quick Search Shortcut */}
          <div className="ledger-row" style={{ alignItems: 'center' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, fontSize: '1rem' }}>
                <Search size={17} color="var(--accent-primary)" />
                <span>Quick Search</span>
              </div>
              <p style={{ margin: '0.3rem 0 0', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                Open instant search from any page using the magnifying glass icon or ⌘K / Ctrl+K.
              </p>
            </div>

            <div>
              <button type="button" className="btn-pill btn-secondary" onClick={onOpenPalette}>
                <Search size={14} /> Open Search
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Live Preview Specimen Reflects Settings Immediately */}
      <section className="rule-section">
        <div className="index-label">Live Interface Preview</div>
        <div className="editorial-panel" style={{ borderColor: 'var(--border-strong)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.65rem' }}>
            <span className="meta-kicker">Preview Specimen</span>
            <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
              {theme === 'light' ? 'Daylight' : 'Obsidian'} · {scalePct}% · {density} · {reducedMotion ? 'Static Motion' : 'Full Motion'}
            </span>
          </div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.75rem', fontWeight: 400 }}>
            Readable Typography &amp; Spatial Harmony
          </h2>
          <p style={{ margin: '0.45rem 0 0.85rem', color: 'var(--text-secondary)', fontSize: '0.95rem', maxWidth: '62ch' }}>
            Every control on this page immediately updates global CSS design variables across the portfolio
            and persists locally for your next visit.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
            <span className="spec-token">Instrument Serif</span>
            <span className="spec-token">System SF Pro</span>
            <span className="spec-token">JetBrains Mono</span>
            <span className="spec-token">WCAG AAA</span>
          </div>
        </div>
      </section>
    </div>
  );
}
