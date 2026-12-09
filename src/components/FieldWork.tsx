import { ArrowUpRight, Lock } from 'lucide-react';
import { ALSO_BUILT, FEATURED_PROJECTS, type ProjectItem } from '../data/portfolio';
import { BoltedFrame, SectionHeader } from './ui/BoltedFrame';

function ProjectVisual({ type }: { type: ProjectItem['visualType'] }) {
  if (type === 'converso') {
    return (
      <div className="term h-full w-full p-4 sm:p-5 font-mono text-[11px] flex flex-col justify-between gap-3">
        <div className="flex items-center justify-between text-white/50 border-b border-white/10 pb-2">
          <span>CONVERSO // VOICE-AI ARCHITECTURE</span>
          <span className="text-run">● LIVE PIPELINE</span>
        </div>
        <div className="grid grid-cols-3 gap-2 text-center my-auto">
          <div className="border border-white/20 bg-white/5 p-2">
            <div className="text-[10px] text-hazard">01. AUTH &amp; TIER</div>
            <div className="mt-1 text-white font-semibold">Clerk + Stripe</div>
          </div>
          <div className="border border-signal/70 bg-signal/15 p-2">
            <div className="text-[10px] text-flare">02. VOICE TUTOR</div>
            <div className="mt-1 text-white font-semibold">Real-Time LLM</div>
          </div>
          <div className="border border-white/20 bg-white/5 p-2">
            <div className="text-[10px] text-steel">03. STATE &amp; LOGS</div>
            <div className="mt-1 text-white font-semibold">Supabase DB</div>
          </div>
        </div>
        <div className="flex items-center justify-between text-[10px] text-white/55 border-t border-white/10 pt-2">
          <span>route: /companions/[session]</span>
          <span>latency: streaming</span>
        </div>
      </div>
    );
  }

  if (type === 'evaluation') {
    return (
      <div className="term h-full w-full p-4 font-mono text-[11px] flex flex-col justify-between">
        <div className="flex items-center justify-between text-white/50 border-b border-white/10 pb-1.5">
          <span>EVAL_RUBRIC.JSON</span>
          <span className="text-hazard">SCORE: 89/100</span>
        </div>
        <div className="space-y-1.5 my-2">
          <div className="flex justify-between">
            <span className="text-white/70">→ system_design</span>
            <span className="text-run">PASS [0.91]</span>
          </div>
          <div className="flex justify-between">
            <span className="text-white/70">→ stack_alignment</span>
            <span className="text-run">PASS [0.87]</span>
          </div>
          <div className="flex justify-between">
            <span className="text-white/70">→ rubric_summary</span>
            <span className="text-hazard">READY</span>
          </div>
        </div>
        <div className="h-1.5 bg-white/10 overflow-hidden">
          <div className="h-full w-[89%] bg-signal" />
        </div>
      </div>
    );
  }

  if (type === 'inventory') {
    return (
      <div className="term h-full w-full p-4 font-mono text-[11px] flex flex-col justify-between">
        <div className="flex items-center justify-between text-white/50 border-b border-white/10 pb-1.5">
          <span>INVENTORY_PREDICT.PY</span>
          <span className="text-flare">LOW-STOCK ALERT</span>
        </div>
        <div className="grid grid-cols-2 gap-2 my-2">
          <div className="border border-white/15 p-2">
            <div className="text-[10px] text-white/50">MYSQL LEDGER</div>
            <div className="text-white font-semibold mt-0.5">RBAC + SKU Sync</div>
          </div>
          <div className="border border-white/15 p-2">
            <div className="text-[10px] text-white/50">PYTHON FORECAST</div>
            <div className="text-hazard font-semibold mt-0.5">Demand Window</div>
          </div>
        </div>
        <div className="text-[10px] text-white/55">status: reorder threshold monitored</div>
      </div>
    );
  }

  if (type === 'job-tracker') {
    return (
      <div className="term h-full w-full p-4 font-mono text-[11px] flex flex-col justify-between">
        <div className="flex items-center justify-between text-white/50 border-b border-white/10 pb-1.5">
          <span>FASTIFY // MATCH_API</span>
          <span className="text-run">200 OK</span>
        </div>
        <div className="space-y-1.5 my-2">
          <div className="flex items-center justify-between border border-white/10 px-2 py-1">
            <span>Full-Stack AI Eng</span>
            <span className="bg-hazard text-on-swatch px-1.5 text-[10px] font-bold">94% FIT</span>
          </div>
          <div className="flex items-center justify-between border border-white/10 px-2 py-1">
            <span>Backend TS Role</span>
            <span className="bg-steel text-on-swatch px-1.5 text-[10px] font-bold">INTERVIEW</span>
          </div>
        </div>
        <div className="text-[10px] text-white/55">resume_parser → live_jobs → pipeline</div>
      </div>
    );
  }

  return (
    <div className="term h-full w-full p-4 font-mono text-[11px] flex flex-col justify-between">
      <div className="flex items-center justify-between text-white/50 border-b border-white/10 pb-1.5">
        <span>MEETING_INTEL.TS</span>
        <span className="text-hazard">SUMMARY READY</span>
      </div>
      <div className="space-y-1.5 my-2 text-white/80">
        <div>• Key Decision: Ship v1 API contracts</div>
        <div>• Action [@jitesh]: Wire eval schema</div>
        <div>• Follow-up: Fri sprint checkpoint</div>
      </div>
      <div className="text-[10px] text-white/55">transcript → structured_notes[]</div>
    </div>
  );
}

export function FieldWork() {
  const [leadProject, ...gridProjects] = FEATURED_PROJECTS;

  return (
    <section id="work" className="py-16 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeader
          eyebrow="01 // Featured Projects"
          title="FIELD WORK"
          subtitle="things I've built, bolted down"
        />

        {/* Lead Project (Full-width horizontal bolted card) */}
        <article className="mb-16 lg:mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-6">
              <BoltedFrame
                className={`lift ${leadProject.tiltClass} bg-print p-3.5 border-[1.5px] border-ink`}
              >
                <div className="aspect-[16/9] overflow-hidden">
                  <ProjectVisual type={leadProject.visualType} />
                </div>
              </BoltedFrame>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="bg-ink text-paper font-mono text-[11px] uppercase tracking-wider px-2.5 py-1">
                  {leadProject.badge}
                </span>
                <span className="font-mono text-[11px] text-ink-3">01 / FEATURED</span>
              </div>

              <h3 className="font-display-tight text-[2.75rem] sm:text-[3.5rem] text-ink">
                {leadProject.title}
              </h3>

              <p className="text-lg font-semibold text-ink leading-snug">
                {leadProject.hook}
              </p>

              <p className="text-[15px] text-ink-2 leading-relaxed">
                {leadProject.desc}
              </p>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {leadProject.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border-[1.5px] border-ink bg-card px-2.5 py-0.5 font-mono text-[11px] text-ink"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* GitHub Language Breakdown Bar */}
              <div className="pt-2 space-y-2">
                <div className="h-1.5 w-full rounded-full overflow-hidden flex bg-rule">
                  {leadProject.languages.map((lang) => (
                    <div
                      key={lang.name}
                      style={{ width: `${lang.pct}%`, backgroundColor: lang.color }}
                      title={`${lang.name} ${lang.pct}%`}
                    />
                  ))}
                </div>
                <div className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] text-ink-2">
                  {leadProject.languages.map((lang) => (
                    <span key={lang.name} className="inline-flex items-center gap-1.5">
                      <span
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: lang.color }}
                      />
                      {lang.name} {lang.pct}%
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-5 pt-2">
                <a
                  href={leadProject.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs font-semibold uppercase tracking-wider text-ink underline decoration-[1.5px] underline-offset-4 hover:text-signal-ink"
                >
                  Code <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          </div>
        </article>

        {/* Remaining 4 Featured Projects (2x2 Grid) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-y-16 md:gap-x-10 lg:gap-x-12 lg:gap-y-20">
          {gridProjects.map((proj, idx) => (
            <article key={proj.id} className="flex flex-col">
              <BoltedFrame
                className={`lift ${proj.tiltClass} bg-print p-3.5 border-[1.5px] border-ink mb-6`}
              >
                <div className="aspect-[16/9] overflow-hidden">
                  <ProjectVisual type={proj.visualType} />
                </div>
              </BoltedFrame>

              <div className="space-y-3 flex-1 flex flex-col">
                <div className="flex items-center justify-between gap-2">
                  <span className="bg-ink text-paper font-mono text-[11px] uppercase tracking-wider px-2.5 py-1">
                    {proj.badge}
                  </span>
                  <span className="font-mono text-[11px] text-ink-3">
                    0{idx + 2} / FEATURED
                  </span>
                </div>

                <h3 className="font-display-tight text-[2.5rem] sm:text-[3rem] text-ink pt-1">
                  {proj.title}
                </h3>

                <p className="text-base sm:text-lg font-semibold text-ink leading-snug">
                  {proj.hook}
                </p>

                <p className="text-[14.5px] text-ink-2 leading-relaxed flex-1">
                  {proj.desc}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {proj.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border-[1.5px] border-ink bg-card px-2.5 py-0.5 font-mono text-[11px] text-ink"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="pt-2 space-y-2">
                  <div className="h-1.5 w-full rounded-full overflow-hidden flex bg-rule">
                    {proj.languages.map((lang) => (
                      <div
                        key={lang.name}
                        style={{ width: `${lang.pct}%`, backgroundColor: lang.color }}
                      />
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-x-3.5 gap-y-1 font-mono text-[11px] text-ink-2">
                    {proj.languages.map((lang) => (
                      <span key={lang.name} className="inline-flex items-center gap-1.5">
                        <span
                          className="w-2 h-2 rounded-full"
                          style={{ backgroundColor: lang.color }}
                        />
                        {lang.name} {lang.pct}%
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-4 pt-2">
                  <a
                    href={proj.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs font-semibold uppercase tracking-wider text-ink underline decoration-[1.5px] underline-offset-4 hover:text-signal-ink"
                  >
                    Code <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* ALSO BUILT: Tilted Ruled Notebook Ledger */}
        <div className="mt-20">
          <div className="flex items-baseline justify-between mb-4">
            <h3 className="font-display-tight text-3xl sm:text-4xl text-ink">
              ALSO BUILT
            </h3>
            <span className="font-type text-sm text-ink-3">
              fintech experiments, systems &amp; hackathons
            </span>
          </div>

          <BoltedFrame className="ledger-sheet lift tilt-neg-2 relative overflow-hidden px-4 sm:px-8 py-6">
            {/* Vertical Margin Rule */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute top-0 bottom-0 left-12 w-[1.5px] bg-signal/45"
            />
            <div className="sm:pl-10 divide-y divide-rule">
              {ALSO_BUILT.map((item) => (
                <div
                  key={item.name}
                  className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3">
                    <span className="font-semibold text-ink whitespace-nowrap">
                      {item.name}
                    </span>
                    <span className="text-sm text-ink-2">{item.desc}</span>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span className="font-mono text-[10px] uppercase tracking-wider border border-ink/40 bg-paper px-2 py-0.5 text-ink">
                      {item.tag}
                    </span>
                    {item.url ? (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-signal-ink hover:underline"
                      >
                        {item.linkLabel || 'View ↗'}
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] text-ink-3">
                        <Lock size={11} /> Award
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </BoltedFrame>
        </div>
      </div>
    </section>
  );
}
