import type { ProgramExample } from "@/lib/simulator/types";

export const usingInterruptsFunctionSimulatorExample: ProgramExample = {
  id: "sim-in-l91-using-interrupts-function",
  name: "interrupts() Function (Lesson 91)",
  category: "Interrupts",
  description:
    "Practice noInterrupts()/interrupts() critical-section flow with ISR-style counter snapshots.",
  code: `const int BUTTON_PIN = 0;
const int LED_PIN = 2;
volatile int pressCount = 0;

void IRAM_ATTR onButtonPress() {
  pressCount = pressCount + 1;
}

void setup() {
  pinMode(BUTTON_PIN, INPUT_PULLUP);
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
  attachInterrupt(digitalPinToInterrupt(BUTTON_PIN), onButtonPress, FALLING);
}

void loop() {
  noInterrupts();
  int snapshot = pressCount;
  interrupts();

  if (snapshot % 2 == 0) {
    digitalWrite(LED_PIN, LOW);
  } else {
    digitalWrite(LED_PIN, HIGH);
  }

  Serial.print("Button presses: ");
  Serial.println(snapshot);
  delay(200);
}`,
  instructions: [
    { kind: "pinMode", pin: 0, mode: "INPUT_PULLUP" },
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "setVariable", variable: "pressCount", value: 0 },
    { kind: "setVariable", variable: "snapshot", value: 0 },
    { kind: "digitalWrite", pin: 2, value: 0 },
    { kind: "serialPrint", message: "Button presses: 0" },
    { kind: "setVariable", variable: "pressCount", value: 1 },
    { kind: "setVariable", variable: "snapshot", value: 1 },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "serialPrint", message: "Button presses: 1" },
    { kind: "setVariable", variable: "pressCount", value: 2 },
    { kind: "setVariable", variable: "snapshot", value: 2 },
    { kind: "digitalWrite", pin: 2, value: 0 },
    { kind: "serialPrint", message: "Button presses: 2" },
    { kind: "delay", ms: 200 }
  ],
  stepAnnotations: [
    { line: 10, explanation: "Configure button input and LED output pins in setup()." },
    { line: 13, explanation: "Attach ISR callback to button interrupt edge event." },
    { line: 16, explanation: "Disable interrupts briefly to enter critical section." },
    { line: 17, explanation: "Copy ISR-shared counter into local snapshot safely." },
    { line: 18, explanation: "Re-enable global interrupts immediately after copy." },
    { line: 20, explanation: "Use snapshot parity to decide LED state without race issues." },
    { line: 27, explanation: "Print snapshot value for debugging interrupt flow." },
    { line: 29, explanation: "Short delay keeps timeline output readable." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }],
    buttonLabel: "Interrupt Button"
  }
};
