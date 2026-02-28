import type { ProgramExample } from "@/lib/simulator/types";

export const usingLessThanOperatorSimulatorExample: ProgramExample = {
  id: "sim-op-l41-using-less-than-operator",
  name: "Using < Less Than Operator (Lesson 41)",
  category: "Operators",
  description:
    "Practice strict lower-than comparisons using < and observe LED behavior below and at the limit.",
  code: `const int LED_PIN = 2;
const int LIMIT = 1200;

int sensorValue = 0;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  sensorValue = 1000;
  if (sensorValue < LIMIT) {
    digitalWrite(LED_PIN, HIGH);
    Serial.println("Below limit -> LED ON");
  } else {
    digitalWrite(LED_PIN, LOW);
    Serial.println("At or above limit -> LED OFF");
  }

  sensorValue = 1200;
  if (sensorValue < LIMIT) {
    digitalWrite(LED_PIN, HIGH);
    Serial.println("Below limit -> LED ON");
  } else {
    digitalWrite(LED_PIN, LOW);
    Serial.println("At or above limit -> LED OFF");
  }

  delay(300);
}`,
  instructions: [
    { kind: "setVariable", variable: "sensorValue", value: 1000 },
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "serialPrint", message: "Serial started at 115200 baud" },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "serialPrint", message: "Below limit -> LED ON" },
    { kind: "setVariable", variable: "sensorValue", value: 1200 },
    { kind: "digitalWrite", pin: 2, value: 0 },
    { kind: "serialPrint", message: "At or above limit -> LED OFF" },
    { kind: "delay", ms: 300 }
  ],
  stepAnnotations: [
    { line: 12, explanation: "Set sensorValue to 1000 for the below-limit test." },
    { line: 13, explanation: "1000 < 1200 is true, so the if branch runs." },
    { line: 14, explanation: "Turn LED ON because value is strictly lower than limit." },
    { line: 21, explanation: "Set sensorValue to 1200 for the edge-value test." },
    { line: 22, explanation: "1200 < 1200 is false because < does not include equality." },
    { line: 25, explanation: "Else branch runs and turns LED OFF at the exact limit." },
    { line: 30, explanation: "Delay keeps both comparison outcomes visible in playback." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }]
  }
};
