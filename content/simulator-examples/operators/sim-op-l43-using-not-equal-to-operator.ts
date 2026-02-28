import type { ProgramExample } from "@/lib/simulator/types";

export const usingNotEqualToOperatorSimulatorExample: ProgramExample = {
  id: "sim-op-l43-using-not-equal-to-operator",
  name: "Using != Not Equal To Operator (Lesson 43)",
  category: "Operators",
  description:
    "Practice state-change detection with != and observe LED toggle behavior only when values differ.",
  code: `const int LED_PIN = 2;
int buttonState = HIGH;
int lastButtonState = HIGH;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  pinMode(0, INPUT_PULLUP);
  Serial.begin(115200);
}

void loop() {
  buttonState = LOW;
  if (buttonState != lastButtonState) {
    digitalWrite(LED_PIN, HIGH);
    Serial.println("Button state changed");
    lastButtonState = buttonState;
  }

  buttonState = LOW;
  if (buttonState != lastButtonState) {
    digitalWrite(LED_PIN, LOW);
    Serial.println("Button state changed");
    lastButtonState = buttonState;
  } else {
    Serial.println("No change");
  }

  delay(100);
}`,
  instructions: [
    { kind: "setVariable", variable: "buttonState", value: 0 },
    { kind: "setVariable", variable: "lastButtonState", value: 1 },
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "serialPrint", message: "Serial started at 115200 baud" },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "serialPrint", message: "Button state changed" },
    { kind: "setVariable", variable: "lastButtonState", value: 0 },
    { kind: "serialPrint", message: "No change" },
    { kind: "delay", ms: 100 }
  ],
  stepAnnotations: [
    { line: 12, explanation: "Set buttonState to LOW for first comparison." },
    { line: 13, explanation: "LOW != HIGH is true, so state change is detected." },
    { line: 14, explanation: "LED turns ON when a change is detected." },
    { line: 16, explanation: "Update lastButtonState to current value after handling change." },
    { line: 19, explanation: "Set buttonState to LOW again for second comparison." },
    { line: 20, explanation: "LOW != LOW is false, so no change branch is used." },
    { line: 26, explanation: "Delay keeps state-change behavior visible in timeline playback." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }]
  }
};
