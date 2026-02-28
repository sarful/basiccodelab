import type { ProgramExample } from "@/lib/simulator/types";

export const usingCompoundMultiplicationOperatorSimulatorExample: ProgramExample = {
  id: "sim-op-l46-using-compound-multiplication-operator",
  name: "Using *= Compound Multiplication Operator (Lesson 46)",
  category: "Operators",
  description:
    "Practice *= in loop scaling updates and observe exponential value growth with safe reset limits.",
  code: `const int LED_PIN = 2;
int blinkDelay = 100;
int factor = 2;
int cycleCount = 0;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  cycleCount += 1;
  blinkDelay *= factor;

  if (blinkDelay > 800) {
    blinkDelay = 100;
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
    { kind: "setVariable", variable: "blinkDelay", value: 100 },
    { kind: "setVariable", variable: "factor", value: 2 },
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "serialPrint", message: "Serial started at 115200 baud" },
    { kind: "setVariable", variable: "cycleCount", value: 1 },
    { kind: "setVariable", variable: "blinkDelay", value: 200 },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "delay", ms: 200 },
    { kind: "digitalWrite", pin: 2, value: 0 },
    { kind: "delay", ms: 200 },
    { kind: "serialPrint", message: "cycleCount=1, blinkDelay=200" }
  ],
  stepAnnotations: [
    { line: 11, explanation: "Increase cycleCount to track loop progression." },
    { line: 12, explanation: "Scale blinkDelay by factor using *=." },
    { line: 14, explanation: "Reset delay when scaled value exceeds upper limit." },
    { line: 18, explanation: "Turn LED ON using the scaled delay value." },
    { line: 19, explanation: "Wait with updated blinkDelay after multiplication." },
    { line: 20, explanation: "Turn LED OFF to finish one blink cycle." },
    { line: 24, explanation: "Serial output confirms scaled values for this loop." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }]
  }
};
