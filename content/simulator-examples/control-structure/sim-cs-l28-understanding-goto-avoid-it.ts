import type { ProgramExample } from "@/lib/simulator/types";

export const understandingGotoAvoidItSimulatorExample: ProgramExample = {
  id: "sim-cs-l28-understanding-goto-avoid-it",
  name: "Understanding goto (and Why to Avoid It) (Lesson 28)",
  category: "Control Structure",
  description:
    "Practice label jumps with goto, then compare the same behavior with safer structured flow.",
  code: `const int ledPin = 2;
int sensorValue = 0;

void setup() {
  pinMode(ledPin, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  sensorValue = analogRead(34);

  if (sensorValue < 200) {
    goto lowSignal;
  }

  digitalWrite(ledPin, HIGH);
  Serial.println("Normal path: LED ON");
  delay(300);
  goto endLoop;

lowSignal:
  digitalWrite(ledPin, LOW);
  Serial.println("Low signal path");
  delay(300);

endLoop:
  Serial.println("Loop cycle complete");
  delay(700);
}`,
  instructions: [
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "serialPrint", message: "Serial started at 115200 baud" },
    { kind: "setVariable", variable: "sensorValue", value: 120 },
    { kind: "serialPrint", message: "sensorValue={{sensorValue}} -> goto lowSignal" },
    { kind: "digitalWrite", pin: 2, value: 0 },
    { kind: "serialPrint", message: "Low signal path" },
    { kind: "delay", ms: 300 },
    { kind: "serialPrint", message: "Loop cycle complete" },
    { kind: "delay", ms: 700 },
    { kind: "setVariable", variable: "sensorValue", value: 650 },
    { kind: "serialPrint", message: "sensorValue={{sensorValue}} -> normal path" },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "serialPrint", message: "Normal path: LED ON" },
    { kind: "delay", ms: 300 },
    { kind: "serialPrint", message: "goto endLoop (skip lowSignal block)" },
    { kind: "serialPrint", message: "Loop cycle complete" },
    { kind: "delay", ms: 700 },
    { kind: "digitalWrite", pin: 2, value: 0 }
  ],
  stepAnnotations: [
    { line: 10, explanation: "Read sensor value each loop cycle." },
    { line: 13, explanation: "If sensor is low, goto jumps directly to lowSignal label." },
    { line: 16, explanation: "Normal branch turns LED ON." },
    { line: 19, explanation: "goto endLoop skips the lowSignal block." },
    { line: 21, explanation: "lowSignal label handles low sensor path and keeps LED OFF." },
    { line: 26, explanation: "endLoop label runs shared final statements." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }]
  }
};
