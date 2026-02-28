import type { ProgramExample } from "@/lib/simulator/types";

export const usingRandomSeedFunctionSimulatorExample: ProgramExample = {
  id: "sim-mf-l90-using-randomseed-function",
  name: "randomSeed() Function (Lesson 90)",
  category: "Math Functions",
  description:
    "Practice seeding pseudo-random behavior and observe changing random() delay sequences.",
  code: `const int LED_PIN = 2;
int blinkDelay = 500;
int seedValue = 0;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);

  seedValue = analogRead(34);
  randomSeed(seedValue);
  Serial.print("Seed used: ");
  Serial.println(seedValue);
}

void loop() {
  blinkDelay = random(200, 1001); // 200..1000

  digitalWrite(LED_PIN, HIGH);
  delay(120);
  digitalWrite(LED_PIN, LOW);
  delay(blinkDelay);

  Serial.print("Next random delay(ms): ");
  Serial.println(blinkDelay);
}`,
  instructions: [
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "setVariable", variable: "seedValue", value: 1735 },
    { kind: "serialPrint", message: "Seed used: 1735" },
    { kind: "setVariable", variable: "blinkDelay", value: 264 },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "delay", ms: 120 },
    { kind: "digitalWrite", pin: 2, value: 0 },
    { kind: "delay", ms: 264 },
    { kind: "serialPrint", message: "Next random delay(ms): 264" },
    { kind: "setVariable", variable: "blinkDelay", value: 701 },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "delay", ms: 120 },
    { kind: "digitalWrite", pin: 2, value: 0 },
    { kind: "delay", ms: 701 },
    { kind: "serialPrint", message: "Next random delay(ms): 701" },
    { kind: "setVariable", variable: "blinkDelay", value: 918 },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "delay", ms: 120 },
    { kind: "digitalWrite", pin: 2, value: 0 },
    { kind: "delay", ms: 918 },
    { kind: "serialPrint", message: "Next random delay(ms): 918" }
  ],
  stepAnnotations: [
    { line: 6, explanation: "Configure LED output and serial debug in setup()." },
    { line: 9, explanation: "Read analog noise as seed input source." },
    { line: 10, explanation: "Initialize pseudo-random generator state with seed value." },
    { line: 11, explanation: "Print seed so startup behavior can be verified." },
    { line: 16, explanation: "Generate next random delay in safe range 200..1000 ms." },
    { line: 18, explanation: "Turn LED ON briefly for visible blink pulse." },
    { line: 19, explanation: "Keep ON pulse duration fixed for clarity." },
    { line: 20, explanation: "Turn LED OFF before variable wait interval." },
    { line: 21, explanation: "Apply random OFF delay to vary blink rhythm." },
    { line: 23, explanation: "Print generated random value for debugging sequence behavior." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }]
  }
};
