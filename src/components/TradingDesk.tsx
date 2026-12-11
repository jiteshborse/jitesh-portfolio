import { ArrowDown, ArrowUpRight, ShieldCheck, TrendingUp } from 'lucide-react';
import { RESUMES, TRADING_PROFILE } from '../data/portfolio';
import { BoltedFrame, SectionHeader } from './ui/BoltedFrame';

const ACCENT_MAP = {
  hazard: 'bg-hazard text-on-swatch',
  flare: 'bg-flare text-on-swatch',
  steel: 'bg-steel text-on-swatch',
};

export function TradingDesk() {
  return (
    <section id="trading" className="py-16 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeader
          eyebrow="03 // Financial Markets & Prop-Firm Profile"
          title="TRADING DESK"
          subtitle="price action, funded rules & risk discipline"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 5 Cols: Always-dark MT5 / Execution Spec Terminal */}
          <div className="lg:col-span-5">
            <BoltedFrame className="term lift tilt-neg-1 p-6 sm:p-7">
              <div className="flex items-center justify-between border-b border-white/15 pb-3 mb-5 font-mono text-xs">
                <span className="inline-flex items-center gap-2 text-hazard font-semibold">
                  <TrendingUp size={14} />
                  MT5 // EXECUTION SPEC
                </span>
                <span className="inline-flex items-center gap-1.5 text-run text-[11px]">
                  <span className="w-1.5 h-1.5 rounded-full bg-run animate-pulse" />
                  SESSION ACTIVE
                </span>
              </div>

              <div className="space-y-4 font-mono text-xs">
                {TRADING_PROFILE.specs.map((spec) => (
                  <div key={spec.key} className="border-b border-white/10 pb-3 last:border-b-0 last:pb-0">
                    <div className="text-[10px] uppercase tracking-widest text-white/45 mb-1">
                      {spec.key}
                    </div>
                    <div className="text-[#ecebe5] leading-relaxed">
                      {spec.value}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5 pt-4 border-t border-white/15 flex items-center justify-between font-mono text-[11px] text-white/60">
                <span>EXECUTION: DEFINED SL + PLANNED RISK</span>
                <span className="text-flare">SMC / FVG</span>
              </div>
            </BoltedFrame>
          </div>

          {/* Right 7 Cols: Narrative, 3 Container KPI Cards & Prop-Firm Exposure */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-card border-[1.5px] border-ink shadow-paper p-6 sm:p-8 space-y-6">
              <div>
                <h3 className="font-display-tight text-3xl sm:text-4xl text-ink">
                  {TRADING_PROFILE.title}
                </h3>
                <p className="mt-3 text-[15px] text-ink-2 leading-relaxed">
                  {TRADING_PROFILE.summary}
                </p>
              </div>

              {/* 3 Container Metric Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {TRADING_PROFILE.containers.map((c) => (
                  <div
                    key={c.name}
                    className="border-[1.5px] border-ink bg-paper flex flex-col justify-between"
                  >
                    <div
                      className={`${ACCENT_MAP[c.accent]} px-2.5 py-1 border-b-[1.5px] border-ink flex items-center justify-between font-mono text-[10px] font-semibold`}
                    >
                      <span className="truncate">{c.name}</span>
                      <span>{c.status}</span>
                    </div>
                    <div className="p-3 space-y-1">
                      <div className="font-display-tight text-3xl text-ink">
                        {c.metric}
                      </div>
                      <p className="text-xs text-ink-2 leading-snug">{c.label}</p>
                    </div>
                    <div className="h-1 bg-rule">
                      <div
                        className="h-full bg-ink"
                        style={{ width: `${c.fillPct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <ul className="space-y-2 text-sm text-ink-2 list-disc pl-5">
                {TRADING_PROFILE.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>

              {/* Prop-Firm & Futures Exposure */}
              <div className="pt-2 border-t border-rule space-y-3">
                <div className="font-mono text-[11px] uppercase tracking-wider text-ink-3">
                  Prop-Firm &amp; Futures Exposure
                </div>
                <div className="flex flex-wrap gap-2">
                  {TRADING_PROFILE.propFirms.map((firm) => (
                    <span
                      key={firm}
                      className="border-[1.5px] border-ink bg-paper px-3 py-1 font-mono text-xs font-medium text-ink"
                    >
                      {firm}
                    </span>
                  ))}
                </div>
              </div>

              {/* Risk & Rule Discipline */}
              <div className="pt-2 space-y-2.5">
                <div className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-signal-ink">
                  <ShieldCheck size={14} />
                  Account &amp; Risk Rules
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {TRADING_PROFILE.rules.map((rule) => (
                    <span
                      key={rule}
                      className="rounded-full bg-olive text-on-swatch px-3 py-0.5 font-mono text-[11px] font-semibold"
                    >
                      ✓ {rule}
                    </span>
                  ))}
                </div>
              </div>

              {/* Trader Resume Action Bar */}
              <div className="pt-4 border-t border-rule flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="font-mono text-xs font-bold text-ink">
                    {RESUMES[1].label} ({RESUMES[1].roleTag})
                  </div>
                  <div className="font-mono text-[11px] text-ink-3">
                    {RESUMES[1].fileName} · {RESUMES[1].sizeLabel}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={RESUMES[1].url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 border-[1.5px] border-ink bg-hazard text-on-swatch px-3 py-1.5 font-mono text-xs font-semibold hover:bg-signal hover:border-signal hover:text-white transition-colors"
                  >
                    View Trader PDF <ArrowUpRight size={13} />
                  </a>
                  <a
                    href={RESUMES[1].url}
                    download={RESUMES[1].fileName}
                    className="inline-flex items-center gap-1 border-[1.5px] border-ink bg-paper text-ink px-3 py-1.5 font-mono text-xs font-semibold hover:bg-ink hover:text-paper transition-colors"
                  >
                    <ArrowDown size={13} /> Save
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
