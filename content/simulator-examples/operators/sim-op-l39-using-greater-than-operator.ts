import type { ProgramExample } from "@/lib/simulator/types";

export const usingGreaterThanOperatorSimulatorExample: ProgramExample = {
  id: "sim-op-l39-using-greater-than-operator",
  name: "Using > Greater Than Operator (Lesson 39)",
  category: "Operators",
  description:
    "Practice threshold-based comparisons using > and observe LED output changes as values cross limits.",
  code: `const int LED_PIN = 2;
const int THRESHOLD = 2000;

int sensorValue = 0;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  sensorValue = 1800;
  if (sensorValue > THRESHOLD) {
    digitalWrite(LED_PIN, HIGH);
    Serial.println("Above threshold -> LED ON");
  } else {
    digitalWrite(LED_PIN, LOW);
    Serial.println("Not above threshold -> LED OFF");
  }

  sensorValue = 2600;
  if (sensorValue > THRESHOLD) {
    digitalWrite(LED_PIN, HIGH);
    Serial.println("Above threshold -> LED ON");
  } else {
    digitalWrite(LED_PIN, LOW);
    Serial.println("Not above threshold -> LED OFF");
  }

  delay(300);
}`,
  instructions: [
    { kind: "setVariable", variable: "sensorValue", value: 1800 },
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "serialPrint", message: "Serial started at 115200 baud" },
    { kind: "digitalWrite", pin: 2, value: 0 },
    { kind: "serialPrint", message: "Not above threshold -> LED OFF" },
    { kind: "setVariable", variable: "sensorValue", value: 2600 },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "serialPrint", message: "Above threshold -> LED ON" },
    { kind: "delay", ms: 300 }
  ],
  stepAnnotations: [
    { line: 12, explanation: "Compare first value (1800) with THRESHOLD using >." },
    { line: 13, explanation: "Condition is false, so LED stays OFF." },
    { line: 21, explanation: "Update sensorValue to 2600 for second comparison." },
    { line: 22, explanation: "Now 2600 > 2000 is true." },
    { line: 23, explanation: "Condition true branch turns LED ON." },
    { line: 30, explanation: "Delay keeps threshold result visible in playback." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }]
  }
};
