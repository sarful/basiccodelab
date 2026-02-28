import type { ProgramExample } from "@/lib/simulator/types";

export const floatDataTypeSimulatorExample: ProgramExample = {
  id: "sim-vc-l08-float-data-type",
  name: "float Data Type (Lesson 8)",
  category: "Variables & Constants",
  description:
    "Practice float variables for decimal values, simple calculations, and measurement-style examples.",
  code: `float voltage = 3.30;
float temperatureC = 27.5;
float offset = 0.5;

void setup() {
  Serial.begin(115200);

  float adjustedTemp = temperatureC + offset;
  float voltagePercent = (voltage / 3.30) * 100.0;

  Serial.println("Float values calculated");
}

void loop() {
  // Lesson focus is decimal values in setup()
}`,
  instructions: [
    { kind: "setVariable", variable: "voltage", value: 3.3 },
    { kind: "setVariable", variable: "temperatureC", value: 27.5 },
    { kind: "setVariable", variable: "offset", value: 0.5 },
    { kind: "serialPrint", message: "Serial started at 115200 baud" },
    { kind: "setVariable", variable: "adjustedTemp", value: 28.0 },
    { kind: "setVariable", variable: "voltagePercent", value: 100.0 },
    { kind: "serialPrint", message: "Float values calculated" }
  ],
  stepAnnotations: [
    { line: 1, explanation: "Create a float variable voltage and store a decimal value (3.30)." },
    { line: 2, explanation: "Create temperatureC as a float for a decimal measurement." },
    { line: 3, explanation: "Create offset as a float correction value." },
    { line: 6, explanation: "Start serial communication for debugging output." },
    { line: 8, explanation: "Add temperatureC and offset to calculate adjustedTemp using decimal math." },
    { line: 9, explanation: "Calculate voltagePercent using float division and multiplication." },
    { line: 11, explanation: "Print a message after the float calculations finish." }
  ],
  hardware: {
    leds: []
  }
};
