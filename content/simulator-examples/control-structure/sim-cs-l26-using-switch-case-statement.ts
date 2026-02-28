import type { ProgramExample } from "@/lib/simulator/types";

export const usingSwitchCaseStatementSimulatorExample: ProgramExample = {
  id: "sim-cs-l26-using-switch-case-statement",
  name: "Using switch...case Statement (Lesson 26)",
  category: "Control Structure",
  description:
    "Practice multi-option mode control with switch...case and break behavior.",
  code: `const int ledPin = 2;
int mode = 2;

void setup() {
  pinMode(ledPin, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  switch (mode) {
    case 1:
      digitalWrite(ledPin, HIGH);
      Serial.println("Mode 1: LED ON");
      break;

    case 2:
      digitalWrite(ledPin, LOW);
      Serial.println("Mode 2: LED OFF");
      break;

    case 3:
      digitalWrite(ledPin, HIGH);
      delay(200);
      digitalWrite(ledPin, LOW);
      Serial.println("Mode 3: Blink once");
      break;

    default:
      Serial.println("Unknown mode");
      break;
  }

  delay(1000);
}`,
  instructions: [
    { kind: "pinMode", pin: 2, mode: "OUTPUT" },
    { kind: "serialPrint", message: "Serial started at 115200 baud" },
    { kind: "setVariable", variable: "mode", value: 1 },
    { kind: "serialPrint", message: "switch(mode={{mode}}) => case 1" },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "serialPrint", message: "Mode 1: LED ON" },
    { kind: "serialPrint", message: "break -> exit switch" },
    { kind: "setVariable", variable: "mode", value: 2 },
    { kind: "serialPrint", message: "switch(mode={{mode}}) => case 2" },
    { kind: "digitalWrite", pin: 2, value: 0 },
    { kind: "serialPrint", message: "Mode 2: LED OFF" },
    { kind: "serialPrint", message: "break -> exit switch" },
    { kind: "setVariable", variable: "mode", value: 3 },
    { kind: "serialPrint", message: "switch(mode={{mode}}) => case 3" },
    { kind: "digitalWrite", pin: 2, value: 1 },
    { kind: "delay", ms: 200 },
    { kind: "digitalWrite", pin: 2, value: 0 },
    { kind: "serialPrint", message: "Mode 3: Blink once" },
    { kind: "serialPrint", message: "break -> exit switch" },
    { kind: "setVariable", variable: "mode", value: 9 },
    { kind: "serialPrint", message: "switch(mode={{mode}}) => default" },
    { kind: "serialPrint", message: "Unknown mode" },
    { kind: "serialPrint", message: "break -> exit switch" },
    { kind: "delay", ms: 1000 }
  ],
  stepAnnotations: [
    { line: 5, explanation: "Set LED pin as OUTPUT for mode-based hardware control." },
    { line: 6, explanation: "Start Serial output for clear case execution logs." },
    { line: 10, explanation: "switch reads mode value once and picks matching case." },
    { line: 12, explanation: "case 1 turns LED ON, then break exits switch." },
    { line: 17, explanation: "case 2 turns LED OFF, then break exits switch." },
    { line: 22, explanation: "case 3 performs one blink action, then break exits switch." },
    { line: 28, explanation: "default handles unknown mode values safely." },
    { line: 29, explanation: "break in default also exits switch cleanly." },
    { line: 32, explanation: "Delay runs after switch block completes." }
  ],
  hardware: {
    leds: [{ pin: 2, label: "Built-in LED", color: "#F59E0B" }]
  }
};
