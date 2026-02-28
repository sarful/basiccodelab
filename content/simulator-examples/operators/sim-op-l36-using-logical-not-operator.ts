import type { ProgramExample } from "@/lib/simulator/types";

export const usingLogicalNotOperatorSimulatorExample: ProgramExample = {
  id: "sim-op-l36-using-logical-not-operator",
  name: "Using ! Logical NOT Operator (Lesson 36)",
  category: "Operators",
  description:
    "Practice negation with !, active-low button logic, and clear branch behavior with LED output.",
  code: `const int LED_PIN = 2;
const int BUTTON_PIN = 0;

bool systemEnabled = true;
int buttonState = HIGH;
bool buttonPressed = false;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  pinMode(BUTTON_PIN, INPUT_PULLUP);
  Serial.begin(115200);
}

void loop() {
  buttonState = digitalRead(BUTTON_PIN);
  buttonPressed = (buttonState == LOW);

  if (!systemEnabled) {
    digitalWrite(LED_PIN, LOW);
    Serial.println("System disabled -> LED OFF");
  } else if (!buttonPressed) {
    digitalWrite(LED_PIN, LOW);
    Serial.println("Button not pressed -> LED OFF");
  } else {
    digitalWrite(LED_PIN, HIGH);
    Serial.println("System enabled and button pressed -> LED ON");
  }

  Serial.print("systemEnabled=");
  Serial.println(systemEnabled);
  Serial.print("buttonPressed=");
  Serial.println(buttonPressed);
  delay(300);
}`,
  instructions: [
    { kind: "setVariable", variable: "systemEnabled", value: true },
    { kind: "setVariable", variable: "buttonState", value: 1 },
    { kind: "setVariable", variable: "buttonPressed", value: false },
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "pinMode", pin: 0, mode: "INPUT_PULLUP" },
    { kind: "serialPrint", message: "Serial started at 115200 baud" },
    { kind: "digitalWrite", pin: 2, value: 0 },
    { kind: "serialPrint", message: "Button not pressed -> LED OFF" },
    { kind: "serialPrint", message: "systemEnabled=true" },
    { kind: "serialPrint", message: "buttonPressed=false" },
    { kind: "delay", ms: 300 },
    { kind: "setVariable", variable: "buttonState", value: 0 },
    { kind: "setVariable", variable: "buttonPressed", value: true },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "serialPrint", message: "System enabled and button pressed -> LED ON" },
    { kind: "serialPrint", message: "systemEnabled=true" },
    { kind: "serialPrint", message: "buttonPressed=true" },
    { kind: "delay", ms: 300 },
    { kind: "setVariable", variable: "systemEnabled", value: false },
    { kind: "digitalWrite", pin: 2, value: 0 },
    { kind: "serialPrint", message: "System disabled -> LED OFF" },
    { kind: "serialPrint", message: "systemEnabled=false" },
    { kind: "serialPrint", message: "buttonPressed=true" },
    { kind: "delay", ms: 300 }
  ],
  stepAnnotations: [
    { line: 15, explanation: "Read raw button signal from INPUT_PULLUP pin." },
    { line: 16, explanation: "Convert active-low signal to boolean buttonPressed." },
    { line: 18, explanation: "Negate systemEnabled: this branch runs when system is disabled." },
    { line: 21, explanation: "Negate buttonPressed: this branch runs when button is not pressed." },
    { line: 24, explanation: "If both negated checks are false, LED turns ON in final else branch." },
    { line: 29, explanation: "Print current systemEnabled value for debugging." },
    { line: 31, explanation: "Print current buttonPressed value to verify NOT logic." },
    { line: 32, explanation: "Delay keeps each logic state visible before next loop." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }],
    buttonLabel: "Push Button"
  }
};
