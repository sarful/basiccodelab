import type { ProgramExample } from "@/lib/simulator/types";

export const usingCompoundAdditionOperatorSimulatorExample: ProgramExample = {
  id: "sim-op-l44-using-compound-addition-operator",
  name: "Using += Compound Addition Operator (Lesson 44)",
  category: "Operators",
  description:
    "Practice += in loop counters and timing updates, and observe value changes step by step.",
  code: `const int LED_PIN = 2;
int blinkDelay = 200;
int stepMs = 100;
int cycleCount = 0;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  cycleCount += 1;
  blinkDelay += stepMs;

  if (blinkDelay > 800) {
    blinkDelay = 200;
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
    { kind: "setVariable", variable: "blinkDelay", value: 200 },
    { kind: "setVariable", variable: "stepMs", value: 100 },
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "serialPrint", message: "Serial started at 115200 baud" },
    { kind: "setVariable", variable: "cycleCount", value: 1 },
    { kind: "setVariable", variable: "blinkDelay", value: 300 },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "delay", ms: 300 },
    { kind: "digitalWrite", pin: 2, value: 0 },
    { kind: "delay", ms: 300 },
    { kind: "serialPrint", message: "cycleCount=1, blinkDelay=300" }
  ],
  stepAnnotations: [
    { line: 11, explanation: "Increase cycleCount by 1 using += each loop." },
    { line: 12, explanation: "Increase blinkDelay by stepMs using +=." },
    { line: 14, explanation: "Reset blinkDelay when it exceeds the maximum limit." },
    { line: 18, explanation: "Turn LED ON after variable updates are complete." },
    { line: 19, explanation: "Wait using the updated blinkDelay value." },
    { line: 20, explanation: "Turn LED OFF to complete one blink cycle." },
    { line: 24, explanation: "Serial output confirms += updated values in this cycle." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }]
  }
};
