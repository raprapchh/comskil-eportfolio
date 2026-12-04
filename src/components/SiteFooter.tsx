import { aiDeclaration, contact } from "@/data/comskil";

const linkClass =
  "inline-flex items-center gap-2 text-sm text-foreground/80 underline decoration-accent/0 underline-offset-4 transition-colors hover:text-foreground hover:decoration-accent";

function MailIcon() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-accent" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="3" y="5" width="18" height="14" rx="1.5" />
      <path d="m3.5 6 8.5 7 8.5-7" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-accent" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

export function SiteFooter() {
  return (
    <footer aria-labelledby="contact-title" data-tone="paper">
      <div className="mx-auto max-w-5xl px-6 py-12">
      <h2 id="contact-title" className="font-space text-xs uppercase tracking-widest text-foreground/70">
        Contact
      </h2>
      <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
        <li>
          <a href={`mailto:${contact.email}`} className={linkClass}>
            <MailIcon />
            {contact.email}
          </a>
        </li>
        <li>
          <a
            href={contact.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn profile (opens in a new tab)"
            className={linkClass}
          >
            <LinkedInIcon />
            LinkedIn
          </a>
        </li>
      </ul>
      <div className="mt-10 max-w-3xl border-t border-foreground/10 pt-6">
        <h2 id="ai-title" className="font-space text-xs uppercase tracking-widest text-foreground/70">
          AI use declaration
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-foreground/80">{aiDeclaration}</p>
      </div>
      </div>
    </footer>
  );
}
