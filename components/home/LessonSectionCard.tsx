import { LessonSection } from "@/lib/content/lesson-sections";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";

type Props = {
  lesson: LessonSection;
  basePath?: string;
};

export function LessonSectionCard({ lesson, basePath = "/lessons" }: Props) {
  return (
    <article className="edu-card flex h-full flex-col rounded-2xl p-5 transition hover:-translate-y-0.5 hover:border-primary/30">
      <div className="mb-3 inline-flex w-fit rounded-full border border-accent bg-accent/10 px-2.5 py-1 text-xs font-semibold text-accent">
        {lesson.difficulty}
      </div>

      <h2 className="text-lg font-semibold text-text">{lesson.title}</h2>
      <p className="mt-2 text-sm leading-6 text-text/70">{lesson.description}</p>

      <div className="mt-4 flex items-center justify-between text-xs text-text/70">
        <span>{lesson.estimatedMinutes} min</span>
        <span>{lesson.progressPercent}% progress</span>
      </div>

      <div className="mt-2 h-2 rounded-full border border-text/10 bg-bg">
        <div
          className="h-full rounded-full bg-success"
          style={{ width: `${lesson.progressPercent}%` }}
          aria-hidden="true"
        />
      </div>

      <div className="mt-5">
        <PrimaryLinkButton href={`${basePath}/${lesson.slug}`} className="w-full">
          Open Lesson
        </PrimaryLinkButton>
      </div>
    </article>
  );
}
