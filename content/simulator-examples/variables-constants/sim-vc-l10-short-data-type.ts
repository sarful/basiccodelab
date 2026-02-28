import type { ProgramExample } from "@/lib/simulator/types";

export const shortDataTypeSimulatorExample: ProgramExample = {
  id: "sim-vc-l10-short-data-type",
  name: "short Data Type (Lesson 10)",
  category: "Variables & Constants",
  description:
    "Practice short and unsigned short variables for small-range values, offsets, and counters.",
  code: `short sensorDelta = -12;
short threshold = 120;
unsigned short pulseCount = 0;

void setup() {
  Serial.begin(115200);

  short correctedValue = threshold + sensorDelta;
  pulseCount = pulseCount + 1;

  Serial.println("short values updated");
}

void loop() {
  // Lesson focus is short variables in setup()
}`,
  instructions: [
    { kind: "setVariable", variable: "sensorDelta", value: -12 },
    { kind: "setVariable", variable: "threshold", value: 120 },
    { kind: "setVariable", variable: "pulseCount", value: 0 },
    { kind: "serialPrint", message: "Serial started at 115200 baud" },
    { kind: "setVariable", variable: "correctedValue", value: 108 },
    { kind: "setVariable", variable: "pulseCount", value: 1 },
    { kind: "serialPrint", message: "short values updated" }
  ],
  stepAnnotations: [
    { line: 1, explanation: "Create a short variable sensorDelta with a small negative value." },
    { line: 2, explanation: "Create a short threshold value." },
    { line: 3, explanation: "Create an unsigned short counter and start at 0." },
    { line: 6, explanation: "Start Serial communication for debugging output." },
    { line: 8, explanation: "Calculate correctedValue using short integer math (120 + -12 = 108)." },
    { line: 9, explanation: "Increase the unsigned short pulseCount from 0 to 1." },
    { line: 11, explanation: "Print a message after the short values are updated." }
  ],
  hardware: {
    leds: []
  }
};
