import type { ProgramExample } from "@/lib/simulator/types";

export const doubleDataTypeSimulatorExample: ProgramExample = {
  id: "sim-vc-l09-double-data-type",
  name: "double Data Type (Lesson 9)",
  category: "Variables & Constants",
  description:
    "Practice double variables for precision-focused decimal values and calibration-style calculations.",
  code: `double sensorVoltage = 3.7125;
double calibrationOffset = -0.0125;
double referenceVoltage = 4.2000;

void setup() {
  Serial.begin(115200);

  double correctedVoltage = sensorVoltage + calibrationOffset;
  double batteryPercent = (correctedVoltage / referenceVoltage) * 100.0;

  Serial.println("Double values calculated");
}

void loop() {
  // Lesson focus is decimal precision in setup()
}`,
  instructions: [
    { kind: "setVariable", variable: "sensorVoltage", value: 3.7125 },
    { kind: "setVariable", variable: "calibrationOffset", value: -0.0125 },
    { kind: "setVariable", variable: "referenceVoltage", value: 4.2 },
    { kind: "serialPrint", message: "Serial started at 115200 baud" },
    { kind: "setVariable", variable: "correctedVoltage", value: 3.7 },
    { kind: "setVariable", variable: "batteryPercent", value: 88.1 },
    { kind: "serialPrint", message: "Double values calculated" }
  ],
  stepAnnotations: [
    { line: 1, explanation: "Create a double variable for the measured sensor voltage." },
    { line: 2, explanation: "Create a double calibration offset (negative correction)." },
    { line: 3, explanation: "Store the reference voltage as a double value." },
    { line: 6, explanation: "Start Serial communication for debugging output." },
    { line: 8, explanation: "Apply the calibration offset to get correctedVoltage." },
    { line: 9, explanation: "Compute batteryPercent using decimal math with doubles." },
    { line: 11, explanation: "Print a message after the double calculations finish." }
  ],
  hardware: {
    leds: []
  }
};
