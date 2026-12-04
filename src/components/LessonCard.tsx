import type { Lesson } from "@/data/comskil";

export function LessonCard({ lesson }: { lesson: Lesson }) {
  return (
    <article data-lesson className="flex h-full flex-col rounded-sm border border-foreground/10 bg-surface p-6">
      <p className="font-space text-xs uppercase tracking-widest text-accent">{lesson.weeks}</p>
      <h4 className="mt-3 font-syne text-lg font-bold leading-snug">{lesson.title}</h4>
      {lesson.ideas.length > 0 ? (
        <ul className="mt-4 mb-6 space-y-2 text-sm leading-relaxed text-foreground/80">
          {lesson.ideas.map((idea) => (
            <li key={idea} className="flex gap-3">
              <span aria-hidden className="mt-2 h-px w-3 shrink-0 bg-accent" />
              <span>{idea}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-4 text-sm text-foreground/70">Coming soon.</p>
      )}
      {lesson.business && (
        <p className="mt-auto border-t border-foreground/10 pt-4 text-sm leading-relaxed">
          <span className="mr-2 font-space text-xs uppercase tracking-widest text-accent">In business</span>
          {lesson.business.charAt(0).toUpperCase() + lesson.business.slice(1)}
        </p>
      )}
    </article>
  );
}
