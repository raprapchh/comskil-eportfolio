import { periods } from "@/data/comskil";
import { withBase } from "@/lib/site";
import { MobileMenu, type NavLink } from "./MobileMenu";
import { ScrollProgress } from "./ScrollProgress";

export const sections: { id: string; label: string }[] = [
  { id: "hero", label: "About" },
  ...periods,
  { id: "progress", label: "Progress" },
];

// Away from the home page, the section links point back to it.
export function SiteNav({ page = "home" }: { page?: "home" | "work" | "thank-you" }) {
  const home = page === "home" ? "" : withBase("/");
  const links: NavLink[] = [
    ...sections.map((s) => ({ href: `${home}#${s.id}`, label: s.label })),
    { href: withBase("/thank-you/"), label: "Thank you", current: page === "thank-you", accent: true },
  ];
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
        {/* md and up. Without JavaScript it is also the phone nav (see the noscript style in layout.tsx), scrolling sideways. */}
        <nav data-desktop-nav aria-label="Sections" className="min-w-0 flex-1 overflow-x-auto [scrollbar-width:none] max-md:hidden">
          <ul className="ml-auto flex w-max gap-6 whitespace-nowrap">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  aria-current={l.current ? "page" : undefined}
                  className={`font-space text-xs uppercase tracking-widest underline-offset-8 decoration-accent transition-colors hover:underline focus-visible:underline aria-[current=page]:underline ${
                    l.accent ? "text-accent" : "text-foreground/70 hover:text-foreground"
                  }`}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <MobileMenu links={links} />
      </div>
      <ScrollProgress />
    </header>
  );
}
