import type { ProgramExample } from "@/lib/simulator/types";

export const usingCompoundDivisionOperatorSimulatorExample: ProgramExample = {
  id: "sim-op-l47-using-compound-division-operator",
  name: "Using /= Compound Division Operator (Lesson 47)",
  category: "Operators",
  description:
    "Practice /= in loop scaling-down updates and observe how integer division affects timing values.",
  code: `const int LED_PIN = 2;
int blinkDelay = 800;
int divisor = 2;
int cycleCount = 0;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  cycleCount += 1;
  blinkDelay /= divisor;

  if (blinkDelay < 100) {
    blinkDelay = 800;
  }

  digitalWrite(LED_PIN, HIGH);
  delay(blinkDelay);
  digitalWrite(LED_PIN, LOW);
  delay(blinkDelay);

  Serial.print("cycleCount = ");
  Serial.print(cycleCount);
  Serial.print(", blinkDelay = ");
  Serial.println(blinkDelay);
}`,
  instructions: [
    { kind: "setVariable", variable: "cycleCount", value: 0 },
    { kind: "setVariable", variable: "blinkDelay", value: 800 },
    { kind: "setVariable", variable: "divisor", value: 2 },
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "serialPrint", message: "Serial started at 115200 baud" },
    { kind: "setVariable", variable: "cycleCount", value: 1 },
    { kind: "setVariable", variable: "blinkDelay", value: 400 },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "delay", ms: 400 },
    { kind: "digitalWrite", pin: 2, value: 0 },
    { kind: "delay", ms: 400 },
    { kind: "serialPrint", message: "cycleCount=1, blinkDelay=400" }
  ],
  stepAnnotations: [
    { line: 11, explanation: "Increase cycleCount to track each loop pass." },
    { line: 12, explanation: "Divide blinkDelay by divisor using /= to scale down timing." },
    { line: 14, explanation: "If delay gets too small, reset it back to 800 ms." },
    { line: 18, explanation: "Turn LED ON using the updated blinkDelay value." },
    { line: 19, explanation: "Wait using the reduced delay after division." },
    { line: 20, explanation: "Turn LED OFF to complete this blink cycle." },
    { line: 24, explanation: "Serial output confirms /= update results for this loop." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }]
  }
};
