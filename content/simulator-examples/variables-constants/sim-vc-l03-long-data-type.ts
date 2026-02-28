import type { ProgramExample } from "@/lib/simulator/types";

export const longDataTypeSimulatorExample: ProgramExample = {
  id: "sim-vc-l03-long-data-type",
  name: "long Data Type (Lesson 3)",
  category: "Variables & Constants",
  description:
    "Understand long timing variables using a millis()-style interval example.",
  code: `long startTime = 0;
long intervalMs = 2000;

void setup() {
  Serial.begin(115200);
  startTime = millis();
}

void loop() {
  long currentTime = millis();

  if (currentTime - startTime >= intervalMs) {
    Serial.println("2 seconds passed");
    startTime = currentTime;
  }
}`,
  instructions: [
    { kind: "setVariable", variable: "startTime", value: 0 },
    { kind: "setVariable", variable: "intervalMs", value: 2000 },
    { kind: "serialPrint", message: "Serial started at 115200 baud" },
    { kind: "setVariable", variable: "startTime", value: 0 },
    { kind: "setVariable", variable: "currentTime", value: 500 },
    { kind: "delay", ms: 500 },
    { kind: "setVariable", variable: "currentTime", value: 1200 },
    { kind: "delay", ms: 700 },
    { kind: "setVariable", variable: "currentTime", value: 2000 },
    { kind: "serialPrint", message: "2 seconds passed" },
    { kind: "setVariable", variable: "startTime", value: 2000 },
    { kind: "delay", ms: 2000 }
  ],
  stepAnnotations: [
    { line: 1, explanation: "Create long startTime and set it to 0." },
    { line: 2, explanation: "Create long intervalMs and store 2000 ms." },
    { line: 5, explanation: "Start serial communication." },
    { line: 6, explanation: "Simulate saving the first millis() value into startTime." },
    { line: 10, explanation: "Read a new millis() value into currentTime (500 ms)." },
    { line: 10, explanation: "Time is still less than interval, so keep waiting." },
    { line: 10, explanation: "Read currentTime again (1200 ms)." },
    { line: 12, explanation: "Still waiting until the interval is reached." },
    { line: 10, explanation: "Read currentTime again (2000 ms)." },
    { line: 13, explanation: "Interval reached, print the message to Serial." },
    { line: 14, explanation: "Reset startTime to currentTime for the next interval." },
    { line: 9, explanation: "Loop continues and the timing check repeats again." }
  ],
  hardware: {
    leds: []
  }
};
