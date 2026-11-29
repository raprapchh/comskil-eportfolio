import Image from "next/image";
import type { Media, Work } from "@/data/comskil";
import { assetExists, listImages } from "@/lib/assets";
import { formatDate, withBase } from "@/lib/site";
import { YouTube } from "./YouTube";

const linkClass =
  "font-space text-xs uppercase tracking-widest text-foreground underline decoration-accent underline-offset-4 hover:text-accent";

// aria-label names the work: several "PDF" links on one page must stay distinguishable for screen readers.
function MediaLinks({ media, title }: { media: Media; title: string }) {
  if (media.kind === "youtube") {
    return (
      <div className="w-full">
        <YouTube id={media.id} title={title} />
      </div>
    );
  }
  if (media.kind === "file") {
    return assetExists(media.href) ? (
      <a href={withBase(media.href)} target="_blank" rel="noreferrer" aria-label={`${media.label}: ${title} (opens in a new tab)`} className={linkClass}>
        {media.label} <span aria-hidden>↗</span>
      </a>
    ) : (
      <span className="text-xs text-foreground/70">{media.label}: File coming soon</span>
    );
  }
  const images = listImages(media.prefix);
  if (images.length === 0) return <span className="text-xs text-foreground/70">Images: File coming soon</span>;
  return (
    <div className="grid w-full grid-cols-2 gap-2 sm:grid-cols-4">
      {images.map((src, i) => (
        <a key={src} href={withBase(src)} target="_blank" rel="noreferrer">
          {/* width/height unknown for user-added files: fixed ratio box, image covers it */}
          <Image
            src={withBase(src)}
            alt={images.length > 1 ? `${media.alt} ${i + 1}` : media.alt}
            width={400}
            height={300}
            className="aspect-[4/3] w-full rounded-sm border border-foreground/10 object-cover"
          />
        </a>
      ))}
    </div>
  );
}

// One output of the term, with its reflection beside it (below it on mobile).
export function WorkCard({ work, index, reflection }: { work: Work; index: number; reflection?: string }) {
  const isGroup = work.type === "Group";
  return (
    <article
      id={`work-${work.id}`}
      data-work={work.id}
      className={`grid scroll-mt-24 gap-6 rounded-sm border border-foreground/10 bg-surface p-6 md:gap-10 ${reflection ? "md:grid-cols-[1fr_1.3fr]" : ""}`}
    >
      <div className="flex flex-col">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <span className="font-space text-xs text-foreground/70">{String(index + 1).padStart(2, "0")}</span>
          <span
            className={`rounded-sm px-2 py-0.5 font-space text-[0.625rem] uppercase tracking-widest ${
              isGroup ? "bg-accent text-background" : "border border-foreground/30 text-foreground/80"
            }`}
          >
            {isGroup ? (work.group ?? "Group") : "Individual"}
          </span>
          {work.date && (
            <time dateTime={work.date} className="font-space text-xs text-foreground/70">
              {formatDate(work.date)}
            </time>
          )}
        </div>
        <h4 className="mt-4 font-syne text-lg font-bold leading-snug">{work.title}</h4>
        <p className="mt-3 text-sm leading-relaxed text-foreground/80">
          <span className="mr-2 font-space text-xs uppercase tracking-widest text-accent">My contribution</span>
          {work.contribution}
        </p>
        {work.note && <p className="mt-2 text-sm text-foreground/70">{work.note}</p>}
        {work.media.length > 0 && (
          <div className="mt-auto flex flex-wrap items-center gap-4 pt-6">
            {work.media.map((m, i) => (
              <MediaLinks key={i} media={m} title={work.title} />
            ))}
          </div>
        )}
      </div>
      {reflection && (
        <div data-reflection className="border-t border-foreground/10 pt-6 md:border-t-0 md:border-l md:pt-0 md:pl-10">
          <p className="font-space text-xs uppercase tracking-widest text-accent">Reflection</p>
          <p className="mt-3 leading-relaxed text-foreground/80">{reflection}</p>
        </div>
      )}
    </article>
  );
}
