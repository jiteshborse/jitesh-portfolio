import { ArrowDown, ArrowUpRight, Award, GraduationCap } from 'lucide-react';
import { EDUCATION, EXPERIENCES, RESUMES, type ExperienceContainer } from '../data/portfolio';
import { BoltedFrame, SectionHeader } from './ui/BoltedFrame';

const ACCENT_BG: Record<ExperienceContainer['accent'], string> = {
  hazard: 'bg-hazard text-on-swatch',
  flare: 'bg-flare text-on-swatch',
  steel: 'bg-steel text-on-swatch',
};

export function Deployments() {
  return (
    <section id="experience" className="py-16 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeader
          eyebrow="02 // Engineering Experience & Education"
          title="DEPLOYMENTS"
          subtitle="where I've been deployed"
        />

        {/* Interactive LangGraph-style Mini Pipeline */}
        <div className="mb-10 flex flex-wrap items-center gap-2 sm:gap-3 font-mono text-xs">
          <span className="px-2.5 py-1 border border-rule bg-card text-ink-3 rounded-full">
            (__start__)
          </span>
          <span className="text-ink-3">→</span>
          {EXPERIENCES.slice()
            .reverse()
            .map((exp, idx) => (
              <div key={exp.id} className="flex items-center gap-2 sm:gap-3">
                <a
                  href={`#exp-${exp.id}`}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 border-[1.5px] transition-colors ${
                    idx === EXPERIENCES.length - 1
                      ? 'border-signal bg-card text-ink font-semibold hover:bg-hazard hover:text-on-swatch'
                      : 'border-ink bg-card text-ink hover:bg-hazard hover:text-on-swatch'
                  }`}
                >
                  {idx === EXPERIENCES.length - 1 && (
                    <span className="w-2 h-2 rounded-full bg-signal" />
                  )}
                  [{exp.slug}]
                </a>
                {idx < EXPERIENCES.length - 1 && (
                  <span className="text-ink-3">→</span>
                )}
              </div>
            ))}
          <span className="text-ink-3">→</span>
          <a
            href="#edu-block"
            className="px-2.5 py-1 border border-rule bg-card text-ink-2 hover:border-ink transition-colors"
          >
            [mit_wpu · 8.08]
          </a>
        </div>

        {/* Experience Role Cards */}
        <div className="space-y-10">
          {EXPERIENCES.map((exp, index) => (
            <article key={exp.id} id={`exp-${exp.id}`}>
              <BoltedFrame
                className={`bg-card border-[1.5px] border-ink shadow-paper p-6 sm:p-8 lg:p-10 ${
                  index % 2 === 0 ? 'tilt-neg-2' : 'tilt-pos-1'
                } lift`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  {/* Left Metadata Column */}
                  <div className="lg:col-span-4 space-y-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="bg-ink text-paper font-mono text-[11px] uppercase tracking-wider px-2.5 py-1">
                        {exp.period}
                      </span>
                      <span className="bg-olive text-on-swatch font-mono text-[10px] font-semibold uppercase tracking-wider px-2 py-1">
                        {exp.statusLabel}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-display-tight text-[2.75rem] sm:text-[3.25rem] text-ink">
                        {exp.company}
                      </h3>
                      <div className="text-base font-semibold text-ink mt-1">
                        {exp.role}
                      </div>
                      <div className="font-mono text-xs text-ink-3 mt-0.5">
                        {exp.location}
                      </div>
                    </div>

                    <blockquote className="border-l-2 border-signal pl-3 pt-1">
                      <div className="font-mono text-[10px] uppercase tracking-wider text-ink-3 mb-1">
                        What I took away
                      </div>
                      <p className="font-type text-sm text-ink-2 leading-relaxed">
                        “{exp.takeaway}”
                      </p>
                    </blockquote>
                  </div>

                  {/* Right Containers & Details Column */}
                  <div className="lg:col-span-8 space-y-6">
                    <p className="text-[15.5px] text-ink leading-relaxed font-medium">
                      {exp.summary}
                    </p>

                    {/* 3 Container Highlight Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {exp.containers.map((c) => (
                        <div
                          key={c.name}
                          className="border-[1.5px] border-ink bg-paper flex flex-col justify-between"
                        >
                          <div
                            className={`${ACCENT_BG[c.accent]} px-2.5 py-1 border-b-[1.5px] border-ink flex items-center justify-between font-mono text-[10px] font-semibold`}
                          >
                            <span className="truncate">{c.name}</span>
                            <span>{c.status}</span>
                          </div>
                          <div className="p-3 space-y-1">
                            <div className="font-display-tight text-3xl text-ink">
                              {c.metric}
                            </div>
                            <p className="text-xs text-ink-2 leading-snug">
                              {c.label}
                            </p>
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
                      {exp.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-1.5">
                      {exp.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full border-[1.5px] border-ink bg-paper px-2.5 py-0.5 font-mono text-[11px] text-ink"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </BoltedFrame>
            </article>
          ))}
        </div>

        {/* Education & Hackathon Recognition */}
        <div id="edu-block" className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {EDUCATION.map((edu) => (
            <div key={edu.containerName} className="lg:col-span-4">
              <BoltedFrame className="h-full border-[1.5px] border-ink bg-card shadow-paper p-5 sm:p-6">
                <div className="flex items-center justify-between gap-2 mb-3 pt-2">
                  <span className="font-mono text-[10px] uppercase tracking-wider bg-steel text-on-swatch px-2 py-0.5 font-semibold">
                    Container {edu.containerName}
                  </span>
                  <span className="font-mono text-[10px] text-ink-3">
                    {edu.period}
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <GraduationCap size={18} className="text-signal-ink shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-base text-ink leading-snug">
                      {edu.degree}
                    </h4>
                    <p className="text-sm text-ink-2 mt-0.5">{edu.school}</p>
                    <p className="font-mono text-xs text-ink-3 mt-0.5">
                      {edu.location}
                    </p>
                    <div className="mt-3 inline-block border-[1.5px] border-ink bg-hazard text-on-swatch font-mono text-xs font-bold px-2.5 py-0.5">
                      {edu.score}
                    </div>
                  </div>
                </div>
              </BoltedFrame>
            </div>
          ))}

          {/* HackMIT'25 Award Container */}
          <div className="lg:col-span-4">
            <BoltedFrame className="h-full border-[1.5px] border-ink bg-card shadow-paper p-5 sm:p-6">
              <div className="flex items-center justify-between gap-2 mb-3 pt-2">
                <span className="font-mono text-[10px] uppercase tracking-wider bg-hazard text-on-swatch px-2 py-0.5 font-semibold">
                  Container hackmit-25
                </span>
                <span className="font-mono text-[10px] text-signal-ink font-semibold">
                  TOP 3% · 90 TEAMS
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <Award size={18} className="text-signal-ink shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-base text-ink leading-snug">
                    HackMIT&apos;25 IDEATHON
                  </h4>
                  <p className="text-sm text-ink-2 mt-1 leading-relaxed">
                    Led Team TECH-MITians to <strong>3rd Place</strong> &amp;{' '}
                    <strong>1st Appreciation Prize</strong> out of 90+ teams for{' '}
                    <strong>&ldquo;Suraksha-Path&rdquo;</strong>, an AI/IoT concept for automated ambulance green corridors.
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <a
                      href={RESUMES[0].url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 border-[1.5px] border-ink bg-ink text-paper px-2.5 py-1 font-mono text-[11px] font-semibold hover:bg-signal hover:border-signal hover:text-white transition-colors"
                    >
                      Developer Resume <ArrowUpRight size={12} />
                    </a>
                    <a
                      href={RESUMES[0].url}
                      download={RESUMES[0].fileName}
                      className="inline-flex items-center gap-1 border-[1.5px] border-ink bg-paper text-ink px-2.5 py-1 font-mono text-[11px] font-semibold hover:bg-hazard hover:text-on-swatch transition-colors"
                    >
                      <ArrowDown size={12} /> PDF
                    </a>
                  </div>
                </div>
              </div>
            </BoltedFrame>
          </div>
        </div>
      </div>
    </section>
  );
}
