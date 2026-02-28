import type { ProgramExample } from "@/lib/simulator/types";

export const wordDataTypeSimulatorExample: ProgramExample = {
  id: "sim-vc-l11-word-data-type",
  name: "word Data Type (Lesson 11)",
  category: "Variables & Constants",
  description:
    "Practice word variables for positive readings, scaled values, and counters with wrap-around awareness.",
  code: `word sensorValue = 1023;
word maxSensorValue = 4095;
word sampleCount = 0;

void setup() {
  Serial.begin(115200);

  word scaledValue = sensorValue / 4;
  sampleCount = sampleCount + 1;

  Serial.println("word values updated");
}

void loop() {
  // Lesson focus is word variables in setup()
}`,
  instructions: [
    { kind: "setVariable", variable: "sensorValue", value: 1023 },
    { kind: "setVariable", variable: "maxSensorValue", value: 4095 },
    { kind: "setVariable", variable: "sampleCount", value: 0 },
    { kind: "serialPrint", message: "Serial started at 115200 baud" },
    { kind: "setVariable", variable: "scaledValue", value: 255 },
    { kind: "setVariable", variable: "sampleCount", value: 1 },
    { kind: "serialPrint", message: "word values updated" }
  ],
  stepAnnotations: [
    { line: 1, explanation: "Create a word variable for a positive sensor reading." },
    { line: 2, explanation: "Store the maximum sensor value in a word variable." },
    { line: 3, explanation: "Create a word counter and start it at 0." },
    { line: 6, explanation: "Start Serial communication for debugging output." },
    { line: 8, explanation: "Calculate a smaller positive scaledValue from sensorValue." },
    { line: 9, explanation: "Increase the word sampleCount from 0 to 1." },
    { line: 11, explanation: "Print a message after the word values are updated." }
  ],
  hardware: {
    leds: []
  }
};
