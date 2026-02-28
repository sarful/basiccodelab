"use client";

import dynamic from "next/dynamic";
import type { SupportedLanguage } from "@/lib/content/languages";

type Props = {
  language: SupportedLanguage;
  initialExampleId?: string;
};

const SimulatorWorkbench = dynamic(
  () =>
    import("@/components/simulator/SimulatorWorkbench").then(
      (mod) => mod.SimulatorWorkbench
    ),
  {
    ssr: false,
    loading: () => (
      <div className="rounded-xl border border-text/10 bg-bg p-6">
        <h2 className="text-lg font-semibold text-text">Loading simulator...</h2>
        <p className="mt-2 text-sm leading-6 text-text/70">
          The simulator workspace includes the editor and hardware visualizer, so it
          may take a moment to load in development mode.
        </p>
      </div>
    )
  }
);

export function SimulatorWorkbenchLoader({ language, initialExampleId }: Props) {
  return <SimulatorWorkbench language={language} initialExampleId={initialExampleId} />;
}
