import type { ProgramExample } from "@/lib/simulator/types";

export const unsignedIntDataTypeSimulatorExample: ProgramExample = {
  id: "sim-vc-l04-unsigned-int-data-type",
  name: "unsigned int Data Type (Lesson 4)",
  category: "Variables & Constants",
  description:
    "Use unsigned int for non-negative counters and blink timing values in a beginner-friendly example.",
  code: `unsigned int blinkDelay = 300;
unsigned int totalBlinks = 0;

void setup() {
  pinMode(2, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  digitalWrite(2, HIGH);
  delay(blinkDelay);

  digitalWrite(2, LOW);
  delay(blinkDelay);

  totalBlinks = totalBlinks + 1;
  Serial.println("Blink count updated");
}`,
  instructions: [
    { kind: "setVariable", variable: "blinkDelay", value: 300 },
    { kind: "setVariable", variable: "totalBlinks", value: 0 },
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "serialPrint", message: "Serial started at 115200 baud" },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "delay", ms: 300 },
    { kind: "digitalWrite", pin: 2, value: 0 },
    { kind: "delay", ms: 300 },
    { kind: "setVariable", variable: "totalBlinks", value: 1 },
    { kind: "serialPrint", message: "Blink count updated" }
  ],
  stepAnnotations: [
    { line: 1, explanation: "Create unsigned int blinkDelay and set it to 300 ms." },
    { line: 2, explanation: "Create unsigned int totalBlinks and start the counter at 0." },
    { line: 5, explanation: "Set GPIO 2 as an output for the LED." },
    { line: 6, explanation: "Start serial communication for simple learning messages." },
    { line: 10, explanation: "Turn the LED ON." },
    { line: 11, explanation: "Wait using the unsigned int delay variable." },
    { line: 13, explanation: "Turn the LED OFF." },
    { line: 14, explanation: "Wait again using blinkDelay." },
    { line: 16, explanation: "Increase totalBlinks by 1 after one full blink cycle." },
    { line: 17, explanation: "Print a serial message after the counter updates." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }]
  }
};
