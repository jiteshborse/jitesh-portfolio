import { ArrowUpRight, Terminal } from 'lucide-react';
import { CHANNEL_FEEDS, SUBSTACK_ARTICLES } from '../data/portfolio';
import { SectionHeader } from './ui/BoltedFrame';

export function OffDutyTerminal() {
  return (
    <section id="off-duty" className="py-16 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeader
          eyebrow="05 // Substack, X, Reddit & Off-Duty"
          title="WRITING & LAB"
          subtitle="market notes, systems writing & after-hours"
        />

        {/* Always-Dark Terminal Window with Folder-Tab Header */}
        <div className="max-w-5xl">
          <div className="inline-flex items-center gap-2 bg-[#0d0e0c] text-hazard border-[1.5px] border-b-0 border-ink px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider">
            <Terminal size={13} />
            <span>TERMINAL // WRITING &amp; SIGNALS</span>
          </div>

          <div className="term p-5 sm:p-8 font-mono text-xs sm:text-[13px] leading-relaxed space-y-7">
            {/* Command 1: finger jitesh */}
            <div className="space-y-2.5">
              <div className="text-white/60">
                <span className="text-run">~</span> $ finger jitesh
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-1 text-[#ecebe5] pl-2 border-l border-white/15">
                <div>
                  <span className="text-hazard">Login:</span> jiteshborse
                </div>
                <div>
                  <span className="text-hazard">Name:</span> Jitesh Borse
                </div>
                <div>
                  <span className="text-hazard">Office:</span> Pune, Maharashtra, IN
                </div>
                <div>
                  <span className="text-hazard">Dual Track:</span> Full-Stack/GenAI + FX/XAUUSD
                </div>
              </div>

              <div className="pl-2 pt-2 space-y-1.5">
                <div className="text-white/55">Plan:</div>
                <div className="grid grid-cols-1 sm:grid-cols-[140px_1fr] gap-1">
                  <span className="text-hazard">Prop Trading</span>
                  <span className="text-[#ecebe5]/90">
                    FunderPro Phase 1 passed · MFFU futures &amp; intraday XAUUSD/FX execution
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-[140px_1fr] gap-1">
                  <span className="text-hazard">Systems &amp; AI</span>
                  <span className="text-[#ecebe5]/90">
                    Writing on Linux kernel security (sk_buff), Cloudflare WAN &amp; LLM refactoring
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-[140px_1fr] gap-1">
                  <span className="text-hazard">Discipline</span>
                  <span className="text-[#ecebe5]/90">
                    Sports mindset, risk checklists &amp; staying composed under constraints
                  </span>
                </div>
              </div>
            </div>

            {/* Command 2: Substack Articles */}
            <div className="space-y-3">
              <div className="text-white/60">
                <span className="text-run">~</span> $ ls -lt ~/substack/published
              </div>
              <div className="divide-y divide-white/10 border border-white/15 bg-white/[0.02]">
                {SUBSTACK_ARTICLES.map((article) => (
                  <a
                    key={article.title}
                    href={article.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-3.5 py-2.5 hover:bg-white/[0.06] transition-colors"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4">
                      <span className="text-hazard shrink-0 text-[11px]">
                        [{article.date}]
                      </span>
                      <span className="text-[#ecebe5] font-medium group-hover:text-hazard transition-colors">
                        {article.title}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="text-[11px] text-white/50">
                        {article.topic}
                      </span>
                      <ArrowUpRight
                        size={13}
                        className="text-white/50 group-hover:text-hazard"
                      />
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Command 3: X, Reddit, Substack Feeds */}
            <div className="space-y-3">
              <div className="text-white/60">
                <span className="text-run">~</span> $ cat ~/channels/trading-and-tech.log
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {CHANNEL_FEEDS.map((ch) => (
                  <a
                    key={ch.channel}
                    href={ch.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group border border-white/15 bg-white/[0.02] p-3.5 hover:border-hazard transition-colors flex flex-col justify-between gap-2"
                  >
                    <div>
                      <div className="flex items-center justify-between text-hazard font-semibold mb-1.5">
                        <span>{ch.channel}</span>
                        <ArrowUpRight size={13} />
                      </div>
                      <p className="text-[11.5px] text-white/75 leading-relaxed">
                        {ch.focus}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Blinking Prompt */}
            <div className="text-white/60 pt-1">
              <span className="text-run">~</span> $ <span className="term-cursor" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
