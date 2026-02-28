import type { ProgramExample } from "@/lib/simulator/types";

export const usingSubtractionOperatorSimulatorExample: ProgramExample = {
  id: "sim-op-l31-using-subtraction-operator",
  name: "Using - Subtraction Operator (Lesson 31)",
  category: "Operators",
  description:
    "Practice subtraction with int and float values, then reduce a running time budget with -=.",
  code: `int ledPin = 2;
int baseDelay = 700;
int reduction = 200;
int blinkDelay = 0;
long totalBudgetMs = 5000;
float targetVoltage = 3.3;
float dropVoltage = 0.4;
float remainingVoltage = 0.0;

void setup() {
  pinMode(ledPin, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  blinkDelay = baseDelay - reduction;
  remainingVoltage = targetVoltage - dropVoltage;

  digitalWrite(ledPin, HIGH);
  delay(blinkDelay);
  digitalWrite(ledPin, LOW);
  delay(blinkDelay);

  totalBudgetMs -= blinkDelay;

  Serial.print("blinkDelay = ");
  Serial.println(blinkDelay);
  Serial.print("remainingVoltage = ");
  Serial.println(remainingVoltage);
  Serial.print("totalBudgetMs = ");
  Serial.println(totalBudgetMs);
}`,
  instructions: [
    { kind: "setVariable", variable: "baseDelay", value: 700 },
    { kind: "setVariable", variable: "reduction", value: 200 },
    { kind: "setVariable", variable: "blinkDelay", value: 0 },
    { kind: "setVariable", variable: "totalBudgetMs", value: 5000 },
    { kind: "setVariable", variable: "targetVoltage", value: 3.3 },
    { kind: "setVariable", variable: "dropVoltage", value: 0.4 },
    { kind: "setVariable", variable: "remainingVoltage", value: 0.0 },
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "serialPrint", message: "Serial started at 115200 baud" },
    { kind: "setVariable", variable: "blinkDelay", value: 500 },
    { kind: "setVariable", variable: "remainingVoltage", value: 2.9 },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "delay", ms: 500 },
    { kind: "digitalWrite", pin: 2, value: 0 },
    { kind: "delay", ms: 500 },
    { kind: "setVariable", variable: "totalBudgetMs", value: 4500 },
    { kind: "serialPrint", message: "blinkDelay = 500" },
    { kind: "serialPrint", message: "remainingVoltage = 2.9" },
    { kind: "serialPrint", message: "totalBudgetMs = 4500" },
    { kind: "setVariable", variable: "totalBudgetMs", value: 4000 },
    { kind: "serialPrint", message: "totalBudgetMs = 4000" }
  ],
  stepAnnotations: [
    { line: 3, explanation: "Set the original delay value (baseDelay)." },
    { line: 4, explanation: "Set subtraction amount (reduction)." },
    { line: 16, explanation: "Compute blinkDelay = baseDelay - reduction." },
    { line: 17, explanation: "Compute remainingVoltage = targetVoltage - dropVoltage." },
    { line: 19, explanation: "Turn LED ON with the newly computed delay timing." },
    { line: 20, explanation: "Wait using blinkDelay (500 ms)." },
    { line: 21, explanation: "Turn LED OFF." },
    { line: 22, explanation: "Wait same delay again before next cycle." },
    { line: 24, explanation: "Subtract blinkDelay from totalBudgetMs using -=." },
    { line: 27, explanation: "Print remainingVoltage to verify float subtraction." },
    { line: 29, explanation: "Print updated totalBudgetMs after subtraction." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }]
  }
};
