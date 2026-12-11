import { useEffect, useState, type CSSProperties } from 'react';
import { ArrowUpRight, FileText, Mail } from 'lucide-react';
import { PROFILE, RESUMES } from '../data/portfolio';
import { BoltedFrame } from './ui/BoltedFrame';

const SPINNER_FRAMES = ['·', '✢', '✳', '✶', '✻', '✽', '✻', '✶', '✳', '✢'];

function formatIST(): string {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return '--:--:--';
  }
}

export function Hero() {
  const [istTime, setIstTime] = useState<string>(() => formatIST());
  const [frameIdx, setFrameIdx] = useState(0);
  const [statusIdx, setStatusIdx] = useState(0);

  useEffect(() => {
    const clockTimer = setInterval(() => setIstTime(formatIST()), 1000);
    const spinTimer = setInterval(() => {
      setFrameIdx((i) => (i + 1) % SPINNER_FRAMES.length);
    }, 140);
    const statusTimer = setInterval(() => {
      setStatusIdx((i) => (i + 1) % PROFILE.statusLines.length);
    }, 4200);
    return () => {
      clearInterval(clockTimer);
      clearInterval(spinTimer);
      clearInterval(statusTimer);
    };
  }, []);

  return (
    <section
      id="top"
      className="min-h-[calc(100svh-3.5rem)] flex flex-col justify-between py-10 sm:py-14 lg:py-16"
    >
      <div className="max-w-6xl w-full mx-auto px-4 sm:px-6 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Monochrome Print Portrait + Tilted Bolted Nameplate */}
          <div
            className="lg:col-span-5 flex flex-col items-center lg:items-start settle"
            style={{ '--i': 0 } as CSSProperties}
          >
            <div className="relative w-full max-w-[340px] sm:max-w-[380px]">
              <BoltedFrame className="portrait-frame bg-print p-3.5 border-[1.5px] border-ink shadow-paper">
                <div className="relative overflow-hidden border border-ink/25 bg-[#1a1b18] aspect-[4/4.2]">
                  <img
                    src={PROFILE.photoUrl}
                    alt={PROFILE.fullName}
                    className="w-full h-full object-cover object-top portrait-print"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute bottom-2 right-2 bg-ink/85 text-paper font-mono text-[9px] uppercase tracking-widest px-1.5 py-0.5"
                  >
                    FIG.01 // DEV+TRADER
                  </div>
                </div>
              </BoltedFrame>

              {/* Overlapping Tilted Bolted Nameplate */}
              <div className="relative -mt-8 sm:-mt-10 mx-2 sm:mx-4 -rotate-2 z-20">
                <BoltedFrame className="bg-ink text-paper border-[1.5px] border-ink px-6 py-4 shadow-lift">
                  <h1 className="font-display-tight text-[2.75rem] sm:text-[3.35rem] text-paper">
                    {PROFILE.fullName}
                  </h1>
                  <div className="mt-1 flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider text-paper/80 tabular-nums">
                    <span>PUNE, IN · {istTime} IST</span>
                    <span className="inline-flex items-center gap-1.5 text-run">
                      <span className="w-1.5 h-1.5 rounded-full bg-run animate-pulse" />
                      ACTIVE
                    </span>
                  </div>
                </BoltedFrame>
              </div>
            </div>
          </div>

          {/* Right Column: Giant Handjet Stack, Lead Copy, CTAs, Claude Status */}
          <div className="lg:col-span-7 space-y-6">
            <div
              className="settle font-display-tight text-[3.4rem] sm:text-[5rem] xl:text-[6.1rem] text-ink"
              style={{ '--i': 1 } as CSSProperties}
            >
              <div>{PROFILE.headlineStack[0]}</div>
              <div>{PROFILE.headlineStack[1]}</div>
              <div>
                <span className="relative inline-block">
                  {PROFILE.headlineStack[2]}
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-1 sm:-bottom-1.5 h-2.5 sm:h-3 bg-signal -rotate-1"
                  />
                </span>
              </div>
            </div>

            <p
              className="settle text-[1.25rem] sm:text-[1.65rem] font-semibold leading-snug text-ink max-w-2xl"
              style={{ '--i': 2 } as CSSProperties}
            >
              I build scalable AI &amp; full-stack software while trading Forex and Gold (XAUUSD) where{' '}
              <mark className="bg-hazard text-on-swatch px-1.5 py-0.5 font-semibold">
                {PROFILE.leadHighlight}
              </mark>
              .
            </p>

            <p
              className="settle text-[15.5px] text-ink-2 max-w-xl leading-relaxed"
              style={{ '--i': 3 } as CSSProperties}
            >
              {PROFILE.bio}
            </p>

            <div
              className="settle flex flex-wrap items-center gap-3 pt-1"
              style={{ '--i': 4 } as CSSProperties}
            >
              {RESUMES.map((doc) => (
                <a
                  key={doc.id}
                  href={doc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 min-h-12 px-4 border-[1.5px] border-ink font-mono text-xs font-semibold uppercase tracking-wider transition-colors ${
                    doc.id === 'developer'
                      ? 'bg-ink text-paper hover:bg-signal hover:border-signal hover:text-white'
                      : 'bg-hazard text-on-swatch hover:bg-signal hover:border-signal hover:text-white'
                  }`}
                >
                  <FileText size={14} />
                  <span>{doc.label}</span>
                  <span className="text-[10px] opacity-75 hidden sm:inline">
                    ({doc.id === 'developer' ? 'Tech' : 'Trading'})
                  </span>
                  <ArrowUpRight size={13} />
                </a>
              ))}

              <a
                href="#contact"
                className="inline-flex items-center gap-2 min-h-12 px-4 border-[1.5px] border-ink bg-card text-ink font-mono text-xs font-semibold uppercase tracking-wider hover:bg-hazard hover:text-on-swatch transition-colors"
              >
                <Mail size={14} />
                Email me
                <ArrowUpRight size={13} />
              </a>

              <a
                href="https://github.com/jiteshborse"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-12 px-4 border-[1.5px] border-ink bg-card text-ink font-mono text-xs font-semibold uppercase tracking-wider hover:bg-hazard hover:text-on-swatch transition-colors"
              >
                GitHub
                <ArrowUpRight size={13} />
              </a>

              <a
                href="https://www.linkedin.com/in/jiteshborse8083/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-12 px-4 border-[1.5px] border-ink bg-card text-ink font-mono text-xs font-semibold uppercase tracking-wider hover:bg-hazard hover:text-on-swatch transition-colors"
              >
                LinkedIn
                <ArrowUpRight size={13} />
              </a>
            </div>

            {/* Claude-Code-inspired Animated Status Line */}
            <div
              className="settle flex items-center gap-2.5 pt-1 font-mono text-xs text-ink-2"
              style={{ '--i': 5 } as CSSProperties}
            >
              <span
                aria-hidden="true"
                className="inline-block w-4 text-center text-base leading-none font-bold"
                style={{ color: '#c15f3c' }}
              >
                {SPINNER_FRAMES[frameIdx]}
              </span>
              <span>{PROFILE.statusLines[statusIdx]}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Typewriter Scroll Cue */}
      <div className="max-w-6xl w-full mx-auto px-4 sm:px-6 pt-8 text-center">
        <a
          href="#work"
          className="inline-block font-type text-sm sm:text-base text-ink-3 hover:text-signal-ink transition-colors"
        >
          field work &amp; trading desk below ↓
        </a>
      </div>
    </section>
  );
}
