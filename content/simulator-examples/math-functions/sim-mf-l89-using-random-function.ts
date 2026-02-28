import type { ProgramExample } from "@/lib/simulator/types";

export const usingRandomFunctionSimulatorExample: ProgramExample = {
  id: "sim-mf-l89-using-random-function",
  name: "random() Function (Lesson 89)",
  category: "Math Functions",
  description:
    "Practice pseudo-random timing values with safe ranges and observe changing blink intervals.",
  code: `const int LED_PIN = 2;
int blinkDelay = 500;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
  randomSeed(analogRead(34));
}

void loop() {
  blinkDelay = random(200, 1001); // 200..1000

  digitalWrite(LED_PIN, HIGH);
  delay(120);
  digitalWrite(LED_PIN, LOW);
  delay(blinkDelay);

  Serial.print("Random delay(ms): ");
  Serial.println(blinkDelay);
}`,
  instructions: [
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "setVariable", variable: "blinkDelay", value: 278 },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "delay", ms: 120 },
    { kind: "digitalWrite", pin: 2, value: 0 },
    { kind: "delay", ms: 278 },
    { kind: "serialPrint", message: "Random delay(ms): 278" },
    { kind: "setVariable", variable: "blinkDelay", value: 643 },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "delay", ms: 120 },
    { kind: "digitalWrite", pin: 2, value: 0 },
    { kind: "delay", ms: 643 },
    { kind: "serialPrint", message: "Random delay(ms): 643" },
    { kind: "setVariable", variable: "blinkDelay", value: 915 },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "delay", ms: 120 },
    { kind: "digitalWrite", pin: 2, value: 0 },
    { kind: "delay", ms: 915 },
    { kind: "serialPrint", message: "Random delay(ms): 915" }
  ],
  stepAnnotations: [
    { line: 5, explanation: "Configure LED pin and serial output in setup()." },
    { line: 7, explanation: "Seed the pseudo-random generator for better sequence variation." },
    { line: 11, explanation: "Generate next random delay in the safe range 200..1000 ms." },
    { line: 13, explanation: "Turn LED ON to start the visible blink pulse." },
    { line: 14, explanation: "Keep LED ON briefly so pulse is readable." },
    { line: 15, explanation: "Turn LED OFF after pulse." },
    { line: 16, explanation: "Wait random off-time before next cycle." },
    { line: 18, explanation: "Print generated delay value for debugging and learning." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }]
  }
};
