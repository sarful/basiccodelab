import type { ProgramExample } from "@/lib/simulator/types";

export const usingDigitalPinToInterruptExternalInterruptsSimulatorExample: ProgramExample = {
  id: "sim-in-l95-using-digitalpintointerrupt-external-interrupts",
  name: "digitalPinToInterrupt() External Interrupts (Lesson 95)",
  category: "Interrupts",
  description:
    "Practice interrupt pin mapping, supported-pin validation, and safe attachInterrupt() setup flow.",
  code: `const int BUTTON_PIN = 0;
const int LED_PIN = 2;
volatile unsigned long pulseCount = 0;

void IRAM_ATTR onPulse() {
  pulseCount = pulseCount + 1;
}

void setup() {
  pinMode(BUTTON_PIN, INPUT_PULLUP);
  pinMode(LED_PIN, OUTPUT);
  Serial.begin(115200);

  int interruptNumber = digitalPinToInterrupt(BUTTON_PIN);
  if (interruptNumber == NOT_AN_INTERRUPT) {
    Serial.println("Pin does not support external interrupt.");
    while (true) { delay(1000); }
  }

  attachInterrupt(interruptNumber, onPulse, FALLING);
}

void loop() {
  unsigned long snapshot;
  noInterrupts();
  snapshot = pulseCount;
  interrupts();

  digitalWrite(LED_PIN, (snapshot % 2 == 0) ? LOW : HIGH);
  Serial.print("Interrupt pin: ");
  Serial.print(BUTTON_PIN);
  Serial.print(" | count: ");
  Serial.println(snapshot);
  delay(200);
}`,
  instructions: [
    { kind: "pinMode", pin: 0, mode: "INPUT_PULLUP" },
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "setVariable", variable: "interruptNumber", value: 0 },
    { kind: "setVariable", variable: "pulseCount", value: 0 },
    { kind: "setVariable", variable: "snapshot", value: 0 },
    { kind: "digitalWrite", pin: 2, value: 0 },
    { kind: "serialPrint", message: "Interrupt pin: 0 | count: 0" },
    { kind: "setVariable", variable: "pulseCount", value: 1 },
    { kind: "setVariable", variable: "snapshot", value: 1 },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "serialPrint", message: "Interrupt pin: 0 | count: 1" },
    { kind: "setVariable", variable: "pulseCount", value: 2 },
    { kind: "setVariable", variable: "snapshot", value: 2 },
    { kind: "digitalWrite", pin: 2, value: 0 },
    { kind: "serialPrint", message: "Interrupt pin: 0 | count: 2" },
    { kind: "delay", ms: 200 }
  ],
  stepAnnotations: [
    { line: 10, explanation: "Configure button and LED pins and start serial monitor." },
    { line: 13, explanation: "Map digital pin to interrupt ID using board mapping helper." },
    { line: 14, explanation: "Validate mapping and stop safely if pin is unsupported." },
    { line: 19, explanation: "Attach ISR callback using mapped interrupt ID." },
    { line: 24, explanation: "Copy ISR-updated pulse count in short critical section." },
    { line: 28, explanation: "Drive LED output from snapshot parity." },
    { line: 29, explanation: "Print mapped pin and pulse count for verification." },
    { line: 33, explanation: "Delay keeps simulator timeline and serial output readable." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }],
    buttonLabel: "Interrupt Button"
  }
};
