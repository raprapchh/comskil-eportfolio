import Link from "next/link";
import { works, type ProgressRow } from "@/data/comskil";
import { Reveal } from "./Reveal";

// Link a before/after claim to the work that proves it (rubric criterion 4: credibility).
function Evidence({ id }: { id?: string }) {
  const work = works.find((w) => w.id === id);
  if (!work) return null;
  return (
    <Link
      href={`/works/${work.id}`}
      aria-label={`See the work: ${work.title}`}
      className="mt-2 block font-space text-xs uppercase tracking-widest text-foreground/70 underline decoration-accent underline-offset-4 hover:text-accent"
    >
      See the work <span aria-hidden>→</span>
    </Link>
  );
}

export function ProgressCompare({ rows }: { rows: ProgressRow[] }) {
  return (
    <div className="divide-y divide-foreground/10 border-y border-foreground/10">
      {rows.map((row) => (
        <div
          key={row.area}
          data-progress
          className="grid gap-4 py-6 md:grid-cols-[8rem_1fr_auto_1fr] md:items-baseline md:gap-8"
        >
          <h3 className="font-syne text-lg font-bold">{row.area}</h3>
          {/* Read in order: before, then the arrow, then after */}
          <Reveal className="text-sm leading-relaxed text-foreground/70">
            <span className="block font-space text-xs uppercase tracking-widest text-foreground/70">
              Before (September)
            </span>
            {row.before}
            <Evidence id={row.beforeWork} />
          </Reveal>
          <Reveal delay={0.2} className="hidden md:block">
            <span aria-hidden className="text-accent">
              →
            </span>
          </Reveal>
          <Reveal delay={0.4} className="text-sm leading-relaxed">
            <span className="block font-space text-xs uppercase tracking-widest text-accent">After (December)</span>
            {row.after}
            <Evidence id={row.afterWork} />
          </Reveal>
        </div>
      ))}
    </div>
  );
}
