import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Menu, Moon, Search, Settings, Sun, X } from 'lucide-react';
import { NAV_PAGES, PROFILE } from '../../data/portfolioData';
import { useHciSettings } from '../../context/HciSettingsContext';

interface NavbarProps {
  onOpenPalette: () => void;
}

export function Navbar({ onOpenPalette }: NavbarProps) {
  const { theme, toggleTheme, reducedMotion } = useHciSettings();
  const { pathname } = useLocation();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isNavActive = (path: string) => {
    if (path === '/') return pathname === '/';
    if (path === '/works') {
      return pathname === '/works' || pathname.startsWith('/works/') || pathname === '/case-study';
    }
    return pathname === path;
  };

  return (
    <header className={`site-header glass-surface ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="navbar-inner">
        <NavLink to="/" className="brand-link" onClick={() => setDrawerOpen(false)}>
          <span className="avatar-circle brand-avatar" aria-hidden="true">
            <img
              src={PROFILE.gradPhoto}
              alt=""
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: '50% 18%',
                transform: 'scale(1.24)',
              }}
            />
          </span>
          <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1 }}>
            <span style={{ fontSize: '0.96rem', fontWeight: 700 }}>{PROFILE.shortName}</span>
            <span
              className="mono"
              style={{ fontSize: '0.68rem', color: 'var(--text-muted)', fontWeight: 500 }}
            >
              UTeM · Software Dev
            </span>
          </span>
        </NavLink>

        <nav className="nav-links nav-links-desktop" aria-label="Primary Portfolio Navigation">
          {NAV_PAGES.map((item) => {
            const active = isNavActive(item.path);
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={`btn-pill nav-item nav-item-motion ${active ? 'nav-item-active' : ''}`}
                aria-current={active ? 'page' : undefined}
              >
                {active && (
                  <motion.span
                    layoutId="nav-pill-active"
                    className="nav-pill-bg"
                    aria-hidden="true"
                    transition={
                      reducedMotion
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 420, damping: 32 }
                    }
                  />
                )}
                <span style={{ position: 'relative', zIndex: 2 }}>{item.short}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="btn-circle btn-circle-md btn-icon"
            onClick={onOpenPalette}
            aria-label="Search & Quick Jump (Ctrl+K or Command+K)"
            title="Quick Search (⌘K)"
          >
            <Search size={17} />
          </button>

          <NavLink
            to="/settings"
            onClick={() => setDrawerOpen(false)}
            className={`btn-circle btn-circle-md ${
              isNavActive('/settings') ? 'btn-primary nav-item-active' : 'btn-icon'
            }`}
            aria-label="Interface Settings"
            aria-current={isNavActive('/settings') ? 'page' : undefined}
            title="Interface Settings"
          >
            <Settings size={17} />
          </NavLink>

          <button
            type="button"
            className="btn-circle btn-circle-md btn-icon"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>

          <button
            type="button"
            className="btn-circle btn-circle-md btn-icon mobile-menu-btn"
            onClick={() => setDrawerOpen((prev) => !prev)}
            aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={drawerOpen}
          >
            {drawerOpen ? <X size={17} /> : <Menu size={17} />}
          </button>
        </div>
      </div>

      {drawerOpen && (
        <nav className="mobile-drawer" aria-label="Mobile Portfolio Navigation">
          {NAV_PAGES.map((item) => {
            const active = isNavActive(item.path);
            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setDrawerOpen(false)}
                className={`btn-pill nav-item ${active ? 'nav-item-active' : ''}`}
                aria-current={active ? 'page' : undefined}
              >
                {item.label}
              </NavLink>
            );
          })}
        </nav>
      )}
    </header>
  );
}
