import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import type { Work } from "@/data/comskil";
import { coverOf } from "@/lib/assets";
import { formatDate } from "@/lib/site";

export const workNumber = (index: number) => String(index + 1).padStart(2, "0");

// Number, Individual/Group badge and date: shared by the home card and the project page.
export function WorkMeta({ work, index }: { work: Work; index: number }) {
  const isGroup = work.type === "Group";
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
      <span className="font-space text-xs text-foreground/70">{workNumber(index)}</span>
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
      {work.grade && (
        <span data-grade className="rounded-sm bg-foreground px-2 py-0.5 font-space text-[0.625rem] uppercase tracking-widest text-background">
          <span className="sr-only">Grade: </span>
          {work.grade}
        </span>
      )}
    </div>
  );
}

// Home page card. The title link is stretched over the whole card, so the card is one click target with one accessible name.
export function ProjectCard({ work, index }: { work: Work; index: number }) {
  const cover = coverOf(work);
  return (
    <article
      data-work={work.id}
      className="group relative flex h-full flex-col overflow-hidden rounded-sm border border-foreground/10 bg-surface transition duration-300 hover:-translate-y-1 hover:border-accent focus-within:border-accent"
    >
      <div data-cover={cover ? "" : undefined} className="aspect-[4/3] overflow-hidden border-b border-foreground/10 bg-foreground/5">
        {cover ? (
          <Image
            src={cover}
            alt=""
            width={640}
            height={480}
            className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <span aria-hidden className="grid h-full place-items-center font-syne text-6xl font-bold text-foreground/15">
            {workNumber(index)}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <WorkMeta work={work} index={index} />
        <h4 className="mt-3 font-syne text-lg font-bold leading-snug">
          <Link href={`/works/${work.id}`} className="after:absolute after:inset-0">
            {/* Same name as the project page title: the browser morphs one into the other on navigation */}
            <ViewTransition name={`work-title-${work.id}`}>
              <span className="inline-block">{work.title}</span>
            </ViewTransition>
          </Link>
        </h4>
        <span aria-hidden className="mt-auto pt-5 font-space text-xs uppercase tracking-widest text-accent">
          View project <span className="inline-block transition group-hover:translate-x-1">→</span>
        </span>
      </div>
    </article>
  );
}
