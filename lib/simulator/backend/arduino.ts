import { simulateToStep } from "@/lib/simulator/engine";
import { simulatorExamples, examplesById } from "@/lib/simulator/examples";
import { tryParseProgramFromEditor } from "@/lib/simulator/live-parser";
import type { SimulatorBackend } from "@/lib/simulator/backend/types";

export const arduinoSimulatorBackend: SimulatorBackend = {
  language: "arduino",
  defaultExampleId: "blink-led",
  simulatorExamples,
  examplesById,
  simulateToStep,
  tryParseProgramFromEditor
};
