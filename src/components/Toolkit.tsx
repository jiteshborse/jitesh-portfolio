import { TOOLKIT_COLUMNS, type ToolkitColumn } from '../data/portfolio';
import { SectionHeader } from './ui/BoltedFrame';

const SWATCH_CLASS: Record<ToolkitColumn['swatch'], string> = {
  hazard: 'bg-hazard text-on-swatch',
  manila: 'bg-manila text-on-swatch',
  steel: 'bg-steel text-on-swatch',
};

export function Toolkit() {
  return (
    <section id="stack" className="py-16 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeader
          eyebrow="04 // Technical & Trading Stack"
          title="TOOLKIT"
          subtitle="what's in the bag"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {TOOLKIT_COLUMNS.map((col) => (
            <div
              key={col.title}
              className="border-[1.5px] border-ink bg-card shadow-paper p-5 sm:p-6 flex flex-col"
            >
              <div className="flex items-baseline justify-between border-b-[1.5px] border-ink pb-3 mb-4">
                <div>
                  <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-ink">
                    {col.title}
                  </h3>
                  <p className="font-type text-xs text-ink-3 mt-0.5">
                    {col.subtitle}
                  </p>
                </div>
                <span className="font-mono text-xs font-bold border border-ink px-1.5 py-0.5 bg-paper text-ink">
                  {col.items.length}
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {col.items.map((item) => (
                  <div
                    key={item.name}
                    className={`inline-flex flex-wrap items-center gap-1.5 rounded-full border-[1.5px] border-ink px-3 py-1 text-xs ${SWATCH_CLASS[col.swatch]}`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-on-swatch shrink-0" />
                    <span className="font-semibold">{item.name}</span>
                    <span className="font-mono text-[10px] opacity-75">
                      · {item.context}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
