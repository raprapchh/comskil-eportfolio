import Image from "next/image";
import type { Media, Work } from "@/data/comskil";
import { assetExists, listImages } from "@/lib/assets";
import { withBase } from "@/lib/site";
import { YouTube } from "./YouTube";

const linkClass =
  "font-space text-xs uppercase tracking-widest text-foreground underline decoration-accent underline-offset-4 hover:text-accent";

// aria-label names the work: several "PDF" links on one page must stay distinguishable for screen readers.
function OpenLink({ href, label, title }: { href: string; label: string; title: string }) {
  return (
    <a href={withBase(href)} target="_blank" rel="noreferrer" aria-label={`${label}: ${title} (opens in a new tab)`} className={linkClass}>
      {label} <span aria-hidden>↗</span>
    </a>
  );
}

function MediaBlock({ media, title }: { media: Media; title: string }) {
  if (media.kind === "youtube") return <YouTube id={media.id} title={title} />;
  if (media.kind === "file") {
    if (!assetExists(media.href)) return <p className="text-sm text-foreground/70">{media.label}: File coming soon</p>;
    return (
      <div>
        <OpenLink href={media.href} label={media.label} title={title} />
        {/* Phones do not render PDFs inside a page: they get the link above, larger screens read it here. */}
        <iframe
          src={withBase(media.href)}
          title={`${media.label}: ${title}`}
          loading="lazy"
          className="mt-4 hidden h-[85vh] w-full rounded-sm border border-foreground/10 bg-white md:block"
        />
      </div>
    );
  }
  const images = listImages(media.prefix);
  if (images.length === 0) return <p className="text-sm text-foreground/70">Images: File coming soon</p>;
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
      {images.map((src, i) => (
        <a key={src} href={withBase(src)} target="_blank" rel="noreferrer" aria-label={`${media.alt} ${i + 1}, full size (opens in a new tab)`}>
          {/* Gallery holds A4 pages (Panaderia proposal): portrait box, top of the page kept */}
          <Image
            src={withBase(src)}
            alt={`${media.alt} ${i + 1}`}
            width={420}
            height={594}
            className="aspect-[210/297] w-full rounded-sm border border-foreground/10 object-cover object-top transition hover:-translate-y-1"
          />
        </a>
      ))}
    </div>
  );
}

// Everything the work is made of, full width on its project page.
export function WorkMedia({ work }: { work: Work }) {
  if (work.media.length === 0) return null;
  return (
    <div className="space-y-12">
      {work.media.map((m, i) => (
        <MediaBlock key={i} media={m} title={work.title} />
      ))}
    </div>
  );
}
