import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { WorkMeta, workNumber } from "@/components/ProjectCard";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNav } from "@/components/SiteNav";
import { WorkMedia } from "@/components/WorkMedia";
import { periods, reflections, works } from "@/data/comskil";
import { withBase } from "@/lib/site";

// Static export: one HTML page per output, nothing else under /works.
export const dynamicParams = false;
export const generateStaticParams = () => works.map((w) => ({ id: w.id }));

export async function generateMetadata({ params }: PageProps<"/works/[id]">): Promise<Metadata> {
  const { id } = await params;
  const work = works.find((w) => w.id === id);
  return work ? { title: `${work.title} | Raphael Antoine Chanliongco` } : {};
}

const label = "font-space text-xs uppercase tracking-widest text-accent";

export default async function WorkPage({ params }: PageProps<"/works/[id]">) {
  const { id } = await params;
  const index = works.findIndex((w) => w.id === id);
  if (index < 0) notFound();
  const work = works[index];
  const period = periods.find((p) => p.id === work.period)!;
  const reflection = reflections[work.id];
  const prev = works[index - 1];
  const next = works[index + 1];

  return (
    <>
      <SiteNav page="work" />
      <main id="main">
        <header data-tone="green">
          <div className="mx-auto max-w-5xl px-6 pt-10 pb-16 md:pt-14">
            <a
              href={withBase(`/#${period.id}`)}
              className="font-space text-xs uppercase tracking-widest text-foreground/70 hover:text-foreground"
            >
              <span aria-hidden>← </span>
              {period.label}
            </a>
            <p className={`mt-10 ${label}`}>Output {workNumber(index)}</p>
            <h1 className="mt-3 max-w-4xl font-syne text-3xl font-bold tracking-tight sm:text-5xl">
              <ViewTransition name={`work-title-${work.id}`}>
                <span className="inline-block">{work.title}</span>
              </ViewTransition>
            </h1>
            <div className="mt-6">
              <WorkMeta work={work} index={index} />
            </div>
          </div>
        </header>

        <section data-tone="paper" aria-labelledby="work-title">
          <h2 id="work-title" className="sr-only">
            The work
          </h2>
          <div className="mx-auto max-w-5xl px-6 py-16">
            <WorkMedia work={work} />
            <div className={`grid gap-12 ${work.media.length ? "mt-16" : ""} md:grid-cols-[1fr_1.6fr]`}>
              <div>
                <h2 className={label}>My contribution</h2>
                <p className="mt-3 leading-relaxed text-foreground/80">{work.contribution}</p>
                {work.note && <p className="mt-3 text-sm text-foreground/70">{work.note}</p>}
              </div>
              {(reflection || work.feedback) && (
                <div className="space-y-10 border-t border-foreground/10 pt-12 md:border-t-0 md:border-l md:pt-0 md:pl-12">
                  {reflection && (
                    <div data-reflection>
                      <h2 className={label}>Reflection</h2>
                      <p className="mt-3 text-lg leading-relaxed md:text-xl">{reflection}</p>
                    </div>
                  )}
                  {work.feedback && (
                    <div data-feedback className="rounded-sm bg-surface p-6 ring-1 ring-foreground/10">
                      <h2 className={label}>Feedback</h2>
                      <p className="mt-3 leading-relaxed text-foreground/80">{work.feedback}</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </section>

        <nav aria-label="Other outputs" data-tone="green">
          <div className="mx-auto grid max-w-5xl gap-6 px-6 py-12 sm:grid-cols-2">
            {prev && (
              <Link href={`/works/${prev.id}`} className="group">
                <span className={label}>
                  <span aria-hidden>← </span>Previous
                </span>
                <span className="mt-2 block font-syne text-lg font-bold group-hover:underline">{prev.title}</span>
              </Link>
            )}
            {next && (
              <Link href={`/works/${next.id}`} className="group sm:col-start-2 sm:text-right">
                <span className={label}>
                  Next<span aria-hidden> →</span>
                </span>
                <span className="mt-2 block font-syne text-lg font-bold group-hover:underline">{next.title}</span>
              </Link>
            )}
          </div>
        </nav>
      </main>
      <SiteFooter />
    </>
  );
}
