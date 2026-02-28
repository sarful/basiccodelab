import { defaultLanguage, type SupportedLanguage } from "@/lib/content/languages";
import { arduinoSimulatorBackend } from "@/lib/simulator/backend/arduino";
import { micropythonSimulatorBackend } from "@/lib/simulator/backend/micropython";
import type { SimulatorBackend } from "@/lib/simulator/backend/types";

const backendByLanguage: Record<SupportedLanguage, SimulatorBackend> = {
  arduino: arduinoSimulatorBackend,
  micropython: micropythonSimulatorBackend
};

export function getSimulatorBackend(language: SupportedLanguage): SimulatorBackend {
  return backendByLanguage[language] ?? backendByLanguage[defaultLanguage];
}
