import Link from "next/link";
import { notFound } from "next/navigation";
import { LessonLayout } from "@/components/lessons/LessonLayout";
import { isSupportedLanguage, type SupportedLanguage } from "@/lib/content/languages";
import { getLessonsBySlugForLanguage } from "@/lib/content/lesson-sections-by-language";

type Props = {
  params: Promise<{ language: string; sectionId: string }>;
};

export default async function LessonSectionByLanguagePage({ params }: Props) {
  const { language, sectionId } = await params;
  if (!isSupportedLanguage(language)) {
    notFound();
  }

  const selectedLanguage = language as SupportedLanguage;
  const lessonsBySlug = getLessonsBySlugForLanguage(selectedLanguage);
  const lesson = lessonsBySlug[sectionId];

  if (!lesson) {
    notFound();
  }

  return (
    <LessonLayout lesson={lesson}>
      <div className="space-y-8">
        <section aria-labelledby="overview">
          <h2 id="overview" className="text-xl font-semibold text-text">
            Lesson Overview
          </h2>
          <p className="mt-3 text-base leading-7 text-text/80">
            This lesson introduces the core ideas behind <strong>{lesson.title}</strong>.
          </p>
          <ul className="mt-4 space-y-2 text-base leading-7 text-text/80">
            {lesson.learningGoals.map((goal) => (
              <li key={goal} className="flex items-start gap-3">
                <span aria-hidden="true" className="mt-2 inline-block h-2 w-2 rounded-full bg-accent" />
                <span>{goal}</span>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="example-code">
          <h2 id="example-code" className="text-xl font-semibold text-text">
            Example Code
          </h2>
          <pre className="mt-4 overflow-x-auto rounded-xl border border-text/10 bg-bg p-4 text-sm leading-6 text-text">
            <code>{lesson.exampleSnippet}</code>
          </pre>
        </section>

        {lesson.lessons && lesson.lessons.length > 0 ? (
          <section aria-labelledby="section-lessons">
            <h2 id="section-lessons" className="text-xl font-semibold text-text">
              Lessons in This Section
            </h2>
            <div className="mt-4 space-y-3">
              {lesson.lessons.map((sectionLesson) => (
                <article key={sectionLesson.slug} className="rounded-xl border border-text/10 bg-bg p-4">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h3 className="text-base font-semibold text-text">{sectionLesson.title}</h3>
                      <p className="mt-1 text-sm leading-6 text-text/70">{sectionLesson.description}</p>
                    </div>
                    <Link
                      href={`/${selectedLanguage}/lessons/${lesson.slug}/${sectionLesson.slug}`}
                      className="focus-ring inline-flex items-center justify-center rounded-xl border border-primary bg-primary px-4 py-2.5 text-sm font-semibold text-bg hover:opacity-90"
                    >
                      Open Lesson
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </LessonLayout>
  );
}
