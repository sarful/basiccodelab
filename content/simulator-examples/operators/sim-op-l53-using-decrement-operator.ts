import type { ProgramExample } from "@/lib/simulator/types";

export const usingDecrementOperatorSimulatorExample: ProgramExample = {
  id: "sim-op-l53-using-decrement-operator",
  name: "Using -- Decrement Operator (Lesson 53)",
  category: "Operators",
  description:
    "Practice pre/post decrement behavior with a countdown variable and observe value changes in Serial output.",
  code: `const int LED_PIN = 2;
int countdown = 8;
int postValue = 0;
int preValue = 0;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  postValue = countdown--;
  preValue = --countdown;

  digitalWrite(LED_PIN, HIGH);
  delay(180);
  digitalWrite(LED_PIN, LOW);
  delay(180);

  if (countdown <= 0) {
    countdown = 8;
  }

  Serial.print("postValue=");
  Serial.print(postValue);
  Serial.print(", preValue=");
  Serial.print(preValue);
  Serial.print(", countdown=");
  Serial.println(countdown);
}`,
  instructions: [
    { kind: "setVariable", variable: "countdown", value: 8 },
    { kind: "setVariable", variable: "postValue", value: 0 },
    { kind: "setVariable", variable: "preValue", value: 0 },
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "serialPrint", message: "Serial started at 115200 baud" },
    { kind: "setVariable", variable: "postValue", value: 8 },
    { kind: "setVariable", variable: "countdown", value: 7 },
    { kind: "setVariable", variable: "countdown", value: 6 },
    { kind: "setVariable", variable: "preValue", value: 6 },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "delay", ms: 180 },
    { kind: "digitalWrite", pin: 2, value: 0 },
    { kind: "delay", ms: 180 },
    { kind: "serialPrint", message: "postValue=8, preValue=6, countdown=6" }
  ],
  stepAnnotations: [
    { line: 12, explanation: "Post-decrement stores old countdown in postValue first." },
    { line: 12, explanation: "After that, countdown is decreased by one." },
    { line: 13, explanation: "Pre-decrement decreases countdown first, then stores new value." },
    { line: 15, explanation: "Turn LED ON to mark this loop cycle visually." },
    { line: 16, explanation: "Delay keeps the ON state visible in playback." },
    { line: 17, explanation: "Turn LED OFF to complete the blink phase." },
    { line: 24, explanation: "Serial output shows postValue, preValue, and updated countdown." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }]
  }
};
