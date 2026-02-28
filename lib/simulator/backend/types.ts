import type { ProgramExample, SimulatorInputs, SimulatorSnapshot } from "@/lib/simulator/types";
import type { LiveParseResult } from "@/lib/simulator/live-parser";
import type { SupportedLanguage } from "@/lib/content/languages";

export type SimulatorBackend = {
  language: SupportedLanguage;
  defaultExampleId: string;
  simulatorExamples: ProgramExample[];
  examplesById: Record<string, ProgramExample>;
  simulateToStep: (
    program: ProgramExample,
    playhead: number,
    inputs: SimulatorInputs
  ) => SimulatorSnapshot;
  tryParseProgramFromEditor: (base: ProgramExample, code: string) => LiveParseResult | null;
};
