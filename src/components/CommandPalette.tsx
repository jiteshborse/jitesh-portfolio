import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Copy, Download, Moon, Sun, Terminal } from 'lucide-react';
import { PROFILE, RESUMES, SOCIALS } from '../data/portfolio';

interface CommandItem {
  id: string;
  group: 'GO TO' | 'ACTION';
  label: string;
  hint: string;
  run: () => void;
}

interface CommandPaletteProps {
  onClose: () => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onCopyEmail: () => void;
}

export function CommandPalette({
  onClose,
  theme,
  onToggleTheme,
  onCopyEmail,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const items: CommandItem[] = useMemo(() => {
    const jump = (id: string) => {
      onClose();
      if (id === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }
    };

    const goToItems: CommandItem[] = [
      { id: 'go-top', group: 'GO TO', label: 'Top (Hero)', hint: '#top', run: () => jump('top') },
      { id: 'go-work', group: 'GO TO', label: 'Field work (5 Projects + Ledger)', hint: '#work', run: () => jump('work') },
      { id: 'go-exp', group: 'GO TO', label: 'Deployments (Experience & Edu)', hint: '#experience', run: () => jump('experience') },
      { id: 'go-trade', group: 'GO TO', label: 'Trading desk (Forex, XAUUSD & Prop Firms)', hint: '#trading', run: () => jump('trading') },
      { id: 'go-stack', group: 'GO TO', label: 'Toolkit (Engineering & Trading Skills)', hint: '#stack', run: () => jump('stack') },
      { id: 'go-notes', group: 'GO TO', label: 'Writing & lab (Substack, X & Reddit)', hint: '#off-duty', run: () => jump('off-duty') },
      { id: 'go-contact', group: 'GO TO', label: 'Write to me (Contact & Elsewhere)', hint: '#contact', run: () => jump('contact') },
    ];

    const actionItems: CommandItem[] = [
      {
        id: 'act-copy',
        group: 'ACTION',
        label: `Copy email (${PROFILE.email})`,
        hint: 'clipboard',
        run: () => {
          onCopyEmail();
          onClose();
        },
      },
      ...RESUMES.map((doc) => ({
        id: `act-resume-${doc.id}`,
        group: 'ACTION' as const,
        label: `Open ${doc.label} (${doc.roleTag} PDF)`,
        hint: 'pdf',
        run: () => {
          window.open(doc.url, '_blank', 'noopener,noreferrer');
          onClose();
        },
      })),
      {
        id: 'act-theme',
        group: 'ACTION',
        label: `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`,
        hint: 'theme',
        run: () => {
          onToggleTheme();
          onClose();
        },
      },
      ...SOCIALS.map((s) => ({
        id: `act-${s.name.toLowerCase()}`,
        group: 'ACTION' as const,
        label: `Open ${s.name} (${s.handle})`,
        hint: 'link',
        run: () => {
          window.open(s.url, '_blank', 'noopener,noreferrer');
          onClose();
        },
      })),
    ];

    return [...goToItems, ...actionItems];
  }, [onClose, onCopyEmail, onToggleTheme, theme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    const timer = setTimeout(() => inputRef.current?.focus(), 10);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].run();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [filtered, activeIndex, onClose]);

  const goTo = filtered.filter((i) => i.group === 'GO TO');
  const actions = filtered.filter((i) => i.group === 'ACTION');

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-start justify-center pt-[12vh] px-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
    >
      <div
        className="w-full max-w-xl bg-[#0d0e0c] text-[#ecebe5] border-[1.5px] border-ink shadow-lift overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input */}
        <div className="flex items-center gap-3 px-4 py-3 border-b border-white/15">
          <Terminal size={15} className="text-hazard shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Type a command or search sections..."
            className="w-full bg-transparent text-sm font-mono text-[#ecebe5] placeholder:text-white/40 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="font-mono text-[10px] border border-white/20 px-1.5 py-0.5 text-white/60 hover:text-white"
          >
            ESC
          </button>
        </div>

        {/* Results */}
        <div className="max-h-[55vh] overflow-y-auto p-2 space-y-3">
          {filtered.length === 0 ? (
            <div className="py-8 text-center font-mono text-xs text-white/50">
              No matching commands found.
            </div>
          ) : (
            <>
              {goTo.length > 0 && (
                <div>
                  <div className="px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-white/45">
                    GO TO
                  </div>
                  {goTo.map((item) => {
                    const idx = filtered.indexOf(item);
                    const isSelected = idx === activeIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onMouseEnter={() => setActiveIndex(idx)}
                        onClick={item.run}
                        className={`w-full flex items-center justify-between px-3 py-2 text-left font-mono text-xs transition-colors ${
                          isSelected
                            ? 'bg-hazard text-on-swatch font-semibold'
                            : 'text-[#ecebe5] hover:bg-white/5'
                        }`}
                      >
                        <span>{item.label}</span>
                        <span className={isSelected ? 'text-on-swatch/70' : 'text-white/40'}>
                          {item.hint}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}

              {actions.length > 0 && (
                <div>
                  <div className="px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-white/45">
                    ACTION
                  </div>
                  {actions.map((item) => {
                    const idx = filtered.indexOf(item);
                    const isSelected = idx === activeIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onMouseEnter={() => setActiveIndex(idx)}
                        onClick={item.run}
                        className={`w-full flex items-center justify-between px-3 py-2 text-left font-mono text-xs transition-colors ${
                          isSelected
                            ? 'bg-hazard text-on-swatch font-semibold'
                            : 'text-[#ecebe5] hover:bg-white/5'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          {item.id === 'act-copy' && <Copy size={12} />}
                          {item.id.startsWith('act-resume-') && <Download size={12} />}
                          {item.id === 'act-theme' && (theme === 'dark' ? <Sun size={12} /> : <Moon size={12} />)}
                          {item.id.startsWith('act-') && !item.id.startsWith('act-resume-') && !['act-copy', 'act-theme'].includes(item.id) && (
                            <ArrowUpRight size={12} />
                          )}
                          {item.label}
                        </span>
                        <span className={isSelected ? 'text-on-swatch/70' : 'text-white/40'}>
                          {item.hint}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </>
          )}
        </div>

        {/* Footer Shortcuts */}
        <div className="flex items-center justify-between px-4 py-2 border-t border-white/15 bg-black/40 font-mono text-[10px] text-white/55">
          <div className="flex items-center gap-4">
            <span>↑↓ MOVE</span>
            <span>↵ RUN</span>
            <span>ESC CLOSE</span>
          </div>
          <span>JITESH.WORKBENCH</span>
        </div>
      </div>
    </div>
  );
}
