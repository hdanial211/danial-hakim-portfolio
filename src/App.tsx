import { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { HciSettingsProvider } from './context/HciSettingsContext';
import { ToastProvider } from './context/ToastContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { CommandPalette } from './components/hci/CommandPalette';
import { RecruiterAssistant } from './components/hci/RecruiterAssistant';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { AcademicsPage } from './pages/AcademicsPage';
import { WorksPage } from './pages/WorksPage';
import { CaseStudyPage } from './pages/CaseStudyPage';
import { SettingsPage } from './pages/SettingsPage';
import { ContactPage } from './pages/ContactPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

function PortfolioShell() {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <>
      <ScrollToTop />
      <div className="app-shell">
        <Navbar onOpenPalette={() => setPaletteOpen(true)} />
        <main className="main-container">
          <div key={pathname} className="page-enter">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/academics" element={<AcademicsPage />} />
              <Route path="/works" element={<WorksPage />} />
              <Route path="/works/:slug" element={<CaseStudyPage />} />
              <Route path="/case-study" element={<Navigate to="/works/wedrive" replace />} />
              <Route path="/settings" element={<SettingsPage onOpenPalette={() => setPaletteOpen(true)} />} />
              <Route path="/hci-design" element={<Navigate to="/settings" replace />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </div>
        </main>
        <Footer />
      </div>
      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
      <RecruiterAssistant />
    </>
  );
}

export default function App() {
  return (
    <HciSettingsProvider>
      <ToastProvider>
        <BrowserRouter>
          <PortfolioShell />
        </BrowserRouter>
      </ToastProvider>
    </HciSettingsProvider>
  );
}
