import { useCallback, useEffect, useState } from 'react';
import { CommandPalette } from './components/CommandPalette';
import { ContactWorkbench } from './components/ContactWorkbench';
import { Deployments } from './components/Deployments';
import { FieldWork } from './components/FieldWork';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { OffDutyTerminal } from './components/OffDutyTerminal';
import { Toolkit } from './components/Toolkit';
import { TradingDesk } from './components/TradingDesk';
import { NAV_SECTIONS, PROFILE } from './data/portfolio';

export function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      const saved = localStorage.getItem('jb-theme');
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // Ignore storage errors
    }
    return 'dark';
  });

  const [activeSection, setActiveSection] = useState<string>('work');
  const [commandOpen, setCommandOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('jb-theme', theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((t) => (t === 'dark' ? 'light' : 'dark'));
  }, []);

  const handleCopyEmail = useCallback(() => {
    navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
    setToast(`Copied ${PROFILE.email}`);
    setTimeout(() => setToast(null), 2400);
  }, []);

  // Global Ctrl+K / Cmd+K shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((o) => !o);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Scroll-spy for folder tabs + floating Back To Top visibility
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setShowBackToTop(y > 550);

      const probe = y + 180;
      for (let i = NAV_SECTIONS.length - 1; i >= 0; i--) {
        const sec = NAV_SECTIONS[i];
        const el = document.getElementById(sec.id);
        if (el && probe >= el.offsetTop) {
          setActiveSection(sec.id);
          return;
        }
      }
      setActiveSection('work');
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col text-ink">
      <Navbar
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenCommand={() => setCommandOpen(true)}
      />

      <main className="flex-1">
        <Hero />
        <FieldWork />
        <Deployments />
        <TradingDesk />
        <Toolkit />
        <OffDutyTerminal />
        <ContactWorkbench onCopyEmail={handleCopyEmail} />
      </main>

      <Footer showBackToTop={showBackToTop} theme={theme} />

      {commandOpen && (
        <CommandPalette
          onClose={() => setCommandOpen(false)}
          theme={theme}
          onToggleTheme={toggleTheme}
          onCopyEmail={handleCopyEmail}
        />
      )}

      {toast && (
        <div
          role="status"
          className="fixed bottom-12 left-1/2 -translate-x-1/2 z-50 border-[1.5px] border-ink bg-hazard text-on-swatch px-4 py-2 font-mono text-xs font-semibold shadow-lift"
        >
          {toast}
        </div>
      )}
    </div>
  );
}

export default App;
