import { ArrowUp, CheckCircle2, GitBranch } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface FooterProps {
  showBackToTop: boolean;
  theme: 'dark' | 'light';
}

export function Footer({ showBackToTop, theme }: FooterProps) {
  return (
    <>
      <footer className="border-t-[1.5px] border-ink bg-card">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-xs text-ink-2">
          <span>
            © 2026 {PROFILE.fullName} · {PROFILE.location}
          </span>
          <span className="text-ink-3">
            Full-Stack · GenAI · Forex &amp; XAUUSD Trader
          </span>
        </div>

        {/* VS Code-style Bottom Status Bar */}
        <div className="border-t border-rule bg-ink text-paper px-4 py-1.5 font-mono text-[10px] sm:text-[11px]">
          <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
            <div className="flex items-center gap-4">
              <span className="inline-flex items-center gap-1 text-hazard font-semibold">
                <GitBranch size={11} /> main
              </span>
              <span className="inline-flex items-center gap-1 text-run">
                <CheckCircle2 size={11} /> 0 TS errors
              </span>
              <span className="hidden sm:inline text-paper/70">
                5 projects · 2 deployments · trading desk
              </span>
            </div>
            <div className="flex items-center gap-4 text-paper/75">
              <span>Theme: {theme.toUpperCase()}</span>
              <span className="hidden sm:inline">Ctrl+K Palette</span>
              <span>{'{}'} TypeScript JSX</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Back To Top Button */}
      {showBackToTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-10 right-4 sm:right-6 z-40 inline-flex items-center gap-1.5 border-[1.5px] border-ink bg-card text-ink px-3 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider shadow-paper hover:bg-hazard hover:text-on-swatch transition-colors"
          aria-label="Back to top"
        >
          <ArrowUp size={13} />
          BACK TO TOP
        </button>
      )}
    </>
  );
}
