import type { Metadata } from "next";
import Image from "next/image";
import bensal from "@/assets/teachers/edwina-bensal.jpg";
import rillo from "@/assets/teachers/richard-rillo.jpg";
import { Reveal } from "@/components/Reveal";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNav } from "@/components/SiteNav";
import { thankYou } from "@/data/comskil";
import { withBase } from "@/lib/site";

export const metadata: Metadata = { title: "Thank you | Raphael Antoine Chanliongco" };

const photos = { "richard-rillo": rillo, "edwina-bensal": bensal };

export default function ThankYouPage() {
  return (
    <>
      <SiteNav page="thank-you" />
      <main id="main">
        <header data-tone="green">
          <div className="mx-auto max-w-5xl px-6 pt-16 pb-20 md:pt-24 md:pb-28">
            <p className="font-space text-xs uppercase tracking-widest text-accent">COMSKIL, AY 2026-2027 Term 1</p>
            <h1 className="mt-4 font-syne text-5xl font-bold tracking-tighter sm:text-7xl lg:text-8xl">
              Thank you<span className="text-accent">.</span>
            </h1>
            <p className="mt-10 max-w-2xl text-lg leading-relaxed text-foreground/80">{thankYou.intro}</p>
          </div>
        </header>

        <section data-tone="paper" aria-label="My teachers">
          <div className="mx-auto max-w-5xl space-y-24 px-6 py-24">
            {thankYou.teachers.map((t, i) => (
              <Reveal key={t.name}>
                <article className={`flex flex-col gap-8 md:items-center md:gap-14 ${i % 2 ? "md:flex-row-reverse" : "md:flex-row"}`}>
                  {/* Print-photo frame, tilted a little; straightens on hover */}
                  <figure
                    className={`w-56 shrink-0 bg-surface p-3 pb-10 shadow-sm ring-1 ring-foreground/10 transition duration-300 hover:rotate-0 md:w-64 ${
                      i % 2 ? "rotate-2" : "-rotate-2"
                    }`}
                  >
                    <Image
                      src={photos[t.photo]}
                      alt={`Portrait of ${t.name}`}
                      sizes="16rem"
                      placeholder="blur"
                      className="aspect-square w-full object-cover"
                    />
                  </figure>
                  <div>
                    <p className="font-space text-xs uppercase tracking-widest text-accent">{t.when}</p>
                    <h2 className="mt-3 font-syne text-3xl font-bold tracking-tight md:text-4xl">{t.name}</h2>
                    <p className="mt-5 max-w-xl text-lg leading-relaxed text-foreground/80">{t.message}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section data-tone="green" aria-label="Closing">
          <div className="mx-auto max-w-5xl px-6 py-20 text-center">
            <p className="font-syne text-3xl font-bold tracking-tight md:text-5xl">{thankYou.closing}</p>
            <a
              href={withBase("/")}
              className="mt-10 inline-block font-space text-xs uppercase tracking-widest text-foreground/70 underline decoration-accent underline-offset-8 hover:text-foreground"
            >
              <span aria-hidden>← </span>Back to the portfolio
            </a>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
