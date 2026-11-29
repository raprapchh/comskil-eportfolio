export type Tone = "paper" | "green";

// Full-width colour band; content stays in the same centred column as the rest of the page.
export function Section({
  id,
  title,
  eyebrow,
  tone = "green",
  children,
}: {
  id: string;
  title: string;
  eyebrow?: string;
  tone?: Tone;
  children?: React.ReactNode;
}) {
  return (
    <section id={id} data-tone={tone} aria-labelledby={`${id}-title`} className="scroll-mt-14 py-24">
      <div className="mx-auto max-w-5xl px-6">
        {eyebrow && <p className="font-space text-xs uppercase tracking-widest text-accent">{eyebrow}</p>}
        <h2 id={`${id}-title`} className="mt-3 font-syne text-3xl font-bold tracking-tight md:text-5xl">
          {title}
        </h2>
        <div className="mt-8">{children}</div>
      </div>
    </section>
  );
}
