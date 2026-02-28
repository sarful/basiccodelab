import type { ProgramExample } from "@/lib/simulator/types";

export const usingAttachInterruptExternalInterruptsSimulatorExample: ProgramExample = {
  id: "sim-in-l93-using-attachinterrupt-external-interrupts",
  name: "attachInterrupt() External Interrupts (Lesson 93)",
  category: "Interrupts",
  description:
    "Practice external interrupt trigger flow, ISR-updated flags/counters, and safe snapshot reads.",
  code: `const int BUTTON_PIN = 0;
const int LED_PIN = 2;
volatile bool toggleLed = false;
volatile unsigned long interruptCount = 0;

void IRAM_ATTR onButtonFallingEdge() {
  toggleLed = !toggleLed;
  interruptCount = interruptCount + 1;
}

void setup() {
  pinMode(BUTTON_PIN, INPUT_PULLUP);
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
  attachInterrupt(digitalPinToInterrupt(BUTTON_PIN), onButtonFallingEdge, FALLING);
}

void loop() {
  bool localToggle;
  unsigned long localCount;

  noInterrupts();
  localToggle = toggleLed;
  localCount = interruptCount;
  interrupts();

  digitalWrite(LED_PIN, localToggle ? HIGH : LOW);

  Serial.print("Interrupt count: ");
  Serial.print(localCount);
  Serial.print(" | LED state: ");
  Serial.println(localToggle ? "ON" : "OFF");
  delay(200);
}`,
  instructions: [
    { kind: "pinMode", pin: 0, mode: "INPUT_PULLUP" },
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "setVariable", variable: "toggleLed", value: false },
    { kind: "setVariable", variable: "interruptCount", value: 0 },
    { kind: "setVariable", variable: "localToggle", value: false },
    { kind: "setVariable", variable: "localCount", value: 0 },
    { kind: "digitalWrite", pin: 2, value: 0 },
    { kind: "serialPrint", message: "Interrupt count: 0 | LED state: OFF" },
    { kind: "setVariable", variable: "toggleLed", value: true },
    { kind: "setVariable", variable: "interruptCount", value: 1 },
    { kind: "setVariable", variable: "localToggle", value: true },
    { kind: "setVariable", variable: "localCount", value: 1 },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "serialPrint", message: "Interrupt count: 1 | LED state: ON" },
    { kind: "setVariable", variable: "toggleLed", value: false },
    { kind: "setVariable", variable: "interruptCount", value: 2 },
    { kind: "setVariable", variable: "localToggle", value: false },
    { kind: "setVariable", variable: "localCount", value: 2 },
    { kind: "digitalWrite", pin: 2, value: 0 },
    { kind: "serialPrint", message: "Interrupt count: 2 | LED state: OFF" },
    { kind: "delay", ms: 200 }
  ],
  stepAnnotations: [
    { line: 10, explanation: "Initialize input/output pins and serial output." },
    { line: 14, explanation: "Attach external interrupt callback using FALLING trigger mode." },
    { line: 21, explanation: "Pause interrupts briefly before copying ISR-shared values." },
    { line: 22, explanation: "Copy volatile toggle flag into local snapshot." },
    { line: 23, explanation: "Copy volatile interrupt counter into local snapshot." },
    { line: 24, explanation: "Re-enable interrupts immediately after critical copy." },
    { line: 26, explanation: "Update LED from stable local snapshot." },
    { line: 28, explanation: "Print interrupt count and LED state for runtime verification." },
    { line: 32, explanation: "Delay keeps the timeline readable in simulator playback." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }],
    buttonLabel: "Interrupt Button"
  }
};
