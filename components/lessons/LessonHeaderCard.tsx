type Props = {
  sectionLabel: string;
  title: string;
  subtitle: string;
  lessonNumber: number;
  totalLessons: number;
};

export function LessonHeaderCard({
  sectionLabel,
  title,
  subtitle,
  lessonNumber,
  totalLessons
}: Props) {
  const progressPercent = Math.round((lessonNumber / totalLessons) * 100);

  return (
    <header className="edu-card p-6 sm:p-8">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-3xl">
          <div className="inline-flex rounded-full border border-primary bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
            {sectionLabel}
          </div>
          <h1 className="mt-4 text-2xl font-semibold tracking-tight text-text sm:text-3xl lg:text-4xl">
            {title}
          </h1>
          <p className="mt-3 text-base leading-7 text-text/70">{subtitle}</p>
        </div>

        <div className="w-full max-w-xs rounded-xl border border-text/10 bg-bg p-4">
          <p className="text-sm font-semibold text-text">Progress indicator</p>
          <p className="mt-1 text-sm text-text/70">
            Lesson {lessonNumber} of {totalLessons}
          </p>
          <div
            className="mt-3 h-3 rounded-full border border-text/10 bg-bg"
            role="progressbar"
            aria-label={`Lesson ${lessonNumber} of ${totalLessons}`}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progressPercent}
          >
            <div
              className="h-full rounded-full bg-success"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>
    </header>
  );
}
