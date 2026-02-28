import type { ProgramExample } from "@/lib/simulator/types";

export const usingLogicalAndOperatorSimulatorExample: ProgramExample = {
  id: "sim-op-l35-using-logical-and-operator",
  name: "Using && Logical AND Operator (Lesson 35)",
  category: "Operators",
  description:
    "Practice combining multiple conditions with && and observe how button state and threshold checks control LED output.",
  code: `const int LED_PIN = 2;
const int BUTTON_PIN = 0;
const int TEMP_THRESHOLD = 30;

bool systemEnabled = true;
int buttonState = HIGH;
int temperatureC = 32;
bool buttonPressed = false;
bool isHot = false;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  pinMode(BUTTON_PIN, INPUT_PULLUP);
  Serial.begin(115200);
}

void loop() {
  buttonState = digitalRead(BUTTON_PIN);
  buttonPressed = (buttonState == LOW);
  isHot = (temperatureC >= TEMP_THRESHOLD);

  if (systemEnabled && buttonPressed && isHot) {
    digitalWrite(LED_PIN, HIGH);
    Serial.println("LED ON: all conditions are true");
  } else {
    digitalWrite(LED_PIN, LOW);
    Serial.println("LED OFF: at least one condition is false");
  }

  Serial.print("systemEnabled=");
  Serial.println(systemEnabled);
  Serial.print("buttonPressed=");
  Serial.println(buttonPressed);
  Serial.print("isHot=");
  Serial.println(isHot);
  delay(300);
}`,
  instructions: [
    { kind: "setVariable", variable: "systemEnabled", value: true },
    { kind: "setVariable", variable: "temperatureC", value: 32 },
    { kind: "setVariable", variable: "buttonState", value: 0 },
    { kind: "setVariable", variable: "buttonPressed", value: true },
    { kind: "setVariable", variable: "isHot", value: true },
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "pinMode", pin: 0, mode: "INPUT_PULLUP" },
    { kind: "serialPrint", message: "Serial started at 115200 baud" },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "serialPrint", message: "LED ON: all conditions are true" },
    { kind: "serialPrint", message: "systemEnabled=true" },
    { kind: "serialPrint", message: "buttonPressed=true" },
    { kind: "serialPrint", message: "isHot=true" },
    { kind: "delay", ms: 300 },
    { kind: "setVariable", variable: "buttonState", value: 1 },
    { kind: "setVariable", variable: "buttonPressed", value: false },
    { kind: "digitalWrite", pin: 2, value: 0 },
    { kind: "serialPrint", message: "LED OFF: at least one condition is false" },
    { kind: "serialPrint", message: "systemEnabled=true" },
    { kind: "serialPrint", message: "buttonPressed=false" },
    { kind: "serialPrint", message: "isHot=true" },
    { kind: "delay", ms: 300 }
  ],
  stepAnnotations: [
    { line: 17, explanation: "Read button state from BUTTON_PIN." },
    { line: 18, explanation: "Convert active-low input into a true/false buttonPressed value." },
    { line: 19, explanation: "Check whether temperature is at or above threshold." },
    { line: 21, explanation: "Evaluate && condition: all checks must be true to enter this branch." },
    { line: 22, explanation: "Turn LED ON when every required condition is true." },
    { line: 25, explanation: "Else branch runs when any one condition is false." },
    { line: 26, explanation: "Turn LED OFF when combined && expression is false." },
    { line: 30, explanation: "Print systemEnabled value for condition debugging." },
    { line: 32, explanation: "Print buttonPressed value to confirm button logic." },
    { line: 34, explanation: "Print isHot value to verify threshold condition." },
    { line: 35, explanation: "Delay keeps each combined-condition outcome visible." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }],
    buttonLabel: "Push Button"
  }
};
