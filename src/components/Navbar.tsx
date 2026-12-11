import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, ChevronDown, Moon, Search, Sun } from 'lucide-react';
import { NAV_SECTIONS, PROFILE, RESUMES } from '../data/portfolio';

interface NavbarProps {
  activeSection: string;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onOpenCommand: () => void;
}

export function Navbar({
  activeSection,
  theme,
  onToggleTheme,
  onOpenCommand,
}: NavbarProps) {
  const [resumeMenuOpen, setResumeMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!resumeMenuOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setResumeMenuOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setResumeMenuOpen(false);
    };
    window.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleEscape);
    return () => {
      window.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleEscape);
    };
  }, [resumeMenuOpen]);

  return (
    <header className="sticky top-0 z-50 h-14 border-b-[1.5px] border-ink bg-paper/95 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto h-full px-3 sm:px-6 flex items-center justify-between gap-2">
        {/* Left Brand Mark with Figma-style selection box on hover */}
        <a
          href="#top"
          className="selection-box hidden md:inline-flex items-center gap-2 px-2 py-1 focus:outline-none"
          aria-label="Scroll to top"
        >
          <span className="font-display-tight text-[1.7rem] text-ink tracking-normal">
            {PROFILE.brandShort}
          </span>
          <span className="rounded-[3px] border-[1.5px] border-ink bg-card px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-ink">
            {PROFILE.brandTag}
          </span>

          {/* Figma selection bounding frame */}
          <span
            aria-hidden="true"
            className="sel-frame absolute -inset-1 border-[1.5px] border-select"
          >
            <span className="absolute -top-5 -left-[1.5px] bg-select text-white font-mono text-[9px] leading-none px-1.5 py-0.5 whitespace-nowrap">
              TEXT · JB · navbar.tsx
            </span>
            <span className="absolute -top-1 -left-1 w-1.5 h-1.5 bg-white border border-select" />
            <span className="absolute -top-1 -right-1 w-1.5 h-1.5 bg-white border border-select" />
            <span className="absolute -bottom-1 -left-1 w-1.5 h-1.5 bg-white border border-select" />
            <span className="absolute -bottom-1 -right-1 w-1.5 h-1.5 bg-white border border-select" />
          </span>
        </a>

        {/* Center Folder-Tab Navigation */}
        <nav
          aria-label="Sections"
          className="flex items-stretch h-full overflow-x-auto overflow-y-hidden lg:overflow-visible no-scrollbar"
        >
          {NAV_SECTIONS.map((sec) => {
            const isActive = activeSection === sec.id;
            return (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                className={`relative flex items-center px-2 sm:px-2.5 xl:px-3 font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider whitespace-nowrap transition-colors ${
                  isActive
                    ? 'bg-card text-ink border-x-[1.5px] border-ink lg:-mb-[1.5px] lg:pb-[1.5px] z-10'
                    : 'text-ink-2 hover:text-ink'
                }`}
              >
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute top-0 left-0 right-0 h-[3px] bg-hazard"
                  />
                )}
                <span className="hidden lg:inline">{sec.label}</span>
                <span className="lg:hidden">{sec.shortLabel}</span>
              </a>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenCommand}
            className="hidden sm:inline-flex items-center gap-2 h-8 px-2.5 border-[1.5px] border-ink bg-card text-ink font-mono text-[11px] hover:bg-hazard hover:text-on-swatch transition-colors"
            aria-label="Open command menu"
          >
            <Search size={12} />
            <span className="text-ink-3 hidden md:inline">portfolio</span>
            <kbd className="border border-rule bg-paper px-1 py-0.5 text-[10px] leading-none text-ink">
              Ctrl K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            className="w-8 h-8 border-[1.5px] border-ink bg-card text-ink hover:bg-hazard hover:text-on-swatch flex items-center justify-center transition-colors"
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
          </button>

          {/* Dual-Resume Dropdown */}
          <div className="relative" ref={menuRef}>
            <button
              type="button"
              onClick={() => setResumeMenuOpen((o) => !o)}
              aria-expanded={resumeMenuOpen}
              aria-haspopup="menu"
              className="inline-flex items-center gap-1 h-8 px-2.5 sm:px-3 border-[1.5px] border-ink bg-ink text-paper font-mono text-[11px] font-semibold uppercase tracking-wider hover:bg-signal hover:border-signal hover:text-white transition-colors"
            >
              <ArrowDown size={12} />
              <span className="hidden sm:inline">RÉSUMÉS</span>
              <span className="sm:hidden">CVs</span>
              <ChevronDown
                size={12}
                className={`transition-transform ${resumeMenuOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {resumeMenuOpen && (
              <div
                role="menu"
                aria-label="Select resume profile"
                className="absolute right-0 mt-2 w-72 border-[1.5px] border-ink bg-card shadow-lift z-50 divide-y divide-rule"
              >
                <div className="px-3 py-2 bg-paper font-mono text-[10px] uppercase tracking-widest text-ink-3">
                  SELECT PROFILE RESUME (PDF)
                </div>
                {RESUMES.map((doc) => (
                  <div key={doc.id} className="p-3 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-ink">
                        {doc.label}
                      </span>
                      <span
                        className={`font-mono text-[10px] font-semibold px-1.5 py-0.5 border border-ink ${
                          doc.id === 'developer'
                            ? 'bg-steel text-on-swatch'
                            : 'bg-hazard text-on-swatch'
                        }`}
                      >
                        {doc.roleTag}
                      </span>
                    </div>
                    <p className="text-[11px] text-ink-2 leading-snug">
                      {doc.highlights}
                    </p>
                    <div className="flex items-center gap-2 pt-0.5">
                      <a
                        href={doc.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setResumeMenuOpen(false)}
                        className="flex-1 inline-flex items-center justify-center gap-1 border-[1.5px] border-ink bg-ink text-paper px-2.5 py-1.5 font-mono text-[11px] font-semibold hover:bg-signal hover:border-signal hover:text-white transition-colors"
                      >
                        View PDF <ArrowUpRight size={12} />
                      </a>
                      <a
                        href={doc.url}
                        download={doc.fileName}
                        onClick={() => setResumeMenuOpen(false)}
                        className="inline-flex items-center justify-center gap-1 border-[1.5px] border-ink bg-paper text-ink px-2.5 py-1.5 font-mono text-[11px] font-semibold hover:bg-hazard hover:text-on-swatch transition-colors"
                        title={`Download ${doc.label}`}
                      >
                        <ArrowDown size={12} />
                        Save
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
