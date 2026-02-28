import type { ProgramExample } from "@/lib/simulator/types";

export const usingCompoundSubtractionOperatorSimulatorExample: ProgramExample = {
  id: "sim-op-l45-using-compound-subtraction-operator",
  name: "Using -= Compound Subtraction Operator (Lesson 45)",
  category: "Operators",
  description:
    "Practice -= in loop countdown updates and observe decreasing delay values over time.",
  code: `const int LED_PIN = 2;
int blinkDelay = 900;
int stepMs = 100;
int cycleCount = 0;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  cycleCount += 1;
  blinkDelay -= stepMs;

  if (blinkDelay < 200) {
    blinkDelay = 900;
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
    { kind: "setVariable", variable: "blinkDelay", value: 900 },
    { kind: "setVariable", variable: "stepMs", value: 100 },
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "serialPrint", message: "Serial started at 115200 baud" },
    { kind: "setVariable", variable: "cycleCount", value: 1 },
    { kind: "setVariable", variable: "blinkDelay", value: 800 },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "delay", ms: 800 },
    { kind: "digitalWrite", pin: 2, value: 0 },
    { kind: "delay", ms: 800 },
    { kind: "serialPrint", message: "cycleCount=1, blinkDelay=800" }
  ],
  stepAnnotations: [
    { line: 11, explanation: "Increase cycleCount by 1 at the start of each loop." },
    { line: 12, explanation: "Decrease blinkDelay by stepMs using -=." },
    { line: 14, explanation: "If blinkDelay gets too low, reset to the start value." },
    { line: 18, explanation: "Turn LED ON using the updated countdown delay value." },
    { line: 19, explanation: "Pause with the new blinkDelay after subtraction." },
    { line: 20, explanation: "Turn LED OFF to complete one blink cycle." },
    { line: 24, explanation: "Serial output confirms -= updates for this loop." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }]
  }
};
