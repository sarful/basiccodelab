import type { ProgramExample } from "@/lib/simulator/types";

export const usingLessThanOrEqualOperatorSimulatorExample: ProgramExample = {
  id: "sim-op-l42-using-less-than-or-equal-operator",
  name: "Using <= Less Than or Equal To Operator (Lesson 42)",
  category: "Operators",
  description:
    "Practice inclusive upper-limit comparisons using <= and verify that equal values still pass.",
  code: `const int LED_PIN = 2;
const int LIMIT = 1200;

int sensorValue = 0;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  sensorValue = 1200;
  if (sensorValue <= LIMIT) {
    digitalWrite(LED_PIN, HIGH);
    Serial.println("At or below limit -> LED ON");
  } else {
    digitalWrite(LED_PIN, LOW);
    Serial.println("Above limit -> LED OFF");
  }

  sensorValue = 1300;
  if (sensorValue <= LIMIT) {
    digitalWrite(LED_PIN, HIGH);
    Serial.println("At or below limit -> LED ON");
  } else {
    digitalWrite(LED_PIN, LOW);
    Serial.println("Above limit -> LED OFF");
  }

  delay(300);
}`,
  instructions: [
    { kind: "setVariable", variable: "sensorValue", value: 1200 },
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "serialPrint", message: "Serial started at 115200 baud" },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "serialPrint", message: "At or below limit -> LED ON" },
    { kind: "setVariable", variable: "sensorValue", value: 1300 },
    { kind: "digitalWrite", pin: 2, value: 0 },
    { kind: "serialPrint", message: "Above limit -> LED OFF" },
    { kind: "delay", ms: 300 }
  ],
  stepAnnotations: [
    { line: 12, explanation: "Set sensorValue to 1200 for the equality boundary test." },
    { line: 13, explanation: "1200 <= 1200 is true because <= includes equality." },
    { line: 14, explanation: "If branch runs and turns LED ON at the boundary value." },
    { line: 21, explanation: "Set sensorValue to 1300 for the above-limit test." },
    { line: 22, explanation: "1300 <= 1200 is false, so the else branch is selected." },
    { line: 25, explanation: "Else branch turns LED OFF for values above the limit." },
    { line: 30, explanation: "Delay keeps both outcomes visible in playback." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }]
  }
};
