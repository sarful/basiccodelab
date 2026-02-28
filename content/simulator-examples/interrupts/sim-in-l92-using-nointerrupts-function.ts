import type { ProgramExample } from "@/lib/simulator/types";

export const usingNoInterruptsFunctionSimulatorExample: ProgramExample = {
  id: "sim-in-l92-using-nointerrupts-function",
  name: "noInterrupts() Function (Lesson 92)",
  category: "Interrupts",
  description:
    "Practice short critical sections with noInterrupts()/interrupts() and safe snapshot reads.",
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

  if (snapshot > 0) {
    digitalWrite(LED_PIN, HIGH);
  } else {
    digitalWrite(LED_PIN, LOW);
  }

  Serial.print("Press count snapshot: ");
  Serial.println(snapshot);
  delay(200);
}`,
  instructions: [
    { kind: "pinMode", pin: 0, mode: "INPUT_PULLUP" },
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "setVariable", variable: "pressCount", value: 0 },
    { kind: "setVariable", variable: "snapshot", value: 0 },
    { kind: "digitalWrite", pin: 2, value: 0 },
    { kind: "serialPrint", message: "Press count snapshot: 0" },
    { kind: "setVariable", variable: "pressCount", value: 1 },
    { kind: "setVariable", variable: "snapshot", value: 1 },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "serialPrint", message: "Press count snapshot: 1" },
    { kind: "setVariable", variable: "pressCount", value: 3 },
    { kind: "setVariable", variable: "snapshot", value: 3 },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "serialPrint", message: "Press count snapshot: 3" },
    { kind: "delay", ms: 200 }
  ],
  stepAnnotations: [
    { line: 10, explanation: "Configure button input and LED output in setup()." },
    { line: 13, explanation: "Attach interrupt callback for button press events." },
    { line: 16, explanation: "Pause global interrupts before shared-value copy." },
    { line: 17, explanation: "Copy ISR-updated counter into local snapshot safely." },
    { line: 18, explanation: "Re-enable global interrupts immediately after copy." },
    { line: 20, explanation: "Use stable snapshot for LED logic." },
    { line: 27, explanation: "Print snapshot value for debug visibility." },
    { line: 29, explanation: "Short delay keeps simulator timeline readable." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }],
    buttonLabel: "Interrupt Button"
  }
};
