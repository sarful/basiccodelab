import Link from "next/link";
import { languageMeta, supportedLanguages } from "@/lib/content/languages";

export default function LessonsIndexPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <section className="edu-card p-6 sm:p-8">
          <h2 className="text-xl font-semibold text-text">Choose Programming Language</h2>
          <p className="mt-2 text-sm leading-6 text-text/70">
            Language-specific lesson paths are now available for long-term scaling.
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {supportedLanguages.map((language) => {
              const meta = languageMeta[language];
              return (
                <article key={language} className="rounded-xl border border-text/10 bg-bg p-4">
                  <p className="text-sm font-semibold text-text">{meta.title}</p>
                  <p className="mt-1 text-sm leading-6 text-text/70">{meta.subtitle}</p>
                  <div className="mt-3">
                    <Link
                      href={`/${language}/lessons`}
                      className="focus-ring inline-flex items-center justify-center rounded-lg border border-primary bg-primary px-3 py-2 text-sm font-semibold text-bg hover:opacity-90"
                    >
                      Open {meta.title}
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
}
