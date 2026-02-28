import type { ProgramExample } from "@/lib/simulator/types";

export const usingDetachInterruptExternalInterruptsSimulatorExample: ProgramExample = {
  id: "sim-in-l94-using-detachinterrupt-external-interrupts",
  name: "detachInterrupt() External Interrupts (Lesson 94)",
  category: "Interrupts",
  description:
    "Practice detaching external interrupt callbacks after a threshold and verify stable post-detach behavior.",
  code: `const int BUTTON_PIN = 0;
const int LED_PIN = 2;
volatile unsigned long interruptCount = 0;
bool interruptEnabled = true;

void IRAM_ATTR onButtonEdge() {
  interruptCount = interruptCount + 1;
}

void setup() {
  pinMode(BUTTON_PIN, INPUT_PULLUP);
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);
  attachInterrupt(digitalPinToInterrupt(BUTTON_PIN), onButtonEdge, FALLING);
}

void loop() {
  unsigned long countSnapshot;
  noInterrupts();
  countSnapshot = interruptCount;
  interrupts();

  if (countSnapshot >= 5 && interruptEnabled) {
    detachInterrupt(digitalPinToInterrupt(BUTTON_PIN));
    interruptEnabled = false;
    Serial.println("Interrupt detached after 5 events.");
  }

  digitalWrite(LED_PIN, interruptEnabled ? HIGH : LOW);

  Serial.print("Count: ");
  Serial.print(countSnapshot);
  Serial.print(" | Enabled: ");
  Serial.println(interruptEnabled ? "YES" : "NO");
  delay(200);
}`,
  instructions: [
    { kind: "pinMode", pin: 0, mode: "INPUT_PULLUP" },
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "setVariable", variable: "interruptEnabled", value: true },
    { kind: "setVariable", variable: "interruptCount", value: 1 },
    { kind: "setVariable", variable: "countSnapshot", value: 1 },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "serialPrint", message: "Count: 1 | Enabled: YES" },
    { kind: "setVariable", variable: "interruptCount", value: 4 },
    { kind: "setVariable", variable: "countSnapshot", value: 4 },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "serialPrint", message: "Count: 4 | Enabled: YES" },
    { kind: "setVariable", variable: "interruptCount", value: 5 },
    { kind: "setVariable", variable: "countSnapshot", value: 5 },
    { kind: "setVariable", variable: "interruptEnabled", value: false },
    { kind: "digitalWrite", pin: 2, value: 0 },
    { kind: "serialPrint", message: "Interrupt detached after 5 events." },
    { kind: "serialPrint", message: "Count: 5 | Enabled: NO" },
    { kind: "delay", ms: 200 }
  ],
  stepAnnotations: [
    { line: 10, explanation: "Initialize button/LED pins and start serial debug output." },
    { line: 13, explanation: "Attach ISR callback for external button interrupt events." },
    { line: 18, explanation: "Copy ISR-updated counter safely inside short critical section." },
    { line: 22, explanation: "Threshold condition checks when to stop interrupt callback flow." },
    { line: 23, explanation: "detachInterrupt() disables future ISR callbacks for this source." },
    { line: 24, explanation: "Set explicit state flag so app logic reflects detached status." },
    { line: 28, explanation: "LED indicates whether interrupt path is currently enabled." },
    { line: 30, explanation: "Print count and status for easy runtime verification." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }],
    buttonLabel: "Interrupt Button"
  }
};
