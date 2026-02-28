import Link from "next/link";
import clsx from "clsx";

type Props = {
  prevHref?: string;
  nextHref: string;
};

export function LessonNavFooter({ prevHref, nextHref }: Props) {
  return (
    <footer className="edu-card flex flex-col gap-3 p-6 sm:flex-row sm:items-center sm:justify-between">
      {prevHref ? (
        <Link
          href={prevHref}
          className="focus-ring inline-flex items-center justify-center rounded-xl border border-text/20 bg-bg px-4 py-2.5 text-sm font-semibold text-text hover:bg-text/5"
        >
          Previous Lesson
        </Link>
      ) : (
        <button
          type="button"
          disabled
          aria-disabled="true"
          className={clsx(
            "rounded-xl border border-text/10 bg-bg px-4 py-2.5 text-sm font-semibold",
            "text-text/40"
          )}
        >
          Previous Lesson
        </button>
      )}

      <Link
        href={nextHref}
        className="focus-ring inline-flex items-center justify-center rounded-xl border border-primary bg-primary px-4 py-2.5 text-sm font-semibold text-bg hover:opacity-90"
      >
        Next Lesson
      </Link>
    </footer>
  );
}
