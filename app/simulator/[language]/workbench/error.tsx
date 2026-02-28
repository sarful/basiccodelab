"use client";

type Props = {
  error: Error;
  reset: () => void;
};

export default function SimulatorWorkbenchByLanguageError({ error, reset }: Props) {
  return (
    <main className="py-6">
      <div className="container">
        <div className="rounded-xl border border-error bg-error/10 p-6">
          <h1 className="text-xl font-semibold text-text">Simulator failed to load</h1>
          <p className="mt-2 text-sm leading-6 text-text/80">
            {error.message || "An unexpected error occurred while loading the simulator."}
          </p>
          <button
            type="button"
            onClick={reset}
            className="focus-ring mt-4 rounded-xl border border-primary bg-primary px-4 py-2 text-sm font-semibold text-bg"
          >
            Try again
          </button>
        </div>
      </div>
    </main>
  );
}
