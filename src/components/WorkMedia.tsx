import Image from "next/image";
import type { Media, Work } from "@/data/comskil";
import { assetExists, listImages, pdfCover } from "@/lib/assets";
import { withBase } from "@/lib/site";
import { YouTube } from "./YouTube";

// PDFs open in the browser's own viewer: embedded viewers leave empty boxes on phones and Safari.
// aria-label names the work: several "PDF" cards on one page must stay distinguishable for screen readers.
function PdfCard({ href, label, title }: { href: string; label: string; title: string }) {
  const cover = pdfCover(href);
  return (
    <a
      href={withBase(href)}
      target="_blank"
      rel="noreferrer"
      aria-label={`Open ${label}: ${title} (opens in a new tab)`}
      data-pdf-card
      className="group flex max-w-md items-center gap-6 rounded-sm bg-surface p-4 ring-1 ring-foreground/10 transition hover:ring-accent"
    >
      {cover ? (
        <Image
          src={cover}
          alt=""
          width={160}
          height={207}
          className="aspect-[210/297] w-24 shrink-0 rounded-sm border border-foreground/10 object-cover object-top sm:w-32"
        />
      ) : (
        <span aria-hidden className="flex aspect-[210/297] w-24 shrink-0 items-center justify-center rounded-sm border border-foreground/10 font-space text-xs text-foreground/70 sm:w-32">
          PDF
        </span>
      )}
      <span>
        <span className="block font-space text-xs uppercase tracking-widest text-foreground/70">{label}</span>
        <span className="mt-4 inline-block rounded-sm bg-accent px-4 py-2 font-space text-xs uppercase tracking-widest text-background transition group-hover:-translate-y-0.5">
          Open PDF <span aria-hidden>↗</span>
        </span>
      </span>
    </a>
  );
}

function MediaBlock({ media, title }: { media: Media; title: string }) {
  if (media.kind === "youtube") return <YouTube id={media.id} title={title} />;
  if (media.kind === "file") {
    if (!assetExists(media.href)) return <p className="text-sm text-foreground/70">{media.label}: File coming soon</p>;
    return <PdfCard href={media.href} label={media.label} title={title} />;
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
    // PDF cards sit two by two; videos and galleries take the full width.
    <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2">
      {work.media.map((m, i) => (
        <div key={i} className={m.kind === "file" ? undefined : "sm:col-span-2"}>
          <MediaBlock media={m} title={work.title} />
        </div>
      ))}
    </div>
  );
}
