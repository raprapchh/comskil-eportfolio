import Image from "next/image";
import portrait from "@/assets/raphael-portrait.jpg";
import { LessonCard } from "@/components/LessonCard";
import { ProgressCompare } from "@/components/ProgressCompare";
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/Reveal";
import { Section } from "@/components/Section";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNav, sections } from "@/components/SiteNav";
import { WordReveal } from "@/components/WordReveal";
import { YouTube } from "@/components/YouTube";
import {
  about,
  closing,
  closingVideo,
  heroVideo,
  lessonPeriod,
  lessons,
  periods,
  progress,
  works,
} from "@/data/comskil";
import { withBase } from "@/lib/site";

const label = (id: string) => sections.find((s) => s.id === id)!.label;
const subheading = "font-space text-xs uppercase tracking-widest text-foreground/70";

export default function Home() {
  return (
    <>
      <SiteNav />
      <main id="main">
        <section id="hero" data-tone="green" aria-labelledby="hero-title" className="scroll-mt-14">
          <div className="mx-auto max-w-5xl px-6 pt-12 pb-24 md:pt-20">
            <div className="flex flex-col gap-10 lg:flex-row-reverse lg:items-end lg:justify-between">
              <Reveal className="shrink-0">
                <Image
                  src={portrait}
                  alt="Portrait of Raphael Antoine Chanliongco"
                  preload
                  sizes="(min-width: 1024px) 18rem, 10rem"
                  className="w-40 shrink-0 rounded-sm lg:w-72"
                />
              </Reveal>
              <div>
                <p className="font-space text-xs uppercase tracking-widest text-accent">
                  COMSKIL E-Portfolio, AY 2026-2027 Term 1
                </p>
                <h1
                  id="hero-title"
                  className="mt-4 font-syne text-4xl font-bold tracking-tighter sm:text-6xl lg:text-7xl"
                >
                  <WordReveal text="Raphael Antoine Chanliongco" delay={0.15} />
                </h1>
              </div>
            </div>
            {heroVideo && (
              <div className="mt-16 max-w-3xl">
                <YouTube id={heroVideo.id} title={heroVideo.title} />
              </div>
            )}
            <Reveal className="mt-16">
              <p className="max-w-3xl text-lg leading-relaxed text-foreground/80">{about}</p>
            </Reveal>
          </div>
        </section>

          {periods.map((period, p) => (
            <Section
              key={period.id}
              id={period.id}
              title={period.label}
              eyebrow={String(p + 1).padStart(2, "0")}
              tone={p % 2 === 0 ? "paper" : "green"}
            >
              <div data-period={period.id}>
                <h3 className={subheading}>Lesson highlights</h3>
                <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {lessons
                    .filter((lesson) => lessonPeriod(lesson) === period.id)
                    .map((lesson) => (
                      <Reveal key={lesson.title} className="h-full">
                        <LessonCard lesson={lesson} />
                      </Reveal>
                    ))}
                </div>
                <h3 className={`mt-16 ${subheading}`}>Outputs &amp; reflections</h3>
                <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {works.map((work, i) =>
                    work.period === period.id ? (
                      <Reveal key={work.id} className="h-full">
                        <ProjectCard work={work} index={i} />
                      </Reveal>
                    ) : null,
                  )}
                </div>
              </div>
            </Section>
          ))}

          <Section
            id="progress"
            title={label("progress")}
            eyebrow={String(periods.length + 1).padStart(2, "0")}
            tone="green"
          >
            <ProgressCompare rows={progress} />
            <Reveal>
              <blockquote className="mt-16 border-l-2 border-accent pl-6 font-syne text-xl leading-snug md:text-3xl">
                {closing}
              </blockquote>
            </Reveal>
            {closingVideo && (
              <div className="mt-12 max-w-3xl">
                <YouTube id={closingVideo.id} title={closingVideo.title} />
              </div>
            )}
            <a
              href={withBase("/thank-you/")}
              className="mt-12 inline-block font-space text-xs uppercase tracking-widest text-accent underline decoration-accent underline-offset-8 hover:text-foreground"
            >
              One last page: thank you <span aria-hidden>→</span>
            </a>
          </Section>
      </main>

      <SiteFooter />
    </>
  );
}
