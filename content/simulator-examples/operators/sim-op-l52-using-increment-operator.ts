import type { ProgramExample } from "@/lib/simulator/types";

export const usingIncrementOperatorSimulatorExample: ProgramExample = {
  id: "sim-op-l52-using-increment-operator",
  name: "Using ++ Increment Operator (Lesson 52)",
  category: "Operators",
  description:
    "Practice ++ increment behavior, compare pre/post results, and track counter growth in Serial output.",
  code: `const int LED_PIN = 2;
int blinkCount = 0;
int postValue = 0;
int preValue = 0;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  postValue = blinkCount++;
  preValue = ++blinkCount;

  digitalWrite(LED_PIN, HIGH);
  delay(200);
  digitalWrite(LED_PIN, LOW);
  delay(200);

  Serial.print("postValue=");
  Serial.print(postValue);
  Serial.print(", preValue=");
  Serial.print(preValue);
  Serial.print(", blinkCount=");
  Serial.println(blinkCount);
}`,
  instructions: [
    { kind: "setVariable", variable: "blinkCount", value: 0 },
    { kind: "setVariable", variable: "postValue", value: 0 },
    { kind: "setVariable", variable: "preValue", value: 0 },
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "serialPrint", message: "Serial started at 115200 baud" },
    { kind: "setVariable", variable: "postValue", value: 0 },
    { kind: "setVariable", variable: "blinkCount", value: 1 },
    { kind: "setVariable", variable: "blinkCount", value: 2 },
    { kind: "setVariable", variable: "preValue", value: 2 },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "delay", ms: 200 },
    { kind: "digitalWrite", pin: 2, value: 0 },
    { kind: "delay", ms: 200 },
    { kind: "serialPrint", message: "postValue=0, preValue=2, blinkCount=2" }
  ],
  stepAnnotations: [
    { line: 12, explanation: "Post-increment returns old blinkCount value to postValue." },
    { line: 12, explanation: "After assignment, blinkCount is incremented by one." },
    { line: 13, explanation: "Pre-increment increments blinkCount first, then stores new value." },
    { line: 15, explanation: "Turn LED ON so each loop cycle is visible." },
    { line: 16, explanation: "Delay keeps the ON phase visible for timeline playback." },
    { line: 17, explanation: "Turn LED OFF to complete one blink cycle." },
    { line: 24, explanation: "Serial output compares postValue, preValue, and final blinkCount." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }]
  }
};
