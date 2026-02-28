import type { ProgramExample } from "@/lib/simulator/types";

export const intDataTypeSimulatorExample: ProgramExample = {
  id: "sim-vc-l02-int-data-type",
  name: "int Data Type (Lesson 2)",
  category: "Variables & Constants",
  description:
    "Use int variables for delay timing and counting blink cycles.",
  code: `int blinkDelay = 1000;
int blinkCount = 0;

void setup() {
  pinMode(2, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  digitalWrite(2, HIGH);
  delay(blinkDelay);

  digitalWrite(2, LOW);
  delay(blinkDelay);

  blinkCount = blinkCount + 1;
  Serial.println("Blink cycle complete");
}`,
  instructions: [
    { kind: "setVariable", variable: "blinkDelay", value: 1000 },
    { kind: "setVariable", variable: "blinkCount", value: 0 },
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "serialPrint", message: "Serial started at 115200 baud" },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "delay", ms: 1000 },
    { kind: "digitalWrite", pin: 2, value: 0 },
    { kind: "delay", ms: 1000 },
    { kind: "setVariable", variable: "blinkCount", value: 1 },
    { kind: "serialPrint", message: "Blink cycle complete" }
  ],
  stepAnnotations: [
    { line: 1, explanation: "Create an int variable named blinkDelay and set it to 1000." },
    { line: 2, explanation: "Create an int counter named blinkCount and start at 0." },
    { line: 5, explanation: "Set GPIO 2 as an output for the LED." },
    { line: 6, explanation: "Start serial communication for messages." },
    { line: 10, explanation: "Turn the LED ON." },
    { line: 11, explanation: "Wait using the int variable blinkDelay." },
    { line: 13, explanation: "Turn the LED OFF." },
    { line: 14, explanation: "Wait again using blinkDelay." },
    { line: 16, explanation: "Increase blinkCount by 1 after one full blink cycle." },
    { line: 17, explanation: "Print a message to confirm the cycle completed." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }]
  }
};
