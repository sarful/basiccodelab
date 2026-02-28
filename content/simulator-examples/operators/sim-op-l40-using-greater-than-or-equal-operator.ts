import type { ProgramExample } from "@/lib/simulator/types";

export const usingGreaterThanOrEqualOperatorSimulatorExample: ProgramExample = {
  id: "sim-op-l40-using-greater-than-or-equal-operator",
  name: "Using >= Greater Than or Equal To Operator (Lesson 40)",
  category: "Operators",
  description:
    "Practice inclusive threshold comparisons using >= and observe how equal values also pass the condition.",
  code: `const int LED_PIN = 2;
const int THRESHOLD = 2000;

int sensorValue = 0;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  sensorValue = 2000;
  if (sensorValue >= THRESHOLD) {
    digitalWrite(LED_PIN, HIGH);
    Serial.println("At threshold -> LED ON");
  } else {
    digitalWrite(LED_PIN, LOW);
    Serial.println("Below threshold -> LED OFF");
  }

  sensorValue = 1700;
  if (sensorValue >= THRESHOLD) {
    digitalWrite(LED_PIN, HIGH);
    Serial.println("At threshold -> LED ON");
  } else {
    digitalWrite(LED_PIN, LOW);
    Serial.println("Below threshold -> LED OFF");
  }

  delay(300);
}`,
  instructions: [
    { kind: "setVariable", variable: "sensorValue", value: 2000 },
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "serialPrint", message: "Serial started at 115200 baud" },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "serialPrint", message: "At threshold -> LED ON" },
    { kind: "setVariable", variable: "sensorValue", value: 1700 },
    { kind: "digitalWrite", pin: 2, value: 0 },
    { kind: "serialPrint", message: "Below threshold -> LED OFF" },
    { kind: "delay", ms: 300 }
  ],
  stepAnnotations: [
    { line: 12, explanation: "Set sensorValue to exactly 2000 before comparison." },
    { line: 13, explanation: "2000 >= 2000 is true, so equal values pass." },
    { line: 14, explanation: "True branch runs and turns the LED ON." },
    { line: 21, explanation: "Set sensorValue to 1700 for a below-threshold test." },
    { line: 22, explanation: "1700 >= 2000 is false, so the else branch runs." },
    { line: 25, explanation: "Else branch turns the LED OFF for below-threshold values." },
    { line: 30, explanation: "Delay keeps each comparison result visible in playback." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }]
  }
};
