import type { Specialty } from "@/lib/content";

export default function SpecialtyList({
  specialties,
}: {
  specialties: Specialty[];
}) {
  return (
    <div className="border-t border-line">
      {specialties.map((item) => (
        <div
          key={item.slug}
          id={item.slug}
          className="group grid scroll-mt-24 grid-cols-[56px_1fr] gap-5 border-b border-line px-3 py-6 -mx-3 transition-colors duration-200 hover:bg-bg-alt sm:grid-cols-[64px_1fr_2fr]"
        >
          <span className="border-l-2 border-accent pl-2.5 font-mono text-[13px] tabular-nums text-accent-strong transition-colors duration-200 group-hover:border-accent-strong">
            {item.number}
          </span>
          <span className="font-display text-[15px] uppercase tracking-[0.01em] transition-colors duration-200 group-hover:text-accent-strong">
            {item.name}
          </span>
          <span className="col-span-2 text-sm text-ink-muted sm:col-span-1">
            {item.description}
          </span>
        </div>
      ))}
    </div>
  );
}
