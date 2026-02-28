import { notFound } from "next/navigation";
import { LessonSectionCard } from "@/components/home/LessonSectionCard";
import {
  defaultLanguage,
  isSupportedLanguage,
  languageMeta,
  type SupportedLanguage
} from "@/lib/content/languages";
import { getLessonSectionsForLanguage } from "@/lib/content/lesson-sections-by-language";

type Props = {
  params: Promise<{ language: string }>;
};

export default async function LessonsByLanguagePage({ params }: Props) {
  const { language } = await params;
  if (!isSupportedLanguage(language)) {
    notFound();
  }

  const selectedLanguage = language as SupportedLanguage;
  const sections = getLessonSectionsForLanguage(selectedLanguage);
  const meta = languageMeta[selectedLanguage];

  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <header className="edu-card p-6 sm:p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-primary">
            Lessons / {selectedLanguage}
          </p>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight text-text sm:text-3xl">
            {meta.title} Lesson Library
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-7 text-text/70">{meta.subtitle}</p>
          {selectedLanguage !== defaultLanguage ? (
            <p className="mt-3 text-sm leading-6 text-text/70">
              Current detailed lesson pages and simulator flow are complete in the Arduino path.
            </p>
          ) : null}
        </header>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {sections.map((lesson) => (
            <LessonSectionCard
              key={lesson.slug}
              lesson={lesson}
              basePath={`/${selectedLanguage}/lessons`}
            />
          ))}
        </div>
      </div>
    </main>
  );
}
