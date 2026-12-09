import type { ReactNode } from 'react';

interface CornerScrewsProps {
  children: ReactNode;
  className?: string;
}

/**
 * Renders a bolted physical container with 4 metallic corner hex screws.
 */
export function BoltedFrame({ children, className = '' }: CornerScrewsProps) {
  return (
    <div className={`relative ${className}`}>
      <span className="hex-screw absolute top-2.5 left-2.5 z-10 pointer-events-none" aria-hidden="true" />
      <span className="hex-screw absolute top-2.5 right-2.5 z-10 pointer-events-none" aria-hidden="true" />
      <span className="hex-screw absolute bottom-2.5 left-2.5 z-10 pointer-events-none" aria-hidden="true" />
      <span className="hex-screw absolute bottom-2.5 right-2.5 z-10 pointer-events-none" aria-hidden="true" />
      {children}
    </div>
  );
}

interface SectionHeaderProps {
  title: string;
  subtitle: string;
  eyebrow?: string;
}

export function SectionHeader({ title, subtitle, eyebrow }: SectionHeaderProps) {
  return (
    <div className="mb-12 md:mb-14">
      {eyebrow && (
        <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-signal-ink mb-2">
          // {eyebrow}
        </div>
      )}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-2 border-b-[1.5px] border-ink pb-4">
        <h2 className="font-display-tight text-[3.5rem] sm:text-[4.75rem] md:text-[6rem] text-ink">
          {title}
        </h2>
        <p className="font-type text-base sm:text-lg text-ink-2 md:pb-2">
          {subtitle}
        </p>
      </div>
    </div>
  );
}
