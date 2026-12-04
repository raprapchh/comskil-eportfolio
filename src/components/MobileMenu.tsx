"use client";

import { useEffect, useRef, useState } from "react";

export type NavLink = { href: string; label: string; current?: boolean; accent?: boolean };

// Below md the section links live behind this button. While open, Tab cycles inside (button + links),
// Escape closes and gives focus back to the button, and following a link closes it.
export function MobileMenu({ links }: { links: NavLink[] }) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const focusables = () => [button.current!, ...panel.current!.querySelectorAll<HTMLElement>("a")];
    focusables()[1]?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      } else if (e.key === "Tab") {
        const f = focusables();
        const [first, last] = [f[0], f[f.length - 1]];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div data-menu className="ml-auto md:hidden">
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-3 py-1 font-space text-xs uppercase tracking-widest"
      >
        Menu
        <span aria-hidden className="relative block h-3 w-5">
          <span className={`absolute left-0 h-px w-5 bg-current transition ${open ? "top-1.5 rotate-45" : "top-0"}`} />
          <span className={`absolute top-1.5 left-0 h-px w-5 bg-current transition ${open ? "opacity-0" : ""}`} />
          <span className={`absolute left-0 h-px w-5 bg-current transition ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
        </span>
      </button>
      <div
        ref={panel}
        id="mobile-menu"
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-foreground/10 bg-background shadow-lg"
      >
        <ul className="mx-auto max-w-5xl px-6 py-4">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                aria-current={l.current ? "page" : undefined}
                onClick={() => setOpen(false)}
                className={`block border-b border-foreground/10 py-4 font-syne text-xl font-bold last:border-0 ${
                  l.accent ? "text-accent" : ""
                } aria-[current=page]:underline decoration-accent underline-offset-8`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
