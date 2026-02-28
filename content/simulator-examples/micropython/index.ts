import type { ProgramExample } from "@/lib/simulator/types";
import { micropythonBlinkSimulatorExample } from "@/content/simulator-examples/micropython/sim-mpy-getting-started-blink";

// Add MicroPython simulator examples here as parser/engine support is introduced.
export const micropythonSimulatorExamples: ProgramExample[] = [
  micropythonBlinkSimulatorExample
];

export const micropythonExamplesById = Object.fromEntries(
  micropythonSimulatorExamples.map((example) => [example.id, example])
) as Record<string, ProgramExample>;
