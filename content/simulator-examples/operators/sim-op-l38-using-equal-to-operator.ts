import type { ProgramExample } from "@/lib/simulator/types";

export const usingEqualToOperatorSimulatorExample: ProgramExample = {
  id: "sim-op-l38-using-equal-to-operator",
  name: "Using == Equal To Operator (Lesson 38)",
  category: "Operators",
  description:
    "Practice == comparisons with button state checks and previous/current state matching in a simple LED flow.",
  code: `const int LED_PIN = 2;
const int BUTTON_PIN = 0;

int buttonState = HIGH;
int previousState = HIGH;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  pinMode(BUTTON_PIN, INPUT_PULLUP);
  Serial.begin(115200);
}

void loop() {
  buttonState = digitalRead(BUTTON_PIN);

  if (buttonState == LOW) {
    digitalWrite(LED_PIN, HIGH);
    Serial.println("Button pressed -> LED ON");
  } else {
    digitalWrite(LED_PIN, LOW);
    Serial.println("Button released -> LED OFF");
  }

  if (buttonState == previousState) {
    Serial.println("State unchanged");
  } else {
    Serial.println("State changed");
  }

  previousState = buttonState;
  delay(250);
}`,
  instructions: [
    { kind: "setVariable", variable: "buttonState", value: 1 },
    { kind: "setVariable", variable: "previousState", value: 1 },
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "pinMode", pin: 0, mode: "INPUT_PULLUP" },
    { kind: "serialPrint", message: "Serial started at 115200 baud" },
    { kind: "digitalWrite", pin: 2, value: 0 },
    { kind: "serialPrint", message: "Button released -> LED OFF" },
    { kind: "serialPrint", message: "State unchanged" },
    { kind: "delay", ms: 250 },
    { kind: "setVariable", variable: "buttonState", value: 0 },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "serialPrint", message: "Button pressed -> LED ON" },
    { kind: "serialPrint", message: "State changed" },
    { kind: "setVariable", variable: "previousState", value: 0 },
    { kind: "delay", ms: 250 }
  ],
  stepAnnotations: [
    { line: 14, explanation: "Read current button state from GPIO input." },
    { line: 16, explanation: "Compare buttonState == LOW to detect active-low press." },
    { line: 17, explanation: "Turn LED ON when equal comparison returns true." },
    { line: 20, explanation: "Else branch runs when comparison is false." },
    { line: 24, explanation: "Compare current and previous states to detect transitions." },
    { line: 25, explanation: "Print unchanged when both values are equal." },
    { line: 27, explanation: "Print changed when values are not equal." },
    { line: 30, explanation: "Store current state for next loop comparison." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }],
    buttonLabel: "Push Button"
  }
};
