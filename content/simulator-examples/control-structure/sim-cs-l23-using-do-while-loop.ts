import type { ProgramExample } from "@/lib/simulator/types";

export const usingDoWhileLoopSimulatorExample: ProgramExample = {
  id: "sim-cs-l23-using-do-while-loop",
  name: "Using do...while Loop (Lesson 23)",
  category: "Control Structure",
  description:
    "Practice post-condition loop flow where the body runs first, then condition is checked.",
  code: `const int ledPin = 2;
int blinkCount = 0;

void setup() {
  pinMode(ledPin, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  blinkCount = 0;

  do {
    digitalWrite(ledPin, HIGH);
    Serial.println("do cycle start");
    delay(300);

    digitalWrite(ledPin, LOW);
    delay(300);

    blinkCount = blinkCount + 1;
  } while (blinkCount < 5);

  Serial.println("do...while loop finished");
  delay(1000);
}`,
  instructions: [
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "serialPrint", message: "Serial started at 115200 baud" },
    { kind: "setVariable", variable: "blinkCount", value: 0 },
    { kind: "serialPrint", message: "do...while starts: body runs before first check" },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "serialPrint", message: "do cycle start: {{blinkCount}}" },
    { kind: "delay", ms: 300 },
    { kind: "digitalWrite", pin: 2, value: 0 },
    { kind: "delay", ms: 300 },
    { kind: "setVariable", variable: "blinkCount", value: 1 },
    { kind: "serialPrint", message: "post-check: {{blinkCount}} < 5 => true" },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "serialPrint", message: "do cycle start: {{blinkCount}}" },
    { kind: "delay", ms: 300 },
    { kind: "digitalWrite", pin: 2, value: 0 },
    { kind: "delay", ms: 300 },
    { kind: "setVariable", variable: "blinkCount", value: 2 },
    { kind: "serialPrint", message: "post-check: {{blinkCount}} < 5 => true" },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "serialPrint", message: "do cycle start: {{blinkCount}}" },
    { kind: "delay", ms: 300 },
    { kind: "digitalWrite", pin: 2, value: 0 },
    { kind: "delay", ms: 300 },
    { kind: "setVariable", variable: "blinkCount", value: 3 },
    { kind: "serialPrint", message: "post-check: {{blinkCount}} < 5 => true" },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "serialPrint", message: "do cycle start: {{blinkCount}}" },
    { kind: "delay", ms: 300 },
    { kind: "digitalWrite", pin: 2, value: 0 },
    { kind: "delay", ms: 300 },
    { kind: "setVariable", variable: "blinkCount", value: 4 },
    { kind: "serialPrint", message: "post-check: {{blinkCount}} < 5 => true" },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "serialPrint", message: "do cycle start: {{blinkCount}}" },
    { kind: "delay", ms: 300 },
    { kind: "digitalWrite", pin: 2, value: 0 },
    { kind: "delay", ms: 300 },
    { kind: "setVariable", variable: "blinkCount", value: 5 },
    { kind: "serialPrint", message: "post-check: {{blinkCount}} < 5 => false (exit)" },
    { kind: "serialPrint", message: "do...while loop finished" },
    { kind: "delay", ms: 1000 }
  ],
  stepAnnotations: [
    { line: 5, explanation: "Configure LED pin as OUTPUT for visible loop effect." },
    { line: 6, explanation: "Start Serial output to track each do...while cycle." },
    { line: 10, explanation: "Reset blinkCount at loop() start." },
    { line: 12, explanation: "do block runs immediately before any condition check." },
    { line: 13, explanation: "Turn LED ON for the current cycle." },
    { line: 14, explanation: "Print cycle value to show internal loop state." },
    { line: 15, explanation: "Pause so ON state is visible." },
    { line: 17, explanation: "Turn LED OFF to finish half cycle." },
    { line: 20, explanation: "Increment blinkCount for post-condition evaluation." },
    { line: 21, explanation: "Condition is checked after body execution (post-condition)." },
    { line: 21, explanation: "When blinkCount reaches 5, condition fails and loop exits." },
    { line: 23, explanation: "Print completion message and wait before loop() repeats." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }]
  }
};
