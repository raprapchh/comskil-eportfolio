import { periods } from "@/data/comskil";
import { withBase } from "@/lib/site";

export const sections: { id: string; label: string }[] = [
  { id: "hero", label: "About" },
  ...periods,
  { id: "progress", label: "Progress" },
];

// Away from the home page, the section links point back to it.
export function SiteNav({ page = "home" }: { page?: "home" | "work" | "thank-you" }) {
  const home = page === "home" ? "" : withBase("/");
  return (
    <header className="sticky top-0 z-40 border-b border-foreground/10 bg-background/90 backdrop-blur">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:bg-accent focus:px-3 focus:py-2 focus:text-background"
      >
        Skip to content
      </a>
      <div className="mx-auto flex max-w-5xl items-center gap-6 px-6 py-4">
        <a href={`${home}#hero`} className="shrink-0 font-syne text-sm font-bold uppercase tracking-tighter">
          R. Chanliongco
        </a>
        {/* On narrow screens the links scroll inside the nav, never the page; the right-edge fade hints there is more */}
        <nav
          aria-label="Sections"
          className="min-w-0 flex-1 overflow-x-auto [scrollbar-width:none] max-md:[mask-image:linear-gradient(to_right,black_calc(100%_-_3rem),transparent)]"
        >
          {/* ml-auto, not justify-end: justify-end pushes overflow off the left edge, where it can't be scrolled to.
              max-md:pr-12 lets the last link scroll clear of the fade. */}
          <ul className="ml-auto flex w-max gap-6 whitespace-nowrap max-md:pr-12">
            {sections.map((s) => (
              <li key={s.id}>
                <a
                  href={`${home}#${s.id}`}
                  className="font-space text-xs uppercase tracking-widest text-foreground/70 underline-offset-8 decoration-accent transition-colors hover:text-foreground hover:underline focus-visible:underline"
                >
                  {s.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={withBase("/thank-you/")}
                aria-current={page === "thank-you" ? "page" : undefined}
                className="font-space text-xs uppercase tracking-widest text-accent underline-offset-8 decoration-accent transition-colors hover:underline focus-visible:underline aria-[current=page]:underline"
              >
                Thank you
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
