import { simulateToStep } from "@/lib/simulator/engine";
import {
  micropythonExamplesById,
  micropythonSimulatorExamples
} from "@/content/simulator-examples/micropython";
import type { SimulatorBackend } from "@/lib/simulator/backend/types";

export const micropythonSimulatorBackend: SimulatorBackend = {
  language: "micropython",
  defaultExampleId: "sim-mpy-getting-started-blink",
  simulatorExamples: micropythonSimulatorExamples,
  examplesById: micropythonExamplesById,
  simulateToStep,
  // Parser is disabled for now; full MicroPython parser can be added independently.
  tryParseProgramFromEditor: () => null
};
