import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Copy, Moon, Search, Sun, Terminal, X } from 'lucide-react';
import { NAV_PAGES, PROFILE, PROJECTS } from '../../data/portfolioData';
import { useHciSettings } from '../../context/HciSettingsContext';
import { useToast } from '../../context/ToastContext';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

interface PaletteCommand {
  id: string;
  label: string;
  category: string;
  hint: string;
  run: () => void;
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useHciSettings();
  const { showToast } = useToast();
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);

  const commands = useMemo<PaletteCommand[]>(() => {
    const pageCommands: PaletteCommand[] = NAV_PAGES.map((p) => ({
      id: `nav-${p.path}`,
      label: `Go to ${p.label}`,
      category: 'Navigation',
      hint: p.path,
      run: () => navigate(p.path),
    }));

    const projectCommands: PaletteCommand[] = PROJECTS.map((proj) => ({
      id: `proj-${proj.slug}`,
      label: `Case Study: ${proj.title}`,
      category: 'Projects',
      hint: proj.badge,
      run: () => navigate(`/works/${proj.slug}`),
    }));

    const actionCommands: PaletteCommand[] = [
      {
        id: 'act-settings',
        label: 'Open Display Settings',
        category: 'Action',
        hint: 'Preferences',
        run: () => navigate('/settings'),
      },
      {
        id: 'act-theme',
        label: `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`,
        category: 'Action',
        hint: 'Theme',
        run: () => {
          toggleTheme();
          showToast(`Switched theme to ${theme === 'dark' ? 'Light' : 'Dark'} mode`);
        },
      },
      {
        id: 'act-email',
        label: `Copy Email (${PROFILE.email})`,
        category: 'Action',
        hint: 'Clipboard',
        run: () => {
          navigator.clipboard?.writeText(PROFILE.email);
          showToast(`Copied ${PROFILE.email}`);
        },
      },
      {
        id: 'act-phone',
        label: `Copy Phone (${PROFILE.phone})`,
        category: 'Action',
        hint: 'Clipboard',
        run: () => {
          navigator.clipboard?.writeText(PROFILE.phone);
          showToast(`Copied ${PROFILE.phone}`);
        },
      },
    ];

    return [...pageCommands, ...projectCommands, ...actionCommands];
  }, [navigate, theme, toggleTheme, showToast]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) =>
        c.label.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q) ||
        c.hint.toLowerCase().includes(q)
    );
  }, [commands, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[selectedIndex]) {
        e.preventDefault();
        filtered[selectedIndex].run();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, filtered, selectedIndex, onClose]);

  if (!open) return null;

  return (
    <div
      className="palette-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Command Language Navigation Palette"
    >
      <div className="palette-dialog" onClick={(e) => e.stopPropagation()}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            padding: '0.9rem 1.1rem',
            borderBottom: '1px solid var(--border-subtle)',
          }}
        >
          <Terminal size={18} color="var(--accent-primary)" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a page, project, or action (e.g. 'wedrive', 'light', 'email')..."
            style={{
              flex: 1,
              background: 'transparent',
              border: 'none',
              color: 'var(--text-primary)',
              fontSize: '0.96rem',
              outline: 'none',
            }}
            aria-label="Search commands"
          />
          <button
            type="button"
            className="btn-circle btn-circle-sm btn-icon"
            onClick={onClose}
            aria-label="Close command palette"
          >
            <X size={15} />
          </button>
        </div>

        <div style={{ maxHeight: '360px', overflowY: 'auto', padding: '0.55rem' }}>
          {filtered.length === 0 ? (
            <div style={{ padding: '2rem 1rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              <Search size={20} style={{ marginBottom: '0.45rem' }} />
              <div>No matching commands for &quot;{query}&quot;</div>
            </div>
          ) : (
            filtered.map((cmd, idx) => {
              const active = idx === selectedIndex;
              return (
                <button
                  key={cmd.id}
                  type="button"
                  className={`palette-option ${active ? 'is-active' : ''}`}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  onClick={() => {
                    cmd.run();
                    onClose();
                  }}
                >
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.9rem', fontWeight: 600 }}>
                    {cmd.id === 'act-theme' ? (
                      theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />
                    ) : cmd.category === 'Action' ? (
                      <Copy size={15} />
                    ) : (
                      <ArrowRight size={15} color="var(--accent-secondary)" />
                    )}
                    {cmd.label}
                  </span>
                  <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                    {cmd.category} · {cmd.hint}
                  </span>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
