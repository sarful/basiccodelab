import type { ReactNode } from "react";
import { PrimaryLinkButton } from "@/components/ui/PrimaryButton";
import type { LessonSection } from "@/lib/content/lesson-sections";

type Props = {
  lesson: LessonSection;
  children: ReactNode;
};

export function LessonLayout({ lesson, children }: Props) {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <header className="edu-card p-6 sm:p-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-primary">
                Lesson Template
              </p>
              <h1 className="mt-2 text-2xl font-semibold tracking-tight text-text sm:text-3xl">
                {lesson.title}
              </h1>
              <p className="mt-3 text-base leading-7 text-text/70">
                {lesson.description}
              </p>
            </div>

            <div className="w-full max-w-xs rounded-xl border border-text/10 bg-bg p-4">
              <p className="text-sm font-semibold text-text">Progress</p>
              <p className="mt-1 text-sm text-text/70">
                {lesson.progressPercent}% completed
              </p>
              <div
                className="mt-3 h-3 rounded-full border border-text/10 bg-bg"
                role="progressbar"
                aria-valuenow={lesson.progressPercent}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={`${lesson.title} lesson progress`}
              >
                <div
                  className="h-full rounded-full bg-success"
                  style={{ width: `${lesson.progressPercent}%` }}
                />
              </div>
              <div className="mt-4">
                <PrimaryLinkButton href="/simulator" className="w-full">
                  Run in Simulator
                </PrimaryLinkButton>
              </div>
            </div>
          </div>
        </header>

        <section className="edu-card p-6 sm:p-8">
          <div className="max-w-none">
            {children}
          </div>
        </section>
      </div>
    </main>
  );
}
