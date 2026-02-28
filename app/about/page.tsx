export default function AboutPage() {
  return (
    <main className="py-8 sm:py-10">
      <div className="container space-y-6">
        <header className="edu-card p-6 sm:p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-primary">
            About
          </p>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight text-text sm:text-3xl">
            Why this platform exists
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-7 text-text/70">
            This learning platform is designed for beginners who want a calm,
            readable path into ESP32 and Arduino programming. The focus is on
            understanding how code changes hardware behavior.
          </p>
        </header>

        <section className="edu-card p-6 sm:p-8">
          <h2 className="text-xl font-semibold text-text">Learning approach</h2>
          <ul className="mt-4 space-y-3 text-base leading-7 text-text/80">
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Small concepts first: one idea per lesson section.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Clear examples with simulator-ready workflows.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              <span>Accessible UI with readable typography and obvious controls.</span>
            </li>
          </ul>
        </section>
      </div>
    </main>
  );
}
